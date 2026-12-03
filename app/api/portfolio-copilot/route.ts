import { guideLearningEnabled, recordGuideLearning } from "@/lib/portfolio-guide/learning-store";
import { learningTopics } from "@/lib/portfolio-guide/learning-topics";
import { getPageContextBySlug, getPortfolioContext } from "@/lib/portfolio-guide/context";
import { after, NextRequest, NextResponse } from "next/server";
import { getClientIp, isAllowedOrigin } from "@/lib/contact";
import {
  getGuideSurfaceContext,
  getGuidePortfolioContext,
} from "@/lib/portfolio-agent/catalog";
import {
  createPortfolioGuideConversationStore,
  GUIDE_CONVERSATION_COOKIE,
  hashPortfolioGuideIp,
  isDurablePortfolioGuideEnabled,
} from "@/lib/portfolio-guide/conversation-store";
import { setGuideConversationCookie } from "@/lib/portfolio-guide/conversation-cookie";
import { createPortfolioGuideInteractionLogger } from "@/lib/portfolio-guide/interaction-log";
import {
  mergeGuideSessionSignals,
  parsePortfolioGuideTurnRequest,
} from "@/lib/portfolio-guide/public-request";
import { generatePortfolioGuideResponse } from "@/lib/portfolio-guide/service";
import { handlePortfolioGuideRequest } from "@/lib/portfolio-guide/http";
import { GUIDE_STREAM_TYPE, createGuideStream } from "@/lib/portfolio-guide/progressive-transport";
import type { CopilotResponse } from "@/lib/portfolio-guide/types";
import { PORTFOLIO_GUIDE_PROMPT_VERSION } from "@/lib/portfolio-guide/constants";
import { getPortfolioGuideModel } from "@/lib/portfolio-guide/model";
import type {
  CopilotRequest,
  GuideConversationMessage,
  GuideSessionSignals,
  PortfolioGuideTurnRequest,
} from "@/lib/portfolio-guide/types";

export const runtime = "nodejs";
export const maxDuration = 60;
const assistantEnabled = () => process.env.NEXT_PUBLIC_PORTFOLIO_ASSISTANT_ENABLED === "true";
const resolvePage = (slug: string) => assistantEnabled() ? getGuideSurfaceContext(slug) : getPageContextBySlug(slug);

function toInternalRequest(input: {
  request: PortfolioGuideTurnRequest;
  sessionSignals: GuideSessionSignals;
  messages: GuideConversationMessage[];
  conversationId?: string;
  turnIndex: number;
}): CopilotRequest | null {
  const pageContext = resolvePage(input.request.pageSlug);
  if (!pageContext) {
    return null;
  }
  return {
    message: input.request.message,
    scope: assistantEnabled() ? input.request.scope : undefined,
    entryPoint: input.request.entryPoint,
    pageContext,
    portfolioContext: assistantEnabled() ? getGuidePortfolioContext() : getPortfolioContext(),
    sessionContext: input.sessionSignals,
    interactionMeta: {
      source: input.request.source,
      visitorId: input.conversationId
        ? `conversation_${input.conversationId}`
        : "anonymous_degraded",
      sessionId: input.conversationId ?? "degraded",
      turnIndex: input.turnIndex,
      conversationId: input.conversationId,
      clientTurnId: input.request.clientTurnId,
    },
    conversation:
      input.messages.length > 0
        ? input.messages
            .slice(-8)
            .map(({ role, content }) => ({ role, content }))
        : input.request.fallbackConversation,
  };
}

async function runStatelessFallback(
  request: PortfolioGuideTurnRequest,
  persistenceStatus: "disabled" | "degraded" = "degraded",
  signal: AbortSignal,
  progressive = false,
) {
  const sessionSignals = mergeGuideSessionSignals(
    request.sessionSignals,
    request.sessionSignals,
    request.pageSlug,
    request.message,
  );
  const internalRequest = toInternalRequest({
    request,
    sessionSignals,
    messages: [],
    turnIndex:
      (request.fallbackConversation?.filter(
        (message) => message.role === "user",
      ).length ?? 0) + 1,
  });
  if (!internalRequest) {
    return NextResponse.json(
      { error: "Unknown portfolio page." },
      { status: 400 },
    );
  }
  const fields = {
    persistenceStatus,
    persistenceWarning: persistenceStatus === "degraded"
      ? "This answer worked, but the conversation could not be saved. Your current browser keeps a temporary copy."
      : undefined,
  };
  if (progressive) {
    const body = createGuideStream(signal, async (first, activeSignal) => {
      const result = await handlePortfolioGuideRequest(internalRequest, {
        signal: activeSignal,
        onFirstAnswer: (answer) => first({ ...answer, ...fields }),
      });
      return { ...result.body, ...fields };
    });
    return new NextResponse(body, { headers: { "Content-Type": GUIDE_STREAM_TYPE, "Cache-Control": "no-store, no-transform" } });
  }
  const result = await handlePortfolioGuideRequest(internalRequest, { signal });
  return NextResponse.json({ ...result.body, ...fields }, { status: result.status });
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Origin not allowed." }, { status: 403 });
  }

  let payload: unknown;

  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Missing or invalid Portfolio Guide request." },
      { status: 400 },
    );
  }

  const publicRequest = parsePortfolioGuideTurnRequest(payload);
  if (!publicRequest) {
    return NextResponse.json(
      { error: "Missing or invalid Portfolio Guide request." },
      { status: 400 },
    );
  }
  if (!resolvePage(publicRequest.pageSlug)) {
    return NextResponse.json(
      { error: "Unknown portfolio page." },
      { status: 400 },
    );
  }

  const progressive = assistantEnabled() && publicRequest.entryPoint !== "webmcp" &&
    req.headers.get("accept")?.split(",").some((value) => value.trim() === GUIDE_STREAM_TYPE);

  if (!isDurablePortfolioGuideEnabled()) {
    return runStatelessFallback(
      publicRequest,
      "disabled",
      req.signal,
      progressive,
    );
  }

  let generationStarted = false;
  try {
    const store = createPortfolioGuideConversationStore();
    const existingToken = req.cookies.get(GUIDE_CONVERSATION_COOKIE)?.value;
    let conversation = existingToken
      ? await store.resolve(existingToken)
      : null;
    let newToken: string | undefined;
    if (!conversation) {
      const created = await store.create();
      conversation = created.conversation;
      newToken = created.token;
    }

    const messages = await store.loadMessages(conversation.id);
    const sessionSignals = mergeGuideSessionSignals(
      conversation.sessionMemory,
      publicRequest.sessionSignals,
      publicRequest.pageSlug,
      publicRequest.message,
    );
    let internalRequest = toInternalRequest({
      request: publicRequest,
      sessionSignals,
      messages,
      conversationId: conversation.id,
      turnIndex:
        messages.filter((message) => message.role === "user").length + 1,
    });
    if (!internalRequest) {
      return NextResponse.json(
        { error: "Unknown portfolio page." },
        { status: 400 },
      );
    }

    const begun = await store.beginTurn({
      conversationId: conversation.id,
      clientTurnId: publicRequest.clientTurnId,
      ipHash: hashPortfolioGuideIp(getClientIp(req)),
      request: internalRequest,
      model: getPortfolioGuideModel(),
      promptVersion: PORTFOLIO_GUIDE_PROMPT_VERSION,
    });

    if (begun.kind === "rate_limited") {
      return NextResponse.json(
        { error: "Too many guide requests. Please try again shortly." },
        {
          status: 429,
          headers: { "Retry-After": String(begun.retryAfterSeconds) },
        },
      );
    }
    if (begun.kind === "in_progress") {
      return NextResponse.json(
        { error: "This conversation is already answering a question." },
        {
          status: 409,
          headers: { "Retry-After": String(begun.retryAfterSeconds) },
        },
      );
    }

    const expiresAt = await store.updateMemory(conversation.id, sessionSignals);
    if (begun.kind === "existing") {
      const response = NextResponse.json({
        ...begun.response,
        persistenceStatus: "durable",
        expiresAt,
        turnId: begun.interactionId,
        turnIndex: begun.turnIndex,
      });
      if (newToken) {
        setGuideConversationCookie(response, newToken);
      }
      return response;
    }
    if (begun.kind !== "started") {
      return NextResponse.json(
        { error: "Conversation turn could not start." },
        { status: 409 },
      );
    }

    internalRequest = {
      ...internalRequest,
      interactionMeta: {
        ...internalRequest.interactionMeta!,
        turnIndex: begun.turnIndex,
      },
    };
    const execute = async (signal: AbortSignal, onFirstAnswer?: (answer: CopilotResponse) => void) => {
      const result = await handlePortfolioGuideRequest(internalRequest, {
        signal,
        onFirstAnswer,
        logger: createPortfolioGuideInteractionLogger(),
        createRequestId: () => begun.requestId,
        generateResponse: (request, config) => {
          generationStarted = true;
          return generatePortfolioGuideResponse(request, {
            ...config,
            conversationHistorySearch: (query, maxResults) =>
              store.searchUserMessages(conversation.id, query, maxResults),
          });
        },
      });
      if (
        result.status === 200 && publicRequest.entryPoint !== "webmcp" &&
        publicRequest.source === "input" && guideLearningEnabled(req.headers) &&
        !("evidenceMeta" in result.body && result.body.evidenceMeta?.publicAnswerId)
      ) {
        const topics = learningTopics(publicRequest.message);
        if (topics.length) after(() => recordGuideLearning([{ source: "chat", topics }]));
      }
      return result;
    };
    const fields = {
      persistenceStatus: "durable" as const,
      expiresAt,
      turnId: begun.interactionId,
      turnIndex: begun.turnIndex,
    };
    if (progressive) {
      const body = createGuideStream(req.signal, async (first, signal) => {
        const result = await execute(signal, (answer) => first({ ...answer, ...fields }));
        return { ...result.body, ...fields };
      });
      const response = new NextResponse(body, { headers: { "Content-Type": GUIDE_STREAM_TYPE, "Cache-Control": "no-store, no-transform" } });
      if (newToken) setGuideConversationCookie(response, newToken);
      return response;
    }
    const result = await execute(req.signal);
    const response = NextResponse.json(
      { ...result.body, ...fields },
      { status: result.status },
    );
    if (newToken) {
      setGuideConversationCookie(response, newToken);
    }
    return response;
  } catch (error) {
    console.warn("Portfolio Guide durable conversation degraded:", error);
    if (generationStarted) {
      return NextResponse.json(
        { error: "The assistant could not complete this response. You can try again.", persistenceStatus: "degraded" },
        { status: 502 },
      );
    }
    return runStatelessFallback(
      publicRequest,
      "degraded",
      req.signal,
      progressive,
    );
  }
}

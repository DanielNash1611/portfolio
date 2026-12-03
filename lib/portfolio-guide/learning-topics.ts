// Closed vocabulary. Neither request text nor model-generated strings may become a key.
const topics = {
  "ownership": {
    question: "What did Daniel personally own or lead?",
    match: /\b(ownership|responsible for|what did daniel (?:personally )?(?:own|lead)|his role)\b/i,
  },
  "business-impact": {
    question: "What business outcomes did Daniel help deliver?",
    match: /\b(business impact|business outcomes?|revenue|profitability|conversion|roi|cost savings)\b/i,
  },
  "delivery-timeline": {
    question: "How many years of project or product leadership are backed by dated examples?",
    match: /\b((?:years? (?:of )?(?:experience|project management|product management|leadership))|(?:project|program|product) management|how long)\b/i,
  },
  "team-leadership": {
    question: "How has Daniel led teams and worked across functions?",
    match: /\b(people management|manage a team|direct reports?|team leadership|cross.functional|stakeholder management)\b/i,
  },
  "product-practices": {
    question: "How did Daniel establish product practices and prioritize work?",
    match: /\b(product practices|prioritiz(?:e|ation|ing)|roadmaps?|jira|confluence|atlassian)\b/i,
  },
  "enterprise-adoption": {
    question: "How did Daniel lead enterprise AI adoption?",
    match: /\b(ai adoption|enterprise ai|chatgpt enterprise|enablement|change management|ai champions?)\b/i,
  },
  "customer-facing": {
    question: "What customer-facing products has Daniel designed, validated, or shipped?",
    match: /\b(customer.facing|consumer.facing|external (?:customers|users)|paying (?:customers|users)|b2c)\b/i,
  },
  "search-data-quality": {
    question: "What experience does Daniel have with search relevance and data quality?",
    match: /\b(search relevance|semantic (?:search|layer)|snowflake|retrieval|data quality)\b/i,
  },
  "zero-to-one": {
    question: "What has Daniel taken from discovery to prototype, pilot, or launch?",
    match: /\b(0.to.1|zero.to.one|prototyp(?:e|ing)|pilots?|mvp|product launch)\b/i,
  },
  "ai-quality": {
    question: "How has Daniel evaluated the quality of AI products?",
    match: /\b(ai evaluations?|llm evals?|model evaluation|ai quality|guardrails|hallucinations?)\b/i,
  },
} as const;

export type GuideLearningTopic = keyof typeof topics;
export type GuideLearningSource = "chat" | "role-fit" | "role-fit-gap";

export const LEARNING_TOPIC_IDS = Object.keys(topics) as GuideLearningTopic[];
export function isLearningTopic(value: unknown): value is GuideLearningTopic {
  return typeof value === "string" && Object.hasOwn(topics, value);
}

export function learningQuestion(topic: GuideLearningTopic) {
  return topics[topic].question;
}

export function learningTopics(text: string): GuideLearningTopic[] {
  return LEARNING_TOPIC_IDS.filter((topic) => topics[topic].match.test(text.slice(0, 4_000)));
}

export function roleFitLearningTopics(
  requirements: readonly { quote: string; status: string }[],
) {
  const observed = new Set<GuideLearningTopic>();
  const gaps = new Set<GuideLearningTopic>();
  for (const requirement of requirements) {
    for (const topic of learningTopics(requirement.quote)) {
      observed.add(topic);
      if (requirement.status === "transferable" || requirement.status === "not-established")
        gaps.add(topic);
    }
  }
  return { observed: [...observed], gaps: [...gaps] };
}

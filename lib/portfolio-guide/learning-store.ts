import { getAppEnv, getDatabaseClient, isDatabaseConfigured } from "@/lib/db";
import { isLearningTopic } from "./learning-topics";
import type { GuideLearningSource, GuideLearningTopic } from "./learning-topics";

export function guideLearningEnabled(headers: Headers) {
  return process.env.NEXT_PUBLIC_PORTFOLIO_GUIDE_LEARNING_ENABLED === "true" &&
    isDatabaseConfigured() &&
    headers.get("sec-gpc") !== "1" &&
    headers.get("dnt") !== "1";
}

export async function recordGuideLearning(
  signals: readonly { source: GuideLearningSource; topics: readonly GuideLearningTopic[] }[],
) {
  try {
    for (const { source, topics } of signals) {
      if (source !== "chat" && source !== "role-fit" && source !== "role-fit-gap") continue;
      const ids = [...new Set(topics.filter(isLearningTopic))];
      if (!ids.length) continue;
      await getDatabaseClient().query(
        `INSERT INTO portfolio_guide_learning_daily (app_env, day, source, topic, hits)
          SELECT $1, (now() AT TIME ZONE 'UTC')::date, $2, topic, 1
          FROM unnest($3::text[]) AS incoming(topic)
          ON CONFLICT (app_env, day, source, topic) DO UPDATE
          SET hits = LEAST(portfolio_guide_learning_daily.hits + 1, 1000000)`,
        [getAppEnv(), source, ids],
        { fetchOptions: { signal: AbortSignal.timeout(1500) } },
      );
    }
  } catch {
    // Review signals are optional. Do not log request data or driver errors.
    console.warn("[guide-learning] Could not update topic counts");
  }
}

export async function pruneGuideLearning() {
  if (!isDatabaseConfigured()) return;
  try {
    await getDatabaseClient().query(
      "DELETE FROM portfolio_guide_learning_daily WHERE day < (now() AT TIME ZONE 'UTC')::date - 29",
      [],
      { fetchOptions: { signal: AbortSignal.timeout(1500) } },
    );
  } catch (error) {
    // Code may be deployed before this optional feature's migration is applied.
    if (!(typeof error === "object" && error && "code" in error && error.code === "42P01")) throw error;
  }
}

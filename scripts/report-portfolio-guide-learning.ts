import { createDatabaseClient, getAppEnv, getDatabaseUrl } from "@/lib/db";
import { isLearningTopic, learningQuestion } from "@/lib/portfolio-guide/learning-topics";
import { loadAppEnv } from "@/scripts/load-app-env";

async function main() {
  loadAppEnv();
  const url = getDatabaseUrl("unpooled");
  if (!url) {
    console.error("Configure a database connection before running the Guide review report.");
    process.exitCode = 1;
    return;
  }
  const env = getAppEnv();
  const sql = createDatabaseClient(url);
  const rows = (await sql.query(
    `SELECT source, topic, SUM(hits)::int AS hits, COUNT(*)::int AS days
      FROM portfolio_guide_learning_daily
      WHERE app_env = $1 AND day >= (now() AT TIME ZONE 'UTC')::date - 29
      GROUP BY source, topic
      HAVING COUNT(*) >= 3 AND SUM(hits) >= 5
      ORDER BY hits DESC, source, topic`,
    [env],
    { fetchOptions: { signal: AbortSignal.timeout(10_000) } },
  )) as Array<{ source: string; topic: string; hits: number; days: number }>;
  console.info(JSON.stringify({
    environment: env,
    windowDays: 30,
    candidates: rows.flatMap((row) => {
      if (!isLearningTopic(row.topic)) return [];
      const nextStep = row.source === "chat" ? "Check public sources and draft an FAQ"
        : row.source === "role-fit-gap" ? "Verify the evidence gap before adding an interview question"
        : "Check whether current examples cover this skill clearly";
      return [{
        topic: row.topic, source: row.source, observations: row.hits, days: row.days,
        suggestedQuestion: learningQuestion(row.topic), nextStep,
      }];
    }),
  }, null, 2));
}

main().catch(() => {
  console.error("Guide review report failed. Check the database connection and migration 009.");
  process.exitCode = 1;
});

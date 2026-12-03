import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  isLearningTopic, learningTopics, roleFitLearningTopics, LEARNING_TOPIC_IDS,
} from "../../lib/portfolio-guide/learning-topics";

test("chat classification emits only fixed labels, never visitor details", () => {
  assert.deepEqual(
    learningTopics("I’m Pat at ACME, pat@example.test. What revenue did Daniel deliver?"),
    ["business-impact"],
  );
  assert.deepEqual(learningTopics("My private recruiting email is pat@example.test"), []);
  assert.equal(isLearningTopic("constructor"), false);
});

test("role-fit signals deduplicate each topic and distinguish gaps", () => {
  const themes = roleFitLearningTopics([
    { quote: "Experience with search relevance at ACME", status: "transferable" },
    { quote: "Hands-on semantic search", status: "not-established" },
    { quote: "Own the product roadmap", status: "direct" },
  ]);
  assert.deepEqual(themes, {
    observed: ["search-data-quality", "product-practices"],
    gaps: ["search-data-quality"],
  });
  assert.equal(JSON.stringify(themes).includes("ACME"), false);
});

test("the SQL topic allowlist stays in sync with the classifier", () => {
  const migration = readFileSync("migrations/009_portfolio_guide_learning_daily.sql", "utf8");
  const topicCheck = migration.match(/topic IN \(([\s\S]+?)\)/)?.[1] ?? "";
  const sqlIds = Array.from(topicCheck.matchAll(/'([a-z-]+)'/g), (match) => match[1]);
  assert.deepEqual(sqlIds.sort(), [...LEARNING_TOPIC_IDS].sort());
});

# Portfolio Guide: role-fit release gates

The on-device brief is independent of hosted role analysis. Keep the hosted
endpoint disabled until the following passes on a protected Vercel preview.

- **Evidence and model quality.** Use a bounded live-model run on public JDs
  for consumer/creative product, family/document workflows, and grounded
  AI/study tooling. Retest the Snowflake search-relevance and external paid-AI
  cases. Check that proof leads before the caveat, recommendations corroborate
  rather than replace proof, and solo work, prototypes, internal production,
  and commercial launches are kept distinct. Verify every returned claim
  and link. The deterministic tests verify retrieval and guardrails, not the
  live model's selections.
- **Public sources and privacy.** Review the approved claim IDs and curated
  records in the final diff. Only the public résumé/skills projection and
  approved portfolio/recommendation records may reach the role model. Verify
  the hosted disclosure and WebMCP confirmation before any model request,
  and confirm that pasted JD text is not persisted by the site. Confirm an
  approved public IEP Scout artifact before adding a link or screenshot.
- **End-to-end preview.** Check desktop, a real phone, keyboard/focus and
  mobile screenshot layout. Check a blank, oversized, or non-JD input,
  cancellation and retry, relevant links, and a fallback when analysis
  times out or is unavailable. In a WebMCP-enabled Chrome browser verify
  tool registration and both approval and cancellation. The book layout is
  a separate change.
- **Cost and availability.** Apply migration 008 on the linked branch. The
  separate durable budget admits at most 8 attempts across all visitors in
  any rolling 24 hours, with 3 per network per hour. It admits before model
  use, does not refund failed or cancelled attempts, and fails closed if the
  database or salt is unavailable. Each report is capped at 3 standard
  GPT-5.6 Terra calls, each with a 32 KiB request and 1,600 output tokens,
  without retries. At the published rates, conservatively budget about $2.60
  per 24 hours for hosted role fit; it does not gate other features or the
  provider account. Verify scope/429/fallback on preview and monitor only
  counts and errors, not job text.
- **Release and rollback.** Build the exact clean release commit with the
  database gate off. The hosted route is production-only by default and
  requires an enabled row in `portfolio_role_fit_control`. Set that row to
  false to stop new paid admissions immediately without redeploying; the
  on-device brief remains available. To also hide the hosted form and tool,
  set `NEXT_PUBLIC_PORTFOLIO_ROLE_FIT_AI_ENABLED=false` and redeploy.

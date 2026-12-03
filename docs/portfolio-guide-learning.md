# Portfolio Guide: topic review queue

The Guide does not train on visitors or share conversations. The review queue
counts broad, predefined themes surfaced by visitor questions and by opt-in
role analyses. Visitor text, quotes, generated replies, employers, page URLs,
session IDs, network addresses and individual events are not written to the
learning table. Existing per-conversation storage and its own retention policy
are unchanged. No past chats or job descriptions are scanned.

## Enable and review

1. Apply migration 009 to the intended database. Verify the daily retention job
   is configured. Deploy with `NEXT_PUBLIC_PORTFOLIO_GUIDE_LEARNING_ENABLED=true`
   in the intended environment only; by default no new learning data is collected.
2. Run `node --import tsx scripts/report-portfolio-guide-learning.ts` using the intended
   environment and an authorized, read-only database connection where available.
   The report reads only the daily topic table. Use `APP_ENV=production` when reading
   production from a local shell without `VERCEL_ENV`.
3. The private report surfaces topics with at least five observations across
   three UTC days within the last 30 days. Observations are not unique people,
   match judgments, or evidence of Daniel’s experience. Classification is a
   conservative fixed vocabulary, so novel topics and synonyms can be missed.
4. Daniel or Dot can review the report. For a FAQ, draft an answer from approved
   sources and open a reviewed change to `content/projects/public-guide-answers.json`.
   Keep source fingerprints, page scope and curated paraphrases under review.
   No candidate can change live behavior from the database. Missing proof becomes
   a question for the career interview, not a public claim. Dot's review can
   validate a source and draft a change; new facts need confirmation from Daniel.
5. Disable the flag to stop all new collection. The daily cleanup continues to
   remove expired counts when disabled.

Only fresh, successful, typed, durable UI chat turns that did not already hit the
answer bank are eligible. Role analysis samples skill topics once per analyzed
description only if the visitor checks the optional box. The local brief and
WebMCP role analyzer do not opt in. Do Not Track and Global Privacy Control
signals suppress collection. Role-fit-gap counts related or not-established
requirements as **review leads**, not verified gaps. Multiple related
requirements in one report count once per topic and category. No new model calls
are needed; the writes happen after the response and cannot change answers.

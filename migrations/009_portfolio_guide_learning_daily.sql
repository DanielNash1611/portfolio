-- Count topics only; there is no event-level or free-text storage.
CREATE TABLE IF NOT EXISTS portfolio_guide_learning_daily (
  app_env text NOT NULL,
  day date NOT NULL,
  source text NOT NULL CHECK (source IN ('chat', 'role-fit', 'role-fit-gap')),
  topic text NOT NULL CHECK (topic IN (
    'ownership', 'business-impact', 'delivery-timeline', 'team-leadership',
    'product-practices', 'enterprise-adoption', 'customer-facing',
    'search-data-quality', 'zero-to-one', 'ai-quality'
  )),
  hits integer NOT NULL CHECK (hits BETWEEN 1 AND 1000000),
  PRIMARY KEY (app_env, day, source, topic)
);

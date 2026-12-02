"use client";

import { useState } from "react";
import styles from "@/app/products/[slug]/study.module.css";

const episodes = ["Monday morning", "Monday evening", "Tuesday morning"];

export function QueuePreview() {
  const [opened, setOpened] = useState(0);
  return (
    <section className={styles.sample} aria-label="Sample listening queue">
      <p className={styles.label}>Fictional listening queue</p>
      <h3 aria-live="polite">{episodes[opened] ?? "End of sample queue"}</h3>
      <p>
        Opening an episode advances the sample. This example does not play audio
        or open an account.
      </p>
      <div className={styles.controls}>
        <button
          type="button"
          disabled={opened >= episodes.length}
          onClick={() =>
            setOpened((value) => Math.min(value + 1, episodes.length))
          }
        >
          Simulate opening the episode
        </button>
        <button
          type="button"
          disabled={opened === 0}
          onClick={() => setOpened((value) => Math.max(value - 1, 0))}
        >
          Undo
        </button>
      </div>
    </section>
  );
}

const exercises = [
  "First sample exercise",
  "Second sample exercise",
  "Third sample exercise",
];

export function WorkoutPreview() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <section className={styles.sample} aria-labelledby="sample-workout-title">
      <h3 id="sample-workout-title">Fictional session checklist</h3>
      {exercises.map((name) => (
        <label className={styles.check} key={name}>
          <input
            type="checkbox"
            checked={done.includes(name)}
            onChange={(event) => {
              const checked = event.currentTarget.checked;
              setDone((current) =>
                checked
                  ? [...current, name]
                  : current.filter((item) => item !== name),
              );
            }}
          />
          {name}
        </label>
      ))}
      <p aria-live="polite">
        {done.length} of {exercises.length} sample exercises complete
      </p>
    </section>
  );
}

"use client";

import { useState } from "react";
import styles from "./digitalfusion.module.css";

// Invented retail rates used only by this public single-frame demonstration.
const mouldings = {
  walnut: { label: "Walnut", perFoot: 8.4, face: 1, color: "#67442e" },
  maple: { label: "Maple", perFoot: 6.6, face: 0.75, color: "#bf986b" },
  black: { label: "Black ash", perFoot: 9.6, face: 1.25, color: "#393938" },
};
const glazing = {
  clear: { label: "Clear acrylic", rate: 0.046 },
  uv: { label: "UV acrylic", rate: 0.081 },
};
const money = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const decimal = (n: number) => Number(n.toFixed(2));
const valid = (value: string) =>
  value.trim() !== "" &&
  Number(value) >= 4 &&
  Number(value) <= 36 &&
  Number.isInteger(Number(value) * 4);

export default function FrameCalculator() {
  const [width, setWidth] = useState("12"),
    [height, setHeight] = useState("16");
  const [mat, setMat] = useState(2);
  const [finish, setFinish] = useState<keyof typeof mouldings>("walnut");
  const [acrylic, setAcrylic] = useState<keyof typeof glazing>("clear");

  const moulding = mouldings[finish];
  const ready = valid(width) && valid(height);
  const openingW = Number(width) + 2 * mat,
    openingH = Number(height) + 2 * mat;
  const outerW = openingW + 2 * moulding.face,
    outerH = openingH + 2 * moulding.face;
  const area = openingW * openingH;
  const feet = (2 * (outerW + outerH)) / 12;
  const lines = [
    { label: "Moulding", cents: Math.round(feet * moulding.perFoot * 100) },
    { label: "Mat board", cents: mat ? Math.round(area * 0.028 * 100) : 0 },
    {
      label: glazing[acrylic].label,
      cents: Math.round(area * glazing[acrylic].rate * 100),
    },
    { label: "Backing", cents: Math.round(area * 0.013 * 100) },
    { label: "Fitting labor", cents: 2700 },
  ];
  const total = lines.reduce((sum, line) => sum + line.cents, 0);
  return (
    <div className={styles.calculator} aria-label="Sample frame calculator">
      <div className={styles.controls}>
        <h3>Build a frame</h3>
        <p>Use inches, from 4 to 36 in quarter-inch increments.</p>
        <div className={styles.dimensions}>
          <label>
            Print width
            <input
              type="number"
              min="4"
              max="36"
              step=".25"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              aria-invalid={!valid(width)}
            />
          </label>
          <label>
            Print height
            <input
              type="number"
              min="4"
              max="36"
              step=".25"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              aria-invalid={!valid(height)}
            />
          </label>
        </div>
        <label>
          Moulding
          <select
            value={finish}
            onChange={(e) =>
              setFinish(e.target.value as keyof typeof mouldings)
            }
          >
            {Object.entries(mouldings).map(([key, m]) => (
              <option key={key} value={key}>
                {m.label} · {m.face} in face
              </option>
            ))}
          </select>
        </label>
        <label>
          Mat border
          <select value={mat} onChange={(e) => setMat(Number(e.target.value))}>
            <option value={0}>No mat</option>
            <option value={1}>1 in</option>
            <option value={2}>2 in</option>
            <option value={3}>3 in</option>
          </select>
        </label>
        <label>
          Glazing
          <select
            value={acrylic}
            onChange={(e) => setAcrylic(e.target.value as keyof typeof glazing)}
          >
            {Object.entries(glazing).map(([key, g]) => (
              <option key={key} value={key}>
                {g.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className={styles.studio}>
        {ready && (
          <div
            className={styles.frame}
            aria-hidden="true"
            style={{
              aspectRatio: outerW / outerH,
              width: `min(96%, ${(outerW / outerH) * 255}px)`,
              backgroundColor: moulding.color,
            }}
          >
            <div
              className={styles.mat}
              style={{
                inset: `${(100 * moulding.face) / outerH}% ${(100 * moulding.face) / outerW}%`,
              }}
            >
              <div
                className={styles.print}
                style={{
                  inset: `${(100 * mat) / openingH}% ${(100 * mat) / openingW}%`,
                }}
              />
            </div>
          </div>
        )}
        <p>
          {ready
            ? `Tide Study · ${decimal(outerW)} × ${decimal(outerH)} in framed`
            : "Frame preview"}
        </p>
      </div>
      <div className={styles.quote}>
        <p className={styles.eyebrow}>Sample quote · USD</p>
        <output aria-live="polite">{ready ? money(total) : "—"}</output>
        {ready ? (
          <dl>
            {lines.map((line) => (
              <div key={line.label}>
                <dt>{line.label}</dt>
                <dd>{money(line.cents)}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p role="status">
            Enter two valid print dimensions to see the quote.
          </p>
        )}
        <small>
          Fictional prices for one frame. Includes fitting labor and excludes
          tax and shipping.
        </small>
      </div>
    </div>
  );
}

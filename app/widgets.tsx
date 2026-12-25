"use client";
import { useState, useEffect } from "react";

export function Grades() {
  const [sg, set] = useState(false);
  const scores = [9.64, 9.67, 9.5, 9.6],
    credits = [19.5, 21.5, 18, 22.5];
  let total = 0,
    weight = 0;
  const cumulative = scores.map(
    (s, i) => (total += s * credits[i]) / (weight += credits[i]),
  );
  const points = (sg ? scores : cumulative).map((v, i) => ({
    v: v.toFixed(2),
    x: 36 + i * 94,
    y: 110 - (v - 9.45) * 350,
  }));
  return (
    <div>
      <p>CGPA 9.61 / 10 · 4 semesters completed</p>
      <button className="link" onClick={() => set(!sg)}>
        Show {sg ? "CGPA" : "SGPA"} ⇄
      </button>
      <svg
        viewBox="0 0 354 146"
        className="max-w-lg w-full"
        aria-label={sg ? "Semester grades" : "Cumulative grades"}
      >
        <polyline
          fill="none"
          stroke="#bf9750"
          strokeWidth="2"
          points={points.map((p) => p.x + "," + p.y).join(" ")}
        />
        {points.map(({ x, y, v }, i) => (
          <g key={x} textAnchor="middle" fill="currentColor" fontSize="13">
            <circle cx={x} cy={y} r="5">
              <title>{`${credits[i]} credits`}</title>
            </circle>
            <text x={x} y={y - 12}>
              {v}
            </text>
            <text x={x} y="122">
              Sem {i + 1}
            </text>
            <text x={x} y="141">
              {credits[i]} credits
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
export function Sign() {
  const [heart, set] = useState(false);
  return (
    <button
      aria-label="Send a little love"
      className="sign"
      onClick={() => set(true)}
    >
      Sulagna {heart && <span onAnimationEnd={() => set(false)}>♥</span>}
    </button>
  );
}
export function Email() {
  const email = "sulagnabhattacharya05@gmail.com";
  const [label, set] = useState("Copy email");
  return (
    <>
      <a href={"mailto:" + email}>Email ↗</a>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            set("Copied!");
          } catch {
            set(email);
          }
        }}
      >
        {label}
      </button>
    </>
  );
}

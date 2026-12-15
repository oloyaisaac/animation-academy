"use client";
import { useState } from "react";
import { motionFrames } from "@/lib/movement-studies";
export default function MotionExplorer() {
  const [mode, setMode] = useState<keyof typeof motionFrames>("Walk");
  const [frame, setFrame] = useState(0);
  const frames = motionFrames[mode];
  const pose = frames[frame];
  return (
    <section
      className="content-card story-lab"
      aria-label="Frame-by-frame motion explorer"
    >
      <h2>Frame-by-frame motion explorer</h2>
      <p>
        Original schematic marker study, not anatomical footage or a real-world
        movement demonstration. Equal step duration isolates pose/spacing
        differences. Use keys as a starting point, not a mandatory gait recipe.
        Inputs are temporary; record observations in your evidence draft.
      </p>
      <label className="form-label">
        Motion study
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value as keyof typeof motionFrames);
            setFrame(0);
          }}
        >
          {Object.keys(motionFrames).map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <svg
        viewBox="0 0 320 170"
        role="img"
        aria-label={`${mode} frame ${frame + 1}: ${pose.label}`}
        style={{ width: "100%" }}
      >
        <path d="M20 142H300" stroke="currentColor" />
        <path
          d={frames.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeDasharray="4 4"
        />
        {frames.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="currentColor"
            opacity=".25"
          />
        ))}
        <circle cx={pose.x} cy={pose.y} r="16" fill="#e4b56b" />
        <text x="20" y="162" fill="currentColor" fontSize="11">
          Ground reference · symbolic poses, not contact anatomy
        </text>
      </svg>
      <p role="status">
        {mode} · Frame {frame + 1}/8 · {pose.label}
      </p>
      <button className="btn outline" onClick={() => setFrame((frame + 7) % 8)}>
        Previous frame
      </button>
      <button className="btn outline" onClick={() => setFrame((frame + 1) % 8)}>
        Next frame
      </button>
      <label className="form-label">
        Frame number
        <input
          type="range"
          min="1"
          max="8"
          value={frame + 1}
          onChange={(e) => setFrame(Number(e.target.value) - 1)}
        />
      </label>
      <p>
        Walk and run traverse the screen; wrapping this demonstration resets
        position. Do not mistake that reset for a seamless in-place animation.
        Jump is a one-shot action, not a cycle.
      </p>
    </section>
  );
}

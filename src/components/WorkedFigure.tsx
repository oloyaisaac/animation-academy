"use client";

/**
 * Original worked figures, drawn here for this Academy.
 *
 * Every diagram is authored geometry (lines, circles, polygons) rather than a
 * copied frame from a film or a textbook. They are deliberately schematic: the
 * point is to make spacing, staging or framing observable, not to look finished.
 * Figures are decorative for screen readers only in the sense that the caption
 * carries the teaching, so each svg exposes a role="img" label plus a visible
 * caption underneath.
 */
export const workedFigureIds = [
  "ball-spacing",
  "arc-easing",
  "jump-arc",
  "overlap-lag",
  "walk-cycle",
  "staging-values",
  "shot-sizes",
  "light-direction",
  "mouth-chart",
] as const;
export type WorkedFigureId = (typeof workedFigureIds)[number];

const ink = "currentColor";
const accent = "var(--accent)";
const faint = "var(--text-muted)";
const rule = "var(--border)";

function frame(id: WorkedFigureId) {
  switch (id) {
    case "ball-spacing":
      return (
        <>
          <line x1="18" y1="158" x2="342" y2="158" stroke={rule} strokeWidth="2" />
          <path
            d="M40 150 C 120 20, 220 20, 320 150"
            fill="none"
            stroke={faint}
            strokeDasharray="3 4"
          />
          {[
            [40, 148, 9],
            [70, 96, 9],
            [105, 62, 9],
            [145, 48, 9],
            [185, 62, 9],
            [225, 96, 9],
            [262, 138, 10],
            [300, 128, 9],
          ].map(([cx, cy, r], index) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r={r} fill={accent} />
              <line
                x1={cx}
                y1="158"
                x2={cx}
                y2={Number(cy) + Number(r)}
                stroke={rule}
                strokeDasharray="2 3"
              />
              <text x={cx} y="176" textAnchor="middle" fontSize="9" fill={ink}>
                {index + 1}
              </text>
            </g>
          ))}
          <ellipse cx="300" cy="152" rx="16" ry="5" fill={accent} opacity="0.5" />
          <text x="20" y="196" fontSize="9" fill={ink}>
            equal time between drawings → uneven distance
          </text>
        </>
      );
    case "arc-easing":
      return (
        <>
          <circle cx="180" cy="30" r="4" fill={ink} />
          <path
            d="M76 96 A 104 104 0 0 1 284 96"
            fill="none"
            stroke={faint}
            strokeDasharray="3 4"
          />
          <line x1="180" y1="30" x2="76" y2="96" stroke={rule} />
          <line x1="180" y1="30" x2="284" y2="96" stroke={rule} />
          {[
            [76, 96],
            [84, 78],
            [104, 62],
            [136, 52],
            [180, 48],
            [224, 52],
            [256, 62],
            [276, 78],
            [284, 96],
          ].map(([cx, cy], index) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={index === 0 || index === 8 ? 6 : 4}
              fill={accent}
            />
          ))}
          <text x="18" y="130" fontSize="10" fill={ink}>
            dense ticks at the ends = slow in and slow out
          </text>
          <text x="18" y="146" fontSize="9" fill={faint}>
            wide gaps in the middle = fastest part of the swing
          </text>
          <text x="18" y="170" fontSize="9" fill={faint}>
            A pivot, an arc and uneven ticks: no software required.
          </text>
        </>
      );
    case "jump-arc":
      return (
        <>
          <line x1="16" y1="168" x2="344" y2="168" stroke={rule} strokeWidth="2" />
          {[
            [52, 168, "anticipation", -18],
            [110, 168, "launch", 0],
            [180, 96, "flight", 0],
            [250, 168, "land", 10],
            [306, 168, "settle", 0],
          ].map(([x, y, label, dy]) => (
            <g key={String(label)}>
              <circle cx={Number(x)} cy={Number(y) - 22} r="7" fill={accent} />
              <line
                x1={Number(x)}
                y1={Number(y) - 15}
                x2={Number(x)}
                y2={Number(y)}
                stroke={ink}
                strokeWidth="2"
              />
              <text
                x={Number(x)}
                y={186 + Number(dy) * 0.2}
                textAnchor="middle"
                fontSize="9"
                fill={ink}
              >
                {label}
              </text>
            </g>
          ))}
          <path
            d="M110 146 C 140 60, 220 60, 250 146"
            fill="none"
            stroke={faint}
            strokeDasharray="3 4"
          />
          <line
            x1="52"
            y1="150"
            x2="52"
            y2="168"
            stroke={accent}
            strokeWidth="6"
            opacity="0.6"
          />
          <line
            x1="250"
            y1="150"
            x2="250"
            y2="168"
            stroke={accent}
            strokeWidth="6"
            opacity="0.6"
          />
          <text x="18" y="26" fontSize="10" fill={ink}>
            crouch, push, float, absorb, settle
          </text>
          <text x="18" y="42" fontSize="9" fill={faint}>
            The body keeps its volume; the ground line never moves.
          </text>
        </>
      );
    case "overlap-lag":
      return (
        <>
          {[
            [50, 110],
            [110, 84],
            [170, 70],
            [230, 74],
            [290, 92],
          ].map(([x, y], index) => {
            const tail = Number(y) + 26 + index * 4;
            return (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="13" fill={accent} />
                <path
                  d={`M${Number(x) - 4} ${Number(y) + 12} q ${18 + index * 2} ${tail - Number(y)} 44 ${
                    tail - Number(y) - 8
                  }`}
                  fill="none"
                  stroke={ink}
                  strokeWidth="3"
                />
                <circle cx={Number(x) + 40} cy={tail - 8} r="4" fill={ink} />
              </g>
            );
          })}
          <text x="18" y="30" fontSize="10" fill={ink}>
            body leads, loose part follows one or two drawings later
          </text>
          <text x="18" y="46" fontSize="9" fill={faint}>
            Same time, different arrival: that delay reads as weight.
          </text>
          <text x="18" y="176" fontSize="9" fill={faint}>
            Frames 1–5, left to right.
          </text>
        </>
      );
    case "walk-cycle":
      return (
        <>
          <line x1="12" y1="162" x2="348" y2="162" stroke={rule} strokeWidth="2" />
          {[
            [50, "contact", 26],
            [130, "down", 12],
            [210, "passing", 6],
            [290, "up", 20],
          ].map(([x, label, spread]) => {
            const cx = Number(x);
            const s = Number(spread);
            return (
              <g key={String(label)}>
                <circle cx={cx} cy="86" r="9" fill={accent} />
                <line x1={cx} y1="95" x2={cx} y2="128" stroke={ink} strokeWidth="3" />
                <line
                  x1={cx}
                  y1="128"
                  x2={cx - s}
                  y2="162"
                  stroke={ink}
                  strokeWidth="3"
                />
                <line
                  x1={cx}
                  y1="128"
                  x2={cx + s}
                  y2="162"
                  stroke={ink}
                  strokeWidth="3"
                />
                <line
                  x1={cx}
                  y1="102"
                  x2={cx + (s > 14 ? 18 : 8)}
                  y2="118"
                  stroke={faint}
                  strokeWidth="2"
                />
                <text x={cx} y="182" textAnchor="middle" fontSize="9" fill={ink}>
                  {label}
                </text>
              </g>
            );
          })}
          <text x="14" y="24" fontSize="10" fill={ink}>
            one step = contact → down → passing → up
          </text>
          <text x="14" y="40" fontSize="9" fill={faint}>
            A whole cycle repeats this for the other foot.
          </text>
        </>
      );
    case "staging-values":
      return (
        <>
          <rect x="16" y="40" width="152" height="104" rx="6" fill="none" stroke={rule} />
          <rect x="192" y="40" width="152" height="104" rx="6" fill="none" stroke={rule} />
          {[
            [40, 60, 14],
            [92, 74, 10],
            [60, 104, 8],
            [120, 118, 12],
            [130, 66, 7],
            [76, 128, 6],
          ].map(([x, y, r], i) => (
            <circle key={`a-${i}`} cx={x} cy={y} r={r} fill={faint} opacity="0.75" />
          ))}
          <text x="24" y="34" fontSize="10" fill={ink}>
            too many equal shapes
          </text>
          <ellipse cx="292" cy="126" rx="46" ry="8" fill={rule} />
          <path
            d="M292 62 c 14 0 24 12 24 26 c 0 14 -10 30 -24 30 c -14 0 -24 -16 -24 -30 c 0 -14 10 -26 24 -26 z"
            fill={ink}
          />
          <circle cx="292" cy="52" r="13" fill={ink} />
          <text x="200" y="34" fontSize="10" fill={ink}>
            one silhouette, clear space
          </text>
          <text x="18" y="168" fontSize="9" fill={faint}>
            Squint at both boxes: can you name what matters in under a second?
          </text>
        </>
      );
    case "shot-sizes":
      return (
        <>
          {[
            [16, "wide"],
            [130, "medium"],
            [244, "close"],
          ].map(([x, label], index) => {
            const left = Number(x);
            const scale = 1 + index * 0.9;
            const cx = left + 54;
            const head = 118 - 22 * scale;
            return (
              <g key={String(label)}>
                <rect
                  x={left}
                  y="34"
                  width="108"
                  height="104"
                  rx="4"
                  fill="none"
                  stroke={rule}
                />
                <line
                  x1={left + 36}
                  y1="34"
                  x2={left + 36}
                  y2="138"
                  stroke={rule}
                  strokeDasharray="2 4"
                />
                <line
                  x1={left + 72}
                  y1="34"
                  x2={left + 72}
                  y2="138"
                  stroke={rule}
                  strokeDasharray="2 4"
                />
                <line
                  x1={left}
                  y1="69"
                  x2={left + 108}
                  y2="69"
                  stroke={rule}
                  strokeDasharray="2 4"
                />
                <line
                  x1={left}
                  y1="104"
                  x2={left + 108}
                  y2="104"
                  stroke={rule}
                  strokeDasharray="2 4"
                />
                <circle cx={cx} cy={head} r={8 * scale} fill={accent} />
                <line
                  x1={cx}
                  y1={head + 8 * scale}
                  x2={cx}
                  y2="132"
                  stroke={ink}
                  strokeWidth={2 * scale}
                />
                <text x={cx} y="152" textAnchor="middle" fontSize="9" fill={ink}>
                  {label}
                </text>
              </g>
            );
          })}
          <text x="16" y="24" fontSize="10" fill={ink}>
            same character, three distances
          </text>
          <text x="16" y="176" fontSize="9" fill={faint}>
            Thirds guide: put the eyes near a line, not dead centre, unless that is the joke.
          </text>
        </>
      );
    case "light-direction":
      return (
        <>
          {[
            [72, "light from left", -1],
            [180, "light from above", 0],
            [288, "backlight", 1],
          ].map(([x, label, dir]) => {
            const cx = Number(x);
            const d = Number(dir);
            return (
              <g key={String(label)}>
                <circle cx={cx} cy="86" r="34" fill={faint} opacity="0.35" />
                <path
                  d={`M${cx - 34} 86 a 34 34 0 0 1 ${68} 0 z`}
                  fill={ink}
                  opacity={d === 0 ? 0.55 : 0.25}
                />
                {d === -1 && (
                  <path
                    d={`M${cx - 28} 70 a 34 34 0 0 1 26 -18 l 6 22 z`}
                    fill={ink}
                    opacity="0.75"
                  />
                )}
                <circle cx={cx + 20 * d} cy="70" r="4" fill={ink} />
                <ellipse
                  cx={cx - 26 * d}
                  cy="128"
                  rx={22 + 8 * (d + 1)}
                  ry="5"
                  fill={rule}
                />
                <line
                  x1={cx + (d === 0 ? 0 : 40 * -d)}
                  y1="40"
                  x2={cx + (d === 0 ? 0 : 40 * -d)}
                  y2="52"
                  stroke={accent}
                  strokeWidth="3"
                />
                <text x={cx} y="152" textAnchor="middle" fontSize="9" fill={ink}>
                  {label}
                </text>
              </g>
            );
          })}
          <text x="16" y="176" fontSize="9" fill={faint}>
            Terminator, core shadow and cast shadow move together; pick one direction per scene.
          </text>
        </>
      );
    case "mouth-chart":
      return (
        <>
          {[
            ["A", 34, 34],
            ["E", 100, 34],
            ["I", 166, 34],
            ["O", 232, 34],
            ["U", 298, 34],
            ["M/B/P", 34, 118],
            ["F/V", 100, 118],
            ["rest", 166, 118],
          ].map(([label, x, y], index) => {
            const cx = Number(x) + 18;
            const cy = Number(y) + 18;
            const shapes = [
              "M4 18 q 14 -18 28 0 q -14 18 -28 0",
              "M4 16 q 14 -10 28 0 q -14 8 -28 0",
              "M6 18 q 12 -12 24 0 q -12 10 -24 0",
              "M6 16 q 12 -14 24 0 q -12 20 -24 0",
              "M8 18 q 10 -8 20 0 q -10 10 -20 0",
              "M2 18 h 32",
              "M4 18 q 14 -8 28 0 q -14 6 -28 0",
              "M6 20 q 12 -6 24 0 q -12 4 -24 0",
            ];
            return (
              <g key={String(label)} transform={`translate(${cx - 20} ${cy - 18})`}>
                <ellipse cx="18" cy="18" rx="20" ry="17" fill="none" stroke={rule} />
                <path
                  d={shapes[index] + (index === 5 ? "" : "")}
                  fill={index === 5 ? "none" : accent}
                  stroke={ink}
                  strokeWidth={index === 5 ? 2 : 1}
                  transform="translate(0 -1)"
                />
                <text x="18" y="50" textAnchor="middle" fontSize="9" fill={ink}>
                  {label}
                </text>
              </g>
            );
          })}
          <text x="248" y="140" fontSize="9" fill={faint}>
            group shapes, do not spell letters
          </text>
        </>
      );
    default:
      return null;
  }
}

export function WorkedFigure({
  id,
  caption,
}: {
  id: WorkedFigureId;
  caption: string;
}) {
  return (
    <figure className="workshop-figure worked-figure">
      <svg viewBox="0 0 360 200" role="img" aria-label={caption}>
        {frame(id)}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

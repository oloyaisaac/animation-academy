"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import type { WorkedCase } from "@/lib/worked-cases";
import { downloadText } from "@/lib/storage";
export default function WorkedCaseStudies({
  cases,
  onDraft,
}: {
  cases: WorkedCase[];
  onDraft: (c: WorkedCase, response: string) => void;
}) {
  const [responses, setResponses] = useDraftState<Record<string, string>>(
    "worked-cases:responses",
    {},
  );
  const [message, setMessage] = useState("");
  if (!cases.length) return null;
  return (
    <section
      aria-label="Complete original worked cases"
      className="content-card story-lab"
    >
      <h2>Complete original worked cases</h2>
      <p>
        Read the full artifacts, inspect the choices, then make different
        original work. Worked examples are not your submitted evidence and do
        not award completion.
      </p>
      {cases.map((c) => (
        <article key={c.id}>
          <h3>{c.title}</h3>
          <p>{c.overview}</p>
          {c.artifacts.map((a) => (
            <details key={a.title}>
              <summary>{a.title}</summary>
              <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>
                {a.body}
              </div>
            </details>
          ))}
          {c.id === "lantern-route-world" && (
            <details>
              <summary>
                Original map and three reusable location layer sets
              </summary>
              <img
                src="/examples/series/route-map.svg"
                alt="Lantern Route original world map, bridge closure and safe boat route"
                style={{ width: "100%" }}
              />
              {["workshop", "dock", "beacon"].map((name) => (
                <div key={name}>
                  <h4>{name}</h4>
                  <img
                    src={`/examples/series/${name}-preview.png`}
                    alt={`Original ${name} environment master plate`}
                    style={{ width: "100%" }}
                  />
                  <p>
                    <a href={`/examples/series/${name}-layers.ora`} download>
                      Download {name} layered source (OpenRaster)
                    </a>
                  </p>
                  {["background", "midground", "foreground"].map((layer) => (
                    <p key={layer}>
                      <a
                        href={`/examples/series/${name}-${layer}.png`}
                        download
                      >
                        Download {name} {layer} layer
                      </a>
                    </p>
                  ))}
                </div>
              ))}
              <p>
                Original procedural 960×540 plates; OpenRaster interchange, not
                native KRA. Use finite layers for a small parallax study, not a
                simulated unrestricted3D camera.
              </p>
              <h4>Actual parallax and perspective construction studies</h4>
              <img
                src="/examples/series/dock-parallax.gif"
                alt="Dock parallax test: original near reeds move faster than dock and distant landscape"
                style={{ width: "100%" }}
              />
              {["one-point", "two-point", "three-point"].map((kind) => (
                <details key={kind}>
                  <summary>{kind} projected construction</summary>
                  <img
                    src={`/examples/series/perspective-${kind}.svg`}
                    alt={`${kind} cube construction with consistent vanishing directions`}
                    style={{ width: "100%" }}
                  />
                </details>
              ))}
              <a href="/examples/series/manifest.json" download>
                Download location sizes and hashes
              </a>
            </details>
          )}
          {c.id === "mira-identity-repair-pack" && (
            <details>
              <summary>
                Actual ten-role original asset pack and authored visual QA
              </summary>
              <p>
                Portrait, full body, three expressions, three sampled poses,
                original hat prop and workshop background. This is the age-safe
                manual/procedural route, not a live AI-tool claim. All twenty
                identity variants were visually checked against the written
                construction brief by AI-assisted authored QA; this is not a
                human art-director or learner competency approval.
              </p>
              <p>
                <a
                  href="/examples/asset-pack/original-ten-role-pack.zip"
                  download
                >
                  Download original ten-role character/environment pack
                </a>
              </p>
              <p>
                <a href="/examples/asset-pack/manifest.json" download>
                  Download actual asset roles, source files, dimensions and
                  hashes
                </a>
              </p>
              <p>
                <a href="/examples/character-lab/identity-review.json" download>
                  Download twenty hash-bound authored visual observations
                </a>
              </p>
            </details>
          )}
          {c.media?.length ? (
            <details>
              <summary>
                Actual worked files and frame demonstrations: {c.title}
              </summary>
              <p>
                Open a specific artifact. Motion examples are stylised teaching
                studies, not anatomical reference or independent artistic
                approval. Videos load only when requested.
              </p>
              {c.media.map((m) => (
                <details key={m.src}>
                  <summary>{m.title}</summary>
                  <p>{m.caption}</p>
                  {m.kind === "image" ? (
                    <img
                      loading="lazy"
                      src={m.src}
                      alt={m.title}
                      style={{ width: "100%", height: "auto" }}
                    />
                  ) : m.kind === "video" ? (
                    <video
                      controls
                      playsInline
                      preload="none"
                      aria-label={m.title}
                      style={{ width: "100%" }}
                      src={m.src}
                    />
                  ) : m.kind === "audio" ? (
                    <audio
                      controls
                      preload="none"
                      aria-label={m.title}
                      src={m.src}
                    />
                  ) : null}
                  <p>
                    <a href={m.src} download>
                      Download {m.title}
                    </a>
                  </p>
                </details>
              ))}
            </details>
          ) : null}
          <p>
            <strong>Adult:</strong> {c.adult}
          </p>
          <p>
            <strong>Younger:</strong> {c.young}
          </p>
          <p>
            <strong>Shared:</strong> {c.shared}
          </p>
          <ul>
            {c.criteria.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>
            <strong>Transfer test:</strong> {c.transfer}
          </p>
          <button
            className="btn outline"
            onClick={() =>
              downloadText(
                c.id + ".json",
                JSON.stringify(c, null, 2),
                "application/json",
              )
            }
          >
            Download complete case: {c.title}
          </button>
          <label className="form-label">
            Your observed evidence and proposed revision for {c.id}
            <textarea
              maxLength={6000}
              value={responses[c.id] ?? ""}
              onChange={(e) =>
                setResponses((r) => ({ ...r, [c.id]: e.target.value }))
              }
            />
          </label>
          <button
            className="btn outline"
            onClick={() => {
              const response = responses[c.id]?.trim() ?? "";
              if (response.length < 40) {
                setMessage(
                  "Describe specific observed evidence and a proposed revision in at least 40 characters.",
                );
                return;
              }
              onDraft(c, response);
              setMessage(
                "Workspace draft save requested. This is your case analysis, not an approved screenplay or completed learner project.",
              );
            }}
          >
            Save case analysis: {c.title}
          </button>
        </article>
      ))}
      <p role="status">{message}</p>
    </section>
  );
}

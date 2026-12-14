"use client";
import {
  preparationLessons,
  preparationChecked,
  preparationProgress,
  type PreparationState,
} from "@/lib/preparation";
const sources = [
  {
    title: "Krita official downloads and hardware",
    url: "https://krita.org/en/download/",
    finding:
      "Official page: 4 GB RAM minimum, 16 GB recommended; OpenGL 3.0 / Direct3D 11; Windows 8.1+, macOS 10.15 or Linux listed. Use a security-supported OS, not an unsupported OS merely because an application lists it. The fetched page contained different release numbers in its main download and source section: verify the selected stable package before installing. Paid store editions are optional; no purchase is required for the official desktop route.",
  },
  {
    title: "Krita licence, privacy and artwork",
    url: "https://krita.org/en/about/license/",
    finding:
      "GPLv3 application; official licence says no registration required and local operation does not need internet. Commercial artwork is permitted, but third-party asset rights still need checking. Store updates/news can use internet. This does not verify any separate store or cloud-service account age terms.",
  },
  {
    title: "Blender official hardware requirements",
    url: "https://www.blender.org/download/requirements/",
    finding:
      "Windows/Linux: 4-core SSE4.2 CPU, 8 GB RAM minimum, 2 GB VRAM; current page lists OpenGL 4.3 / Vulkan 1.3 and further GPU requirements. Recommended RAM 32 GB. Current macOS: Apple Silicon and macOS 13+; Intel users need to inspect the 4.5 LTS compatibility note rather than assume the latest release works. Do not infer compatibility from RAM alone. Start with simple primitives; optional for beginner study.",
  },
  {
    title: "Blender licence and offline use",
    url: "https://www.blender.org/about/license/",
    finding:
      "Official software is free/open-source and permits commercial artwork. No registration or internet is required for the official local application; optional online add-ons have separate behaviour. Download/install still needs a delivery route. Check licences of assets, music, fonts and add-ons separately.",
  },
];
export default function PreparationCentre({
  value,
  onChange,
  onSaveEvidence,
}: {
  value?: PreparationState;
  onChange: (p: PreparationState) => void;
  onSaveEvidence: () => void;
}) {
  const p = value ?? { checked: [], notes: "", route: "paper" };
  return (
    <section
      className="preparation-centre"
      aria-label="Before you start preparation"
    >
      <div className="page-heading">
        <div>
          <div className="eyebrow">START WITH WHAT YOU HAVE</div>
          <h1>Before you start</h1>
          <p>
            A practical setup rehearsal for the adult and younger learner—not a
            shopping list or a mastery certificate.
          </p>
        </div>
      </div>
      <article className="content-card">
        <h2>Your preparation record</h2>
        <p>
          {preparationProgress(p)} / {preparationLessons.length} readiness
          checks recorded for this learner. Self-reported checks do not pass
          lessons or demonstrate animation competency.
        </p>
        <p>
          Essential now: a safe place to study, paper/pencil or an available
          compatible device, a way to retain your work and time for feedback.
          Optional later: pen tablet, external microphone, paid services,
          powerful GPU or additional monitor. No mandatory purchase.
        </p>
        <label className="form-label">
          Starting route
          <select
            value={p.route}
            onChange={(e) =>
              onChange({
                ...p,
                route: e.target.value as PreparationState["route"],
              })
            }
          >
            <option value="paper">Paper / offline first</option>
            <option value="krita">
              Small Krita drawing test (after compatibility check)
            </option>
            <option value="blender">
              Simple Blender test (after full compatibility check)
            </option>
          </select>
        </label>
        <label className="form-label">
          Setup notes, restore result and remaining unknowns
          <textarea
            maxLength={12000}
            value={p.notes}
            onChange={(e) => onChange({ ...p, notes: e.target.value })}
            placeholder="No passwords, serial numbers, school/location details or private files."
          />
        </label>
        <button className="btn outline" onClick={onSaveEvidence}>
          Save preparation evidence draft to workspace
        </button>
        <p>
          This creates or versions a Draft note, not a completed practical
          submission. Add your actual folder map, test outputs and restore
          observations in My workspace before submitting it.
        </p>
      </article>
      {preparationLessons.map((l) => (
        <article className="content-card" key={l.id}>
          <h2>{l.title}</h2>
          <p>{l.teaching}</p>
          <ol>
            {l.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <h3>Adult practice</h3>
          <p>{l.adult}</p>
          <h3>Younger practice</h3>
          <p>{l.young}</p>
          <h3>Shared rehearsal</h3>
          <p>{l.shared}</p>
          <p>
            <strong>Keep as evidence:</strong> {l.evidence}
          </p>
          <label className="check-field">
            <input
              type="checkbox"
              checked={p.checked.includes(l.id)}
              onChange={(e) =>
                onChange({
                  ...p,
                  checked: e.target.checked
                    ? [...p.checked, l.id]
                    : p.checked.filter((id) => id !== l.id),
                })
              }
            />
            {l.check}
          </label>
        </article>
      ))}
      <article className="content-card">
        <h2>Dated tool and hardware checks</h2>
        <p>
          Official pages inspected {preparationChecked}. These are source
          checks, not installation tests on your device. Local operating-system
          support, installer download availability in your region, taxes/store
          billing and institutional permissions are not verified. Do not bypass
          a regional or age restriction; use paper/offline work while an adult
          checks. No AI provider is cleared by this preparation centre.
        </p>
        {sources.map((s) => (
          <section key={s.url}>
            <h3>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.title}
              </a>
            </h3>
            <p>{s.finding}</p>
          </section>
        ))}
      </article>
    </section>
  );
}

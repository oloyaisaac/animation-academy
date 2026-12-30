"use client";
import type { Lesson } from "@/lib/curriculum";
import type { RecordData } from "@/lib/studio";
import type { DailyAttempt, DailyLearning } from "@/lib/daily-learning";
import type { LearningSystem } from "@/lib/learning-system";
import { advancedDayLesson, advancedDays } from "@/lib/advanced-days";
import { casesForStudy } from "@/lib/bespoke-daily-cases";
import { useDraftState } from "./FormDrafts";
import { BeginnerReferences } from "./BeginnerTeaching";
import { CraftRoute, LessonBooks, LessonFigures } from "./LessonExtras";
import DailyKnowledge from "./DailyKnowledge";
import DailyWorkflows from "./DailyWorkflows";
export default function AdvancedLearningDays({
  lessons,
  learner,
  records,
  daily,
  system,
  onAttempt,
  onSystem,
  onLesson,
  onTerm,
}: {
  lessons: Lesson[];
  learner: string;
  records: RecordData[];
  daily?: DailyLearning;
  system?: LearningSystem;
  onAttempt: (a: DailyAttempt) => void;
  onSystem: (s: LearningSystem) => void;
  onLesson: (day: number) => void;
  onTerm: (term: string) => void;
}) {
  const [selected, setSelected] = useDraftState("advanced:selected", "");
  const [search, setSearch] = useDraftState("advanced:search", "");
  const days = advancedDays(lessons);
  const entry = days.find((d) => d.study.id === selected);
  if (!entry)
    return (
      <section className="content-card">
        <h1>Advanced learning days</h1>
        <p>
          {days.length} existing advanced studies now have their own daily
          classroom. Original parent lesson IDs and historical study work remain
          unchanged. Each day contains five questions, five evidence exercises,
          one adult-only scenario, shared work, weekly/revision links and seven
          reflections. Plan each as a separate session; do not compress the
          entire directory into one day.
        </p>
        <label className="form-label">
          Find an advanced day
          <input value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        {days
          .filter((d) =>
            `${d.study.title} ${d.parent.title}`
              .toLowerCase()
              .includes(search.toLowerCase()),
          )
          .map(({ parent, study }) => (
            <article className="prerequisite" key={study.id}>
              <h2>{study.title}</h2>
              <p>
                Builds on {parent.title}. Output: {study.deliverable}
              </p>
              <button
                className="btn outline"
                onClick={() => setSelected(study.id)}
              >
                Open daily study: {study.title}
              </button>
            </article>
          ))}
      </section>
    );
  const { parent, study } = entry;
  const lesson = advancedDayLesson(parent, study);
  return (
    <div key={study.id}>
      <button className="text-link" onClick={() => setSelected("")}>
        All advanced learning days
      </button>
      <section className="content-card">
        <h1>{study.title}</h1>
        <p>
          Advanced study ID: {study.id} · Parent lesson: {parent.id} · Pipeline
          stage {parent.stage}. Default 120 minutes; extend or spill over rather
          than rushing practical work.
        </p>
        <button className="text-link" onClick={() => onLesson(parent.day)}>
          Review prerequisite: {parent.title}
        </button>
        <h2>Objectives and output</h2>
        <ul>
          {lesson.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
        <h2>Vocabulary to use today</h2>
        <dl>
          {lesson.terms.map((t) => (
            <div key={t.term}>
              <dt>
                <button className="text-link" onClick={() => onTerm(t.term)}>
                  {t.term} — open glossary
                </button>
              </dt>
              <dd>{t.definition}</dd>
            </div>
          ))}
        </dl>
        <h2>The accessible idea</h2>
        <p>{lesson.simple}</p>
        <h2>Technical teaching</h2>
        <p>{study.teach}</p>
        <h2>Worked demonstration</h2>
        <p>{study.example}</p>
        <h2>Your differentiated practice brief</h2>
        <p>{learner === "adult" ? study.adult : study.young}</p>
        <BeginnerReferences lessonId={study.id} />
        <LessonBooks lessonId={study.id} />
        <LessonFigures lessonId={study.id} />
        <CraftRoute lessonId={study.id} />
        <h2>Common mistake to detect</h2>
        <p>
          Do not claim that the output demonstrates the skill until you can show
          this study's actual criteria. Use a small before/after test and record
          what changed, not only an attractive final result.
        </p>
        <ul>
          {study.criteria.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        {casesForStudy(study.id).map((c) => (
          <article className="prerequisite" key={c.id}>
            <h2>Original worked case: {c.title}</h2>
            <p>{c.problem}</p>
            <p>
              <strong>Incorrect example/evidence:</strong> {c.evidence}
            </p>
            <details>
              <summary>
                Teaching walkthrough — diagnosis, repair and improved example
              </summary>
              <p>{c.diagnosis}</p>
              <ol>
                {c.repair.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <p>
                <strong>Improved:</strong> {c.improved}
              </p>
              <p>
                <strong>Check:</strong> {c.check}
              </p>
            </details>
            <p>
              This is an authored teaching example, not your submitted scenario,
              an actual learner mistake or evidence of achievement.
            </p>
          </article>
        ))}
        <h2>Connected references</h2>
        {study.sources.length ? (
          study.sources.map((s) => (
            <p key={s.id}>
              <a
                className="text-link"
                href={s.url}
                target="_blank"
                rel="noreferrer"
              >
                {s.title}
              </a>
            </p>
          ))
        ) : (
          <p>
            Use the prerequisite's linked official reading and the glossary. No
            unverified video is invented.
          </p>
        )}
        <p>
          Connections: compare your saved parent-lesson evidence, apply today's
          narrower technique, then carry only reviewed work into the existing
          experimental→reviewed→approved Studio process. No approved asset is
          silently replaced.
        </p>
      </section>
      <DailyKnowledge
        key={`knowledge:${study.id}`}
        lesson={lesson}
        lessons={lessons}
        studyId={study.id}
        saved={daily}
        onAttempt={onAttempt}
        onLesson={onLesson}
      />
      <DailyWorkflows
        key={`work:${study.id}`}
        lesson={lesson}
        unitId={`study:${study.id}`}
        order={lessons}
        learner={learner}
        records={records}
        saved={system}
        onChange={onSystem}
      />
    </div>
  );
}

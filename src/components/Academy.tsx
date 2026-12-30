"use client";
import {
  BeginnerReferences,
  BeginnerTeaching,
  BeginnerVideos,
} from "./BeginnerTeaching";
import { CraftRoute, LessonBooks, LessonFigures } from "./LessonExtras";
import StoryLab from "./StoryLab";
import WorkedCaseStudies from "./WorkedCaseStudies";
import WorkedExamples from "./WorkedExamples";
import FinishProject from "./FinishProject";
import { finishLessons, finishProjectDrafts } from "@/lib/finish-project";
import { attachSupplements } from "@/lib/curriculum/supplements";
import DesignStudies from "./DesignStudies";
import VariantLedger from "./VariantLedger";
import MotionExplorer from "./MotionExplorer";
import DialogueWorkbench from "./DialogueWorkbench";
import DeliveryWorkbench from "./DeliveryWorkbench";
import CapstoneReview from "./CapstoneReview";
import type { CapstoneGateReview } from "@/lib/capstone-review";
import type { DeliveryReview } from "@/lib/delivery-review";
import type { VariantReview } from "@/lib/image-studies";
import PromptCentre from "./PromptCentre";
import { designStudyNotes } from "@/lib/design-studies";
import { storyEvidenceNotes } from "@/lib/story-lab";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  LayoutDashboard,
  Map as MapIcon,
  CalendarDays,
  FolderOpen,
  Users,
  Clapperboard,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  Check,
  CheckCircle2,
  Clock,
  Play,
  Pause,
  Plus,
  Flame,
  Target,
  Trophy,
  Settings,
  Menu,
  X,
  Layers,
  Film,
  Image as ImageIcon,
  Mic,
  FileText,
  PanelsTopLeft,
  Sparkles,
  Lightbulb,
  ExternalLink,
  Download,
  Copy,
  MoreHorizontal,
  Flag,
  ShieldCheck,
  Library,
  LogOut,
  Sun,
  GraduationCap,
  HelpCircle,
  GripVertical,
  Save,
  History,
  Link as LinkIcon,
  Upload,
  Monitor,
  Lock,
  AlertCircle,
  Trash2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  stages as bundledStages,
  lessons as bundledLessons,
  recommendedLessons as bundledRecommendedLessons,
  schedule,
  videos,
  tools,
} from "@/lib/curriculum";
import {
  modules,
  pipeline,
  qualityChecks,
  saveRecord,
  newVersion,
  canApproveEpisode,
  validateCompletion,
  type RecordData,
  type Module,
} from "@/lib/studio";
import {
  storeFile,
  storeCloudFile,
  loadStoredFile,
  loadFile,
  downloadText,
  type StoredFile,
} from "@/lib/storage";
import World from "./World";
import LearningStatus from "./LearningStatus";
import VerifiedResources from "./VerifiedResources";
import StudyDirectory from "./StudyDirectory";
import { learningResources } from "@/lib/resources";
import Glossary from "./Glossary";
import PreparationCentre from "./PreparationCentre";
import type { PreparationState } from "@/lib/preparation";
import EvidenceReviews from "./EvidenceReviews";
import SkillProgression from "./SkillProgression";
import type { EvidenceReview } from "@/lib/learning-review";
import {
  DEFAULT_THEME,
  readThemePreference,
  applyThemePreference,
  type Theme,
} from "@/lib/theme";

import {
  eligibleEvidence,
  captureEvidence,
  type PracticeEvidence,
} from "@/lib/learning-evidence";

import type { Catalog } from "@/lib/curriculum/catalog";
import type { Lesson } from "@/lib/curriculum";
import DailyKnowledge from "./DailyKnowledge";
import type { DailyLearning } from "@/lib/daily-learning";
import DailyWorkflows from "./DailyWorkflows";
import AdvancedLearningDays from "./AdvancedLearningDays";
import OptionalAssistant from "./OptionalAssistant";
import { TestMyBrain, MistakeLibrary } from "./LearningPracticeHub";
import type { LearningSystem } from "@/lib/learning-system";
import type { BrainState } from "@/lib/brain";
import { FormDraftProvider, useDraftState } from "./FormDrafts";
import { validateFormDrafts, type FormDrafts } from "@/lib/form-drafts";
type Progress = {
  formDrafts?: FormDrafts;
  learningSystem?: LearningSystem;
  brain?: BrainState;
  dailyLearning?: DailyLearning;
  resourceBookmarks?: string[];
  glossaryBookmarks?: string[];
  preparation?: PreparationState;
  evidenceReviews?: EvidenceReview[];
  practiceEvidence?: Record<string, PracticeEvidence>;
  completed: string[];
  minutes: number;
  answers: Record<string, string>;
  reflections: Record<string, string>;
  dates: string[];
};
type State = {
  records: RecordData[];
  profiles: Record<string, Progress>;
  learner: string;
  theme: Theme;
};
const emptyProgress = (): Progress => ({
  completed: [],
  minutes: 0,
  answers: {},
  reflections: {},
  dates: [],
});
const initial: State = {
  records: [],
  profiles: { adult: emptyProgress(), young: emptyProgress() },
  learner: "adult",
  theme: DEFAULT_THEME,
};
const iconMap: Record<string, LucideIcon> = {
  Dashboard: LayoutDashboard,
  "Before you start": HelpCircle,
  "Learning roadmap": MapIcon,
  "Daily lessons": CalendarDays,
  "Resource library": Library,
  "My workspace": FolderOpen,
  "Shared workspace": Users,
  Assessments: CheckCircle2,
  "My progress": Target,
  "Test My Brain": Lightbulb,
  "Advanced learning days": BookOpen,
  "Mistake library": BookOpen,
  "Optional assistant": Sparkles,
  Glossary: BookOpen,
  "Research & tools": Lightbulb,
  Settings: Settings,
  projects: FolderOpen,
  series: Film,
  characters: Users,
  references: ImageIcon,
  episodes: FileText,
  storyboards: PanelsTopLeft,
  prompts: Sparkles,
  media: Film,
  scenes: Layers,
  audio: Mic,
  assembly: Clapperboard,
  tasks: CheckCircle2,
  publishing: ArrowUpRight,
  "Studio dashboard": LayoutDashboard,
  "Quality control": ShieldCheck,
};
const academyNav = [
  "Dashboard",
  "Before you start",
  "Learning roadmap",
  "Daily lessons",
  "Advanced learning days",
  "Resource library",
  "My workspace",
  "Shared workspace",
  "Assessments",
  "My progress",
  "Test My Brain",
  "Mistake library",
  "Optional assistant",
];
const studioNav = [
  "Studio dashboard",
  ...modules.slice(0, 12).map((m) => m.id),
  "Quality control",
  "publishing",
];
const bundledWorkspaceModule: Module = {
  id: "workspace",
  title: "My workspace",
  singular: "learning project",
  description:
    "A place for your ideas, experiments and small creative breakthroughs.",
  fields: [
    {
      key: "stage",
      label: "Learning stage",
      type: "select",
      options: bundledStages.map((s) => `${s.id}. ${s.title}`),
    },
    {
      key: "lesson",
      label: "Lesson",
      type: "select",
      options: bundledLessons.map((l) => `Day ${l.day}: ${l.title}`),
    },
    {
      key: "category",
      label: "Category",
      type: "select",
      options: [
        "Character design",
        "Script",
        "Storyboard",
        "Prompt",
        "Animation experiment",
        "Notes",
      ],
    },
    { key: "notes", label: "Script, prompt or notes", type: "textarea" },
    { key: "reflection", label: "Reflection", type: "textarea" },
    {
      key: "feedback",
      label: "Review feedback (local preview only)",
      type: "textarea",
    },
    { key: "file", label: "Attach your work (up to 40 MB)", type: "file" },
  ],
};
function Icon({
  name,
  ...props
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const I = iconMap[name] || BookOpen;
  return <I size={18} {...props} />;
}
function Tag({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: string;
}) {
  return <span className={`tag ${tone}`}>{children}</span>;
}
function Empty({
  icon: Icon = FolderOpen,
  title,
  text,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="empty">
      <span className="empty-icon">
        <Icon size={29} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  );
}
function FilePreview({ file }: { file: StoredFile }) {
  const [url, setUrl] = useState("");
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    let live = true;
    let objectUrl = "";
    loadStoredFile(file)
      .then((blob) => {
        if (!live) return;
        if (blob) {
          objectUrl = URL.createObjectURL(blob);
          setUrl(objectUrl);
        } else setMissing(true);
      })
      .catch(() => setMissing(true));
    return () => {
      live = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [file.id]);
  return (
    <div className="file-preview">
      {url && file.type.startsWith("image/") ? (
        <img src={url} alt={file.name} />
      ) : url && file.type.startsWith("video/") ? (
        <video controls preload="metadata" src={url} />
      ) : url && file.type.startsWith("audio/") ? (
        <audio controls preload="metadata" src={url} />
      ) : (
        <div className="file-placeholder">
          <FileText size={30} />
        </div>
      )}
      <div>
        <span>{file.name}</span>
        {url && (
          <a
            href={url}
            download={file.name}
            className="icon-btn"
            aria-label={`Download ${file.name}`}
          >
            <Download size={17} />
          </a>
        )}
      </div>
      {missing && (
        <p className="error">
          File unavailable in this browser. Restore from your original backup.
        </p>
      )}
    </div>
  );
}
export default function Academy({
  cloud,
  curriculum,
}: {
  curriculum?: Catalog;
  cloud?: {
    initialState: State;
    onChange: (state: State) => void;
    names: Record<string, string>;
  };
} = {}) {
  const lessons = curriculum?.lessons || bundledLessons.map(attachSupplements);
  const stages = curriculum?.stages || bundledStages;
  const recommendedLessons = curriculum
    ? curriculum.order.map((id) => lessons.find((l) => l.id === id)!)
    : bundledRecommendedLessons.map(attachSupplements);
  const workspaceModule: Module = {
    ...bundledWorkspaceModule,
    fields: bundledWorkspaceModule.fields.map((f) =>
      f.key === "stage"
        ? { ...f, options: stages.map((s) => `${s.id}. ${s.title}`) }
        : f.key === "lesson"
          ? { ...f, options: lessons.map((l) => `Day ${l.day}: ${l.title}`) }
          : f,
    ),
  };
  const [state, setState] = useState<State>(cloud?.initialState || initial);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState("Dashboard");
  const [mode, setMode] = useState<"academy" | "studio">("academy");
  const [day, setDay] = useState(curriculum?.lessons[0]?.day || 1);
  const [search, setSearch] = useState("");
  const [mobile, setMobile] = useState(false);
  const [modal, setModal] = useState<{
    module: Module;
    record?: RecordData;
  } | null>(null);
  const [detail, setDetail] = useState<RecordData | null>(null);
  const [toast, setToast] = useState("");
  const [draftWarning, setDraftWarning] = useState("");
  useEffect(() => {
    const warn = (e: Event) =>
      setDraftWarning((e as CustomEvent<string>).detail);
    window.addEventListener("academy-draft-warning", warn);
    return () => window.removeEventListener("academy-draft-warning", warn);
  }, []);
  const [filter, setFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All projects");
  const [boardView, setBoardView] = useState("Board");
  const [running, setRunning] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const notify = useCallback((text: string) => {
    setToast(text);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 5000);
  }, []);
  useEffect(() => {
    if (cloud) {
      setReady(true);
      return;
    }
    try {
      const raw = localStorage.getItem("animation-academy-v1");
      if (raw) {
        const s = JSON.parse(raw);
        if (s.profiles?.adult && s.profiles?.young && Array.isArray(s.records))
          setState({ ...s, theme: readThemePreference() });
      }
    } catch {
      notify(
        "Saved browser data could not be read. Your original files are unaffected.",
      );
    }
    setState((s) => ({ ...s, theme: readThemePreference() }));
    setReady(true);
  }, [notify]);
  useEffect(() => {
    if (ready && cloud) cloud.onChange(state);
    if (ready && !cloud) {
      try {
        localStorage.setItem("animation-academy-v1", JSON.stringify(state));
      } catch {
        notify("Browser storage is full. Export a backup before continuing.");
      }
    }
    if (ready) applyThemePreference(state.theme);
  }, [state, ready, notify]);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSessionSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);
  useEffect(() => {
    if (!modal && !detail) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(null);
        setDetail(null);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [modal, detail]);
  const learner = state.learner;
  const progress = state.profiles[learner];
  const next =
    recommendedLessons.find((l) => !progress.completed.includes(l.id)) ||
    lessons[lessons.length - 1];
  const lesson = lessons.find((l) => l.day === day) || lessons[0];
  const stage = stages.find((s) => s.id === lesson.stage)!;
  const sequenceIndex = recommendedLessons.findIndex((l) => l.id === lesson.id);
  const evidenceOptions = eligibleEvidence(
    state.records,
    learner,
    `Day ${lesson.day}: ${lesson.title}`,
  );
  const pct = Math.round((progress.completed.length / lessons.length) * 100);
  const studio = mode === "studio";
  function nav(v: string) {
    setView(v);
    setSearch("");
    setFilter("All");
    setMobile(false);
    setDetail(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function openLesson(n: number) {
    setDay(n);
    nav("Lesson");
  }
  function updateProgress(fn: (p: Progress) => Progress) {
    setState((s) => ({
      ...s,
      profiles: { ...s.profiles, [s.learner]: fn(s.profiles[s.learner]) },
    }));
  }
  function saveSession() {
    const min = Math.floor(sessionSeconds / 60);
    if (min < 1) {
      notify("Study for at least one minute before logging your session.");
      return;
    }
    updateProgress((p) => ({
      ...p,
      minutes: p.minutes + min,
      dates: Array.from(
        new Set([...p.dates, new Date().toISOString().slice(0, 10)]),
      ),
    }));
    setRunning(false);
    setSessionSeconds(0);
    notify(
      cloud
        ? "Study time queued for cloud saving."
        : `${min} actual study minutes saved.`,
    );
  }
  function putRecord(record: RecordData) {
    setState((s) => ({
      ...s,
      records: [...s.records.filter((r) => r.id !== record.id), record],
    }));
  }
  const isWorkspace = view === "My workspace" || view === "Shared workspace";
  const currentModule = isWorkspace
    ? { ...workspaceModule, title: view }
    : modules.find((m) => m.id === view);
  const visibleRecords = state.records
    .filter(
      (r) =>
        r.kind === (isWorkspace ? "workspace" : view) &&
        (!isWorkspace ||
          (view === "Shared workspace"
            ? r.owner === "shared"
            : r.owner === learner)),
    )
    .filter(
      (r) =>
        (filter === "All" || r.status === filter) &&
        (projectFilter === "All projects" || r.project === projectFilter) &&
        JSON.stringify(r).toLowerCase().includes(search.toLowerCase()),
    );
  const projectName = (id: unknown) =>
    state.records.find((r) => r.id === id)?.title || "Not linked";
  function headerTitle() {
    if (currentModule) return currentModule.title;
    if (view === "Lesson") return "Daily lessons";
    return view;
  }
  const tasks = state.records.filter((r) => r.kind === "tasks");
  const episodes = state.records.filter((r) => r.kind === "episodes");
  return (
    <FormDraftProvider
      drafts={progress.formDrafts ?? {}}
      update={(key, change, fallback) =>
        setState((current) => {
          const previous = current.profiles[learner].formDrafts ?? {};
          const value =
            typeof change === "function"
              ? change(Object.hasOwn(previous, key) ? previous[key] : fallback)
              : change;
          const formDrafts = { ...previous };
          if (value === undefined) delete formDrafts[key];
          else formDrafts[key] = value;
          try {
            validateFormDrafts(formDrafts);
          } catch (e) {
            setTimeout(() => setDraftWarning((e as Error).message), 0);
            return current;
          }
          return {
            ...current,
            profiles: {
              ...current.profiles,
              [learner]: { ...current.profiles[learner], formDrafts },
            },
          };
        })
      }
    >
      <div className="app-shell">
        {draftWarning && (
          <div role="alert" className="import-review error">
            {draftWarning}
            <button onClick={() => setDraftWarning("")}>
              Dismiss draft warning
            </button>
          </div>
        )}
        {mobile && (
          <button
            className="sidebar-scrim"
            aria-label="Close navigation"
            onClick={() => setMobile(false)}
          />
        )}
        <aside className={`sidebar ${mobile ? "open" : ""}`}>
          <button
            className="brand"
            onClick={() => nav(studio ? "Studio dashboard" : "Dashboard")}
          >
            <span className="brand-mark">
              <Clapperboard size={23} />
            </span>
            <span>
              animation<span className="brand-sub">A C A D E M Y</span>
            </span>
          </button>
          <div className="mode-switch">
            <button
              className={!studio ? "active" : ""}
              onClick={() => {
                setMode("academy");
                nav("Dashboard");
              }}
            >
              <GraduationCap size={16} /> Academy
            </button>
            <button
              className={studio ? "active" : ""}
              onClick={() => {
                setMode("studio");
                nav("Studio dashboard");
              }}
            >
              <Clapperboard size={15} /> Studio <span className="new-dot" />
            </button>
          </div>
          <div className="nav-label">
            {studio ? "YOUR PRODUCTION SPACE" : "YOUR LEARNING SPACE"}
          </div>
          <nav aria-label={studio ? "Production Studio" : "Learning Academy"}>
            {(studio ? studioNav : academyNav).map((v) => (
              <button
                key={v}
                className={`nav-item ${view === v || (view === "Lesson" && v === "Daily lessons") ? "active" : ""}`}
                onClick={() => nav(v)}
              >
                <Icon name={v} />
                <span>{modules.find((m) => m.id === v)?.title || v}</span>
                {v === "Daily lessons" && (
                  <span className="nav-pill">{next.day}</span>
                )}
                {v === "Studio dashboard" && (
                  <span className="nav-pill">NEW</span>
                )}
              </button>
            ))}
          </nav>
          {!studio && (
            <>
              <div className="nav-divider" />
              <div className="nav-label">EXPLORE & GROW</div>
              <nav>
                {["Glossary", "Research & tools"].map((v) => (
                  <button
                    key={v}
                    className={`nav-item ${view === v ? "active" : ""}`}
                    onClick={() => nav(v)}
                  >
                    <Icon name={v} />
                    {v}
                  </button>
                ))}
              </nav>
            </>
          )}
          <div className="sidebar-bottom">
            {!studio && (
              <div className="journey-note">
                <span className="note-spark">
                  <Sparkles size={20} />
                </span>
                <h4>Small steps. Big stories.</h4>
                <p>
                  Every great animator started
                  <br />
                  with their very first frame.
                </p>
                <button onClick={() => openLesson(next.day)}>
                  Make today count <ArrowRight size={14} />
                </button>
              </div>
            )}
            <button
              className={`nav-item ${view === "Settings" ? "active" : ""}`}
              onClick={() => nav("Settings")}
            >
              <Settings size={18} /> Settings
            </button>
            <button className="profile" onClick={() => nav("Settings")}>
              <span className={`avatar ${learner === "young" ? "young" : ""}`}>
                {learner === "adult" ? "A" : "Y"}
              </span>
              <span>
                <b>
                  {cloud?.names[learner] ||
                    (learner === "adult" ? "Adult learner" : "Young creator")}
                </b>
                <small>
                  {learner === "adult"
                    ? "Creative director track"
                    : "Explorer track"}
                </small>
              </span>
              <ChevronDown size={15} />
            </button>
          </div>
        </aside>
        <div className="main-shell">
          <header className="topbar">
            <div className="breadcrumb">
              <button
                className="icon-btn mobile-menu"
                aria-label="Open navigation"
                onClick={() => setMobile(true)}
              >
                <Menu size={21} />
              </button>
              <span>{studio ? "Production Studio" : "My academy"}</span>
              <ChevronRight size={13} />
              <b>{headerTitle()}</b>
            </div>
            <div className="top-actions">
              <button className="preview-badge" onClick={() => nav("Settings")}>
                <span /> {cloud ? "Cloud workspace" : "Local preview"}
              </button>
              <button
                className="icon-btn search-top"
                aria-label="Search library"
                onClick={() => nav("Resource library")}
              >
                <Search size={19} />
              </button>
              <div className="notification-wrap">
                <button
                  className="icon-btn"
                  aria-label="Notifications"
                  onClick={() => setNotifications(!notifications)}
                >
                  <Bell size={19} />
                </button>
                {notifications && (
                  <div className="notification-panel">
                    <h4>Your creative space</h4>
                    <p>No new notifications.</p>
                    <small>
                      {cloud
                        ? "Your work is saved to your authenticated account when the cloud indicator confirms it."
                        : "Your work is saved in this browser only. Cloud setup is pending."}
                    </small>
                  </div>
                )}
              </div>
              <span className="top-separator" />
              <span
                className={`avatar small ${learner === "young" ? "young" : ""}`}
              >
                {learner === "adult" ? "A" : "Y"}
              </span>
            </div>
          </header>
          <main id="main-content">
            {view === "Before you start" && (
              <PreparationCentre
                value={progress.preparation}
                onChange={(preparation) =>
                  updateProgress((p) => ({ ...p, preparation }))
                }
                onSaveEvidence={() => {
                  const existing = state.records.find(
                    (r) =>
                      r.kind === "workspace" &&
                      r.preparationRecord === true &&
                      r.owner === learner &&
                      r.status === "Draft",
                  );
                  putRecord(
                    saveRecord(existing, {
                      kind: "workspace",
                      title: "Before-you-start preparation evidence",
                      preparationRecord: true,
                      owner: learner,
                      status: "Draft",
                      notes: JSON.stringify(
                        {
                          readiness: progress.preparation ?? {
                            checked: [],
                            notes: "",
                            route: "paper",
                          },
                          notice:
                            "Self-reported preparation only. Add actual test outputs and restore observations before submitting.",
                        },
                        null,
                        2,
                      ),
                    }),
                  );
                  notify(
                    cloud
                      ? "Preparation draft queued. Check cloud save status."
                      : "Preparation evidence draft saved in My workspace.",
                  );
                }}
              />
            )}
            {view === "Advanced learning days" && (
              <AdvancedLearningDays
                key={learner}
                lessons={recommendedLessons}
                learner={learner}
                records={state.records}
                daily={progress.dailyLearning}
                system={progress.learningSystem}
                onLesson={openLesson}
                onTerm={(term) => {
                  setView("Glossary");
                  setSearch(term);
                }}
                onAttempt={(attempt) =>
                  setState((current) => ({
                    ...current,
                    profiles: {
                      ...current.profiles,
                      [learner]: {
                        ...current.profiles[learner],
                        dailyLearning: {
                          version: 1,
                          attempts: [
                            ...(current.profiles[learner].dailyLearning
                              ?.attempts ?? []),
                            attempt,
                          ],
                        },
                      },
                    },
                  }))
                }
                onSystem={(learningSystem) =>
                  setState((current) => ({
                    ...current,
                    profiles: {
                      ...current.profiles,
                      [learner]: {
                        ...current.profiles[learner],
                        learningSystem,
                      },
                    },
                  }))
                }
              />
            )}
            {view === "Optional assistant" && (
              <OptionalAssistant
                key={learner}
                learner={learner}
                lessons={recommendedLessons}
              />
            )}
            {view === "Test My Brain" && (
              <TestMyBrain
                learner={learner}
                key={learner}
                lessons={recommendedLessons}
                progress={progress}
                onStudy={(id) => {
                  setState((s) => ({
                    ...s,
                    profiles: {
                      ...s.profiles,
                      [learner]: {
                        ...s.profiles[learner],
                        formDrafts: {
                          ...s.profiles[learner].formDrafts,
                          "/advanced:selected": id,
                        },
                      },
                    },
                  }));
                  setView("Advanced learning days");
                }}
                onLesson={openLesson}
                onChange={(brain) =>
                  setState((s) => ({
                    ...s,
                    profiles: {
                      ...s.profiles,
                      [learner]: { ...s.profiles[learner], brain },
                    },
                  }))
                }
              />
            )}
            {view === "Mistake library" && (
              <MistakeLibrary
                key={learner}
                lessons={recommendedLessons}
                saved={progress.learningSystem}
                onLesson={openLesson}
                onChange={(learningSystem) =>
                  setState((s) => ({
                    ...s,
                    profiles: {
                      ...s.profiles,
                      [learner]: { ...s.profiles[learner], learningSystem },
                    },
                  }))
                }
              />
            )}
            {view === "Dashboard" && (
              <>
                <div className="page-heading">
                  <div>
                    <div className="eyebrow">
                      YOUR NEXT GREAT STORY STARTS HERE
                    </div>
                    <h1>
                      A little progress. A world of possibilities
                      <span className="orange">.</span>
                    </h1>
                    <p>
                      Welcome back,{" "}
                      {learner === "adult" ? "Creator" : "Explorer"}{" "}
                      <span aria-hidden="true">✦</span> Let’s bring your
                      imagination to life.
                    </p>
                  </div>
                  <div className="date-label">
                    <CalendarDays size={15} />
                    {new Date().toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
                <div className="dashboard-grid">
                  <div className="dashboard-main">
                    <section className="hero-card">
                      <div className="hero-content">
                        <span className="hero-kicker">
                          <span /> YOUR CREATIVE JOURNEY
                        </span>
                        <h2>
                          From a spark of an idea
                          <br />
                          to a world of your own.
                        </h2>
                        <p>
                          You don’t need to be an artist to start.
                          <br />
                          Just curious, creative, and ready to try.
                        </p>
                        <button
                          className="btn primary"
                          onClick={() => openLesson(next.day)}
                        >
                          {progress.completed.length
                            ? "Continue learning"
                            : "Start your first lesson"}
                          <ArrowRight size={17} />
                        </button>
                        <div className="hero-foot">
                          <span className="tiny-avatars">
                            <i>A</i>
                            <i>Y</i>
                          </span>
                          <span>Two learners. One creative adventure.</span>
                        </div>
                      </div>
                      <World />
                    </section>
                    <section className="stats-row">
                      {[
                        {
                          icon: BookOpen,
                          title: "Lessons completed",
                          value: String(progress.completed.length).padStart(
                            2,
                            "0",
                          ),
                          sub: `of ${lessons.length} available lessons`,
                          tone: "peach",
                        },
                        {
                          icon: Clock,
                          title: "Learning time",
                          value: `${Math.floor(progress.minutes / 60)}h ${progress.minutes % 60}m`,
                          sub: "Your actual logged time",
                          tone: "green",
                        },
                        {
                          icon: Flame,
                          title: "Active days",
                          value: String(progress.dates.length).padStart(2, "0"),
                          sub: "A little practice adds up",
                          tone: "lavender",
                        },
                      ].map((s) => (
                        <div className="stat-card" key={s.title}>
                          <span className={`stat-icon ${s.tone}`}>
                            <s.icon size={20} />
                          </span>
                          <div>
                            <small>{s.title}</small>
                            <strong>{s.value}</strong>
                            <span>{s.sub}</span>
                          </div>
                        </div>
                      ))}
                    </section>
                    <section className="section-block">
                      <div className="section-heading">
                        <h2>
                          Today’s learning adventure{" "}
                          <span className="soft-label">
                            DAY {next.day.toString().padStart(2, "0")}
                          </span>
                        </h2>
                        <button
                          className="text-link"
                          onClick={() => nav("Daily lessons")}
                        >
                          All lessons <ArrowRight size={15} />
                        </button>
                      </div>
                      <div className="today-card">
                        <div className="lesson-art">
                          <div className="ball-arc">
                            <span />
                            <span />
                            <span />
                            <span />
                            <i />
                          </div>
                          <span className="art-floor" />
                          <div className="art-caption">
                            a little movement,
                            <br />a little magic.
                          </div>
                        </div>
                        <div className="today-content">
                          <div className="inline-meta">
                            <span className="orange-label">
                              STAGE {String(next.stage).padStart(2, "0")} · THE
                              FOUNDATIONS
                            </span>
                            <span>
                              <Clock size={13} /> 2 hours
                            </span>
                          </div>
                          <h3>{next.title}</h3>
                          <p>
                            {next.simple.split(". ").slice(0, 2).join(". ")}.
                          </p>
                          <div className="lesson-tags">
                            <span>
                              <BookOpen size={13} /> Learn
                            </span>
                            <span>
                              <Play size={13} /> Explore
                            </span>
                            <span>
                              <Sparkles size={13} /> Create
                            </span>
                          </div>
                          <button
                            className="btn primary"
                            onClick={() => openLesson(next.day)}
                          >
                            Let’s get started <ArrowRight size={16} />
                          </button>
                        </div>
                      </div>
                    </section>
                    <section className="section-block">
                      <div className="section-heading">
                        <h2>Your learning roadmap</h2>
                        <button
                          className="text-link"
                          onClick={() => nav("Learning roadmap")}
                        >
                          View all 12 stages <ArrowRight size={15} />
                        </button>
                      </div>
                      <div className="stage-preview-grid">
                        {stages.slice(0, 3).map((s) => (
                          <button
                            className="stage-mini"
                            key={s.id}
                            onClick={() => {
                              setFilter(String(s.id));
                              setView("Learning roadmap");
                            }}
                          >
                            <div className={`stage-visual visual-${s.id}`}>
                              <Icon
                                name={
                                  s.id === 1
                                    ? "prompts"
                                    : s.id === 2
                                      ? "scenes"
                                      : "episodes"
                                }
                                size={33}
                              />
                              <span className="visual-shape" />
                            </div>
                            <span className="stage-mini-number">
                              STAGE {String(s.id).padStart(2, "0")}
                            </span>
                            <h3>{s.title}</h3>
                            <div>
                              <span>
                                {lessons.filter((l) => l.stage === s.id).length}{" "}
                                available lessons
                              </span>
                              <ArrowUpRight size={15} />
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  </div>
                  <aside className="dashboard-side">
                    <section className="progress-card">
                      <div className="section-heading">
                        <h3>Your creative journey</h3>
                        <Sparkles size={17} />
                      </div>
                      <div
                        className="progress-ring"
                        style={
                          {
                            "--progress": `${pct * 3.6}deg`,
                          } as React.CSSProperties
                        }
                      >
                        <div>
                          <strong>
                            {pct}
                            <span>%</span>
                          </strong>
                          <small>of available lessons</small>
                        </div>
                      </div>
                      <h4>
                        {progress.completed.length
                          ? "Keep your story moving"
                          : "Every journey begins here"}
                      </h4>
                      <p>
                        {progress.completed.length
                          ? "Look at what you’re building, one lesson at a time."
                          : "Your first frame is waiting. Let’s make something wonderful."}
                      </p>
                      <div className="progress-card-footer">
                        <span>Current stage</span>
                        <b>{String(next.stage).padStart(2, "0")} / 12</b>
                      </div>
                      <div className="thin-progress">
                        <span style={{ width: `${pct}%` }} />
                      </div>
                      <span className="current-stage-name">
                        {stages.find((s) => s.id === next.stage)?.title}
                      </span>
                    </section>
                    <section className="together-card">
                      <div className="together-icon">
                        <Users size={22} />
                        <span>✦</span>
                      </div>
                      <span className="eyebrow">BETTER, TOGETHER</span>
                      <h3>
                        Two perspectives.
                        <br />
                        Endless possibilities.
                      </h3>
                      <p>
                        Share ideas, try things out, and create a little magic
                        together.
                      </p>
                      <button
                        className="text-link"
                        onClick={() => nav("Shared workspace")}
                      >
                        Open shared workspace <ArrowUpRight size={15} />
                      </button>
                    </section>
                    <section className="studio-callout">
                      <div>
                        <span className="studio-icon">
                          <Clapperboard size={22} />
                        </span>
                        <Tag tone="peach">YOUR NEXT CHAPTER</Tag>
                      </div>
                      <h3>
                        Ideas deserve
                        <br />a production home.
                      </h3>
                      <p>
                        Characters, scripts, scenes and episodes. Your own
                        studio, all in one place.
                      </p>
                      <button
                        className="btn outline"
                        onClick={() => {
                          setMode("studio");
                          nav("Studio dashboard");
                        }}
                      >
                        Explore Production Studio <ArrowUpRight size={15} />
                      </button>
                    </section>
                  </aside>
                </div>
                <div className="bottom-quote">
                  <Sparkles size={15} />
                  <span>“The secret of getting ahead is getting started.”</span>
                  <span className="quote-line" /> Make something only you can
                  imagine.
                </div>
              </>
            )}
            {(view === "Learning roadmap" || view === "Daily lessons") && (
              <>
                <PageHeading
                  eyebrow="A PATH FROM FIRST FRAME TO FIRST FILM"
                  title={
                    view === "Learning roadmap"
                      ? "Your creative learning roadmap"
                      : "One day. One new possibility."
                  }
                  description="Twelve progressive stages. Learn together, with a little room to grow in your own direction."
                />
                <div className="notice">
                  <BookOpen size={18} />
                  <span>
                    <b>
                      {lessons.length}{" "}
                      {curriculum ? "database-published" : "authored"} lessons
                      are available
                      {!curriculum
                        ? " (24 introductions and 6 foundation workshops)"
                        : ""}
                      .
                    </b>{" "}
                    This is an initial teaching sequence, not the complete
                    master curriculum. Expanded lessons and resource research
                    are still in progress.
                  </span>
                </div>
                <div className="filter-row">
                  <div className="tabs">
                    <button
                      className={filter === "All" ? "active" : ""}
                      onClick={() => setFilter("All")}
                    >
                      All stages
                    </button>
                    <button
                      className={filter === "incomplete" ? "active" : ""}
                      onClick={() => setFilter("incomplete")}
                    >
                      To explore
                    </button>
                    <button
                      className={filter === "complete" ? "active" : ""}
                      onClick={() => setFilter("complete")}
                    >
                      Completed
                    </button>
                  </div>
                  <SearchBox
                    value={search}
                    onChange={setSearch}
                    placeholder="Find a lesson…"
                  />
                </div>
                <div className="roadmap-list">
                  {stages
                    .filter(
                      (s) =>
                        filter === "All" ||
                        filter === "incomplete" ||
                        filter === "complete" ||
                        filter === String(s.id),
                    )
                    .map((s) => {
                      const ls = lessons.filter(
                        (l) =>
                          l.stage === s.id &&
                          l.title
                            .toLowerCase()
                            .includes(search.toLowerCase()) &&
                          (filter !== "complete" ||
                            progress.completed.includes(l.id)) &&
                          (filter !== "incomplete" ||
                            !progress.completed.includes(l.id)),
                      );
                      return (
                        ls.length > 0 && (
                          <section className="roadmap-stage" key={s.id}>
                            <div className="stage-num">
                              {String(s.id).padStart(2, "0")}
                            </div>
                            <div className="stage-body">
                              <span className="eyebrow">{s.short}</span>
                              <h2>{s.title}</h2>
                              <p>{s.description}</p>
                              <div className="stage-topics">{s.topics}</div>
                              <div className="roadmap-lessons">
                                {ls.map((l) => (
                                  <button
                                    key={l.id}
                                    onClick={() => openLesson(l.day)}
                                  >
                                    <span
                                      className={`lesson-status ${progress.completed.includes(l.id) ? "done" : ""}`}
                                    >
                                      {progress.completed.includes(l.id) ? (
                                        <Check size={16} />
                                      ) : (
                                        <Play size={14} />
                                      )}
                                    </span>
                                    <span>
                                      <small>
                                        DAY {String(l.day).padStart(2, "0")}
                                      </small>
                                      <b>{l.title}</b>
                                    </span>
                                    <span className="lesson-duration">
                                      120 min
                                    </span>
                                    <ChevronRight size={17} />
                                  </button>
                                ))}
                              </div>
                              <div className="stage-project">
                                <Flag size={15} />
                                <span>Stage project: {s.project}</span>
                              </div>
                            </div>
                          </section>
                        )
                      );
                    })}
                </div>
              </>
            )}
            {view === "Lesson" && (
              <>
                <div className="lesson-breadcrumb">
                  <button
                    className="text-link"
                    onClick={() => nav("Daily lessons")}
                  >
                    <ArrowLeft size={15} /> All lessons
                  </button>
                  <span>
                    STAGE {String(lesson.stage).padStart(2, "0")} / DAY{" "}
                    {String(day).padStart(2, "0")}
                  </span>
                </div>
                <PageHeading
                  eyebrow={stage.title.toUpperCase()}
                  title={lesson.title}
                  description="A focused two-hour creative session. Read, make, reflect, and save."
                />
                <div className="lesson-page-grid">
                  <div>
                    <section className="content-card">
                      <div className="lesson-topline">
                        <Tag tone="green">
                          {learner === "adult"
                            ? "Creative director track"
                            : "Explorer track"}
                        </Tag>
                        <span>
                          <Clock size={14} /> 120 minutes
                        </span>
                      </div>
                      <h2>What you’ll take away</h2>
                      <ul className="check-list">
                        {lesson.objectives.map((o) => (
                          <li key={o}>
                            <CheckCircle2 size={16} />
                            {o}
                          </li>
                        ))}
                      </ul>
                      <div className="prerequisite">
                        <b>Before you start</b>
                        <p>{lesson.prerequisites}</p>
                        {curriculum && (
                          <>
                            <p>
                              Published revision{" "}
                              {curriculum.versions[lesson.id]} · Stable lesson
                              ID: {lesson.id}
                            </p>
                            {curriculum.prerequisites[lesson.id]?.map((id) => (
                              <button
                                className="text-link"
                                key={id}
                                onClick={() =>
                                  openLesson(
                                    lessons.find((l) => l.id === id)!.day,
                                  )
                                }
                              >
                                Prerequisite:{" "}
                                {lessons.find((l) => l.id === id)!.title}
                              </button>
                            ))}
                          </>
                        )}
                      </div>
                      <StoryLab
                        studies={
                          lesson.supplements?.studies.filter(
                            (s) => s.task === 6,
                          ) ?? []
                        }
                        onTerm={(term) => {
                          setView("Glossary");
                          setSearch(term);
                        }}
                        lessonId={lesson.id}
                        onDraft={(study, episode, response) => {
                          const kind = episode ? "episodes" : "workspace";
                          const existing = state.records.find(
                            (r) =>
                              r.kind === kind &&
                              r.owner === learner &&
                              r.storyStudy === study.id &&
                              r.status === "Draft",
                          );
                          putRecord(
                            saveRecord(existing, {
                              kind,
                              title: episode
                                ? "Original pilot — screenplay draft"
                                : `Story study: ${study.title}`,
                              owner: learner,
                              status: "Draft",
                              storyStudy: study.id,
                              ...(response
                                ? { studyAssessment: response }
                                : {}),
                              lessonId: lesson.id,
                              lesson: `Day ${lesson.day}: ${lesson.title}`,
                              ...(episode
                                ? {
                                    script:
                                      existing?.script ??
                                      "TITLE: [Your original pilot]\n\nEXT. [LOCATION] – [TIME]\n[Write visible opening action, escalating attempts, a decisive choice and a complete ending.]",
                                    concept: existing?.concept ?? "",
                                    notes: storyEvidenceNotes(study),
                                  }
                                : {
                                    notes:
                                      existing?.notes ??
                                      storyEvidenceNotes(study),
                                  }),
                            }),
                          );
                          notify(
                            episode
                              ? "Pilot draft saved in Studio Episode scripts; not approved."
                              : "Story evidence draft saved in My workspace; add your original work.",
                          );
                        }}
                      />
                      <DesignStudies
                        studies={
                          lesson.supplements?.studies.filter(
                            (s) => s.task !== 6,
                          ) ?? []
                        }
                        onTerm={(term) => {
                          setView("Glossary");
                          setSearch(term);
                        }}
                        lessonId={lesson.id}
                        onDraft={(study, response) => {
                          const existing = state.records.find(
                            (r) =>
                              r.kind === "workspace" &&
                              r.owner === learner &&
                              r.designStudy === study.id &&
                              r.status === "Draft",
                          );
                          putRecord(
                            saveRecord(existing, {
                              kind: "workspace",
                              title: `Design study: ${study.title}`,
                              owner: learner,
                              status: "Draft",
                              designStudy: study.id,
                              ...(response
                                ? { studyAssessment: response }
                                : {}),
                              lessonId: lesson.id,
                              lesson: `Day ${lesson.day}: ${lesson.title}`,
                              notes: existing?.notes ?? designStudyNotes(study),
                            }),
                          );
                          notify(
                            cloud
                              ? "Design evidence draft queued; check cloud save status."
                              : "Design evidence draft saved in My workspace.",
                          );
                        }}
                      />
                      {lesson.id === "day-11" && (
                        <PromptCentre
                          course={lesson.supplements?.promptLessons ?? []}
                          templates={lesson.supplements?.promptTemplates ?? []}
                          onLesson={(id) => {
                            const related = lessons.find((l) => l.id === id);
                            if (related) openLesson(related.day);
                            else
                              notify(
                                "Related lesson is not currently published.",
                              );
                          }}
                          onDraft={(template) => {
                            const existing = state.records.find(
                              (r) =>
                                r.kind === "prompts" &&
                                r.owner === learner &&
                                r.templateId === template.id &&
                                r.status === "Draft",
                            );
                            putRecord(
                              saveRecord(existing, {
                                kind: "prompts",
                                title: template.title,
                                owner: learner,
                                status: "Draft",
                                templateId: template.id,
                                category: template.category,
                                collection: "Explained production templates",
                                prompt: existing?.prompt ?? template.template,
                                expected: existing?.expected ?? template.checks,
                                result: existing?.result ?? "Untested",
                                notes:
                                  existing?.notes ??
                                  "UNTESTED TEMPLATE. Fill placeholders and verify the actual service terms/support before adult-operated use. Paper alternatives are valid. Record baseline, one variable, actual result and revision; do not claim success without evidence.",
                              }),
                            );
                            notify(
                              cloud
                                ? "Untested Studio template queued; check cloud save status."
                                : "Untested template saved in Studio AI prompt library.",
                            );
                          }}
                        />
                      )}
                      {lesson.id === "day-14" &&
                        (() => {
                          const ledger = state.records.find(
                            (r) =>
                              r.kind === "workspace" &&
                              r.owner === learner &&
                              r.identityLedger === true &&
                              r.status === "Draft",
                          );
                          return (
                            <VariantLedger
                              key={`${learner}-identity`}
                              initial={
                                ledger?.variants as VariantReview[] | undefined
                              }
                              master={
                                ledger?.masterReference as string | undefined
                              }
                              onSave={(masterReference, variants) => {
                                putRecord(
                                  saveRecord(ledger, {
                                    kind: "workspace",
                                    title: "Twenty-variant identity review",
                                    owner: learner,
                                    status: "Draft",
                                    identityLedger: true,
                                    lessonId: lesson.id,
                                    lesson: `Day ${lesson.day}: ${lesson.title}`,
                                    masterReference,
                                    variants,
                                    notes:
                                      ledger?.notes ??
                                      "Household review ledger only. Output pointers and identity checks require human inspection. Preserve original files and unresolved failures.",
                                  }),
                                );
                              }}
                            />
                          );
                        })()}
                      {lesson.id === "day-15" && <MotionExplorer />}
                      {lesson.id === "day-18" &&
                        (() => {
                          const existing = state.records.find(
                            (r) =>
                              r.kind === "workspace" &&
                              r.owner === learner &&
                              r.dialogueCueSheet === true &&
                              r.status === "Draft",
                          );
                          return (
                            <DialogueWorkbench
                              key={`${learner}-dialogue`}
                              initial={
                                existing
                                  ? {
                                      text: String(existing.cueText ?? ""),
                                      fps: Number(existing.cueFps ?? 12),
                                    }
                                  : undefined
                              }
                              onSave={(cueText, cueFps) => {
                                putRecord(
                                  saveRecord(existing, {
                                    kind: "workspace",
                                    title: "Manual dialogue cue sheet",
                                    owner: learner,
                                    status: "Draft",
                                    lessonId: lesson.id,
                                    lesson: `Day ${lesson.day}: ${lesson.title}`,
                                    dialogueCueSheet: true,
                                    cueText,
                                    cueFps,
                                    notes:
                                      existing?.notes ??
                                      "Manual listening-led cue chart. Link approved audio and actual synchronized output; no automatic audio analysis or professional approval.",
                                  }),
                                );
                              }}
                              onProfile={(name) => {
                                const profile = state.records.find(
                                  (r) =>
                                    r.kind === "audio" &&
                                    r.owner === learner &&
                                    r.teachingVoice === name &&
                                    r.status === "Draft",
                                );
                                putRecord(
                                  saveRecord(profile, {
                                    kind: "audio",
                                    title:
                                      profile?.title ??
                                      `${name} — original voice profile`,
                                    owner: learner,
                                    status: "Draft",
                                    teachingVoice: name,
                                    category: "Character voice",
                                    voice: profile?.voice ?? name,
                                    description:
                                      profile?.description ??
                                      "Write original personality, intention, comfortable pitch/resonance, pace, articulation, emotional range and pronunciation. Do not imitate a real person.",
                                    consent:
                                      profile?.consent ??
                                      "Not recorded or cleared yet. Document performer, recording/upload/publication permissions and limits before use.",
                                    notes:
                                      profile?.notes ??
                                      "TEST LINE / INTENTION:\nTAKES AND RAW FILE REFERENCES:\nCOMPARISON / REVISION:\nNo generated audio or publication approval implied.",
                                  }),
                                );
                                notify(
                                  cloud
                                    ? "Voice profile draft queued; check cloud save status."
                                    : "Voice profile draft saved in Studio Voice & audio.",
                                );
                              }}
                            />
                          );
                        })()}
                      {lesson.id === "day-20" &&
                        (() => {
                          const existing = state.records.find(
                            (r) =>
                              r.kind === "assembly" &&
                              r.owner === learner &&
                              r.deliveryReview !== undefined &&
                              r.status === "Draft",
                          );
                          return (
                            <DeliveryWorkbench
                              key={`${learner}-delivery`}
                              initial={
                                existing?.deliveryReview as
                                  DeliveryReview | undefined
                              }
                              onSave={(deliveryReview) => {
                                putRecord(
                                  saveRecord(existing, {
                                    kind: "assembly",
                                    title:
                                      existing?.title ??
                                      "Two-format episode delivery review",
                                    owner: learner,
                                    status: "Draft",
                                    editStatus: "Exported",
                                    deliveryReview,
                                    notes:
                                      existing?.notes ??
                                      "User-entered measured export metadata and QA declarations only. No media inspection, rights clearance, release approval or competency certification implied.",
                                  }),
                                );
                              }}
                            />
                          );
                        })()}
                      {(lesson.id === "day-21" || lesson.id === "day-24") &&
                        (() => {
                          const existing = state.records.find(
                            (r) =>
                              r.kind === "workspace" &&
                              r.owner === learner &&
                              Array.isArray(r.capstoneReview) &&
                              r.status === "Draft",
                          );
                          return (
                            <CapstoneReview
                              key={`${learner}-capstone`}
                              records={state.records}
                              learner={learner}
                              initial={
                                existing?.capstoneReview as
                                  CapstoneGateReview[] | undefined
                              }
                              onSave={(capstoneReview) => {
                                putRecord(
                                  saveRecord(existing, {
                                    kind: "workspace",
                                    title:
                                      "Separate short and feature pathway review",
                                    owner: learner,
                                    status: "Draft",
                                    capstoneReview,
                                    notes:
                                      existing?.notes ??
                                      "Household evidence index only. Inspect actual linked artifacts; short and feature gates remain separate. No professional certification or automatic production release.",
                                  }),
                                );
                              }}
                            />
                          );
                        })()}
                      <WorkedCaseStudies
                        cases={lesson.supplements?.workedCases ?? []}
                        onDraft={(c, response) => {
                          const existing = state.records.find(
                            (r) =>
                              r.kind === "workspace" &&
                              r.owner === learner &&
                              r.workedCase === c.id &&
                              r.status === "Draft",
                          );
                          putRecord(
                            saveRecord(existing, {
                              kind: "workspace",
                              title: `Case analysis: ${c.title}`,
                              owner: learner,
                              status: "Draft",
                              lessonId: lesson.id,
                              lesson: `Day ${lesson.day}: ${lesson.title}`,
                              workedCase: c.id,
                              notes: response,
                            }),
                          );
                          notify(
                            "Case analysis saved in My workspace; not submitted or approved.",
                          );
                        }}
                      />
                      {finishLessons.includes(lesson.id) && (
                        <FinishProject
                          onImport={() => {
                            setState((current) => ({
                              ...current,
                              records: [
                                ...current.records,
                                ...finishProjectDrafts(
                                  learner,
                                  current.records,
                                ),
                              ],
                            }));
                            notify(
                              "Worked finish example drafts added if not already imported; no learner approval awarded.",
                            );
                          }}
                        />
                      )}
                      {lesson.supplements && <WorkedExamples />}
                      {lesson.beginner && (
                        <BeginnerTeaching pack={lesson.beginner} />
                      )}
                      <h2>The simple idea</h2>
                      <p className="large-reading">{lesson.simple}</p>
                      <h2>Let’s look a little closer</h2>
                      <p>{lesson.detailed}</p>
                      {lesson.stage === 1 && (
                        <div className="spacing-demo">
                          <div>
                            <span>Even spacing → steady movement</span>
                            <div>
                              {[0, 1, 2, 3, 4, 5].map((x) => (
                                <i key={x} style={{ left: `${x * 17 + 2}%` }} />
                              ))}
                            </div>
                          </div>
                          <div>
                            <span>Increasing spacing → acceleration</span>
                            <div>
                              {[2, 7, 17, 34, 57, 87].map((x) => (
                                <i key={x} style={{ left: `${x}%` }} />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                      {lesson.workshop && (
                        <>
                          <h2>Observe an original example</h2>
                          <p>{lesson.workshop.example}</p>
                          <figure className="workshop-figure">
                            <svg
                              viewBox="0 0 350 175"
                              role="img"
                              aria-label={lesson.workshop.visual.caption}
                            >
                              <polyline
                                points={lesson.workshop.visual.poses
                                  .map((p) => `${p.x},${p.y}`)
                                  .join(" ")}
                                fill="none"
                                stroke="currentColor"
                                strokeDasharray="4 4"
                              />
                              {lesson.workshop.visual.poses.map((p) => (
                                <g key={p.label}>
                                  <circle
                                    cx={p.x}
                                    cy={p.y}
                                    r="7"
                                    fill="currentColor"
                                  />
                                  <text
                                    x={p.x}
                                    y="162"
                                    textAnchor="middle"
                                    fill="currentColor"
                                    fontSize="10"
                                  >
                                    {p.label}
                                  </text>
                                </g>
                              ))}
                            </svg>
                            <figcaption>
                              {lesson.workshop.visual.caption}
                            </figcaption>
                          </figure>
                          <p>
                            <strong>What to observe:</strong>{" "}
                            {lesson.workshop.observe}
                          </p>
                        </>
                      )}
                      <h2>Words to keep</h2>
                      <dl className="terms-list">
                        {lesson.terms.map((t) => (
                          <div key={t.term}>
                            <dt>{t.term}</dt>
                            <dd>{t.definition}</dd>
                          </div>
                        ))}
                      </dl>
                      <h2>Try it, step by step</h2>
                      <ol className="number-list">
                        {lesson.steps.map((s, i) => (
                          <li key={s}>
                            <span>{i + 1}</span>
                            <p>{s}</p>
                          </li>
                        ))}
                      </ol>
                      <div className="assignment-box">
                        <Sparkles size={20} />
                        <div>
                          <span className="eyebrow">
                            YOUR PRACTICAL ASSIGNMENT
                          </span>
                          <h3>{lesson.assignment}</h3>
                          <p>
                            {learner === "adult" ? lesson.adult : lesson.young}
                          </p>
                        </div>
                      </div>
                      <div className="shared-box">
                        <Users size={21} />
                        <div>
                          <h3>A moment to create together</h3>
                          <p>{lesson.shared}</p>
                        </div>
                      </div>
                      <LessonFigures lessonId={lesson.id} />
                      <CraftRoute lessonId={lesson.id} />
                      <h2>Watch &amp; explore</h2>
                      {lesson.beginner ? (
                        <BeginnerVideos pack={lesson.beginner} lessonId={lesson.id} />
                      ) : lesson.video ? (
                        <>
                          <p>
                            Use selected sections within the 20-minute
                            demonstration block. Pause, predict what changes,
                            then test it yourself.
                          </p>
                          <div className="video-embed">
                            <iframe
                              title={videos[0].title}
                              src={`https://www.youtube-nocookie.com/embed/${lesson.video}`}
                              loading="lazy"
                              allowFullScreen
                              sandbox="allow-scripts allow-same-origin allow-presentation"
                            />
                          </div>
                          <p className="caption">
                            {videos[0].creator} · {videos[0].duration} full
                            video · Link checked {videos[0].verified}
                          </p>
                          <p>
                            {lesson.workshop
                              ? `${lesson.workshop.segment}. ${lesson.workshop.observe}`
                              : videos[0].observe}
                          </p>
                        </>
                      ) : (
                        <div className="notice">
                          <Monitor size={19} />
                          <span>
                            No verified lesson-specific video is available yet.
                            Use the demonstration block to perform and narrate
                            the step-by-step example together. Do not spend the
                            time searching randomly.
                          </span>
                        </div>
                      )}
                      <LessonBooks lessonId={lesson.id} />
                      <BeginnerReferences lessonId={lesson.id} />
                      <p className="caption">
                        <a
                          href={`/packs/stage-${lesson.stage}.html`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Open the printable pack for stage {lesson.stage}
                        </a>{" "}
                        — the teaching, exercises, figures and citations for this
                        stage as one offline page you can print or save as PDF.
                        It has no embedded video and no account features.
                      </p>
                      <h2>Choose your tools</h2>
                      <p>
                        {lesson.stage === 8 || lesson.stage === 6
                          ? "Paper planning is suitable for both learners. Any Flow generation is performed only by an age-eligible adult in their own account."
                          : "Paper and pencil are enough to plan this exercise. Krita is useful for drawn work; Blender is introduced gradually in Stage 11. Use an external editor for assembly."}
                      </p>
                      <h2>A question worth exploring</h2>
                      <p>{lesson.research}</p>
                      <h2>Save & organize</h2>
                      <p>{lesson.submission}</p>
                      <button
                        className="btn outline"
                        onClick={() => {
                          setModal({ module: workspaceModule });
                          setView("My workspace");
                        }}
                      >
                        <FolderOpen size={16} /> Open your workspace
                      </button>
                    </section>
                    <DailyKnowledge
                      key={`daily-${learner}-${lesson.id}`}
                      lesson={lesson}
                      lessons={lessons}
                      saved={progress.dailyLearning}
                      onLesson={openLesson}
                      onAttempt={(attempt) =>
                        setState((current) => ({
                          ...current,
                          profiles: {
                            ...current.profiles,
                            [learner]: {
                              ...current.profiles[learner],
                              dailyLearning: {
                                version: 1,
                                attempts: [
                                  ...(current.profiles[learner].dailyLearning
                                    ?.attempts ?? []),
                                  attempt,
                                ],
                              },
                            },
                          },
                        }))
                      }
                    />
                    <DailyWorkflows
                      key={`workflow-${learner}-${lesson.id}`}
                      lesson={lesson}
                      order={recommendedLessons}
                      learner={learner}
                      records={state.records}
                      saved={progress.learningSystem}
                      onChange={(learningSystem) =>
                        setState((s) => ({
                          ...s,
                          profiles: {
                            ...s.profiles,
                            [learner]: {
                              ...s.profiles[learner],
                              learningSystem,
                            },
                          },
                        }))
                      }
                    />
                    <LessonAssessment
                      key={`${learner}-${lesson.id}`}
                      lesson={lesson}
                      completed={progress.completed.includes(lesson.id)}
                      evidenceOptions={evidenceOptions}
                      savedEvidence={progress.practiceEvidence?.[lesson.id]}
                      onComplete={(answer, reflection, evidenceId) => {
                        const evidence = lesson.workshop
                          ? captureEvidence(
                              state.records,
                              evidenceId || "",
                              learner,
                              lesson.id,
                              `Day ${lesson.day}: ${lesson.title}`,
                            )
                          : undefined;
                        updateProgress((p) => ({
                          ...p,
                          completed: Array.from(
                            new Set([...p.completed, lesson.id]),
                          ),
                          ...(evidence
                            ? {
                                practiceEvidence: {
                                  ...p.practiceEvidence,
                                  [lesson.id]: evidence,
                                },
                              }
                            : {}),
                          answers: { ...p.answers, [lesson.id]: answer },
                          reflections: {
                            ...p.reflections,
                            [lesson.id]: reflection,
                          },
                          dates: Array.from(
                            new Set([
                              ...p.dates,
                              new Date().toISOString().slice(0, 10),
                            ]),
                          ),
                        }));
                        notify(
                          "Lesson completed. Your next creative adventure is ready.",
                        );
                      }}
                    />
                    <div className="lesson-pagination">
                      <button
                        className="btn outline"
                        disabled={sequenceIndex === 0}
                        onClick={() =>
                          openLesson(recommendedLessons[sequenceIndex - 1].day)
                        }
                      >
                        <ArrowLeft size={16} /> Previous lesson
                      </button>
                      <button
                        className="btn primary"
                        disabled={
                          sequenceIndex === recommendedLessons.length - 1
                        }
                        onClick={() =>
                          openLesson(recommendedLessons[sequenceIndex + 1].day)
                        }
                      >
                        Next lesson <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                  <aside>
                    <section className="content-card lesson-plan">
                      <h3>Your two-hour plan</h3>
                      <p>One small step at a time.</p>
                      {schedule.map((s, i) => (
                        <div className="schedule-item" key={s.title}>
                          <span>{String(i + 1).padStart(2, "0")}</span>
                          <b>{s.title}</b>
                          <small>{s.minutes}m</small>
                        </div>
                      ))}
                      <div className="schedule-total">
                        <b>Total</b>
                        <b>120 minutes</b>
                      </div>
                      <div className="study-timer">
                        <Clock size={19} />
                        <strong>
                          {String(Math.floor(sessionSeconds / 60)).padStart(
                            2,
                            "0",
                          )}
                          :{String(sessionSeconds % 60).padStart(2, "0")}
                        </strong>
                        <button
                          className="icon-btn"
                          aria-label={running ? "Pause timer" : "Start timer"}
                          onClick={() => setRunning(!running)}
                        >
                          {running ? <Pause size={17} /> : <Play size={17} />}
                        </button>
                      </div>
                      <button
                        className="btn outline full"
                        onClick={saveSession}
                      >
                        Log study session
                      </button>
                      <small className="caption">
                        Only actual timed minutes are logged. Take breaks
                        whenever you need.
                      </small>
                    </section>
                    <section className="gentle-note">
                      <Lightbulb size={21} />
                      <h3>Progress, not perfection.</h3>
                      <p>
                        A simple idea you understand is worth more than a
                        complicated result you can’t explain.
                      </p>
                    </section>
                  </aside>
                </div>
              </>
            )}
            {view === "Resource library" && (
              <>
                <PageHeading
                  eyebrow="A LITTLE INSPIRATION, A LOT OF POSSIBILITY"
                  title="Your creative resource library"
                  description="Thoughtfully selected references. Original practice. No endless searching."
                />
                <div className="filter-row">
                  <div className="tabs">
                    {["All", "Videos", "Reading", "Worksheets"].map((t) => (
                      <button
                        className={filter === t ? "active" : ""}
                        key={t}
                        onClick={() => setFilter(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <SearchBox value={search} onChange={setSearch} />
                </div>
                {(filter === "All" || filter === "Reading") && (
                  <VerifiedResources
                    lessons={lessons}
                    search={search}
                    bookmarks={progress.resourceBookmarks ?? []}
                    onBookmarks={(resourceBookmarks) =>
                      updateProgress((p) => ({ ...p, resourceBookmarks }))
                    }
                    onOpen={openLesson}
                    onPractice={(resource) => {
                      const linked = lessons.find((l) =>
                        resource.lessonIds.includes(l.id),
                      );
                      const existing = state.records.find(
                        (r) =>
                          r.kind === "workspace" &&
                          r.owner === learner &&
                          r.resourceId === resource.id &&
                          r.status === "Draft",
                      );
                      putRecord(
                        saveRecord(existing, {
                          kind: "workspace",
                          title: `Research: ${resource.title}`,
                          resourceId: resource.id,
                          owner: learner,
                          status: "Draft",
                          lessonId: linked?.id,
                          lesson: linked
                            ? `Day ${linked.day}: ${linked.title}`
                            : "",
                          notes: `SOURCE: ${resource.title} — ${resource.creator}\n${resource.url}\nVerification: ${resource.verified}; ${resource.scope}\n\nPURPOSE: ${resource.purpose}\nOBSERVE: ${resource.observe}\n\nADULT PRACTICE: ${resource.adult}\nYOUNGER PRACTICE: ${resource.young}\nSHARED: ${resource.shared}\n\nMY ORIGINAL OUTPUT / OBSERVATIONS:\n\nSELF-CHECK: ${resource.question}\nMY EXPLANATION:\n\nREVISION AND NEXT TEST:\n`,
                        }),
                      );
                      notify(
                        cloud
                          ? "Research draft queued; check cloud save status."
                          : "Research evidence draft saved in My workspace.",
                      );
                    }}
                  />
                )}
                {(filter === "All" || filter === "Worksheets") && (
                  <StudyDirectory
                    lessons={lessons}
                    search={search}
                    onOpen={openLesson}
                  />
                )}
                <div className="resource-grid">
                  {(filter === "All" || filter === "Videos") &&
                    videos
                      .filter((v) =>
                        v.title.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((v) => (
                        <article className="resource-card" key={v.id}>
                          <a
                            href={v.url}
                            target="_blank"
                            rel="noreferrer"
                            className="video-cover"
                          >
                            <div className="video-cover-art">
                              <span className="principle-ball" />
                              <div>
                                12 principles
                                <br />
                                <b>of animation.</b>
                              </div>
                            </div>
                            <span className="video-play">
                              <Play size={22} fill="currentColor" />
                            </span>
                            <span className="duration">{v.duration}</span>
                          </a>
                          <div className="resource-card-body">
                            <Tag tone="peach">VIDEO · STAGE 01</Tag>
                            <h3>{v.title}</h3>
                            <span className="caption">{v.creator}</span>
                            <p>{v.reason}</p>
                            <p className="caption">{v.observe}</p>
                            {lessons
                              .filter((l) => l.video === v.id)
                              .map((l) => (
                                <button
                                  key={l.id}
                                  className="text-link"
                                  onClick={() => openLesson(l.day)}
                                >
                                  {l.title}
                                </button>
                              ))}
                            <p className="caption">
                              Public title, creator, duration and chapters
                              rechecked 2026-12-14. Regional playback and
                              viewing without an account are not guaranteed.
                              Study the method using original drawings; viewing
                              alone does not demonstrate skill.
                            </p>
                            <a
                              className="text-link"
                              href={v.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Watch on YouTube <ExternalLink size={14} />
                            </a>
                            <small className="verified">
                              <ShieldCheck size={13} /> Link and metadata
                              checked {v.verified}
                            </small>
                          </div>
                        </article>
                      ))}
                  {(filter === "All" || filter === "Reading") &&
                    tools
                      .filter(
                        (t) =>
                          !learningResources.some((r) => r.url === t.source),
                      )
                      .filter((t) =>
                        t.name.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((t) => (
                        <article
                          className="resource-card reading-card"
                          key={t.name}
                        >
                          <div className="reading-icon">
                            <BookOpen size={28} />
                          </div>
                          <Tag tone="green">OFFICIAL DOCUMENTATION</Tag>
                          <h3>{t.name} guide</h3>
                          <p>{t.description}</p>
                          <p className="caption">
                            Tool source check recorded {t.verified}; account,
                            rights and region limits remain as described in
                            Research & tools.
                          </p>
                          {lessons
                            .filter(
                              (l) =>
                                l.reading === t.source ||
                                (t.name === "Blender" && l.id === "day-22"),
                            )
                            .map((l) => (
                              <button
                                key={l.id}
                                className="text-link"
                                onClick={() => openLesson(l.day)}
                              >
                                {l.title}
                              </button>
                            ))}
                          <a
                            className="text-link"
                            href={t.source}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Read the official guide <ArrowUpRight size={15} />
                          </a>
                        </article>
                      ))}
                  {(filter === "All" || filter === "Worksheets") &&
                    [
                      "Story in three beats",
                      "Character identity checklist",
                      "Episode quality review",
                    ]
                      .filter((n) =>
                        n.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((name, i) => (
                        <article
                          className="resource-card worksheet-card"
                          key={name}
                        >
                          <div className="reading-icon">
                            <FileText size={28} />
                          </div>
                          <Tag>ORIGINAL WORKSHEET</Tag>
                          <h3>{name}</h3>
                          <p>
                            A simple, printable starting point for your next
                            practical session.
                          </p>
                          <button
                            className="text-link"
                            onClick={() =>
                              downloadText(
                                `${name}.txt`,
                                `${name}\nAnimation Academy — original practice worksheet\n\n${i === 0 ? "SETUP\nWho wants what?\n\nCOMPLICATION\nWhat gets in the way?\n\nRESOLUTION\nWhat choice changes the ending?" : i === 1 ? "CHARACTER NAME:\nVERSION:\n\nFIXED TRAITS\n1. Head shape:\n2. Proportions:\n3. Palette:\n4. Clothing:\n5. Accessory:\n\nALLOWED VARIATIONS:\n\nREVIEW NOTES:" : qualityChecks.map((c) => `[ ] ${c}:`).join("\n\n")}\n\nREFLECTION\nWhat will I revise next?`,
                              )
                            }
                          >
                            Download worksheet <Download size={15} />
                          </button>
                        </article>
                      ))}
                </div>
                <p className="caption library-note">
                  Currently 1 verified video. Additional stage-specific videos
                  and practice files are still being researched. Videos remain
                  hosted by their creators.
                </p>
              </>
            )}
            {view === "Glossary" && (
              <Glossary
                lessons={lessons}
                search={search}
                onSearch={setSearch}
                bookmarks={progress.glossaryBookmarks ?? []}
                onBookmarks={(glossaryBookmarks) =>
                  updateProgress((p) => ({ ...p, glossaryBookmarks }))
                }
                onOpen={openLesson}
              />
            )}
            {view === "Research & tools" && (
              <>
                <PageHeading
                  eyebrow="CURIOUS MINDS MAKE GREAT CREATORS"
                  title="Research & your creative toolkit"
                  description="Official sources, realistic limits, and a safety-first approach to making."
                />
                <div className="notice warning">
                  <ShieldCheck size={21} />
                  <span>
                    <b>Flow is for age-verified adults 18+.</b> The younger
                    learner uses paper planning and age-appropriate offline
                    tools. Do not bypass age restrictions. Tool terms can
                    change; check before each session.
                  </span>
                </div>
                <div className="tool-list">
                  {tools.map((t) => (
                    <article className="content-card" key={t.name}>
                      <div className="section-heading">
                        <div>
                          <Tag tone="green">{t.category}</Tag>
                          <h2>{t.name}</h2>
                        </div>
                        <a
                          className="btn outline"
                          href={t.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Official website <ArrowUpRight size={15} />
                        </a>
                      </div>
                      <p>{t.description}</p>
                      <div className="tool-details">
                        <div>
                          <h4>Accounts, devices & limits</h4>
                          <p>{t.limits}</p>
                        </div>
                        <div>
                          <h4>Rights & commercial use</h4>
                          <p>{t.rights}</p>
                        </div>
                        <div>
                          <h4>For beginners</h4>
                          <p>{t.beginner}</p>
                        </div>
                      </div>
                      <a
                        href={t.source}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        Source checked {t.verified} <ExternalLink size={13} />
                      </a>
                    </article>
                  ))}
                </div>
                <div className="content-card">
                  <h2>Research transparency</h2>
                  <p>
                    Current sources cover introductory movement, Krita workflow,
                    Blender licensing and Flow access. Tool coverage is not yet
                    comprehensive: dedicated AI voice, music, lip-sync and
                    alternative video-service reviews remain open. No
                    free-credit or commercial-rights claims are made for
                    unverified services.
                  </p>
                </div>
              </>
            )}
            {(view === "My progress" || view === "Assessments") && (
              <>
                <PageHeading
                  eyebrow="YOUR JOURNEY, AT YOUR OWN PACE"
                  title={
                    view === "Assessments"
                      ? "Make it. Explain it. Reflect."
                      : "Look how far you’re growing."
                  }
                  description="No comparisons. No racing. Just your own creative progress."
                />
                <section className="stats-row large-stats">
                  <Stat
                    icon={BookOpen}
                    label="Completed lessons"
                    value={`${progress.completed.length} / ${lessons.length}`}
                  />
                  <Stat
                    icon={Clock}
                    label="Actual logged time"
                    value={`${progress.minutes} min`}
                  />
                  <Stat
                    icon={Trophy}
                    label="Practice projects"
                    value={String(
                      state.records.filter(
                        (r) =>
                          r.kind === "workspace" &&
                          r.owner === learner &&
                          r.status === "Submitted",
                      ).length,
                    )}
                  />
                </section>
                <EvidenceReviews
                  lessons={lessons}
                  stages={stages}
                  records={state.records}
                  learner={learner}
                  reviews={progress.evidenceReviews ?? []}
                  onSave={(review) =>
                    updateProgress((p) => ({
                      ...p,
                      evidenceReviews: [...(p.evidenceReviews ?? []), review],
                    }))
                  }
                />
                <LearningStatus
                  lessons={lessons}
                  records={state.records}
                  progress={progress}
                  learner={learner}
                  onOpen={openLesson}
                />
                <SkillProgression
                  lessons={lessons}
                  learner={learner}
                  reviews={progress.evidenceReviews ?? []}
                />
                <div className="content-card">
                  <h2>
                    {view === "Assessments"
                      ? "Your lesson assessments"
                      : "Your skills & milestones"}
                  </h2>
                  {progress.completed.length === 0 ? (
                    <Empty
                      icon={Target}
                      title="Your first milestone is ahead"
                      text="Complete a practical assignment, pass the knowledge check, and reflect to finish a lesson."
                      action={
                        <button
                          className="btn primary"
                          onClick={() => openLesson(next.day)}
                        >
                          Start Day {next.day} <ArrowRight size={16} />
                        </button>
                      }
                    />
                  ) : (
                    <div className="assessment-list">
                      {lessons
                        .filter((l) => progress.completed.includes(l.id))
                        .map((l) => (
                          <button onClick={() => openLesson(l.day)} key={l.id}>
                            <span className="stat-icon green">
                              <Check size={18} />
                            </span>
                            <span>
                              <b>{l.title}</b>
                              <small>
                                Knowledge check passed · Practical self-review
                                complete
                              </small>
                              <span>{progress.reflections[l.id]}</span>
                            </span>
                            <Tag tone="green">Completed</Tag>
                          </button>
                        ))}
                    </div>
                  )}
                </div>
                <div className="content-card">
                  <h2>Up next</h2>
                  <p>
                    Day {next.day}: {next.title}
                  </p>
                  <button
                    className="text-link"
                    onClick={() => openLesson(next.day)}
                  >
                    Open your next lesson <ArrowRight size={15} />
                  </button>
                </div>
              </>
            )}
            {view === "Studio dashboard" && (
              <>
                <PageHeading
                  eyebrow="ANIMATION PRODUCTION STUDIO"
                  title="A home for your original worlds."
                  description="From the first what-if to the final frame. Plan, create and keep everything connected."
                  action={
                    <button
                      className="btn primary"
                      onClick={() => setModal({ module: modules[0] })}
                    >
                      <Plus size={17} /> New animation project
                    </button>
                  }
                />
                <div className="studio-banner">
                  <div>
                    <Tag tone="green">YOUR INDEPENDENT STUDIO</Tag>
                    <h2>
                      Big stories start
                      <br />
                      with small, organized steps.
                    </h2>
                    <p>
                      This is your production space, separate from lessons.
                      <br />
                      Create a project, meet your cast, and plan your first
                      episode.
                    </p>
                    <button
                      className="text-link"
                      onClick={() => nav("projects")}
                    >
                      Open my animation projects <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="studio-graphic">
                    <Clapperboard size={98} />
                    <span className="graphic-spark">✦</span>
                    <div className="graphic-line" />
                  </div>
                </div>
                <div className="studio-stats">
                  {[
                    {
                      id: "projects",
                      label: "Active projects",
                      icon: FolderOpen,
                    },
                    {
                      id: "characters",
                      label: "Original characters",
                      icon: Users,
                    },
                    { id: "episodes", label: "Episodes", icon: Film },
                    { id: "media", label: "Generated assets", icon: ImageIcon },
                  ].map((x) => (
                    <button
                      className="stat-card"
                      key={x.id}
                      onClick={() => nav(x.id)}
                    >
                      <span className="stat-icon green">
                        <x.icon size={21} />
                      </span>
                      <div>
                        <small>{x.label}</small>
                        <strong>
                          {String(
                            state.records.filter((r) => r.kind === x.id).length,
                          ).padStart(2, "0")}
                        </strong>
                      </div>
                      <ArrowUpRight size={17} />
                    </button>
                  ))}
                </div>
                <div className="studio-summary">
                  <span>
                    <i className="dot orange-dot" />
                    {
                      episodes.filter(
                        (r) => !["Approved", "Published"].includes(r.status),
                      ).length
                    }{" "}
                    episodes in production
                  </span>
                  <span>
                    <i className="dot green-dot" />
                    {
                      episodes.filter((r) =>
                        ["Approved", "Published"].includes(r.status),
                      ).length
                    }{" "}
                    approved episodes
                  </span>
                  <span>
                    <i className="dot purple-dot" />
                    {
                      state.records.filter((r) => r.status === "In review")
                        .length
                    }{" "}
                    pending reviews
                  </span>
                  <span>
                    {state.records.filter((r) => r.kind === "series").length}{" "}
                    series
                  </span>
                </div>
                <div className="two-col">
                  <section className="content-card">
                    <div className="section-heading">
                      <h2>Recently worked on</h2>
                      <Clock size={17} />
                    </div>
                    {state.records.filter((r) => r.kind !== "workspace")
                      .length === 0 ? (
                      <Empty
                        title="Your studio is a blank canvas"
                        text="Start with an original animation project. Your characters, episodes and assets will connect to it."
                        action={
                          <button
                            className="btn outline"
                            onClick={() => setModal({ module: modules[0] })}
                          >
                            <Plus size={15} /> Create a project
                          </button>
                        }
                      />
                    ) : (
                      state.records
                        .filter((r) => r.kind !== "workspace")
                        .sort((a, b) => b.updated.localeCompare(a.updated))
                        .slice(0, 5)
                        .map((r) => (
                          <button
                            className="recent-row"
                            key={r.id}
                            onClick={() => setDetail(r)}
                          >
                            <span className="stat-icon peach">
                              <Icon name={r.kind} />
                            </span>
                            <span>
                              <b>{r.title}</b>
                              <small>
                                {modules.find((m) => m.id === r.kind)?.title} ·{" "}
                                {new Date(r.updated).toLocaleDateString()}
                              </small>
                            </span>
                            <Tag
                              tone={
                                r.status === "Approved" ? "green" : "neutral"
                              }
                            >
                              {r.status}
                            </Tag>
                          </button>
                        ))
                    )}
                  </section>
                  <section className="content-card">
                    <div className="section-heading">
                      <h2>Upcoming production tasks</h2>
                      <button
                        className="text-link"
                        onClick={() => nav("tasks")}
                      >
                        View all <ArrowRight size={14} />
                      </button>
                    </div>
                    {tasks.length === 0 ? (
                      <Empty
                        icon={CheckCircle2}
                        title="A clear next step"
                        text="Give each production task an owner, a deadline and a place in the pipeline."
                        action={
                          <button
                            className="text-link"
                            onClick={() =>
                              setModal({
                                module: modules.find((m) => m.id === "tasks")!,
                              })
                            }
                          >
                            <Plus size={15} /> Add your first task
                          </button>
                        }
                      />
                    ) : (
                      tasks
                        .filter((t) => t.status !== "Done")
                        .sort((a, b) =>
                          String(a.due || "9999").localeCompare(
                            String(b.due || "9999"),
                          ),
                        )
                        .slice(0, 5)
                        .map((t) => (
                          <button
                            className="recent-row"
                            key={t.id}
                            onClick={() => setDetail(t)}
                          >
                            <CheckCircle2 size={20} />
                            <span>
                              <b>{t.title}</b>
                              <small>
                                {String(t.assignee || "Unassigned")} ·{" "}
                                {String(t.due || "No deadline")}
                              </small>
                            </span>
                            <Tag>{t.status}</Tag>
                          </button>
                        ))
                    )}
                  </section>
                </div>
                <section className="content-card">
                  <div className="section-heading">
                    <h2>Your production pipeline</h2>
                    <Tag>{episodes.length} episodes</Tag>
                  </div>
                  <div className="pipeline-overview">
                    {pipeline.map((p, i) => (
                      <div key={p}>
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        <b>{p}</b>
                        <small>
                          {
                            episodes.filter(
                              (e) => (e.pipeline || e.status) === p,
                            ).length
                          }
                        </small>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}
            {currentModule && (
              <>
                <PageHeading
                  eyebrow={
                    isWorkspace
                      ? view === "Shared workspace"
                        ? "CREATE SOMETHING, TOGETHER"
                        : "YOUR CREATIVE CORNER"
                      : "ANIMATION PRODUCTION STUDIO"
                  }
                  title={currentModule.title}
                  description={currentModule.description}
                  action={
                    <button
                      className="btn primary"
                      onClick={() => setModal({ module: currentModule })}
                    >
                      <Plus size={17} /> New {currentModule.singular}
                    </button>
                  }
                />
                {isWorkspace && (
                  <div className="notice">
                    <FolderOpen size={18} />
                    <span>
                      Learning work stays separate from production. Promote a
                      project when it is ready to become an <b>experimental</b>{" "}
                      studio asset. Browser profiles are not security
                      boundaries.
                    </span>
                  </div>
                )}
                {currentModule.id === "assembly" && (
                  <div className="notice">
                    <Clapperboard size={18} />
                    <span>
                      Edit in an external tool such as Kdenlive. This module
                      manages export versions and edit decisions; it is not an
                      in-browser video editor.
                    </span>
                  </div>
                )}
                <div className="filter-row">
                  <SearchBox
                    value={search}
                    onChange={setSearch}
                    placeholder={`Search ${currentModule.title.toLowerCase()}…`}
                  />
                  <div className="filter-controls">
                    <select
                      aria-label="Filter by status"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      {[
                        "All",
                        "Draft",
                        "Experimental",
                        "In review",
                        "Approved",
                        "Rejected",
                        "Submitted",
                        "To do",
                        "In progress",
                        "Blocked",
                        "Done",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                    {!isWorkspace && (
                      <select
                        aria-label="Filter by project"
                        value={projectFilter}
                        onChange={(e) => setProjectFilter(e.target.value)}
                      >
                        <option>All projects</option>
                        {state.records
                          .filter((r) => r.kind === "projects")
                          .map((r) => (
                            <option value={r.id} key={r.id}>
                              {r.title}
                            </option>
                          ))}
                      </select>
                    )}
                    {currentModule.id === "tasks" && (
                      <div className="tabs">
                        {["Board", "Timeline"].map((t) => (
                          <button
                            key={t}
                            className={boardView === t ? "active" : ""}
                            onClick={() => setBoardView(t)}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                {currentModule.id === "tasks" && boardView === "Board" ? (
                  <div className="kanban">
                    {["To do", "In progress", "Blocked", "Done"].map(
                      (status) => (
                        <section
                          key={status}
                          className="kanban-column"
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            const id = e.dataTransfer.getData("text/plain");
                            const record = state.records.find(
                              (r) => r.id === id,
                            );
                            if (record?.kind === "tasks")
                              putRecord(saveRecord(record, { status }));
                          }}
                        >
                          <div className="kanban-heading">
                            <span
                              className={`dot ${status === "Done" ? "green-dot" : status === "Blocked" ? "orange-dot" : "purple-dot"}`}
                            />
                            <h3>{status}</h3>
                            <span>
                              {
                                visibleRecords.filter(
                                  (r) => r.status === status,
                                ).length
                              }
                            </span>
                          </div>
                          {visibleRecords
                            .filter((r) => r.status === status)
                            .map((r) => (
                              <button
                                draggable
                                onDragStart={(e) =>
                                  e.dataTransfer.setData("text/plain", r.id)
                                }
                                key={r.id}
                                className="task-card"
                                onClick={() => setDetail(r)}
                              >
                                <Tag>{String(r.pipeline || "Idea")}</Tag>
                                <h4>{r.title}</h4>
                                <p>{String(r.notes || "")}</p>
                                <span>
                                  <Users size={13} />
                                  {String(r.assignee || "Unassigned")}
                                </span>
                                <small>{String(r.due || "No deadline")}</small>
                              </button>
                            ))}
                          <button
                            className="add-task"
                            onClick={() =>
                              setModal({
                                module: currentModule,
                                record: undefined,
                              })
                            }
                          >
                            <Plus size={15} /> Add a task
                          </button>
                        </section>
                      ),
                    )}
                  </div>
                ) : visibleRecords.length === 0 ? (
                  <section className="content-card">
                    <Empty
                      icon={
                        isWorkspace ? FolderOpen : iconMap[currentModule.id]
                      }
                      title={
                        search || filter !== "All"
                          ? "No matching work yet"
                          : `Your first ${currentModule.singular} starts here`
                      }
                      text={
                        search
                          ? "Try a different search or filter."
                          : `Create a ${currentModule.singular} to give your ideas a place to grow. Your work is saved in this browser.`
                      }
                      action={
                        <button
                          className="btn outline"
                          onClick={() => setModal({ module: currentModule })}
                        >
                          <Plus size={16} /> Create {currentModule.singular}
                        </button>
                      }
                    />
                  </section>
                ) : (
                  <div
                    className={
                      currentModule.id === "tasks"
                        ? "timeline-list"
                        : "asset-grid"
                    }
                  >
                    {[...visibleRecords]
                      .sort((a, b) =>
                        currentModule.id === "tasks"
                          ? String(a.due || "9999").localeCompare(
                              String(b.due || "9999"),
                            )
                          : Number(a.order || 0) - Number(b.order || 0),
                      )
                      .map((r) => (
                        <article className="asset-card" key={r.id}>
                          {r.file ? (
                            <FilePreview file={r.file as StoredFile} />
                          ) : (
                            <button
                              className={`asset-placeholder ${r.kind === "characters" ? "character-placeholder" : ""}`}
                              onClick={() => setDetail(r)}
                            >
                              <Icon name={r.kind} size={35} />
                              {r.kind === "prompts" && (
                                <span>
                                  “ {String(r.prompt || "").slice(0, 100)} ”
                                </span>
                              )}
                            </button>
                          )}
                          <div className="asset-card-content">
                            <div className="section-heading">
                              <Tag
                                tone={
                                  ["Approved", "Done"].includes(r.status)
                                    ? "green"
                                    : r.status === "Rejected"
                                      ? "red"
                                      : "neutral"
                                }
                              >
                                {r.status}
                              </Tag>
                              <span className="caption">v{r.version}</span>
                            </div>
                            <button
                              className="asset-title"
                              onClick={() => setDetail(r)}
                            >
                              <h3>{r.title}</h3>
                              <ArrowUpRight size={16} />
                            </button>
                            <p>
                              {String(
                                r.description ||
                                  r.synopsis ||
                                  r.notes ||
                                  r.action ||
                                  r.prompt ||
                                  "Ready for your next creative step.",
                              ).slice(0, 125)}
                            </p>
                            <div className="asset-card-meta">
                              <span>
                                {isWorkspace
                                  ? String(r.stage || "Learning project")
                                  : r.kind === "projects"
                                    ? String(r.style || "Original project")
                                    : projectName(r.project)}
                              </span>
                              {Boolean(r.due) && <span>{String(r.due)}</span>}
                            </div>
                            <div className="asset-card-actions">
                              <button
                                className="text-link"
                                onClick={() => setDetail(r)}
                              >
                                Open details <ArrowRight size={14} />
                              </button>
                              {r.kind === "prompts" && (
                                <button
                                  className="icon-btn"
                                  aria-label="Copy prompt"
                                  onClick={() =>
                                    navigator.clipboard
                                      .writeText(String(r.prompt || ""))
                                      .then(() => notify("Prompt copied."))
                                      .catch(() =>
                                        notify(
                                          "Clipboard unavailable. Open the prompt and select its text.",
                                        ),
                                      )
                                  }
                                >
                                  <Copy size={16} />
                                </button>
                              )}
                              {(r.kind === "storyboards" ||
                                r.kind === "scenes") && (
                                <>
                                  <button
                                    className="icon-btn"
                                    aria-label="Move earlier"
                                    disabled={[
                                      "Approved",
                                      "Published",
                                    ].includes(r.status)}
                                    onClick={() =>
                                      putRecord(
                                        saveRecord(r, {
                                          order: Math.max(
                                            0,
                                            Number(r.order || 1) - 1,
                                          ),
                                        }),
                                      )
                                    }
                                  >
                                    ↑
                                  </button>
                                  <button
                                    className="icon-btn"
                                    aria-label="Move later"
                                    disabled={[
                                      "Approved",
                                      "Published",
                                    ].includes(r.status)}
                                    onClick={() =>
                                      putRecord(
                                        saveRecord(r, {
                                          order: Number(r.order || 1) + 1,
                                        }),
                                      )
                                    }
                                  >
                                    ↓
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                  </div>
                )}
                {currentModule.id === "storyboards" &&
                  visibleRecords.length > 0 && (
                    <button
                      className="btn outline export-button"
                      onClick={() =>
                        downloadText(
                          "storyboard.json",
                          JSON.stringify(visibleRecords, null, 2),
                          "application/json",
                        )
                      }
                    >
                      <Download size={16} /> Export storyboard plan (JSON)
                    </button>
                  )}
              </>
            )}
            {view === "Quality control" && (
              <>
                <PageHeading
                  eyebrow="THE LAST CHECK BEFORE THE SPOTLIGHT"
                  title="Make every episode production-ready."
                  description="Review the work, not the creator. All required checks must pass before an episode can be approved."
                />
                {episodes.length === 0 ? (
                  <section className="content-card">
                    <Empty
                      icon={ShieldCheck}
                      title="Good stories deserve a careful review"
                      text="Create an episode, then use its quality checklist before final approval."
                      action={
                        <button
                          className="btn primary"
                          onClick={() =>
                            setModal({
                              module: modules.find((m) => m.id === "episodes")!,
                            })
                          }
                        >
                          <Plus size={16} /> Create an episode
                        </button>
                      }
                    />
                  </section>
                ) : (
                  episodes.map((ep) => (
                    <section className="content-card quality-card" key={ep.id}>
                      <div className="section-heading">
                        <div>
                          <span className="eyebrow">
                            {projectName(ep.project)}
                          </span>
                          <h2>{ep.title}</h2>
                        </div>
                        <Tag tone={canApproveEpisode(ep) ? "green" : "peach"}>
                          {ep.status}
                        </Tag>
                      </div>
                      <div className="quality-grid">
                        {qualityChecks.map((c) => (
                          <label className="check-field" key={c}>
                            <input
                              type="checkbox"
                              disabled={["Approved", "Published"].includes(
                                ep.status,
                              )}
                              checked={Boolean(
                                (
                                  ep.checks as
                                    Record<string, boolean> | undefined
                                )?.[c],
                              )}
                              onChange={(e) =>
                                putRecord(
                                  saveRecord(ep, {
                                    checks: {
                                      ...((ep.checks as Record<
                                        string,
                                        boolean
                                      >) || {}),
                                      [c]: e.target.checked,
                                    },
                                  }),
                                )
                              }
                            />
                            <span>{c}</span>
                          </label>
                        ))}
                      </div>
                      <div className="quality-footer">
                        <span>
                          {
                            qualityChecks.filter(
                              (c) =>
                                (
                                  ep.checks as
                                    Record<string, boolean> | undefined
                                )?.[c],
                            ).length
                          }{" "}
                          / {qualityChecks.length} required checks
                        </span>
                        <button
                          className="btn primary"
                          disabled={
                            !canApproveEpisode(ep) ||
                            ["Approved", "Published"].includes(ep.status)
                          }
                          onClick={() => {
                            putRecord(saveRecord(ep, { status: "Approved" }));
                            notify(
                              "Episode approved. This revision is now preserved.",
                            );
                          }}
                        >
                          <ShieldCheck size={16} />{" "}
                          {ep.status === "Approved"
                            ? "Episode approved"
                            : "Approve episode"}
                        </button>
                      </div>
                    </section>
                  ))
                )}
              </>
            )}
            {view === "Settings" && (
              <>
                <PageHeading
                  eyebrow="MAKE YOURSELF AT HOME"
                  title="Your academy, your way."
                  description="Manage your local learning profile and creative space."
                />
                <section
                  className="content-card"
                  aria-label="Unfinished form draft manager"
                >
                  <h2>Manage unfinished form drafts</h2>
                  <p>
                    {Object.keys(progress.formDrafts ?? {}).length} of 600 draft
                    fields stored for this learner. These are working copies,
                    not submitted evidence. Export before discarding. Removing
                    drafts never deletes saved attempts, reviews, daily plans,
                    records or approved Studio assets. In cloud mode wait for
                    server confirmation.
                  </p>
                  <button
                    className="btn outline"
                    onClick={() =>
                      downloadText(
                        "unfinished-form-drafts.json",
                        JSON.stringify(progress.formDrafts ?? {}, null, 2),
                        "application/json",
                      )
                    }
                  >
                    Export this learner’s form drafts
                  </button>
                  <details>
                    <summary>
                      Inspect and discard individual draft fields
                    </summary>
                    {Object.keys(progress.formDrafts ?? {}).map((key) => (
                      <p key={key} style={{ overflowWrap: "anywhere" }}>
                        <code>{key}</code>{" "}
                        <button
                          className="text-link"
                          aria-label={`Discard draft ${key}`}
                          onClick={() => {
                            if (
                              !window.confirm(
                                "Discard this unfinished field? Export it first if you need it. Saved submissions and Studio records will not be deleted.",
                              )
                            )
                              return;
                            setState((s) => {
                              const drafts = {
                                ...s.profiles[learner].formDrafts,
                              };
                              delete drafts[key];
                              return {
                                ...s,
                                profiles: {
                                  ...s.profiles,
                                  [learner]: {
                                    ...s.profiles[learner],
                                    formDrafts: drafts,
                                  },
                                },
                              };
                            });
                          }}
                        >
                          Discard field
                        </button>
                      </p>
                    ))}
                  </details>
                </section>
                <div className="settings-grid">
                  <section className="content-card">
                    <h2>Choose a learner</h2>
                    <p>
                      Two personal learning paths. These are browser-local
                      profiles, not authenticated accounts.
                    </p>
                    {[
                      {
                        id: "adult",
                        name: "Adult learner",
                        sub: "Creative director track · deeper explanations & production decisions",
                      },
                      {
                        id: "young",
                        name: "Young creator",
                        sub: "Explorer track · simple explanations & age-appropriate practice",
                      },
                    ].map((p) => (
                      <button
                        className={`profile-option ${learner === p.id ? "selected" : ""}`}
                        key={p.id}
                        onClick={() => {
                          setState((s) => ({ ...s, learner: p.id }));
                          setRunning(false);
                          setSessionSeconds(0);
                          notify(`Switched to ${p.name}.`);
                        }}
                      >
                        <span
                          className={`avatar ${p.id === "young" ? "young" : ""}`}
                        >
                          {p.id === "adult" ? "A" : "Y"}
                        </span>
                        <span>
                          <b>{cloud?.names[p.id] || p.name}</b>
                          <small>{p.sub}</small>
                        </span>
                        {learner === p.id && <CheckCircle2 size={20} />}
                      </button>
                    ))}
                    <h3>Appearance</h3>
                    <div className="tabs">
                      <button
                        aria-pressed={state.theme === "light"}
                        className={state.theme === "light" ? "active" : ""}
                        onClick={() =>
                          setState((s) => ({ ...s, theme: "light" }))
                        }
                      >
                        <Sun size={15} /> Light
                      </button>
                      <button
                        aria-pressed={state.theme === "dark"}
                        className={state.theme === "dark" ? "active" : ""}
                        onClick={() =>
                          setState((s) => ({ ...s, theme: "dark" }))
                        }
                      >
                        <Monitor size={15} /> Dark
                      </button>
                    </div>
                  </section>
                  <section className="content-card">
                    <Tag tone="peach">
                      {cloud
                        ? "AUTHENTICATED CLOUD WORKSPACE"
                        : "LOCAL PREVIEW · NOT PRODUCTION"}
                    </Tag>
                    <h2>About your saved work</h2>
                    {cloud ? (
                      <>
                        <p>
                          Progress and Studio records are saved to authenticated
                          PostgreSQL storage. Media is private. The cloud
                          indicator confirms server acknowledgements; failed
                          saves must be retried.
                        </p>
                        <p>
                          Both learners use this guardian account. Profile
                          switching is not a separate authentication boundary.
                          Sign out on shared devices.
                        </p>
                      </>
                    ) : (
                      <>
                        {/* local preview disclosure */}{" "}
                        <p>
                          Lesson progress, projects and metadata are stored in
                          localStorage. Uploaded files live in IndexedDB on this
                          browser/device only.
                        </p>
                        <p>
                          <b>
                            There is no cloud authentication or private
                            multi-user storage enabled.
                          </b>{" "}
                          Anyone using this browser can switch profiles. Do not
                          upload sensitive learner information. Clearing browser
                          data removes this preview’s work.
                        </p>
                        <p>
                          Supabase authentication, live database permissions,
                          cloud storage and a verified private deployment are
                          still pending.
                        </p>
                      </>
                    )}
                    <button
                      className="btn outline"
                      onClick={() =>
                        downloadText(
                          "animation-academy-metadata-backup.json",
                          JSON.stringify(state, null, 2),
                          "application/json",
                        )
                      }
                    >
                      <Download size={16} /> Export metadata backup
                    </button>
                    <p className="caption">
                      Metadata export does not include uploaded media. Download
                      individual original files from their cards.
                    </p>
                  </section>
                  <section className="content-card">
                    <h2>Curriculum maintenance</h2>
                    <p>
                      The teaching sequence is maintained in{" "}
                      <code>src/lib/curriculum.ts</code>, independently of page
                      components. Full editorial expansion is tracked in the
                      PRD.
                    </p>
                    <button
                      className="btn outline"
                      onClick={() =>
                        downloadText(
                          "academy-curriculum.json",
                          JSON.stringify(
                            curriculum || { stages, lessons, videos, tools },
                            null,
                            2,
                          ),
                          "application/json",
                        )
                      }
                    >
                      <Download size={16} /> Export curriculum
                    </button>
                  </section>
                  <section className="content-card">
                    <h2>Privacy & safety</h2>
                    <ul className="plain-list">
                      <li>No public scores or learner comparisons.</li>
                      <li>
                        No automatic posting or third-party AI generation.
                      </li>
                      <li>Flow generation is adult-only (18+).</li>
                      <li>
                        Use original or licensed assets and voices with consent.
                      </li>
                    </ul>
                    <button
                      className="danger-link"
                      disabled={!!cloud}
                      onClick={() => setConfirmReset(true)}
                    >
                      Reset local metadata…
                    </button>
                    {confirmReset && (
                      <div className="notice warning">
                        <span>
                          This removes all local metadata and progress. Media
                          will not be deleted. Export a backup first.
                        </span>
                        <button
                          className="btn danger"
                          disabled={!!cloud}
                          onClick={() => {
                            if (cloud) return;
                            setState((s) => ({ ...initial, theme: s.theme }));
                            setConfirmReset(false);
                            notify("Local metadata reset.");
                          }}
                        >
                          Confirm reset
                        </button>
                        <button
                          className="text-link"
                          onClick={() => setConfirmReset(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </section>
                </div>
              </>
            )}
          </main>
          <footer className="app-footer">
            <span>
              animation academy <span className="footer-dot">·</span> Learn.
              Create. Animate.
            </span>
            <span>
              Drafts auto-save in this learner profile; cloud mode requires
              server save confirmation. Files/passwords/consent are not
              auto-restored. <Sparkles size={12} />
            </span>
          </footer>
        </div>
        {toast && (
          <div role="status" className="toast">
            <CheckCircle2 size={19} />
            {toast}
            <button
              className="icon-btn"
              onClick={() => setToast("")}
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
        )}
        {modal && (
          <RecordEditor
            cloudMode={!!cloud}
            module={modal.module}
            record={modal.record}
            records={state.records}
            onClose={() => setModal(null)}
            onSave={async (values, file) => {
              try {
                let stored: StoredFile | undefined;

                if (values.kind === "publishing") {
                  const e = state.records.find((r) => r.id === values.episode);
                  if (
                    !e ||
                    !["Approved", "Published"].includes(e.status) ||
                    !canApproveEpisode(e)
                  )
                    throw new Error(
                      "Approve the episode’s quality checks before recording publication.",
                    );
                }
                if (file)
                  stored = await (cloud
                    ? storeCloudFile(file)
                    : storeFile(file));
                const saved = saveRecord(modal.record, {
                  ...values,
                  ...(isWorkspace
                    ? {
                        lessonId:
                          lessons.find(
                            (l) => values.lesson === `Day ${l.day}: ${l.title}`,
                          )?.id ?? modal.record?.lessonId,
                      }
                    : {}),
                  ...(stored ? { file: stored } : {}),
                  owner: isWorkspace
                    ? view === "Shared workspace"
                      ? "shared"
                      : learner
                    : learner,
                });
                putRecord(saved);
                setModal(null);
                notify(
                  cloud
                    ? "Change queued. Check the cloud save indicator for server confirmation."
                    : `${modal.module.singular} saved in this browser.`,
                );
              } catch (e) {
                throw e;
              }
            }}
          />
        )}
        {detail && (
          <div className="modal-overlay" onClick={() => setDetail(null)}>
            <section
              className="modal detail-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="detail-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="eyebrow">
                    {modules.find((m) => m.id === detail.kind)?.title ||
                      "Learning workspace"}{" "}
                    · VERSION {detail.version}
                  </span>
                  <h2 id="detail-title">{detail.title}</h2>
                </div>
                <button
                  className="icon-btn"
                  aria-label="Close details"
                  autoFocus
                  onClick={() => setDetail(null)}
                >
                  <X size={21} />
                </button>
              </div>
              <div className="modal-body">
                <div className="detail-tags">
                  <Tag
                    tone={detail.status === "Approved" ? "green" : "neutral"}
                  >
                    {detail.status}
                  </Tag>
                  <span className="caption">
                    Updated {new Date(detail.updated).toLocaleString()}
                  </span>
                </div>
                {detail.file ? (
                  <FilePreview file={detail.file as StoredFile} />
                ) : null}
                <dl className="detail-fields">
                  {Object.entries(detail)
                    .filter(
                      ([k, v]) =>
                        ![
                          "id",
                          "title",
                          "kind",
                          "owner",
                          "created",
                          "updated",
                          "version",
                          "history",
                          "file",
                          "checks",
                          "status",
                          "parentId",
                        ].includes(k) && v,
                    )
                    .map(([k, v]) => (
                      <div key={k}>
                        <dt>
                          {(
                            modules.find((m) => m.id === detail.kind) ||
                            workspaceModule
                          ).fields.find((f) => f.key === k)?.label || k}
                        </dt>
                        <dd>
                          {[
                            "project",
                            "episode",
                            "character",
                            "scene",
                          ].includes(k)
                            ? projectName(v)
                            : String(v)}
                        </dd>
                      </div>
                    ))}
                </dl>
                <h3>
                  <History size={17} /> Preserved revisions
                </h3>
                {detail.history.length === 0 ? (
                  <p className="caption">
                    No earlier revisions. Each save preserves the previous
                    state.
                  </p>
                ) : (
                  detail.history.map((h, i) => (
                    <details key={`${h.version}-${i}`}>
                      <summary>
                        Version {h.version} ·{" "}
                        {new Date(h.saved).toLocaleString()}
                      </summary>
                      <pre>{JSON.stringify(h.data, null, 2)}</pre>
                    </details>
                  ))
                )}
                <div className="notice">
                  <Lock size={17} />
                  <span>
                    Approved and published revisions cannot be edited. Create a
                    new version to preserve the original.
                  </span>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn outline"
                  onClick={() =>
                    downloadText(
                      `${detail.title}.json`,
                      JSON.stringify(detail, null, 2),
                      "application/json",
                    )
                  }
                >
                  <Download size={15} /> Export
                </button>
                {detail.kind === "workspace" && (
                  <button
                    className="btn outline"
                    onClick={() => {
                      const target =
                        detail.category === "Prompt"
                          ? "prompts"
                          : detail.category === "Script"
                            ? "episodes"
                            : detail.category === "Storyboard"
                              ? "storyboards"
                              : "media";
                      const promoted = saveRecord(undefined, {
                        ...detail,
                        id: crypto.randomUUID(),
                        kind: target,
                        title: detail.title,
                        status: "Experimental",
                        sourceAssignment: detail.id,
                        project: "",
                        episode: "",
                        created: new Date().toISOString(),
                        history: [],
                      });
                      putRecord(promoted);
                      setDetail(null);
                      notify(
                        "Promoted to Studio as an experimental asset. Link a project and review before approval.",
                      );
                    }}
                  >
                    <ArrowUpRight size={15} /> Promote to Studio
                  </button>
                )}
                {["Approved", "Published"].includes(detail.status) ? (
                  <button
                    className="btn primary"
                    onClick={() => {
                      const copy = newVersion(detail);
                      putRecord(copy);
                      setDetail(copy);
                      notify(
                        "New draft version created. Approved original preserved.",
                      );
                    }}
                  >
                    <Plus size={15} /> New draft version
                  </button>
                ) : (
                  <button
                    className="btn primary"
                    onClick={() => {
                      setModal({
                        module:
                          modules.find((m) => m.id === detail.kind) ||
                          workspaceModule,
                        record: detail,
                      });
                      setDetail(null);
                    }}
                  >
                    <FileText size={15} /> Edit & save revision
                  </button>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </FormDraftProvider>
  );
}
function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="page-heading inner-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}
function SearchBox({
  value,
  onChange,
  placeholder = "Search your resources…",
}: {
  value: string;
  onChange: (s: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="search-box">
      <Search size={17} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          className="icon-btn"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X size={14} />
        </button>
      )}
    </label>
  );
}
function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="stat-card">
      <span className="stat-icon green">
        <Icon size={22} />
      </span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
function LessonAssessment({
  lesson,
  completed,
  onComplete,
  evidenceOptions = [],
  savedEvidence,
}: {
  evidenceOptions?: RecordData[];
  savedEvidence?: PracticeEvidence;
  lesson: Lesson;
  completed: boolean;
  onComplete: (a: string, r: string, evidenceId?: string) => void;
}) {
  const [answer, setAnswer] = useDraftState(`legacy:${lesson.id}:answer`, "");
  const [reflection, setReflection] = useDraftState(
    `legacy:${lesson.id}:reflection`,
    "",
  );
  const [checks, setChecks] = useDraftState(`legacy:${lesson.id}:checks`, [
    false,
    false,
    false,
  ]);
  const [evidenceId, setEvidenceId] = useDraftState(
    `legacy:${lesson.id}:evidence`,
    "",
  );
  const [error, setError] = useState("");
  return (
    <section
      className="content-card assessment-card"
      aria-label="Legacy lesson completion"
    >
      <span className="eyebrow">PAUSE. NOTICE. GROW.</span>
      <h2>Your knowledge check & reflection</h2>
      {completed ? (
        <div className="completed-message">
          <CheckCircle2 size={25} />
          <div>
            <h3>You’ve completed this lesson.</h3>
            <p>
              You made something, checked your understanding, and reflected on
              your choices. This is self-assessed completion, not certified
              skill mastery.
            </p>
            {savedEvidence && (
              <p>
                Portfolio evidence: {savedEvidence.recordTitle} · version{" "}
                {savedEvidence.recordVersion} · {savedEvidence.review}. Original
                record and revisions remain in your workspace.
              </p>
            )}
          </div>
        </div>
      ) : (
        <>
          <label className="form-label">
            {lesson.question}
            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write a short answer…"
            />
          </label>
          <details className="answer-help">
            <summary>Need a hint?</summary>
            <p>
              Look for this idea in today’s explanation. Expected concept:{" "}
              {lesson.answer}. Put it in the field above to check your
              understanding.
            </p>
          </details>
          <h3>Review your practical work</h3>
          {lesson.criteria.map((c, i) => (
            <label className="check-field" key={c}>
              <input
                type="checkbox"
                checked={checks[i]}
                onChange={(e) =>
                  setChecks((s) =>
                    s.map((v, j) => (j === i ? e.target.checked : v)),
                  )
                }
              />
              <span>{c}</span>
            </label>
          ))}
          <label className="form-label">
            {lesson.reflection[0]} What would you try differently?
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Write at least one specific sentence (20 characters)…"
              rows={3}
            />
          </label>
          <p className="caption">
            Practical criteria are self-assessed, not independently graded.
            Workspace records follow this session’s local or cloud saving mode;
            wait for cloud save confirmation when signed in. Watching a video
            alone never demonstrates mastery.
          </p>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {lesson.workshop && (
            <label className="form-label">
              Submitted practical evidence
              <select
                value={evidenceId}
                onChange={(e) => setEvidenceId(e.target.value)}
              >
                <option value="">
                  Select your submitted workspace project…
                </option>
                {evidenceOptions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title} · v{r.version}
                    {r.owner === "shared" ? " · shared exercise" : ""}
                  </option>
                ))}
              </select>
              <small>
                Create a project in My workspace (or Shared workspace), choose
                this lesson and status Submitted, save your study, then return
                here. A linked submission records practice, not independent
                reviewer approval.
              </small>
            </label>
          )}
          <button
            className="btn primary"
            onClick={() => {
              if (
                lesson.workshop &&
                !evidenceOptions.some((r) => r.id === evidenceId)
              ) {
                setError(
                  "Submit and select practical evidence for this lesson before completing it.",
                );
                return;
              }
              if (!validateCompletion(answer, lesson.answer, checks)) {
                setError(
                  "Check your answer and confirm all three practical criteria. The hint explains the expected concept.",
                );
                return;
              }
              if (reflection.trim().length < 20) {
                setError(
                  "Add a specific reflection of at least 20 characters.",
                );
                return;
              }
              onComplete(answer, reflection, evidenceId);
              setError("");
            }}
          >
            <CheckCircle2 size={17} /> Complete this lesson
          </button>
        </>
      )}
    </section>
  );
}
function RecordEditor({
  cloudMode = false,
  module,
  record,
  records,
  onClose,
  onSave,
}: {
  cloudMode?: boolean;
  module: Module;
  record?: RecordData;
  records: RecordData[];
  onClose: () => void;
  onSave: (values: Partial<RecordData>, file?: File) => Promise<void>;
}) {
  const [values, setValues, discardDraft] = useDraftState<
    Record<string, unknown>
  >(
    `record:${module.id}:${record?.id ?? "new"}:${record?.version ?? 0}`,
    record
      ? { ...record }
      : {
          ...Object.fromEntries(
            module.fields
              .filter((f) => f.type !== "file")
              .map((f) => [f.key, ""]),
          ),
          title: "",
          kind: module.id,
          status: module.id === "tasks" ? "To do" : "Draft",
        },
  );
  const [file, setFile] = useState<File>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !el) return;
      const focusables = el.querySelectorAll<HTMLElement>(
        "button:not(:disabled), input, textarea, select, a[href]",
      );
      const first = focusables[0],
        last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        last?.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first?.focus();
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, []);
  function set(key: string, value: string) {
    setValues((v) => ({
      ...v,
      [key]: value,
      ...(key === "project" ? { episode: "", character: "", scene: "" } : {}),
      ...(key === "episode" ? { scene: "" } : {}),
    }));
  }
  const statusOptions =
    module.id === "tasks"
      ? ["To do", "In progress", "Blocked", "Done"]
      : module.id === "workspace"
        ? ["Draft", "Submitted", "Needs revision", "Reviewed"]
        : ["Draft", "Experimental", "In review", "Approved", "Rejected"];
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={ref}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-title"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            if (!String(values.title || "").trim()) {
              setError("A title is required.");
              return;
            }
            setBusy(true);
            try {
              await onSave(
                { ...values, kind: module.id } as Partial<RecordData>,
                file,
              );
              discardDraft();
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Could not save your work.",
              );
              setBusy(false);
            }
          }}
        >
          <div className="modal-header">
            <div>
              <span className="eyebrow">A PLACE FOR YOUR NEXT IDEA</span>
              <h2 id="editor-title">
                {record ? "Edit" : "New"} {module.singular}
              </h2>
            </div>
            <button
              className="icon-btn"
              type="button"
              aria-label="Close editor"
              onClick={onClose}
            >
              <X size={21} />
            </button>
          </div>
          <div className="modal-body">
            <label className="form-label">
              {module.singular === "character"
                ? "Character name"
                : "Title / name"}{" "}
              <span className="orange">*</span>
              <input
                autoFocus
                required
                maxLength={180}
                value={String(values.title || "")}
                onChange={(e) => set("title", e.target.value)}
                placeholder={`Give your ${module.singular} a name…`}
              />
            </label>
            <button type="button" className="text-link" onClick={discardDraft}>
              Discard unfinished form draft
            </button>
            <p className="caption">
              Closing preserves unfinished fields. Saving creates a record and
              clears this editor draft. Other practice forms retain text for
              revision; files must be reselected after reopening.
            </p>
            <div className="form-grid">
              {module.fields.map((f) => {
                const val = String(values[f.key] ?? "");
                let options = f.options || [];
                if (
                  ["project", "episode", "character", "scene"].includes(
                    f.type || "",
                  )
                ) {
                  const kind = {
                    project: "projects",
                    episode: "episodes",
                    character: "characters",
                    scene: "scenes",
                  }[f.type as string];
                  const opts = records.filter(
                    (r) =>
                      r.kind === kind &&
                      (!values.project ||
                        kind === "projects" ||
                        r.project === values.project),
                  );
                  return (
                    <label className="form-label" key={f.key}>
                      {f.label}
                      <select
                        value={val}
                        onChange={(e) => set(f.key, e.target.value)}
                      >
                        <option value="">Not linked yet</option>
                        {opts.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                }
                return (
                  <label
                    className={`form-label ${f.type === "textarea" || f.type === "file" ? "span-two" : ""}`}
                    key={f.key}
                  >
                    {f.label}
                    {f.type === "textarea" ? (
                      <textarea
                        rows={f.key === "script" ? 10 : 3}
                        value={val}
                        onChange={(e) => set(f.key, e.target.value)}
                        placeholder={`Add ${f.label.toLowerCase()}…`}
                      />
                    ) : f.type === "select" ? (
                      <select
                        value={val}
                        onChange={(e) => set(f.key, e.target.value)}
                      >
                        <option value="">Choose…</option>
                        {options.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : f.type === "file" ? (
                      <span className="file-upload">
                        <Upload size={22} />
                        <span>
                          {file
                            ? file.name
                            : record?.file
                              ? (record.file as StoredFile).name
                              : "Choose an image, video, audio, PDF or text file"}
                        </span>
                        <input
                          type="file"
                          aria-label={f.label}
                          accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,video/quicktime,audio/*,application/pdf,text/plain,text/vtt"
                          onChange={(e) => setFile(e.target.files?.[0])}
                        />
                        <small>
                          Stored on this device only · originals are never
                          overwritten
                        </small>
                      </span>
                    ) : (
                      <input
                        type={f.type || "text"}
                        min={f.type === "number" ? 0 : undefined}
                        value={val}
                        onChange={(e) => set(f.key, e.target.value)}
                      />
                    )}
                  </label>
                );
              })}
            </div>
            <label className="form-label">
              Status
              <select
                value={String(values.status || "Draft")}
                onChange={(e) => set("status", e.target.value)}
              >
                {statusOptions.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            {values.status === "Approved" && (
              <div className="notice">
                <Lock size={16} />
                <span>
                  This revision will be locked. Further changes require a new
                  draft version.
                  {module.id === "episodes"
                    ? " All episode quality checks must pass first."
                    : ""}
                </span>
              </div>
            )}
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
          </div>
          <div className="modal-footer">
            <span className="caption">
              {cloudMode
                ? "Cloud workspace · check save confirmation above"
                : "Saved in this browser · not cloud storage"}
            </span>
            <button className="btn outline" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="btn primary" type="submit" disabled={busy}>
              <Save size={16} />
              {busy ? "Saving…" : "Save " + module.singular}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

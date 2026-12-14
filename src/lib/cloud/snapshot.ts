import { type AcademyState, validateState, canonical } from "./model";
import type { RecordData } from "../studio";
export type CloudSnapshot = {
  profile: {
    id: string;
    display_name: string;
    sync_revision: number;
    last_operation: string | null;
  };
  learners: {
    id: string;
    guardian_id: string;
    track: string;
    display_name: string;
    progress: AcademyState["profiles"][string];
  }[];
  projects: { owner_id: string; document: RecordData }[];
  records: { owner_id: string; document: RecordData }[];
};
export function ownedState(
  snapshot: CloudSnapshot,
  userId: string,
): AcademyState {
  if (!snapshot?.profile || snapshot.profile.id !== userId)
    throw new Error("Cloud account ownership check failed");
  if (
    snapshot.learners.some((l) => l.guardian_id !== userId) ||
    snapshot.learners.length !== 2 ||
    new Set(snapshot.learners.map((l) => l.track)).size !== 2
  )
    throw new Error("Cloud learner ownership check failed");
  const state: AcademyState = {
    records: [...snapshot.projects, ...snapshot.records]
      .filter((r) => r.owner_id === userId)
      .map((r) => r.document),
    profiles: Object.fromEntries(
      snapshot.learners.map((l) => [l.track, l.progress]),
    ),
    learner: "adult",
    theme: "dark",
  };
  validateState(state);
  return state;
}
export function sameCloudContents(a: AcademyState, b: AcademyState) {
  return (
    canonical({
      profiles: a.profiles,
      records: [...a.records].sort((x, y) => x.id.localeCompare(y.id)),
    }) ===
    canonical({
      profiles: b.profiles,
      records: [...b.records].sort((x, y) => x.id.localeCompare(y.id)),
    })
  );
}

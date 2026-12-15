import { validateLearningTransition } from "@/lib/learning-system";
import { validateBrainTransition } from "@/lib/brain";
import { validateDailyTransition } from "@/lib/daily-learning";
import { validateReviewTransition } from "@/lib/learning-review";
import { ownedState } from "@/lib/cloud/snapshot";
import { authenticated, assertWrite, failure } from "@/lib/cloud/server";
import { validateState } from "@/lib/cloud/model";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const { db, user } = await authenticated();
    const { error: init } = await db.rpc("bootstrap_academy");
    if (init) throw new Error(init.message);
    const { data: snapshot, error } = await db.rpc("load_academy_state");
    if (error || !snapshot)
      throw new Error(error?.message || "Cloud snapshot unavailable");
    const profile = { data: snapshot.profile };
    const learners = { data: snapshot.learners };
    const projects = { data: snapshot.projects };
    const records = { data: snapshot.records };
    const own = [...(projects.data || []), ...(records.data || [])]
      .filter(
        (r: { owner_id: string; document: unknown }) => r.owner_id === user.id,
      )
      .map((r: { document: unknown }) => r.document);
    const shared = [...(projects.data || []), ...(records.data || [])]
      .filter(
        (r: { owner_id: string; document: unknown }) => r.owner_id !== user.id,
      )
      .map((r: { document: unknown }) => r.document);
    return Response.json(
      {
        account: {
          id: user.id,
          email: user.email,
          name: profile.data!.display_name,
        },
        revision: profile.data!.sync_revision,
        learners: learners.data,
        shared,
        state: {
          records: own,
          profiles: Object.fromEntries(
            (learners.data || []).map(
              (l: { track: string; progress: unknown }) => [
                l.track,
                l.progress,
              ],
            ),
          ),
          learner: "adult",
          theme: "dark",
        },
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    return failure(e);
  }
}
export async function POST(request: Request) {
  try {
    assertWrite(request);
    const { db, user } = await authenticated();
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 3 * 1024 * 1024)
      throw new Error(
        "Cloud state exceeds the 3 MB deployment limit. Export a backup before continuing.",
      );
    const { state, revision, operation } = JSON.parse(raw);
    validateState(state);
    if (
      !Number.isSafeInteger(revision) ||
      revision < 0 ||
      typeof operation !== "string"
    )
      throw new Error("Invalid save revision");
    const { data: previous, error: previousError } =
      await db.rpc("load_academy_state");
    if (previousError || !previous)
      throw new Error("Cannot validate review history before saving");
    // A retry of an acknowledged operation is handled by the database's idempotency key.
    if (previous.profile.last_operation !== operation) {
      const owned = ownedState(previous, user.id);
      validateReviewTransition(owned, state);
      for (const learner of ["adult", "young"]) {
        validateLearningTransition(
          owned.profiles[learner].learningSystem,
          state.profiles[learner].learningSystem,
          learner,
          state.records,
        );
        validateBrainTransition(
          owned.profiles[learner].brain,
          state.profiles[learner].brain,
        );
        validateDailyTransition(
          owned.profiles[learner].dailyLearning,
          state.profiles[learner].dailyLearning,
        );
      }
    }
    const { data, error } = await db.rpc("save_academy_state", {
      expected_revision: revision,
      operation_id: operation,
      payload: state,
    });
    if (error) throw new Error(error.message);
    return Response.json(
      { revision: data },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    return failure(e);
  }
}

export type SyncStatus = "saved" | "saving" | "failed" | "conflict";
export type SaveRequest<T> = { state: T; revision: number; operation: string };
/** One in-flight operation. A failed/uncertain request retries the identical ID and payload. */
export class CloudSync<T> {
  private pending?: T;
  private flight?: SaveRequest<T>;
  private running = false;
  private stopped = false;
  status: SyncStatus = "saved";
  error = "";
  constructor(
    public revision: number,
    private send: (request: SaveRequest<T>) => Promise<number>,
    private report: (status: SyncStatus, error: string) => void,
  ) {}
  enqueue(state: T) {
    if (this.stopped) return;
    this.pending = state;
    if (this.status !== "failed" && this.status !== "conflict")
      void this.flush();
  }
  async retry() {
    if (this.status === "conflict") return;
    await this.flush();
  }
  dispose() {
    this.stopped = true;
  }
  private set(status: SyncStatus, error = "") {
    this.status = status;
    this.error = error;
    if (!this.stopped) this.report(status, error);
  }
  private async flush() {
    if (this.running || this.stopped) return;
    this.running = true;
    try {
      while (!this.stopped && (this.flight || this.pending !== undefined)) {
        if (!this.flight) {
          this.flight = {
            state: this.pending!,
            revision: this.revision,
            operation: crypto.randomUUID(),
          };
          this.pending = undefined;
        }
        this.set("saving");
        try {
          this.revision = await this.send(this.flight);
          this.flight = undefined;
        } catch (e) {
          const error = e instanceof Error ? e.message : "Network failure";
          this.set(error.includes("CONFLICT") ? "conflict" : "failed", error);
          return;
        }
      }
      if (!this.stopped) this.set("saved");
    } finally {
      this.running = false;
    }
  }
}

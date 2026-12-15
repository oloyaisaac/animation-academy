"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
} from "react";
import { draftMatches, type FormDrafts } from "@/lib/form-drafts";
type DraftContext = {
  drafts: FormDrafts;
  update: (
    key: string,
    change: SetStateAction<unknown>,
    fallback: unknown,
  ) => void;
};
const Context = createContext<DraftContext | undefined>(undefined);
const Scope = createContext("");
export function FormDraftProvider({
  drafts,
  update,
  children,
}: DraftContext & { children: ReactNode }) {
  return (
    <Context.Provider value={{ drafts, update }}>{children}</Context.Provider>
  );
}
export function FormDraftScope({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  const parent = useContext(Scope);
  return <Scope.Provider value={`${parent}/${id}`}>{children}</Scope.Provider>;
}
/** Use only for learning/production inputs. Never auth secrets, consent or transient notices. */
export function useDraftState<T>(
  key: string,
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const context = useContext(Context);
  const scope = useContext(Scope);
  const [fallback, setFallback] = useState(initial);
  const path = `${scope}/${key}`;
  const restored = context && Object.hasOwn(context.drafts, path);
  const valid = !restored || draftMatches(context!.drafts[path], fallback);
  useEffect(() => {
    if (!valid) {
      const timer = setTimeout(
        () =>
          window.dispatchEvent(
            new CustomEvent("academy-draft-warning", {
              detail:
                "An incompatible saved form draft was not restored. Its original data is retained in your export; this form uses safe defaults until you edit or discard it.",
            }),
          ),
        0,
      );
      return () => clearTimeout(timer);
    }
  }, [path, valid]);
  const value = restored && valid ? (context!.drafts[path] as T) : fallback;
  const set: Dispatch<SetStateAction<T>> = (change) => {
    if (!context) {
      setFallback(change);
      return;
    }
    context.update(
      path,
      typeof change === "function"
        ? (previous: unknown) =>
            (change as (p: T) => T)(
              draftMatches(previous, fallback) ? (previous as T) : fallback,
            )
        : change,
      fallback,
    );
  };
  return [
    value,
    set,
    () => {
      setFallback(
        typeof initial === "function" ? (initial as () => T)() : initial,
      );
      context?.update(path, undefined, fallback);
    },
  ];
}

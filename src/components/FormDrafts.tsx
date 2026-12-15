"use client";
import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
} from "react";
import type { FormDrafts } from "@/lib/form-drafts";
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
): [T, Dispatch<SetStateAction<T>>] {
  const context = useContext(Context);
  const scope = useContext(Scope);
  const [fallback, setFallback] = useState(initial);
  const path = `${scope}/${key}`;
  const value =
    context && Object.hasOwn(context.drafts, path)
      ? (context.drafts[path] as T)
      : fallback;
  const set: Dispatch<SetStateAction<T>> = (change) => {
    if (!context) {
      setFallback(change);
      return;
    }
    context.update(path, change as SetStateAction<unknown>, fallback);
  };
  return [value, set];
}

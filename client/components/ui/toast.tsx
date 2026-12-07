"use client";

import { useEffect, useSyncExternalStore } from "react";
import { AlertCircle, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error";

export type Toast = {
  id: number;
  variant: ToastVariant;
  title: string;
  description?: string;
};

type ToastInput = Omit<Toast, "id"> & { duration?: number };

// A tiny module-level store: any client component can call toast() without a provider.
let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();
const EMPTY: Toast[] = [];

function emit() {
  for (const listener of listeners) listener();
}

export function dismissToast(id: number) {
  clearTimeout(timers.get(id));
  timers.delete(id);
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

export function toast({ duration = 6000, ...input }: ToastInput) {
  const id = nextId++;
  // Keep at most three on screen; the oldest leaves first.
  toasts = [...toasts, { id, ...input }].slice(-3);
  timers.set(id, setTimeout(() => dismissToast(id), duration));
  emit();
  return id;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function Toaster({ closeLabel }: { closeLabel: string }) {
  const items = useSyncExternalStore(subscribe, () => toasts, () => EMPTY);

  useEffect(() => {
    if (!items.length) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismissToast(items[items.length - 1].id);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [items]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3 top-20 z-[60] flex flex-col items-stretch gap-3 sm:inset-x-auto sm:top-auto sm:right-5 sm:bottom-5 sm:w-96"
    >
      {items.map((t) => (
        <div
          key={t.id}
          role={t.variant === "error" ? "alert" : "status"}
          className="toast-in pointer-events-auto flex gap-4 rounded-2xl border border-line bg-white p-4 pr-3 shadow-[0_20px_48px_-16px_rgba(18,36,29,0.35)]"
        >
          <span
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-full",
              t.variant === "success" ? "bg-polder text-linen" : "bg-alert/10 text-alert",
            )}
          >
            {t.variant === "success" ? <Check className="size-4.5" /> : <AlertCircle className="size-4.5" />}
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="font-medium leading-snug text-ink">{t.title}</p>
            {t.description && <p className="mt-1 text-sm leading-relaxed text-stone">{t.description}</p>}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label={closeLabel}
            className="grid size-8 shrink-0 place-items-center rounded-full text-stone transition-colors hover:bg-linen hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

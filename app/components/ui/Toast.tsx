"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { X } from "lucide-react";

type ToastItem = {
  id: string;
  title?: string;
  description: string;
  variant?: "success" | "error" | "info";
};

type ToastOptions = {
  title?: string;
  description: string;
  variant?: "success" | "error" | "info";
  duration?: number;
};

type ToastContextValue = {
  toast: (options: ToastOptions) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({
      title,
      description,
      variant = "info",
      duration = 3500,
    }: ToastOptions) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const next: ToastItem = { id, title, description, variant };
      setToasts((prev) => [...prev, next]);

      window.setTimeout(() => remove(id), duration);
    },
    [remove]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={remove} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return ctx;
}

function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex w-[320px] flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-2xl border bg-background p-4 shadow-lg ring-1 ring-black/5 ${
            toast.variant === "error"
              ? "border-red-200"
              : toast.variant === "success"
                ? "border-green-200"
                : "border-border"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              {toast.title && (
                <p className="text-sm font-medium text-foreground">
                  {toast.title}
                </p>
              )}
              <p className="text-sm text-muted-foreground">
                {toast.description}
              </p>
            </div>

            <button
              onClick={() => onDismiss(toast.id)}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Dismiss"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

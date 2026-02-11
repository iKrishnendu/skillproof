"use client";

import * as React from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export function Textarea({
  label,
  hint,
  className = "",
  ...props
}: TextareaProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}

      <textarea
        className={`
          w-full resize-none rounded-xl bg-background px-4 py-3
          text-base text-foreground shadow-sm
          ring-1 ring-border
          placeholder:text-muted-foreground
          focus:outline-none focus:ring-2 focus:ring-blue-600
          ${className}
        `}
        {...props}
      />

      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}

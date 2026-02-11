import * as React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className,
  ...props
}: InputProps) {
  return (
    <div className="space-y-2 w-full">
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}

      {/* Input */}
      <input
        {...props}
        className={`
          w-full rounded-xl
          bg-background px-4 py-3
          text-base
          ring-1 ring-border
          placeholder:text-muted-foreground
          focus:outline-none
          focus:ring-2 focus:ring-blue-600
          disabled:opacity-60 disabled:cursor-not-allowed
          ${error ? "ring-red-500 focus:ring-red-500" : ""}
          ${className ?? ""}
        `}
      />

      {/* Helper / Error */}
      {error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : helperText ? (
        <p className="text-sm text-muted-foreground">{helperText}</p>
      ) : null}
    </div>
  );
}

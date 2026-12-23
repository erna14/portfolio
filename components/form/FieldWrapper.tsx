"use client";

import type { ReactNode } from "react";

type FieldWrapperProps = {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
};

export function FieldWrapper({
  label,
  htmlFor,
  error,
  children,
}: FieldWrapperProps) {
  return (
    <div className="relative w-full">
      <label htmlFor={htmlFor} className="eyebrow mb-2 block">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-2 text-xs text-red-300" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

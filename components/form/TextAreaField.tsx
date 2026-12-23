"use client";

import type { ChangeEventHandler } from "react";
import { FieldWrapper } from "./FieldWrapper";

type TextAreaFieldProps = {
  label: string;
  name: string;
  placeholder?: string;
  value?: string;
  error?: string;
  rows?: number;
  required?: boolean;
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
};

export default function TextAreaField({
  label,
  name,
  placeholder,
  value = "",
  error,
  rows = 5,
  required,
  onChange,
}: TextAreaFieldProps) {
  return (
    <FieldWrapper label={label} htmlFor={name} error={error}>
      <textarea
        id={name}
        name={name}
        className="input-styles resize-y"
        placeholder={placeholder}
        value={value}
        rows={rows}
        required={required}
        onChange={onChange}
      />
    </FieldWrapper>
  );
}

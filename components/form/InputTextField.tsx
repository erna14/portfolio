"use client";

import type { ChangeEventHandler, HTMLInputTypeAttribute } from "react";
import { FieldWrapper } from "./FieldWrapper";

type InputTextFieldProps = {
  label: string;
  name: string;
  placeholder?: string;
  value?: string;
  error?: string;
  type?: HTMLInputTypeAttribute;
  required?: boolean;
  autoComplete?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};

export default function InputTextField({
  label,
  name,
  placeholder,
  value = "",
  error,
  type = "text",
  required,
  autoComplete,
  onChange,
}: InputTextFieldProps) {
  return (
    <FieldWrapper label={label} htmlFor={name} error={error}>
      <input
        id={name}
        name={name}
        className="input-styles"
        type={type}
        placeholder={placeholder}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={onChange}
      />
    </FieldWrapper>
  );
}

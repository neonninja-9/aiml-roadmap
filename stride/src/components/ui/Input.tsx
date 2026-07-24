import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", id, ...props }: InputProps) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="block font-mono-label text-label-mono text-primary mb-2">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full lined-input text-body-md text-primary placeholder:text-outline ${className}`}
        {...props}
      />
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className = "", id, ...props }: TextareaProps) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="block font-mono-label text-label-mono text-primary mb-2">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`w-full lined-input text-body-md text-primary placeholder:text-outline resize-none ${className}`}
        {...props}
      />
    </div>
  );
}

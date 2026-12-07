"use client";

import { track } from "@/lib/analytics";
import { cx } from "@/lib/utils";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const control =
  "w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-ink outline-none placeholder:text-moss/60 focus:border-mint";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

const variants = {
  primary: "bg-mint text-white hover:bg-mint-deep",
  secondary: "border border-line bg-card text-ink hover:border-ink",
  ghost: "text-ink hover:bg-paper-deep",
  danger: "text-danger hover:bg-[#f8e6e2]",
};

export const Button = ({ variant = "primary", className, type = "button", ...props }: ButtonProps) => (
  <button
    type={type}
    className={cx(
      "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
      variants[variant],
      className,
    )}
    {...props}
  />
);

export const TextInput = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input className={cx(control, className)} {...props} />
);

export const TextArea = ({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea className={cx(control, "min-h-28 resize-y leading-6", className)} {...props} />
);

export const Select = ({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <div className="relative">
    <select className={cx(control, "appearance-none pr-10", className)} {...props} />
    <svg viewBox="0 0 20 20" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-moss">
      <path d="M5.5 7.5 10 12l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const Field = ({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
}) => (
  <div>
    <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
      {label}
    </label>
    {hint ? <p className="mt-0.5 text-xs leading-5 text-moss">{hint}</p> : null}
    <div className="mt-1.5">{children}</div>
  </div>
);

export const PrintBar = ({ hint, event }: { hint?: string; event?: "resume_downloaded" | "invoice_downloaded" }) => {
  const handlePrint = () => {
    if (event) track(event);
    window.print();
  };
  return (
    <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-3">
      <p className="max-w-md text-xs leading-5 text-moss">
        {hint ?? "Opens the print dialog. Choose Save as PDF. The file is text, and nothing is uploaded."}
      </p>
      <Button onClick={handlePrint}>Download PDF</Button>
    </div>
  );
};

import React from 'react';
import { AlertCircle } from 'lucide-react';

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  /** e.g. "12/80" character counter shown on the right of the label */
  counter?: string;
  children: React.ReactNode;
  className?: string;
}

/** Shared label + error + hint layout used by every form control. */
export const FieldShell: React.FC<FieldShellProps> = ({
  id, label, required, error, hint, counter, children, className = '',
}) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    <div className="flex items-center justify-between gap-2">
      <label htmlFor={id} className="text-xs font-bold text-[#3B241C] tracking-wide">
        {label}
        {required && <span className="text-red-600 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {counter && <span className="text-[10px] font-semibold text-[#A87952] tabular-nums">{counter}</span>}
    </div>
    {children}
    {error ? (
      <p id={`${id}-error`} role="alert" className="flex items-center gap-1 text-[11px] font-semibold text-red-600">
        <AlertCircle className="w-3 h-3 shrink-0" /> {error}
      </p>
    ) : hint ? (
      <p id={`${id}-hint`} className="text-[11px] text-[#A87952]">{hint}</p>
    ) : null}
  </div>
);

export const controlClass = (hasError: boolean, disabled?: boolean) =>
  [
    'w-full rounded-xl border bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#3B241C] placeholder:text-[#A87952]/60',
    'outline-none transition-all focus:ring-2',
    hasError
      ? 'border-red-400 focus:ring-red-200 focus:border-red-500'
      : 'border-[#A87952]/30 focus:ring-[#C69A55]/30 focus:border-[#C69A55]',
    disabled ? 'opacity-60 cursor-not-allowed' : '',
  ].join(' ');

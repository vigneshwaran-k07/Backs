import React from 'react';
import { Control, FieldValues, Path, UseControllerProps, useController } from 'react-hook-form';
import { FieldShell, controlClass } from './FieldShell';

type TextFieldType = 'text' | 'email' | 'tel' | 'url' | 'number';

export interface TextFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  /** `number` renders a digits-only input (no letters, no minus sign). */
  type?: TextFieldType;
  required?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
  hint?: string;
  disabled?: boolean;
  /** text: character length. number: max digits typed. */
  minLength?: number;
  maxLength?: number;
  /** number only */
  min?: number;
  max?: number;
  /** number only: allow decimals (max 2 places). Default false (integers). */
  allowDecimal?: boolean;
  /** number only: allow 0. Default false -> value must be > 0. */
  allowZero?: boolean;
  /** Small adornment inside the input, e.g. "₹" or "g". */
  prefix?: string;
  suffix?: string;
  /** Extra validation, return true or an error string. */
  validate?: (value: string) => true | string;
  className?: string;
}

const BLOCKED_NUMBER_KEYS = ['-', '+', 'e', 'E'];

/** Strip everything that is not a digit (and a single dot when decimals are allowed). */
export const sanitizeNumber = (raw: string, allowDecimal: boolean, maxLength?: number): string => {
  let v = raw.replace(allowDecimal ? /[^\d.]/g : /\D/g, '');
  if (allowDecimal) {
    const [int, ...rest] = v.split('.');
    v = rest.length ? `${int}.${rest.join('').slice(0, 2)}` : int;
  }
  return maxLength ? v.slice(0, maxLength) : v;
};

export function TextField<T extends FieldValues>({
  name, control, label, type = 'text', required, autoFocus, placeholder, hint, disabled,
  minLength, maxLength, min, max, allowDecimal = false, allowZero = false,
  prefix, suffix, validate, className,
}: TextFieldProps<T>) {
  const isNumber = type === 'number';

  const rules: UseControllerProps<T>['rules'] = {
    validate: (raw: unknown) => {
      const value = String(raw ?? '').trim();
      if (!value) return required ? `${label} is required` : true;

      if (isNumber) {
        const n = Number(value);
        if (Number.isNaN(n)) return `${label} must be a valid number`;
        if (n < 0) return `${label} cannot be negative`;
        if (!allowZero && n === 0) return `${label} must be greater than 0`;
        if (min !== undefined && n < min) return `${label} must be at least ${min}`;
        if (max !== undefined && n > max) return `${label} must be at most ${max}`;
      } else {
        if (minLength && value.length < minLength) return `${label} needs at least ${minLength} characters`;
        if (maxLength && value.length > maxLength) return `${label} can be at most ${maxLength} characters`;
        if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address';
        if (type === 'url' && !/^https?:\/\/\S+\.\S+/.test(value)) return 'Enter a valid URL starting with http(s)://';
        if (type === 'tel' && !/^\d{10}$/.test(value)) return 'Enter a 10-digit mobile number';
      }
      return validate ? validate(value) : true;
    },
  };

  const { field, fieldState } = useController<T>({ name, control, rules });
  const id = `field-${String(name)}`;
  const error = fieldState.error?.message;
  const stringValue = (field.value ?? '') as string;

  const counter = !isNumber && maxLength ? `${stringValue.length}/${maxLength}` : undefined;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = isNumber || type === 'tel'
      ? sanitizeNumber(e.target.value, isNumber && allowDecimal, maxLength)
      : e.target.value;
    field.onChange(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isNumber && BLOCKED_NUMBER_KEYS.includes(e.key)) e.preventDefault();
    if (isNumber && !allowDecimal && e.key === '.') e.preventDefault();
  };

  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint} counter={counter} className={className}>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#A87952] pointer-events-none">{prefix}</span>
        )}
        <input
          id={id}
          ref={field.ref}
          name={field.name}
          value={stringValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={() => { field.onChange(stringValue.trim()); field.onBlur(); }}
          // number fields use a text input + inputMode so we fully control the allowed characters
          type={type === 'email' ? 'email' : type === 'url' ? 'url' : 'text'}
          inputMode={isNumber ? (allowDecimal ? 'decimal' : 'numeric') : type === 'tel' ? 'tel' : undefined}
          autoComplete="off"
          autoFocus={autoFocus}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${controlClass(!!error, disabled)} ${prefix ? 'pl-8' : ''} ${suffix ? 'pr-12' : ''}`}
        />
        {suffix && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#A87952] pointer-events-none">{suffix}</span>
        )}
      </div>
    </FieldShell>
  );
}

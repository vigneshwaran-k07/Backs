import React from 'react';
import { Control, FieldValues, Path, UseControllerProps, useController } from 'react-hook-form';
import { FieldShell, controlClass } from './FieldShell';

interface TextAreaFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  required?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
  hint?: string;
  minLength?: number;
  maxLength?: number;
  rows?: number;
  className?: string;
}

export function TextAreaField<T extends FieldValues>({
  name, control, label, required, autoFocus, placeholder, hint, minLength, maxLength, rows = 4, className,
}: TextAreaFieldProps<T>) {
  const rules: UseControllerProps<T>['rules'] = {
    validate: (raw: unknown) => {
      const value = String(raw ?? '').trim();
      if (!value) return required ? `${label} is required` : true;
      if (minLength && value.length < minLength) return `${label} needs at least ${minLength} characters`;
      if (maxLength && value.length > maxLength) return `${label} can be at most ${maxLength} characters`;
      return true;
    },
  };
  const { field, fieldState } = useController<T>({ name, control, rules });
  const id = `field-${String(name)}`;
  const error = fieldState.error?.message;
  const value = (field.value ?? '') as string;

  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}
      counter={maxLength ? `${value.length}/${maxLength}` : undefined} className={className}>
      <textarea
        id={id}
        ref={field.ref}
        name={field.name}
        value={value}
        rows={rows}
        maxLength={maxLength}
        autoFocus={autoFocus}
        placeholder={placeholder}
        onChange={(e) => field.onChange(e.target.value)}
        onBlur={() => { field.onChange(value.trim()); field.onBlur(); }}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${controlClass(!!error)} resize-y min-h-[96px]`}
      />
    </FieldShell>
  );
}

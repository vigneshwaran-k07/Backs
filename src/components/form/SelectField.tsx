import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Control, FieldValues, Path, UseControllerProps, useController } from 'react-hook-form';
import { FieldShell, controlClass } from './FieldShell';

export interface SelectOption { value: string; label: string }

interface SelectFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: SelectOption[];
  required?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
  hint?: string;
  className?: string;
}

export function SelectField<T extends FieldValues>({
  name, control, label, options, required, autoFocus, placeholder = 'Select…', hint, className,
}: SelectFieldProps<T>) {
  const rules: UseControllerProps<T>['rules'] = {
    validate: (v: unknown) => (required && !v ? `Please select ${label.toLowerCase()}` : true),
  };
  const { field, fieldState } = useController<T>({ name, control, rules });
  const id = `field-${String(name)}`;
  const error = fieldState.error?.message;

  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <div className="relative">
        <select
          id={id}
          ref={field.ref}
          name={field.name}
          value={(field.value ?? '') as string}
          autoFocus={autoFocus}
          onChange={(e) => field.onChange(e.target.value)}
          onBlur={field.onBlur}
          aria-invalid={!!error}
          className={`${controlClass(!!error)} appearance-none pr-10 cursor-pointer`}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown className="w-4 h-4 text-[#A87952] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </FieldShell>
  );
}

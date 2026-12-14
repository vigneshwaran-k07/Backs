import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Control, FieldValues, Path, UseControllerProps, useController } from 'react-hook-form';
import { FieldShell, controlClass } from './FieldShell';

interface TagInputFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  minTags?: number;
  maxTags?: number;
  maxTagLength?: number;
  className?: string;
}

/** Chip input for string[] values (e.g. ingredients). Enter or comma adds a tag. */
export function TagInputField<T extends FieldValues>({
  name, control, label, required, placeholder = 'Type and press Enter', hint,
  minTags = 1, maxTags = 15, maxTagLength = 40, className,
}: TagInputFieldProps<T>) {
  const rules: UseControllerProps<T>['rules'] = {
    validate: (v: unknown) => {
      const list = (v as string[]) ?? [];
      if (required && list.length < minTags) return `Add at least ${minTags} ${label.toLowerCase()}`;
      return true;
    },
  };
  const { field, fieldState } = useController<T>({ name, control, rules });
  const [draft, setDraft] = useState('');
  const tags = (field.value ?? []) as string[];
  const id = `field-${String(name)}`;
  const error = fieldState.error?.message;

  const commit = () => {
    const t = draft.trim();
    if (!t) return;
    if (tags.length >= maxTags) return;
    if (!tags.some((x) => x.toLowerCase() === t.toLowerCase())) field.onChange([...tags, t]);
    setDraft('');
  };

  return (
    <FieldShell id={id} label={label} required={required} error={error}
      hint={hint ?? `${tags.length}/${maxTags} added · press Enter or comma to add`} className={className}>
      <div className={`${controlClass(!!error)} flex flex-wrap items-center gap-1.5 !py-2`}>
        {tags.map((t) => (
          <span key={t} className="inline-flex items-center gap-1 bg-[#3B241C] text-[#FFF9F0] text-xs font-semibold pl-2.5 pr-1.5 py-1 rounded-full">
            {t}
            <button type="button" aria-label={`Remove ${t}`} onClick={() => field.onChange(tags.filter((x) => x !== t))}
              className="hover:text-[#C69A55]"><X className="w-3 h-3" /></button>
          </span>
        ))}
        <input
          id={id}
          ref={field.ref}
          value={draft}
          maxLength={maxTagLength}
          placeholder={tags.length ? '' : placeholder}
          disabled={tags.length >= maxTags}
          onChange={(e) => setDraft(e.target.value.replace(',', ''))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); commit(); }
            if (e.key === 'Backspace' && !draft && tags.length) field.onChange(tags.slice(0, -1));
          }}
          onBlur={() => { commit(); field.onBlur(); }}
          className="flex-1 min-w-[120px] bg-transparent outline-none text-sm py-0.5"
        />
      </div>
    </FieldShell>
  );
}

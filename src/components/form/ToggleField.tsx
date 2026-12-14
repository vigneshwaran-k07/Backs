import React from 'react';
import { Control, FieldValues, Path, useController } from 'react-hook-form';

interface ToggleFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  description?: string;
}

export function ToggleField<T extends FieldValues>({ name, control, label, description }: ToggleFieldProps<T>) {
  const { field } = useController<T>({ name, control });
  const id = `field-${String(name)}`;
  const on = !!field.value;
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-[#A87952]/20 bg-[#FFF9F0] px-3.5 py-3">
      <div>
        <label htmlFor={id} className="text-xs font-bold text-[#3B241C] cursor-pointer">{label}</label>
        {description && <p className="text-[11px] text-[#A87952]">{description}</p>}
      </div>
      <button
        id={id}
        ref={field.ref}
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => field.onChange(!on)}
        onBlur={field.onBlur}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-[#C69A55]/40 ${on ? 'bg-[#3B241C]' : 'bg-[#A87952]/30'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-[#C69A55] shadow transition-transform ${on ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  );
}

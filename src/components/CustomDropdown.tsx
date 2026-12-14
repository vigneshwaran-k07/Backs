import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  badge?: string;
}

interface CustomDropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (val: string) => void;
  labelPrefix?: string;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  value,
  onChange,
  labelPrefix,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#FFF9F0] hover:bg-[#F7EBD7] text-[#3B241C] text-xs font-bold px-3.5 py-2 rounded-xl border border-[#A87952]/30 hover:border-[#C69A55] shadow-xs transition-all cursor-pointer whitespace-nowrap select-none"
      >
        {labelPrefix && (
          <span className="text-[#A87952] font-semibold">{labelPrefix}:</span>
        )}
        <span className="text-[#3B241C]">{selectedOption.label}</span>
        {selectedOption.badge && (
          <span className="text-[9px] bg-[#C69A55]/20 text-[#70452F] px-1.5 py-0.2 rounded font-bold border border-[#C69A55]/30 shrink-0">
            {selectedOption.badge}
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#A87952] transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180 text-[#C69A55]' : ''
          }`}
        />
      </button>

      {/* Floating Dropdown Menu (Guaranteed single-line, never breaks) */}
      {isOpen && (
        <div className="absolute right-0 mt-1.5 min-w-[230px] rounded-2xl bg-[#FFF9F0] border border-[#C69A55]/40 shadow-warm-lg z-30 py-1.5 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3.5 py-1.5 border-b border-[#A87952]/15 text-[10px] uppercase font-bold tracking-wider text-[#A87952]">
            Sort By
          </div>
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs text-left transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#3B241C] text-[#FFF9F0] font-bold'
                    : 'text-[#70452F] hover:bg-[#F7EBD7] hover:text-[#3B241C] font-semibold'
                }`}
              >
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <span className="whitespace-nowrap">{opt.label}</span>
                  {opt.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0 whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#C69A55] text-[#3B241C]'
                          : 'bg-[#A87952]/20 text-[#70452F]'
                      }`}
                    >
                      {opt.badge}
                    </span>
                  )}
                </div>
                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-[#C69A55] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

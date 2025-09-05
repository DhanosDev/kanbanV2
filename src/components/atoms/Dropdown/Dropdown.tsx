import { useState, useRef, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

type DropdownVariant = 'default' | 'error';

const dropdownVariants = cva(
  "font-plus-jakarta-sans text-text-primary text-[13px] leading-[23px] w-full px-4 py-2 border border-medium-grey/25 rounded-lg bg-surface-input outline-none cursor-pointer",
  {
    variants: {
      variant: {
        default:
          " focus:border-main-purple focus:ring-1 focus:ring-main-purple/20",
        error: "border-red focus:border-red focus:ring-red",
      } as Record<DropdownVariant, string>,
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps extends Omit<VariantProps<typeof dropdownVariants>, 'variant'> {
  label?: string;
  error?: string;
  options: DropdownOption[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  id?: string;
  variant?: DropdownVariant;
}

export const Dropdown = ({
  label,
  error,
  options,
  placeholder,
  variant,
  value,
  onChange,
  disabled,
  className,
  id,
}: DropdownProps) => {
  const [selectedValue, setSelectedValue] = useState(
    value || options[0]?.value || ""
  );
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const generatedId = useId();
  const selectId = id || generatedId;

  const selectedOption = options.find((opt) => opt.value === selectedValue);

  const handleSelect = (optionValue: string) => {
    setSelectedValue(optionValue);
    onChange?.(optionValue);
    setIsOpen(false);
  };

  const updatePosition = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
  };

  const handleToggle = () => {
    if (disabled) return;

    if (!isOpen) {
      setIsOpen(true);
      setTimeout(updatePosition, 0);
    } else {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node) &&
        listRef.current &&
        !listRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  return (
    <div className="w-full">
      {label && (
        <label
          id={`${selectId}-label`}
          htmlFor={selectId}
          className="block mb-1 text-sm font-medium text-text-secondary"
        >
          {label}
        </label>
      )}

      <div className="relative" ref={containerRef}>
        <div
          ref={buttonRef}
          id={selectId}
          role="combobox"
          aria-labelledby={label ? `${selectId}-label` : undefined}
          tabIndex={disabled ? -1 : 0}
          aria-invalid={error ? "true" : "false"}
          className={cn(
            dropdownVariants({ variant: error ? "error" : variant }),
            "flex items-center justify-between",
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
          onClick={handleToggle}
        >
          <span className={cn(!selectedOption && "text-gray-500")}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          <div className="flex items-center pointer-events-none">
            <svg
              className="w-4 h-4 text-main-purple"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

      {isOpen &&
        createPortal(
          <div
            ref={listRef}
            className="overflow-auto max-h-60 rounded-lg shadow-lg bg-surface-dropdown"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: position.width,
              zIndex: 9999,
            }}
          >
            {options.map((option) => (
              <div
                key={option.value}
                className="font-plus-jakarta-sans text-medium-grey text-[13px] leading-[23px] px-4 py-2 cursor-pointer hover:bg-surface-hover"
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </div>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
};

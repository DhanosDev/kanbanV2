import { InputHTMLAttributes, useState } from "react";
import { cn } from "@/utils/cn";

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "onChange"> {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export const Switch = ({
  label,
  disabled,
  checked,
  onChange,
  className,
  ...props
}: SwitchProps) => {
  const [internalChecked, setInternalChecked] = useState(false);

  const isControlled = checked !== undefined;
  const currentChecked = isControlled ? checked : internalChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = e.target.checked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    onChange?.(newChecked);
  };

  return (
    <label
      className={cn(
        "relative inline-flex items-center cursor-pointer h-6",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <input
        type="checkbox"
        className="sr-only peer"
        checked={currentChecked}
        disabled={disabled}
        onChange={handleChange}
        {...props}
      />

      {/* Track */}
      <div
        className={cn(
          "w-10 h-5 rounded-full transition-colors peer-focus:ring peer-focus:ring-main-purple/25 bg-main-purple"
        )}
      >
        {/* Thumb */}
        <div
          className={cn(
            "absolute top-1/2 bg-white rounded-full transition-all duration-300 ease-in-out transform -translate-y-1/2 h-[14px] w-[14px]",
            currentChecked ? "translate-x-[23px]" : "translate-x-[3px]"
          )}
        />
      </div>

      {label && (
        <span className="ml-3 text-sm font-medium text-text-primary">
          {label}
        </span>
      )}
    </label>
  );
};

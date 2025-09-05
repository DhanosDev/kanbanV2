import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import { Switch, SwitchProps } from "@/components/atoms/Switch";

// Simple icons as SVG components
const SunIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM2 13h2a1 1 0 1 0 0-2H2a1 1 0 1 0 0 2zm18 0h2a1 1 0 1 0 0-2h-2a1 1 0 1 0 0 2zM11 2v2a1 1 0 1 0 2 0V2a1 1 0 1 0-2 0zm0 18v2a1 1 0 1 0 2 0v-2a1 1 0 1 0-2 0zM5.99 4.58a1 1 0 0 0-1.41 1.41l1.06 1.06a1 1 0 0 0 1.41-1.41L5.99 4.58zm12.37 12.37a1 1 0 0 0-1.41 1.41l1.06 1.06a1 1 0 0 0 1.41-1.41l-1.06-1.06zm1.06-10.96a1 1 0 0 0-1.41-1.41l-1.06 1.06a1 1 0 0 0 1.41 1.41l1.06-1.06zM7.05 18.36a1 1 0 0 0-1.41-1.41l-1.06 1.06a1 1 0 0 0 1.41 1.41l1.06-1.06z" />
  </svg>
);

const MoonIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M21.64 13a1 1 0 0 0-1.05-.14 8.05 8.05 0 0 1-3.37.73 8.15 8.15 0 0 1-8.14-8.1 8.59 8.59 0 0 1 .25-2A1 1 0 0 0 8 2.36a10.14 10.14 0 1 0 14 11.69 1 1 0 0 0-.36-1.05z" />
  </svg>
);

const iconVariants = cva("w-4 h-4 transition-colors duration-300", {
  variants: {
    active: {
      true: "text-main-purple",
      false: "text-medium-grey",
    },
  },
  defaultVariants: {
    active: false,
  },
});

export interface ThemeToggleProps
  extends Omit<SwitchProps, "label" | "checked" | "onChange"> {
  isDarkMode?: boolean;
  onChange?: (isDarkMode: boolean) => void;
}

export const ThemeToggle = ({
  isDarkMode,
  onChange,
  disabled,
  className,
  ...props
}: ThemeToggleProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center py-[14px] px-3 w-full gap-3 bg-surface-subtask-bg rounded-[6px]",
        disabled && "opacity-50",
        className
      )}
    >
      <SunIcon className={iconVariants({ active: !isDarkMode })} />

      <Switch
        checked={isDarkMode}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />

      <MoonIcon className={iconVariants({ active: isDarkMode })} />
    </div>
  );
};

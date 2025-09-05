import { Checkbox, CheckboxProps } from "@/components/atoms";
import { cn } from "@/utils/cn";

export interface SubtaskCheckboxProps extends CheckboxProps {
  className?: string;
}

export const SubtaskCheckbox = ({
  className,
  ...checkboxProps
}: SubtaskCheckboxProps) => {
  return (
    <div
      className={cn(
        "p-3 w-full rounded-lg transition-all duration-200 ease-in-out font-plus-jakarta-sans",
        "bg-surface-subtask-check",
        "hover:bg-main-purple/25",
        "border border-lines-light/50",
        "hover:border-lines-light",
        "has-[:checked]:border-surface-success/20",
        className
      )}
    >
      <Checkbox {...checkboxProps} />
    </div>
  );
};

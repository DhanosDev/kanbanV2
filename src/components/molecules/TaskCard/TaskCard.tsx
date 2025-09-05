import { Typography } from "@/components/atoms";
import { cn } from "@/utils/cn";

// Definición de tipos
export interface SubtaskData {
  id: string;
  title: string;
  isCompleted: boolean;
}

export type TaskStatus = "todo" | "doing" | "done";

export interface TaskCardProps {
  title: string;
  description?: string;
  subtasks: SubtaskData[];
  status: TaskStatus;
  className?: string;
  onClick?: () => void;
}

export const TaskCard = ({
  title,
  description,
  subtasks,
  className,
  onClick,
}: TaskCardProps) => {
  const completedSubtasks = subtasks.filter(
    (subtask) => subtask.isCompleted
  ).length;
  const totalSubtasks = subtasks.length;

  const handleClick = () => {
    onClick?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={cn(
        // Base styles
        "py-6 px-4 w-full rounded-lg bg-surface shadow-sm transition-shadow group cursor-pointer",
        // Interactive styles (only if clickable)
        onClick && [
          "cursor-pointer hover:shadow-md",
          "focus:outline-none focus:ring-2 focus:ring-main-purple focus:ring-offset-2",
        ],
        className
      )}
      onClick={onClick ? handleClick : undefined}
      onKeyDown={onClick ? handleKeyDown : undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `Open task: ${title}` : undefined}
    >
      <Typography
        variant="heading-m"
        className="mb-2 transition-colors group-hover:text-main-purple"
      >
        {title}
      </Typography>

      {description && (
        <Typography variant="body-m" color="secondary" className="mb-3">
          {description}
        </Typography>
      )}

      {totalSubtasks > 0 && (
        <Typography variant="body-m" color="secondary">
          {completedSubtasks} of {totalSubtasks} subtasks
        </Typography>
      )}
    </div>
  );
};

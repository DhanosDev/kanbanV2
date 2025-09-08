import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Typography } from "@/components/atoms";
import { cn } from "@/utils/cn";

export interface SubtaskData {
  id: string;
  title: string;
  isCompleted: boolean;
}

export type TaskStatus = "todo" | "doing" | "done";

export interface TaskCardProps {
  id: string;
  title: string;
  description?: string;
  subtasks: SubtaskData[];
  status: TaskStatus;
  className?: string;
  onClick?: () => void;
}
export const TaskCard = ({
  id,
  title,
  description,
  subtasks,
  className,
  onClick,
}: TaskCardProps) => {
  console.log("TaskCard render:", { id, title });
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: id,
    });

  console.log("DnD state:", { id, isDragging, hasListeners: !!listeners });

  const completedSubtasks = subtasks.filter(
    (subtask) => subtask.isCompleted
  ).length;
  const totalSubtasks = subtasks.length;

  const handleClick = () => {
    if (!isDragging) {
      onClick?.();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!isDragging) {
        onClick?.();
      }
    }
  };

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "py-6 px-4 w-full rounded-lg bg-surface shadow-sm transition-all group",

        id && "cursor-grab active:cursor-grabbing select-none",
        id &&
          !isDragging &&
          "hover:shadow-lg hover:bg-surface-hover/50 transition-all duration-200",

        onClick &&
          !isDragging && [
            "cursor-pointer",
            "focus:outline-none focus:ring-2 focus:ring-main-purple focus:ring-offset-2",
          ],

        isDragging && "opacity-30",
        className
      )}
      onClick={onClick ? handleClick : undefined}
      onKeyDown={onClick ? handleKeyDown : undefined}
      {...listeners}
      {...attributes}
      {...(onClick && !id
        ? {
            role: "button",
            tabIndex: 0,
            "aria-label": `Open task: ${title}`,
          }
        : {})}
      {...(id
        ? {
            "aria-label": onClick
              ? `Draggable task: ${title}. Press space to open or drag to move.`
              : `Draggable task: ${title}`,
          }
        : {})}
    >
      <Typography
        variant="heading-m"
        className={cn(
          "mb-2 transition-colors",
          !isDragging && "group-hover:text-main-purple"
        )}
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

      {/* Drag handle visual (solo visible con ID y hover) */}
      {id && (
        <div className="absolute top-3 right-3 opacity-0 transition-opacity group-hover:opacity-100">
          <div className="flex flex-col gap-0.5">
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      )}
    </div>
  );
};

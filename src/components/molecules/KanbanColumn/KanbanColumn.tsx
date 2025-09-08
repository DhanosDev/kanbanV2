import { HTMLAttributes } from "react";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/utils/cn";
import { ColumnBadge, type ColumnBadgeProps } from "@/atoms/ColumnBadge";
import { TaskCard, type TaskCardProps } from "@/molecules/TaskCard";

export type { ColumnBadgeProps };

export interface KanbanColumnProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  title: string;
  color?: string;
  tasks: TaskCardProps[];
}

export const KanbanColumn = ({
  id,
  title,
  color = "#49C4E5",
  tasks = [],
  className,
  ...props
}: KanbanColumnProps) => {
  const { isOver, setNodeRef } = useDroppable({
    id: id,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col w-[280px] min-h-[300px] flex-shrink-0 transition-colors",

        isOver && "bg-lines-light/30 border border-main-purple/20 rounded-lg",
        className
      )}
      {...props}
    >
      {/* Header with ColumnBadge */}
      <header className="mb-6">
        <ColumnBadge title={title} count={tasks.length} color={color} />
      </header>

      {/* List of TaskCards */}
      <div className="flex flex-col gap-5">
        {tasks.map((task, index) => (
          <TaskCard
            key={task.id || index}
            id={task.id}
            title={task.title}
            description={task.description}
            subtasks={task.subtasks}
            status={task.status}
            onClick={task.onClick}
          />
        ))}

        {/* Drop zone indicator cuando está vacía y hay drag activo */}
        {tasks.length === 0 && isOver && (
          <div className="flex justify-center items-center h-20 bg-gray-50 rounded-lg border-2 border-gray-300 border-dashed">
            <span className="text-sm text-gray-500">Drop task here</span>
          </div>
        )}
      </div>
    </div>
  );
};

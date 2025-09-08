import { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { ColumnBadge, type ColumnBadgeProps } from "@/atoms/ColumnBadge";
import { TaskCard, type TaskCardProps } from "@/molecules/TaskCard";

export type { ColumnBadgeProps };

export interface KanbanColumnProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  color?: string;
  tasks: TaskCardProps[];
}

export const KanbanColumn = ({
  title,
  color = "#49C4E5",
  tasks = [],
  ...props
}: KanbanColumnProps) => {
  return (
    <div
      className={cn("flex flex-col flex-shrink-0 w-[280px] min-h-[300px]")}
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
            key={index}
            title={task.title}
            description={task.description}
            subtasks={task.subtasks}
            status={task.status}
            onClick={task.onClick}
          />
        ))}
      </div>
    </div>
  );
};

import { HTMLAttributes, useState, useEffect } from "react";
import { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { cn } from "@/utils/cn";
import { KanbanColumn, type KanbanColumnProps } from "@/molecules/KanbanColumn";
import { TaskCard, type TaskCardProps } from "@/molecules/TaskCard";
import { DragDropProvider } from "@/context/";

export interface KanbanBoardProps extends HTMLAttributes<HTMLDivElement> {
  columns: Omit<KanbanColumnProps, "className">[];
  onAddColumn?: () => void;
  onTaskMove?: (taskId: string, fromColumn: string, toColumn: string) => void;
}

export const KanbanBoard = ({
  columns: initialColumns = [],
  onAddColumn,
  onTaskMove,
  className,
  ...props
}: KanbanBoardProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const [activeTask, setActiveTask] = useState<TaskCardProps | null>(null);
  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    setColumns(initialColumns);
  }, [initialColumns]);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;

    const task = findTaskById(active.id as string);
    setActiveTask(task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as string;
    const targetColumnId = over.id as string;

    setColumns((prevColumns) => {
      let taskToMove: TaskCardProps | null = null;
      let sourceColumnId: string | null = null;

      const updatedColumns = prevColumns.map((col) => {
        const taskIndex = col.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex !== -1) {
          taskToMove = col.tasks[taskIndex];
          sourceColumnId = col.id;
          return {
            ...col,
            tasks: col.tasks.filter((task) => task.id !== taskId),
          };
        }
        return col;
      });

      if (taskToMove && sourceColumnId && sourceColumnId !== targetColumnId) {
        const finalColumns = updatedColumns.map((col) => {
          if (col.id === targetColumnId) {
            return {
              ...col,
              tasks: [
                ...col.tasks,
                {
                  ...(taskToMove as TaskCardProps),
                  status: getStatusFromColumnId(targetColumnId),
                },
              ],
            };
          }
          return col;
        });

        onTaskMove?.(taskId, sourceColumnId, targetColumnId);
        return finalColumns;
      }

      return prevColumns;
    });
  };

  const findTaskById = (taskId: string): TaskCardProps | null => {
    for (const column of columns) {
      const task = column.tasks.find((task) => task.id === taskId);
      if (task) return task;
    }
    return null;
  };

  const getStatusFromColumnId = (
    columnId: string
  ): "todo" | "doing" | "done" => {
    if (
      columnId.toLowerCase().includes("doing") ||
      columnId.toLowerCase().includes("progress")
    ) {
      return "doing";
    }
    if (
      columnId.toLowerCase().includes("done") ||
      columnId.toLowerCase().includes("complete")
    ) {
      return "done";
    }
    return "todo";
  };

  return (
    <DragDropProvider
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      dragOverlay={
        activeTask ? (
          <TaskCard
            {...activeTask}
            className="shadow-2xl opacity-80 scale-95"
          />
        ) : null
      }
    >
      <div
        className={cn("relative", className)}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        {...props}
      >
        <div className="flex overflow-x-auto gap-6 pb-4 min-h-[300px] min-w-72">
          {/* Renderizar todas las columnas usando estado interno */}
          {columns.map((column, index) => (
            <KanbanColumn
              key={`${column.id}-${index}`}
              id={column.id}
              title={column.title}
              color={column.color}
              tasks={column.tasks}
            />
          ))}

          {/* Botón para añadir nueva columna */}
          {onAddColumn && (
            <div
              onClick={onAddColumn}
              className={cn(
                "flex flex-shrink-0 justify-center items-center rounded-lg transition-opacity cursor-pointer w-[280px] min-h-[300px] mt-[39px] bg-lines-light",
                isHovering ? "opacity-100" : "opacity-70"
              )}
            >
              <h2 className="text-2xl font-bold text-center font-plus-jakarta-sans text-medium-grey">
                + New Column
              </h2>
            </div>
          )}
        </div>
      </div>
    </DragDropProvider>
  );
};

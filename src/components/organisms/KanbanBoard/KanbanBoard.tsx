import { HTMLAttributes, useState } from "react";
import { cn } from "@/utils/cn";
import { KanbanColumn, type KanbanColumnProps } from "@/molecules/KanbanColumn";

export interface KanbanBoardProps extends HTMLAttributes<HTMLDivElement> {
  columns: Omit<KanbanColumnProps, "className">[];
  onAddColumn?: () => void;
}

export const KanbanBoard = ({
  columns = [],
  onAddColumn,
  className,
  ...props
}: KanbanBoardProps) => {
  // Estado para controlar si se muestra el botón de añadir columna
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      {...props}
    >
      <div className="flex overflow-x-auto gap-6 pb-4 min-h-[300px] min-w-72">
        {/* Renderizar todas las columnas */}
        {columns.map((column, index) => (
          <KanbanColumn
            key={`${column.title}-${index}`}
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
              "flex justify-center items-center rounded-lg transition-opacity cursor-pointer w-[280px] min-h-[300px] mt-[39px] bg-lines-light",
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
  );
};

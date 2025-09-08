import { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { Typography } from "@/components/atoms/Typography";

export interface ColumnBadgeProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  count: number;
  color?: string;
}

export const ColumnBadge = ({
  title,
  count,
  color = "#49C4E5", // Default color if none provided
  className,
  ...props
}: ColumnBadgeProps) => {
  return (
    <div className={cn("flex gap-3 items-center", className)} {...props}>
      <div
        className="w-[15px] h-[15px] rounded-full"
        style={{ backgroundColor: color }}
      />
      <Typography
        variant="heading-s"
        color="secondary"
        className="flex gap-2 items-center"
      >
        {title}
        <span>{count}</span>
      </Typography>
    </div>
  );
};

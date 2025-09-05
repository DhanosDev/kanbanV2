import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type ColorVariant = "primary" | "secondary" | "purple" | "red" | "white";
type TypographyVariant =
  | "heading-xl"
  | "heading-l"
  | "heading-m"
  | "heading-s"
  | "body-l"
  | "body-m";

// 🎯 VERSIÓN SIN CVA - Más directa
const typographyStyles = {
  variant: {
    "heading-xl": "text-2xl leading-[30px] font-bold",
    "heading-l": "text-[18px] leading-[23px] font-bold",
    "heading-m": "text-[15px] leading-[19px] font-bold",
    "heading-s": "text-xs leading-[15px] font-bold uppercase tracking-[2.4px]",
    "body-l": "text-[13px] leading-[23px] font-medium",
    "body-m": "text-xs leading-[15px] font-bold",
  } as Record<TypographyVariant, string>,
  color: {
    primary: "text-text-primary",
    secondary: "text-medium-grey", 
    purple: "text-main-purple",
    red: "text-red",
    white: "text-white",
  } as Record<ColorVariant, string>,
};

interface TypographyProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  variant?: TypographyVariant;
  color?: ColorVariant;
}

export const Typography = ({
  children,
  variant = "body-m",
  color = "primary", 
  as: Component = "p",
  className,
  ...props
}: TypographyProps) => {
  return (
    <Component
      className={cn(
        "font-plus-jakarta-sans",
        variant && typographyStyles.variant[variant],
        color && typographyStyles.color[color],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

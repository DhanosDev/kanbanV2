import { HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

type ColorVariant = "primary" | "secondary" | "purple" | "red" | "white";
type TypographyVariant =
  | "heading-xl"
  | "heading-l"
  | "heading-m"
  | "heading-s"
  | "body-l"
  | "body-m";

const typographyVariants = cva("font-plus-jakarta-sans", {
  variants: {
    variant: {
      // Headings
      "heading-xl": "text-2xl leading-[30px] font-bold text-text-primary",
      "heading-l": "text-[18px] leading-[23px] font-bold text-text-primary",
      "heading-m": "text-[15px] leading-[19px] font-bold text-text-primary",
      "heading-s":
        "text-xs leading-[15px] font-bold uppercase tracking-[2.4px] text-text-primary",
      // Body
      "body-l": "text-[13px] leading-[23px] font-medium text-text-primary",
      "body-m": "text-xs leading-[15px] font-bold text-text-primary",
    } as Record<TypographyVariant, string>,
    color: {
      primary: "text-text-primary",
      secondary: "text-medium-grey",
      purple: "text-main-purple",
      red: "text-red",
      white: "text-white",
    } as Record<ColorVariant, string>,
  },
  defaultVariants: {
    variant: "body-m",
    color: "primary",
  },
});

interface TypographyProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  variant?: TypographyVariant;
  color?: ColorVariant;
}

export const Typography = ({
  children,
  variant,
  color,
  as: Component = "p",
  className,
  ...props
}: TypographyProps) => {
  return (
    <Component
      className={cn(typographyVariants({ variant, color }), className)}
      {...props}
    >
      {children}
    </Component>
  );
};

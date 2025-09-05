import { ButtonHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "font-plus-jakarta-sans font-bold tracking-normal inline-flex items-center justify-center px-4 py-2 rounded-full hover:cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-main-purple hover:bg-main-purple-hover text-white",
        secondary:
          "bg-surface-button-secondary hover:bg-main-purple/25 text-main-purple",
        destructive: "bg-red hover:bg-red-hover text-white",
      },
      size: {
        md: "text-[13px] leading-[23px]",
        lg: "text-[15px] leading-[19px] font-bold",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: true,
    },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

export const Button = ({
  children,
  variant,
  size,
  fullWidth,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {children}
    </button>
  );
};

import { InputHTMLAttributes, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const inputVariants = cva(
  "font-plus-jakarta-sans text-text-primary text-[13px] leading-[23px] w-full px-4 py-2 border bg-surface-input rounded-sm  placeholder:text-text-primary/25 outline-none focus:border-main-purple focus:ring-1 focus:ring-main-purple/20",
  {
    variants: {
      variant: {
        default: "border-gray-300 ",
        error: "border-red focus:border-red focus:ring-red ",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
}

export const Input = ({
  label,
  error,
  variant,
  className,
  id,
  ...props
}: InputProps) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full @container">
      {label && (
        <label
          htmlFor={inputId}
          className="block mb-1 text-sm font-medium text-text-secondary"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={inputId}
          aria-invalid={error ? "true" : "false"}
          className={cn(
            inputVariants({ variant: error ? "error" : variant }),
            error && "@[300px]:pr-28",
            className
          )}
          {...props}
        />

        {/* Error inline - aparece cuando el container es >= 300px */}
        {error && (
          <span className="absolute right-4 top-0 h-full items-center text-red-600 text-[13px] leading-[23px] whitespace-nowrap hidden @[300px]:flex">
            {error}
          </span>
        )}
      </div>

      {/* Error below - aparece cuando el container es < 300px */}
      {error && (
        <p className="mt-1 text-sm text-red-600 @[300px]:hidden">{error}</p>
      )}
    </div>
  );
};

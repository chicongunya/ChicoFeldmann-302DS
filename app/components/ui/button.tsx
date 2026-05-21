import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "secondary" | "ghost";

type ButtonSize = "default" | "sm";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  default:
    "bg-emerald-500 text-slate-950 hover:bg-emerald-400 focus-visible:ring-emerald-300 disabled:bg-slate-700 disabled:text-slate-300",
  secondary:
    "bg-slate-800 text-emerald-200 border border-emerald-700 hover:bg-emerald-900 focus-visible:ring-emerald-300 disabled:border-slate-700 disabled:text-slate-500",
  ghost:
    "bg-transparent text-emerald-200 hover:bg-emerald-900 focus-visible:ring-emerald-300 disabled:text-slate-500",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "h-11 px-5 py-2.5 text-sm",
  sm: "h-9 px-3 text-sm",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", disabled, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-500 disabled:cursor-not-allowed",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      disabled={disabled}
      {...props}
    />
  ),
);

Button.displayName = "Button";

import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        variant === "primary"
          ? "bg-emerald-500 text-slate-950"
          : "bg-emerald-900 text-emerald-200",
        className,
      )}
      {...props}
    />
  );
}

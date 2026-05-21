import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "border";
}

export function Card({ className, variant = "default", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm transition-shadow hover:shadow-xl",
        variant === "border" && "border-slate-700",
        className,
      )}
      {...props}
    />
  );
}

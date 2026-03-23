import { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

export const Button = ({ className, variant = "default", ...props }: Props) => (
  <button
    className={cn(
      "rounded-xl px-4 py-2 text-sm font-semibold transition duration-200 active:scale-[0.98] disabled:opacity-60",
      variant === "default"
        ? "bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-900/30 hover:brightness-110"
        : "border border-white/20 bg-white/5 text-slate-100 hover:bg-white/10",
      className
    )}
    {...props}
  />
);

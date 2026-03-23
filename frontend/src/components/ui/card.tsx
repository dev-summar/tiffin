import { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "rounded-2xl border border-white/10 bg-slate-900/75 p-4 shadow-[0_12px_35px_-18px_rgba(15,23,42,0.9)] backdrop-blur-xl",
      className
    )}
    {...props}
  />
);

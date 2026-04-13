import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import { forwardRef, type SelectHTMLAttributes } from "react";

const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[] }>(
  ({ className, options, ...props }, ref) => (
    <div className="relative">
      <select ref={ref} className={cn(
        "w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-10 text-sm text-white outline-none transition-all focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20",
        className
      )} {...props}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
    </div>
  ),
);
Select.displayName = "Select";
export { Select };

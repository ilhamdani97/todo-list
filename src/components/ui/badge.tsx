import { cn } from "@/lib/utils";
export function Badge({ children, color='gray' }: { children: React.ReactNode, color?: 'green'|'red'|'gray' }) {
  const map = { green: "bg-emerald-100 text-emerald-700", red: "bg-rose-100 text-rose-700", gray: "bg-gray-100 text-gray-700" } as const;
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", map[color])}>{children}</span>;
}

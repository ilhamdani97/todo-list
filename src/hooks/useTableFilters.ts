"use client";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export type Filters = { search?: string; status?: string; page?: number; limit?: number };

export function useTableFilters(defaults: Filters = { page: 1, limit: 10 }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const current: Filters = {
    search: params.get("search") ?? "",
    status: params.get("status") ?? "",
    page: Number(params.get("page") ?? defaults.page ?? 1),
    limit: Number(params.get("limit") ?? defaults.limit ?? 10),
  };

  const set = (patch: Partial<Filters>) => {
    const next = { ...current, ...patch };
    const sp = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => { if (v !== undefined && v !== null && `${v}`.length) sp.set(k, String(v)); });
    router.replace(`${pathname}?${sp.toString()}`);
  };

  return { filters: current, set };
}

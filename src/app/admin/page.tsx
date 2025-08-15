"use client";
import { Suspense } from "react";
import { AdminSidebar } from "@/components/admin-sidebar";
import { useAdminTodos } from "@/hooks/useTodos";
import { useTableFilters } from "@/hooks/useTableFilters";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useAuthGuard } from "@/hooks/useAuthGuard";

function AdminContent() {
  const authed = useAuthGuard();
  const { filters, set } = useTableFilters({ page: 1, limit: 10, status: "" });
  const { data } = useAdminTodos(filters);
  if (!authed) return null;

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-6">
        <h1 className="mb-6 text-2xl font-semibold">To Do</h1>

        <div className="card p-4">
          <div className="mb-4 flex items-center gap-3">
            <Input
              placeholder="Search"
              value={filters.search}
              onChange={(e) => set({ search: e.target.value, page: 1 })}
            />
            <button className="btn btn-primary" onClick={() => set({})}>
              Search
            </button>
            <Select
              value={filters.status}
              onChange={(e) => set({ status: e.target.value || "", page: 1 })}
            >
              <option value="">Filter by Status</option>
              <option value="pending">Pending</option>
              <option value="success">Success</option>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">To do</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {(data?.data ?? []).map((t) => (
                  <tr key={t.id} className="border-t">
                    <td className="px-3 py-2">{t.ownerName ?? "—"}</td>
                    <td className="px-3 py-2">{t.title}</td>
                    <td className="px-3 py-2">
                      <Badge color={t.status === "success" ? "green" : "red"}>
                        {t.status === "success" ? "Success" : "Pending"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6">Loading…</div>}>
      <AdminContent />
    </Suspense>
  );
}

export const dynamic = "force-dynamic";

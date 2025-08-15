"use client";
import { Suspense } from "react";
import NewTodo from "@/components/todo/new-todo";
import { useTodos } from "@/hooks/useTodos";
import { useTableFilters } from "@/hooks/useTableFilters";
import { TodoRow } from "@/components/todo/todo-row";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useAuthGuard } from "@/hooks/useAuthGuard";

function TodoContent() {
  const authed = useAuthGuard();
  const { filters, set } = useTableFilters({ page: 1, limit: 10, status: "" });
  const { data } = useTodos(filters);
  if (!authed) return null;

  return (
    <div className="mx-auto max-w-3xl px-4">
      <h1 className="mb-6 text-center text-3xl font-bold">To Do</h1>

      <div className="card mb-6 p-6">
        <NewTodo />

        <div className="mt-6 flex items-center gap-3">
          <Input
            placeholder="Search"
            value={filters.search}
            onChange={(e) => set({ search: e.target.value, page: 1 })}
          />
          <Button onClick={() => set({})}>Search</Button>
          <Select
            value={filters.status}
            onChange={(e) => set({ status: e.target.value || "", page: 1 })}
          >
            <option value="">Filter by Status</option>
            <option value="pending">Pending</option>
            <option value="success">Success</option>
          </Select>
        </div>

        <div className="mt-4">
          {(data?.data ?? []).map((todo) => (
            <TodoRow key={todo.id} todo={todo} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4">Loading…</div>}>
      <TodoContent />
    </Suspense>
  );
}

export const dynamic = "force-dynamic";

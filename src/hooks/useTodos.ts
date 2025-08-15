"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Todo, paginatedTodosSchema } from "@/lib/schemas";
import { toast } from "sonner";

export type TodoFilters = { search?: string; status?: string; page?: number; limit?: number };

export function useTodos(filters: TodoFilters) {
  return useQuery({
    queryKey: ["todos", filters],
    queryFn: async () => {
      const { data } = await api.get("/todos", { params: filters });
      const parsed = paginatedTodosSchema.safeParse(data);
      if (!parsed.success) return { data: [], total: 0, page: 1, limit: 10 };
      return parsed.data;
    }
  });
}

export function useCreateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (title: string) => {
      const { data } = await api.post<Todo>("/todos", { title });
      return data;
    },
    onSuccess: () => { toast.success("Todo created"); qc.invalidateQueries({ queryKey: ["todos"]}); },
    onError: () => toast.error("Failed to create todo")
  });
}

export function useToggleTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (todo: Todo) => {
      const targetStatus = todo.status === "success" ? "pending" : "success";
      const { data } = await api.patch<Todo>(`/todos/${todo.id}`, { status: targetStatus });
      return data;
    },
    onSuccess: () => { toast.success("Todo updated"); qc.invalidateQueries({ queryKey: ["todos"]}); },
    onError: () => toast.error("Failed to update todo")
  });
}

export function useDeleteTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => { await api.delete(`/todos/${id}`); },
    onSuccess: () => { toast.success("Todo deleted"); qc.invalidateQueries({ queryKey: ["todos"]}); },
    onError: () => toast.error("Failed to delete todo")
  });
}

export function useAdminTodos(filters: TodoFilters) {
  return useQuery({
    queryKey: ["admin-todos", filters],
    queryFn: async () => {
      const { data } = await api.get("/admin/todos", { params: filters });
      const parsed = paginatedTodosSchema.safeParse(data);
      if (!parsed.success) return { data: [], total: 0, page: 1, limit: 10 };
      return parsed.data;
    }
  });
}

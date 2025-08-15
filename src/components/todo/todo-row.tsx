"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useDeleteTodo, useToggleTodo } from "@/hooks/useTodos";
import type { Todo } from "@/lib/schemas";

export function TodoRow({ todo }: { todo: Todo }) {
  const toggle = useToggleTodo();
  const remove = useDeleteTodo();

  return (
    <div className="flex items-center gap-3 border-t py-3 first:border-t-0">
      <Checkbox checked={todo.status === "success"} onChange={() => toggle.mutate(todo)} />
      <div className="flex-1">{todo.title}</div>
      <Button variant="ghost" onClick={() => remove.mutate(todo.id)}>✕</Button>
    </div>
  );
}

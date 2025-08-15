"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateTodo } from "@/hooks/useTodos";

export default function NewTodo() {
  const [title, setTitle] = React.useState("");
  const { mutate, isPending } = useCreateTodo();
  return (
    <div className="flex items-center gap-3">
      <Input placeholder="Add a new task" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Button disabled={!title.length || isPending} onClick={() => { mutate(title); setTitle(""); }}>Add Todo</Button>
    </div>
  );
}

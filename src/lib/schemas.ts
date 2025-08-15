import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  country: z.string().min(1),
  phone: z.string().min(6),
  email: z.string().email(),
  password: z.string().min(6)
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const todoSchema = z.object({
  id: z.number(),
  title: z.string(),
  status: z.enum(["pending", "success"]),
  ownerName: z.string().optional()
});
export type Todo = z.infer<typeof todoSchema>;

export const paginatedTodosSchema = z.object({
  data: z.array(todoSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number()
});
export type PaginatedTodos = z.infer<typeof paginatedTodosSchema>;

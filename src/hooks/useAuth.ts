/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { LoginInput, RegisterInput, loginSchema, registerSchema } from "@/lib/schemas";
import { useAuthStore } from "@/stores/auth";
import { toast } from "sonner";

type LoginResponse = { token: string; user: { id: string; name: string; email: string } };

export function useLogin() {
  return useMutation({
    mutationFn: async (payload: LoginInput) => {
      const parsed = loginSchema.parse(payload);
      const { data } = await api.post<LoginResponse>("/auth/login", parsed);
      console.log('========', data)
      return data;
    },
    onSuccess: (data) => { 
      console.log('datas', data)
      useAuthStore.getState().setAuth(data.token, data.user); 
      toast.success("Logged in!"); 
    },
    onError: (err: any) => { toast.error(err?.response?.data?.message ?? "Login failed"); }
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: async (payload: RegisterInput) => {
      const parsed = registerSchema.parse(payload);
      const { data } = await api.post("/auth/register", parsed);
      return data;
    },
    onSuccess: () => toast.success("Account created! Please log in."),
    onError: (err: any) => toast.error(err?.response?.data?.message ?? "Register failed")
  });
}

export function useLogout() {
  return () => { useAuthStore.getState().clear(); toast.info("Logged out"); };
}

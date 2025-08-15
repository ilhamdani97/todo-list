"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth";

export function useAuthGuard(redirect = "/auth/login") {
  const token = useAuthStore((s) => s.token);
  console.log('token', token)
  const router = useRouter();
  useEffect(() => { if (!token) router.replace(redirect); }, [token, router, redirect]);
  return !!token;
}

"use client";
import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLogin } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { mutateAsync, isPending } = useLogin();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await mutateAsync({ email, password });
    if (res) router.push("/todo");
  }

  return (
    <form onSubmit={onSubmit} className="card mx-auto w-full max-w-md space-y-4 p-6">
      <div className="text-center text-3xl font-bold">Sign In</div>
      <div className="text-center text-sm text-gray-500">Just sign in if you have an account in here. Enjoy our Website</div>
      <div>
        <label className="label">Your Email / Username</label>
        <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <label className="label">Enter Password</label>
        <Input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <div className="flex items-center justify-between">
        <label className="inline-flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" className="h-4 w-4 rounded border-gray-300" /> Remember Me
        </label>
        <button type="button" className="text-sm text-primary">Forgot Password</button>
      </div>
      <Button type="submit" disabled={isPending} className="w-full">Login</Button>
      <div className="text-center text-xs text-gray-500">
        Already have an Square account? <a href="/auth/login" className="text-primary">Log in</a>
      </div>
    </form>
  );
}

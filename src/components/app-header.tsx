"use client";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth";
import { useLogout } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export function AppHeader() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <Link href="/todo" className="text-xl font-semibold">Square <span className="text-primary">Team</span></Link>
      <nav className="flex items-center gap-4">
        <Link href="/todo" className="text-sm text-gray-600 hover:text-gray-900">To Do</Link>
        <Link href="/admin" className="text-sm text-gray-600 hover:text-gray-900">Admin</Link>
        {user ? (
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600">{user.name}</div>
            <Button variant="outline" onClick={logout}>Logout</Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link className="text-sm text-gray-600 hover:text-gray-900" href="/auth/login">Login</Link>
            <Link className="text-sm text-gray-600 hover:text-gray-900" href="/auth/register">Register</Link>
          </div>
        )}
      </nav>
    </header>
  );
}

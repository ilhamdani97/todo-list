"use client";
import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useRegister } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [country, setCountry] = React.useState("Indonesia");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { mutateAsync, isPending } = useRegister();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await mutateAsync({ firstName, lastName, country, phone, email, password });
    if (ok) router.push("/auth/login");
  }

  return (
    <form onSubmit={onSubmit} className="card mx-auto w-full max-w-2xl space-y-4 p-6">
      <div className="text-center text-3xl font-bold">Register</div>
      <div className="text-center text-sm text-gray-500">Let`s Sign up first for enter into Square Website.</div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="label">First Name</label>
          <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
        </div>
        <div>
          <label className="label">Last Name</label>
          <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
        </div>
        <div className="grid grid-cols-[80px_1fr] gap-2">
          <div>
            <label className="label">Code</label>
            <Input value="+62" readOnly />
          </div>
          <div>
            <label className="label">Phone Number</label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label">Your Country</label>
          <Select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option>Indonesia</option>
            <option>Malaysia</option>
            <option>Singapore</option>
          </Select>
        </div>
        <div className="md:col-span-2">
          <label className="label">Mail Address</label>
          <Input type="email" placeholder="name@squareteam.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="label">Password</label>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div>
          <label className="label">Confirm Password</label>
          <Input type="password" required />
        </div>
        <div className="md:col-span-2">
          <label className="label">Tell us about yourself</label>
          <Input placeholder="Hello my name..." />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <a href="/auth/login" className="btn btn-outline">Login</a>
        <Button type="submit" disabled={isPending} className="min-w-40">Register</Button>
      </div>
    </form>
  );
}

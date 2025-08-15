import LoginForm from "@/components/auth/login-form";
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <div className="grid place-items-center">
        <LoginForm />
      </div>
    </div>
  );
}

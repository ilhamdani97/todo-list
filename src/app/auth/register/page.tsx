import RegisterForm from "@/components/auth/register-form";
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <div className="grid place-items-center">
        <RegisterForm />
      </div>
    </div>
  );
}

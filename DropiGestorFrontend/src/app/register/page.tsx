import { SignupForm } from "@/components/signup-form";

export default function RegisterPage() {
  return (
    <div className="bg-muted flex  flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-7xl mx-auto">
        <SignupForm />
      </div>
    </div>
  );
}

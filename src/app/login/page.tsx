import Image from "next/image";
import LoginForm from "./LoginForm";
import Link from "next/link";

export const metadata = {
  title: "Staff sign in",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6">
      <Image
        src="/carvan-logo.png"
        alt="Carvan Rugs & Jewelry"
        width={1152}
        height={640}
        priority
        className="h-auto w-48"
      />
      <h1 className="font-serif text-4xl font-semibold">Staff sign in</h1>
      <LoginForm />
      <Link
        href="/forgot-password"
        className="self-center py-2 text-sm font-semibold text-gold-dark hover:underline"
      >
        Forgot password?
      </Link>
    </main>
  );
}
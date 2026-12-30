import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdminAuthenticated, isAdminPasswordConfigured } from "@/lib/admin-auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export const instant = false;

export default function AdminLoginPage() {
  return (
    <section className="px-4 py-14 sm:py-20">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-[#fdfbf7] p-6 shadow-xs sm:p-8">
        <div className="mb-6 text-center">
          <Link href="/" className="font-display text-3xl font-medium text-brown">
            artanity<span className="text-accent">.</span>
          </Link>
          <h1 className="mt-3 font-display text-2xl font-medium text-foreground">
            Admin portal sign in
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Restricted area — authorised artanity team only
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-10 text-center text-sm text-muted-foreground">
              Loading sign-in form...
            </div>
          }
        >
          <LoginGate />
        </Suspense>
      </div>
    </section>
  );
}

async function LoginGate() {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }

  return <LoginForm passwordConfigured={isAdminPasswordConfigured()} />;
}

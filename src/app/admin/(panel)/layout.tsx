import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { requireAdminPage } from "@/lib/admin-auth";
import { AdminNav } from "@/components/admin/admin-nav";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export const instant = false;

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[70vh] bg-[#f7f4ee] py-6 sm:py-8">
      <div className="container-artanity">
        <Suspense fallback={<AdminShellSkeleton />}>
          <AdminGuard>{children}</AdminGuard>
        </Suspense>
      </div>
    </div>
  );
}

async function AdminGuard({ children }: { children: ReactNode }) {
  await requireAdminPage();

  return (
    <div className="space-y-6">
      <AdminNav />
      {children}
    </div>
  );
}

function AdminShellSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-36 animate-pulse rounded-xl border border-border bg-brown-tint/30" />
      <div className="h-64 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
    </div>
  );
}

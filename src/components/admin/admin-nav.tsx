"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAdmin } from "@/lib/actions/admin-auth";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <div className="rounded-xl border border-border bg-[#fdfbf7] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin" className="font-display text-2xl font-medium text-brown">
            artanity <span className="text-accent">admin</span>
          </Link>
          <p className="text-xs text-muted-foreground">
            Manage real store categories, products, photos and pricing
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-brown/30 bg-transparent text-brown hover:bg-brown-tint/40"
          >
            <Link href="/shop" target="_blank">
              <Store className="size-3.5" />
              View store
            </Link>
          </Button>

          <form action={logoutAdmin}>
            <Button type="submit" variant="outline" size="sm" className="bg-transparent">
              <LogOut className="size-3.5" />
              Log out
            </Button>
          </form>
        </div>
      </div>

      <nav className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-4">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brown text-[#f7f4ee]"
                  : "text-brown hover:bg-brown-tint/50"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

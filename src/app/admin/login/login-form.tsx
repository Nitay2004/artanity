"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAdmin, type LoginState } from "@/lib/actions/admin-auth";

const initialState: LoginState = {};

export function LoginForm({ passwordConfigured }: { passwordConfigured: boolean }) {
  const [state, formAction, isPending] = useActionState(loginAdmin, initialState);

  return (
    <form action={formAction} className="space-y-5">
      {!passwordConfigured ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs leading-5 text-destructive">
          <strong>ADMIN_PASSWORD is not set.</strong> Add <code>ADMIN_PASSWORD=&quot;your-password&quot;</code> to{" "}
          <code>.env</code> and restart the Next.js server, then sign in here.
        </div>
      ) : null}

      {state.error ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.error}
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="admin-password">Admin password</Label>
        <Input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          placeholder="Enter admin password"
          className="h-10 bg-[#fdfbf7]"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending || !passwordConfigured}
        className="h-10 w-full bg-brown text-[#f7f4ee] hover:bg-brown/90"
      >
        <Lock className="size-4" />
        {isPending ? "Checking..." : "Sign in to admin"}
      </Button>

      <p className="text-center text-xs leading-5 text-muted-foreground">
        Password comes from <code>ADMIN_PASSWORD</code> in <code>.env</code>. Changing it in{" "}
        <code>.env</code> immediately signs out old sessions.
      </p>
    </form>
  );
}

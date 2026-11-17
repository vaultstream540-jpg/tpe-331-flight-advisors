import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/setup")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin setup | TPE 331 CONSULTING" },
      { name: "description", content: "Create the first administrator account." },
      { property: "og:title", content: "Admin setup | TPE 331 CONSULTING" },
      { property: "og:description", content: "Create the first administrator account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminSetup,
});

type Stage = "checking" | "ready" | "closed" | "signed-up" | "claimed";

function AdminSetup() {
  const nav = useNavigate();
  const [stage, setStage] = useState<Stage>("checking");
  const [email, setEmail] = useState("scottloudon@yahoo.com");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  // The page only opens while no administrator exists. Once one does, it stays shut.
  useEffect(() => {
    let active = true;
    void (async () => {
      const [
        {
          data: { session },
        },
        { data: exists },
      ] = await Promise.all([supabase.auth.getSession(), supabase.rpc("admin_exists")]);
      if (!active) return;
      if (exists) {
        setStage("closed");
        return;
      }
      // Already signed in from an earlier visit: skip straight to the claim step.
      if (session) {
        setSignedInEmail(session.user.email ?? null);
        setStage("signed-up");
        return;
      }
      setStage("ready");
    })();
    return () => {
      active = false;
    };
  }, []);

  const signUp = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setNotice(null);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: window.location.origin + "/admin/setup" },
    });
    setBusy(false);
    if (error) {
      setNotice(
        error.message.includes("already registered")
          ? "That email already has an account. Sign in instead."
          : "Could not create the account. " + error.message,
      );
      return;
    }
    setSignedInEmail(email);
    if (data.session) {
      setStage("signed-up");
      await claim();
    } else {
      setStage("signed-up");
      setNotice(
        "We sent a confirmation link to " + email + ". Open it, then come back here and claim admin access.",
      );
    }
  };

  const claim = async () => {
    setBusy(true);
    setNotice(null);
    const { data: exists } = await supabase.rpc("admin_exists");
    if (exists) {
      setBusy(false);
      setStage("closed");
      return;
    }
    const { data, error } = await supabase.rpc("claim_first_admin");
    setBusy(false);
    if (error) {
      setNotice("Claim failed: " + error.message);
      return;
    }
    if (!data) {
      setNotice(
        "Admin access is only granted to the business email address, and only after that address is confirmed.",
      );
      return;
    }
    setStage("claimed");
    toast.success("Admin access granted");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="font-display text-2xl font-semibold text-navy-foreground">
            TPE 331 CONSULTING
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-gold">First admin setup</p>
        </div>
        <div className="space-y-4 rounded-lg border border-white/10 bg-background p-6 shadow-elegant">
          {stage === "checking" && <p className="text-sm text-muted-foreground">Checking setup status…</p>}

          {stage === "closed" && (
            <div className="space-y-3">
              <p className="text-sm">
                An administrator already exists, so this setup page is closed. Sign in to continue.
              </p>
              <Button asChild className="w-full" variant="navy">
                <Link to="/admin/login">Sign in</Link>
              </Button>
            </div>
          )}

          {stage === "ready" && (
            <form onSubmit={signUp} className="space-y-4">
              <p className="text-sm text-muted-foreground">
                This creates the one administrator account. Only the business email address on file
                can be granted admin access.
              </p>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                />
              </div>
              {notice && (
                <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {notice}
                </p>
              )}
              <Button type="submit" className="w-full" variant="navy" disabled={busy}>
                {busy ? "Working…" : "Create account"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Already have an account?{" "}
                <Link to="/admin/login" className="underline underline-offset-2">
                  Sign in
                </Link>
              </p>
            </form>
          )}

          {stage === "signed-up" && (
            <div className="space-y-4">
              <p className="text-sm">
                Account created for {signedInEmail}. Admin access is claimed in one click once the
                email address is confirmed.
              </p>
              {notice && <p className="rounded-md bg-accent px-3 py-2 text-sm">{notice}</p>}
              <Button onClick={claim} className="w-full" variant="gold" disabled={busy}>
                <ShieldCheck className="h-4 w-4" />
                {busy ? "Claiming…" : "Claim admin access"}
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={async () => {
                  await supabase.auth.signOut();
                  setStage("ready");
                  setNotice(null);
                }}
              >
                Use a different email
              </Button>
            </div>
          )}

          {stage === "claimed" && (
            <div className="space-y-3 text-center">
              <ShieldCheck className="mx-auto h-8 w-8 text-gold" />
              <p className="text-sm">Admin access is set up. This page is now closed.</p>
              <Button
                className="w-full"
                variant="navy"
                onClick={() => void nav({ to: "/admin", replace: true })}
              >
                Open the dashboard
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

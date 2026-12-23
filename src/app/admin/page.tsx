"use client";

import { PackageEditor } from "@/components/PackageEditor";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { db, fields, readCounts, type Counts } from "@/lib/stats";

const input = "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:outline-accent";

export default function Admin() {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [panel, setPanel] = useState<"stats" | "pricing">("stats");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function signOut() {
    setPanel("stats");
    setCounts(null);
    setMessage("");
    await db?.auth.signOut({ scope: "local" });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db || busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage("");
    try {
      if (!counts) {
        const { error } = await db.auth.signInWithPassword({
          email: String(form.get("email")).trim(),
          password: String(form.get("password")),
        });
        if (error) return setMessage("Sign-in failed. Check your email and password.");
        const admin = await db.rpc("is_portfolio_admin");
        const current = admin.data === true && await readCounts();
        if (!current) {
          await signOut();
          return setMessage(admin.data === false ? "This account cannot edit the portfolio." : "Could not load stats. Check the Supabase setup.");
        }
        setCounts(current);
      } else {
        const values = Object.fromEntries(fields.map(([key]) => [key, Number(form.get(key))]));
        const { error } = await db.from("portfolio_stats").update(values)
          .eq("id", 1).select("id").single();
        setMessage(error ? "Update failed. Check your access or sign in again." : "Published. Reload the portfolio to see your changes.");
      }
    } catch {
      setMessage("Could not reach Supabase. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen grid place-items-center px-5 py-16">
      <div className="w-full max-w-lg">
        <div className="flex justify-between text-sm mb-6 text-accent">
          <Link href="/">Back to portfolio</Link>
          {counts && <button disabled={busy} onClick={signOut}>Sign out</button>}
        </div>
        {counts && (
          <div role="group" aria-label="Admin sections" className="mb-5 grid grid-cols-2 gap-1 rounded-2xl border border-border bg-card p-1">
            {(["stats", "pricing"] as const).map(section => (
              <button
                key={section}
                type="button"
                aria-pressed={panel === section}
                aria-controls={section}
                onClick={() => setPanel(section)}
                className="rounded-xl px-2 py-3 text-sm font-semibold text-muted hover:text-foreground aria-pressed:bg-accent aria-pressed:text-background"
              >
                {section === "stats" ? "Portfolio stats" : "Pricing packages"}
              </button>
            ))}
          </div>
        )}
        <section id="stats" hidden={panel !== "stats"} className="rounded-3xl border border-border bg-card/70 p-6 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Amir D. / Admin</p>
          <h1 className="mt-3 mb-6 text-3xl font-bold">{counts ? "Portfolio stats" : "Sign in"}</h1>
          {!db ? <p>Connect Supabase to enable editing. See ADMIN.md in the project.</p> : (
            <form key={counts ? "edit" : "login"} onSubmit={submit} onChange={() => setMessage("")}>
              <fieldset disabled={busy} className="grid gap-5 text-sm text-muted">
                {counts ? fields.map(([key, label]) => (
                  <label key={key}>{label}
                    <input className={input} type="number" name={key} required min="0" max="999999" step="1" defaultValue={counts[key]} />
                  </label>
                )) : (
                  <>
                    <label>Email<input className={input} name="email" type="email" autoComplete="username" required /></label>
                    <label>Password<input className={input} name="password" type="password" autoComplete="current-password" required /></label>
                  </>
                )}
                <button className="rounded-xl bg-accent text-background font-semibold py-3 disabled:opacity-60" type="submit">
                  {busy ? "Please wait..." : counts ? "Publish changes" : "Sign in"}
                </button>
              </fieldset>
              <p role="status" className="mt-4 text-sm">{message}</p>
            </form>
          )}
        </section>
        {counts && <div id="pricing" hidden={panel !== "pricing"}><PackageEditor /></div>}
      </div>
    </main>
  );
}

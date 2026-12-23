"use client";

import { useEffect, useState, type FormEvent } from "react";
import { formatPrice, loadPackages, type Package } from "@/lib/packages";
import { db } from "@/lib/stats";

const input = "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:outline-accent";

export function PackageEditor() {
  const [plans, setPlans] = useState<Package[]>([]);
  const [status, setStatus] = useState("Loading packages…");

  useEffect(() => {
    loadPackages().then(data => {
      if (data) setPlans(data);
      else setStatus("Run supabase/packages.sql in Supabase, then sign in again.");
    }).catch(() => setStatus("Could not load packages. Check your connection and database setup."));
  }, []);

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Pricing packages</h2>
      {plans.length ? plans.map(plan => <PackageRow key={plan.id} initial={plan} />) : <p role="status">{status}</p>}
    </section>
  );
}

function PackageRow({ initial }: { initial: Package }) {
  const [plan, setPlan] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db || busy) return;
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const features = value("features").split("\n").map(line => line.trim()).filter(Boolean);
    const changes = {
      name: value("name"),
      price: Number(value("price")),
      timeline: value("timeline"),
      description: value("description"),
      features,
    };
    if (!changes.name || !changes.timeline || !changes.description) {
      return setMessage("Enter a name, timeline and description.");
    }
    if (!features.length || features.length > 30) {
      return setMessage("Enter between 1 and 30 included features.");
    }
    setBusy(true);
    setMessage("");
    try {
      const { data, error } = await db.from("portfolio_packages").update(changes)
        .eq("id", plan.id).select().single<Package>();
      if (error) throw error;
      setPlan(data);
      setMessage("Package published.");
    } catch {
      setMessage("Save failed. Check your connection and admin access, then retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <details className="mb-3 rounded-2xl border border-border bg-card/70">
      <summary className="cursor-pointer p-5 font-semibold break-words">
        {plan.name} <span className="text-accent ml-2">{formatPrice(plan.price)}</span>
      </summary>
      <form className="px-5 pb-5" onSubmit={save} onChange={() => setMessage("")}>
        <fieldset disabled={busy} className="grid gap-4 text-sm text-muted">
          <label>Package name<input className={input} name="name" required maxLength={60} defaultValue={plan.name} /></label>
          <label>Price (₹)<input className={input} name="price" type="number" min={0} max={99999999} required defaultValue={plan.price} /></label>
          <label>Delivery timeline<input className={input} name="timeline" required maxLength={80} defaultValue={plan.timeline} /></label>
          <label>Description<textarea className={input} name="description" required maxLength={400} rows={3} defaultValue={plan.description} /></label>
          <label>Included features · one per line
            <textarea data-lenis-prevent className={input} name="features" required rows={8} defaultValue={plan.features.join("\n")} />
            Start a line with “Bonus:” to highlight it.
          </label>
          <button className="rounded-xl bg-accent text-background font-semibold py-3 disabled:opacity-60">
            {busy ? "Saving…" : "Publish package"}
          </button>
        </fieldset>
        <p role="status" className="mt-2 text-sm">{message}</p>
      </form>
    </details>
  );
}

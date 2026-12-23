import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const db = url && key ? createClient(url, key, {
  auth: { persistSession: false, detectSessionInUrl: false },
}) : null;

export const fields = [
  ["ongoing", "Ongoing Projects"],
  ["completed", "Projects Completed"],
  ["clients", "Happy Clients"],
  ["years", "Years Experience"],
] as const;

export type Counts = Record<typeof fields[number][0], number>;

export async function readCounts() {
  if (!db) return null;
  const { data } = await db.from("portfolio_stats")
    .select("ongoing, completed, clients, years").eq("id", 1).single<Counts>();
  return data;
}

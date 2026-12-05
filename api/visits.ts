// Visitor counter. Runs as a Vercel serverless function at /api/visits.
// Needs one environment variable on Vercel: DATABASE_URL (your Neon Postgres connection string).
import { neon } from "@neondatabase/serverless";

// Tells the editor that `process` exists (it does on Vercel), so no extra TypeScript setup is needed.
declare const process: { env: Record<string, string | undefined> };

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

// Creates the table and the single counter row the first time it runs.
type Sql = ReturnType<typeof connect>;

async function prepare(sql: Sql) {
  await sql`CREATE TABLE IF NOT EXISTS site_stats (id INT PRIMARY KEY, visits BIGINT NOT NULL DEFAULT 0)`;
  await sql`INSERT INTO site_stats (id, visits) VALUES (1, 0) ON CONFLICT (id) DO NOTHING`;
}

// GET: read the current number.
export async function GET() {
  try {
    const sql = connect();
    await prepare(sql);
    const rows = await sql`SELECT visits FROM site_stats WHERE id = 1`;
    return json({ visits: Number(rows[0].visits) });
  } catch (error) {
    console.error(error);
    return json({ error: "unavailable" }, 500);
  }
}

// POST: add one visit, then return the new number.
export async function POST() {
  try {
    const sql = connect();
    await prepare(sql);
    const rows = await sql`UPDATE site_stats SET visits = visits + 1 WHERE id = 1 RETURNING visits`;
    return json({ visits: Number(rows[0].visits) });
  } catch (error) {
    console.error(error);
    return json({ error: "unavailable" }, 500);
  }
}
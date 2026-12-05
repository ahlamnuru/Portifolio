// Site stats (views and likes). Runs as a Vercel serverless function at /api/visits.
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

type Sql = ReturnType<typeof connect>;

// Creates the table, the single stats row, and the likes column the first time it runs.
async function prepare(sql: Sql) {
  await sql`CREATE TABLE IF NOT EXISTS site_stats (id INT PRIMARY KEY, visits BIGINT NOT NULL DEFAULT 0)`;
  await sql`ALTER TABLE site_stats ADD COLUMN IF NOT EXISTS likes BIGINT NOT NULL DEFAULT 0`;
  await sql`INSERT INTO site_stats (id, visits, likes) VALUES (1, 0, 0) ON CONFLICT (id) DO NOTHING`;
}

// GET: read the current numbers.
export async function GET() {
  try {
    const sql = connect();
    await prepare(sql);
    const rows = await sql`SELECT visits, likes FROM site_stats WHERE id = 1`;
    return json({ visits: Number(rows[0].visits), likes: Number(rows[0].likes) });
  } catch (error) {
    console.error(error);
    return json({ error: "unavailable" }, 500);
  }
}

// POST: body { "action": "visit" | "like" | "unlike" }. No body means "visit".
export async function POST(request: Request) {
  try {
    const body: { action?: string } = await request.json().catch(() => ({}));
    const action = body.action ?? "visit";
    if (action !== "visit" && action !== "like" && action !== "unlike") {
      return json({ error: "bad action" }, 400);
    }

    const sql = connect();
    await prepare(sql);

    let rows;
    if (action === "visit") {
      rows = await sql`UPDATE site_stats SET visits = visits + 1 WHERE id = 1 RETURNING visits, likes`;
    } else if (action === "like") {
      rows = await sql`UPDATE site_stats SET likes = likes + 1 WHERE id = 1 RETURNING visits, likes`;
    } else {
      rows = await sql`UPDATE site_stats SET likes = GREATEST(likes - 1, 0) WHERE id = 1 RETURNING visits, likes`;
    }
    return json({ visits: Number(rows[0].visits), likes: Number(rows[0].likes) });
  } catch (error) {
    console.error(error);
    return json({ error: "unavailable" }, 500);
  }
}
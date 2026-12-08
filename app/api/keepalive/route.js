// Keep-alive: Vercel calls this once a day (see vercel.json) so the
// free Supabase project never sits idle long enough to be paused.
const SUPABASE_URL = "https://lykhisfpiupivljmrvwm.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx5a2hpc2ZwaXVwaXZsam1ydndtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4MDQ0MDgsImV4cCI6MjA5NjM4MDQwOH0.L4Xx-JxCgpCP2A6tB1VbYonBZnUdN9p7eNlf7vflhfU";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch(SUPABASE_URL + "/rest/v1/invite_codes?select=code&limit=1", {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: "Bearer " + SUPABASE_ANON_KEY,
      },
      cache: "no-store",
    });
    return Response.json({ ok: res.ok, status: res.status, time: new Date().toISOString() });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

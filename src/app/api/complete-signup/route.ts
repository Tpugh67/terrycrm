import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Creates the profile row for a brand-new signup, on the server.
//
// Previously the browser wrote plan, subscription_status, trial_ends_at and
// role straight into `profiles`, which meant any signed-in user could edit
// their own plan, trial end date, role (short of admin) and campaign access.
// The browser now only says "I just signed up"; everything that carries
// privilege is decided here, from the verified session:
//   - the email comes from the verified token, not from the request body
//   - plan/status/trial are always the standard 14-day trial
//   - role comes from the approved-partner list (reps), defaulting to "user"
//   - an existing profile is never overwritten, so calling this twice, or
//     from an existing account, cannot change plan, status or role.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const token = (req.headers.get("authorization") || "").replace("Bearer ", "");
    if (!token) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user || !userData.user.email) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    }
    const user = userData.user;
    const email = user.email as string;

    let industry = "";
    try {
      const body = await req.json();
      if (typeof body?.industry === "string") industry = body.industry.trim().slice(0, 100);
    } catch {
      industry = "";
    }

    const { data: existing } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();
    if (existing) {
      return NextResponse.json({ created: false });
    }

    let role = "user";
    const { data: partner } = await supabase
      .from("reps")
      .select("partner_type")
      .eq("email", email)
      .eq("status", "approved")
      .maybeSingle();
    if (partner?.partner_type) role = partner.partner_type;

    const { error: insertError } = await supabase.from("profiles").insert({
      id: user.id,
      email,
      industry,
      plan: "trial",
      subscription_status: "trial",
      trial_ends_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      role,
    });
    if (insertError) {
      console.error("complete-signup insert error:", insertError.message);
      return NextResponse.json({ error: "Could not create profile" }, { status: 500 });
    }

    return NextResponse.json({ created: true, role });
  } catch (err) {
    console.error("complete-signup error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Submit an RSVP entry to Supabase `rsvps` table.
 * If Supabase credentials are not configured, returns a demo-mode result
 * without pretending the data was persisted to a database.
 */
export async function submitRSVP(payload) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: true,
      demoMode: true,
      message:
        "Demo mode active: Supabase credentials are not configured. Your RSVP was validated locally and not saved to a remote database.",
    };
  }

  const { error } = await supabase.from("rsvps").insert([
    {
      guest_name: payload.guestName.trim(),
      contact_number: payload.contactNumber.trim(),
      attendance: payload.attendance,
      guest_count: payload.attendance === "attending" ? Number(payload.guestCount) : 0,
      message: payload.message.trim() || null,
    },
  ]);

  if (error) {
    throw new Error(error.message || "Unable to save RSVP. Please try again.");
  }

  return {
    ok: true,
    demoMode: false,
    message: "Thank you! Your attendance has been recorded.",
  };
}

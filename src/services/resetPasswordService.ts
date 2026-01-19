import { supabase } from "../lib/supabaseClient";

export async function resetPassword(password: string) {
  return await supabase.auth.updateUser({
    password,
  });
}

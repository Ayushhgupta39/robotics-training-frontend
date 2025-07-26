import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for jobs table
export type Job = {
  id: string;
  name: string;
  status: "pending" | "training" | "completed" | "failed";
  created_at: string;
  modal_call_id?: string;
  error_message?: string;
};

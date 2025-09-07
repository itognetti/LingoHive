import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.SUPABASE_URL;
const serviceRole = import.meta.env.SUPABASE_SERVICE_ROLE;

export const supabaseAdmin = createClient(url, serviceRole, {
  auth: { persistSession: false },
});
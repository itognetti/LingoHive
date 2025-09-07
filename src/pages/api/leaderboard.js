export const prerender = false;
import { supabaseAdmin } from '../../lib/supabaseAdmin.js';

function maskEmail(email) {
  const [u, d] = email.split('@');
  if (!u || !d) return email;
  return `${u.slice(0,1)}***@${d}`;
}

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('email, name, score')
      .order('score', { ascending: false })
      .limit(50);

    if (error) throw error;

    const rows = (data || []).map((r, i) => ({
      rank: i + 1,
      name: r.name || null,
      emailMasked: maskEmail(r.email),
      score: r.score ?? 0,
    }));

    return new Response(JSON.stringify({ ok:true, rows }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ ok:false, error:'Server error' }), { status: 500 });
  }
}

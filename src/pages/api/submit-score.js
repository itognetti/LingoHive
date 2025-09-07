export const prerender = false;
import { supabaseAdmin } from '../../lib/supabaseAdmin.js';

export async function POST({ request }) {
  try {
    const { email, name, score } = await request.json();

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return new Response(JSON.stringify({ ok:false, error:'Email inválido' }), { status: 400 });
    }
    const s = Number(score);
    if (!Number.isFinite(s) || s < 0) {
      return new Response(JSON.stringify({ ok:false, error:'Score inválido' }), { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('users')
      .upsert(
        { email: email.trim().toLowerCase(), name: name?.trim() || null, score: s },
        { onConflict: 'email' }
      );

    if (error) throw error;
    return new Response(JSON.stringify({ ok:true }), { 
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ ok:false, error:'Server error' }), { status: 500 });
  }
}

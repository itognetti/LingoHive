export const prerender = false;
import { supabaseAdmin } from '../../lib/supabaseAdmin.js';

export async function POST({ request }) {
  try {
    let payloadText = await request.text();
    let payload;
    try {
      payload = JSON.parse(payloadText || '{}');
    } catch {
      return new Response(
        JSON.stringify({ ok: false, error: 'Invalid JSON body' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const name  = (payload.name  || '').trim();
    const email = (payload.email || '').trim().toLowerCase();

    if (!/\S+@\S+\.\S+/.test(email)) {
      return new Response(
        JSON.stringify({ ok:false, error:'Email inválido' }),
        { status: 400, headers:{'Content-Type':'application/json'} }
      );
    }

    const row = { email, name, score: 0 };

    const { data, error } = await supabaseAdmin
      .from('users')
      .upsert(row, { onConflict: 'email' })
      .select();

    if (error) {
      console.error('register-user supabase error:', error);
      return new Response(
        JSON.stringify({
          ok:false,
          error: error.message,
          code: error.code ?? null,
          details: error.details ?? null,
          hint: error.hint ?? null
        }),
        { status: 500, headers:{'Content-Type':'application/json'} }
      );
    }

    return new Response(
      JSON.stringify({ ok:true, data }),
      { status: 200, headers:{'Content-Type':'application/json'} }
    );
  } catch (e) {
    console.error('register-user exception:', e);
    return new Response(
      JSON.stringify({ ok:false, error: String(e) }),
      { status: 500, headers:{'Content-Type':'application/json'} }
    );
  }
}

export async function GET() {
  return new Response(
    JSON.stringify({ ok:true, msg:'Use POST to register user' }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}

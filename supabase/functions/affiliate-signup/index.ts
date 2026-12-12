import { createClient } from 'npm:@supabase/supabase-js@2';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Lets the website call this function from the browser
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  });
}

// Short code without easily confused characters (no 0, O, 1, I)
function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);

  const body = await req.json().catch(() => ({}));
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim().toLowerCase();

  if (name.length < 2 || name.length > 100) {
    return json({ error: 'Please enter your name.' }, 400);
  }
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  // One application per email address
  const { data: existing } = await supabase
    .from('affiliates')
    .select('id')
    .eq('email', email)
    .maybeSingle();
  if (existing) {
    return json({ error: 'This email has already applied.' }, 409);
  }

  // Try a few codes in case one is already taken
  for (let attempt = 0; attempt < 5; attempt++) {
    const { error } = await supabase
      .from('affiliates')
      .insert({ name, email, code: makeCode(), status: 'pending' });

    if (!error) {
      return json({
        message: 'Thanks for applying. We will review your application and email you.',
      }, 201);
    }
    // 23505 = duplicate value; anything else is a real error
    if (error.code !== '23505') return json({ error: 'Something went wrong. Please try again.' }, 500);
  }

  return json({ error: 'Something went wrong. Please try again.' }, 500);
});
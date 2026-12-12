import { createClient } from 'npm:@supabase/supabase-js@2';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);

  if (req.headers.get('x-job-secret') !== Deno.env.get('AFFILIATE_JOB_SECRET')) {
    return json({ error: 'Unauthorized' }, 401);
  }

  // Move pending commissions past their hold date to approved
  const { data, error } = await supabase
    .from('commissions')
    .update({ status: 'approved' })
    .eq('status', 'pending')
    .lte('available_on', new Date().toISOString())
    .select('id, affiliate_id, amount');

  if (error) return json({ error: error.message }, 500);

  return json({ approved_count: data.length, approved: data });
});
import { createClient } from 'npm:@supabase/supabase-js@2';

const MIN_PAYOUT = 100;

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

// True on the 15th, the 30th, and the last day of February
function isPayoutDay(d: Date) {
  const day = d.getUTCDate();
  if (day === 15 || day === 30) return true;
  const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  return d.getUTCMonth() === 1 && day === lastDay;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);

  if (req.headers.get('x-job-secret') !== Deno.env.get('AFFILIATE_JOB_SECRET')) {
    return json({ error: 'Unauthorized' }, 401);
  }

  const body = await req.json().catch(() => ({}));
  const now = new Date();

  // Runs only on payout days, unless force is sent (for testing)
  if (!body.force && !isPayoutDay(now)) {
    return json({ skipped: 'not a payout day' });
  }

  // Approved commissions not yet paid out
  const { data: commissions, error } = await supabase
    .from('commissions')
    .select('id, affiliate_id, amount')
    .eq('status', 'approved');
  if (error) return json({ error: error.message }, 500);

  // Group by affiliate
  const byAffiliate = new Map<string, { total: number; ids: string[] }>();
  for (const c of commissions ?? []) {
    const entry = byAffiliate.get(c.affiliate_id) ?? { total: 0, ids: [] };
    entry.total += Number(c.amount);
    entry.ids.push(c.id);
    byAffiliate.set(c.affiliate_id, entry);
  }

  const payoutDate = now.toISOString().slice(0, 10);
  const created: unknown[] = [];
  const carried: unknown[] = [];

  for (const [affiliateId, { total, ids }] of byAffiliate) {
    const amount = Math.round(total * 100) / 100;

    if (amount < MIN_PAYOUT) {
      carried.push({ affiliate_id: affiliateId, amount });
      continue;
    }

    // Record the payout as requested; you send the money and mark it paid
    const { data: payout, error: payErr } = await supabase
      .from('affiliate_payouts')
      .insert({
        affiliate_id: affiliateId,
        amount,
        payout_date: payoutDate,
        status: 'requested',
      })
      .select()
      .single();
    if (payErr) return json({ error: payErr.message, created }, 500);

    // Mark those commissions as paid so they can't be paid twice
    const { error: updErr } = await supabase
      .from('commissions')
      .update({ status: 'paid' })
      .in('id', ids);
    if (updErr) return json({ error: updErr.message, payout }, 500);

    created.push(payout);
  }

  return json({ payouts_created: created.length, created, carried_over: carried });
});
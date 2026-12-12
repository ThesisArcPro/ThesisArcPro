import { createClient } from 'npm:@supabase/supabase-js@2';

// Same rules as src/lib/affiliates.js. Change them in both places.
const RATES = { first: 0.6, repeat: 0.2 } as const;
const HOLD_DAYS = 14;
const PAID_STATUSES = ['Paid in Full', '50% Deposit Paid'];

// Supabase provides these automatically inside edge functions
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

  // Only callers who know the secret can run this job
  if (req.headers.get('x-job-secret') !== Deno.env.get('AFFILIATE_JOB_SECRET')) {
    return json({ error: 'Unauthorized' }, 401);
  }

  const { order_id } = await req.json();
  if (!order_id) return json({ error: 'order_id is required' }, 400);

  // 1. Load the order
  const { data: order, error: orderErr } = await supabase
    .from('orders')
    .select('id, client_email, payment_status, amount_paid, affiliate_code, created_at')
    .eq('id', order_id)
    .single();
  if (orderErr || !order) return json({ error: 'Order not found' }, 404);

  // 2. Skip orders with no affiliate or no real payment
  if (!order.affiliate_code) return json({ skipped: 'no affiliate code' });
  if (!PAID_STATUSES.includes(order.payment_status) || Number(order.amount_paid) <= 0) {
    return json({ skipped: 'not paid' });
  }

  // 3. Find the affiliate
  const { data: affiliate } = await supabase
    .from('affiliates')
    .select('id')
    .eq('code', order.affiliate_code)
    .eq('status', 'active')
    .maybeSingle();
  if (!affiliate) return json({ skipped: 'unknown or inactive affiliate' });

  // 4. Commissions already created for this order (ignore reversed ones)
  const { data: existing } = await supabase
    .from('commissions')
    .select('amount, order_type, status')
    .eq('order_id', order.id);
  const active = (existing ?? []).filter((c) => c.status !== 'reversed');
  const existingTotal = active.reduce((sum, c) => sum + Number(c.amount), 0);

  // 5. Decide first or repeat: reuse the earlier decision if there is one
  let orderType = active[0]?.order_type as 'first' | 'repeat' | undefined;
  if (!orderType) {
    const { count } = await supabase
      .from('orders')
      .select('id', { count: 'exact', head: true })
      .eq('client_email', order.client_email)
      .in('payment_status', PAID_STATUSES)
      .lt('created_at', order.created_at);
    orderType = (count ?? 0) === 0 ? 'first' : 'repeat';
  }

  // 6. Work out the target commission and only insert the missing part
  const rate = RATES[orderType];
  const target = Math.round(Number(order.amount_paid) * rate * 100) / 100;
  const amount = Math.round((target - existingTotal) * 100) / 100;
  if (amount <= 0) {
    return json({ skipped: 'already fully commissioned', target, existingTotal });
  }

  // 7. Insert a pending commission, approved after the hold period
  const availableOn = new Date(Date.now() + HOLD_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const { data: created, error: insertErr } = await supabase
    .from('commissions')
    .insert({
      affiliate_id: affiliate.id,
      order_id: order.id,
      order_type: orderType,
      rate,
      amount,
      status: 'pending',
      available_on: availableOn,
    })
    .select()
    .single();
  if (insertErr) return json({ error: insertErr.message }, 500);

  return json({ created });
});
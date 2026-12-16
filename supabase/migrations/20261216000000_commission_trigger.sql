-- Create a pending commission when an order becomes paid.
-- Runs in the database, so every payment path triggers it.
create or replace function create_affiliate_commission()
returns trigger
language plpgsql
as $$
declare
  aff_id uuid;
  paid_before int;
  o_type text;
  c_rate numeric(4,2);
  target numeric(10,2);
  already numeric(10,2);
  amt numeric(10,2);
begin
  -- Only act when the order is paid with a real amount and has an affiliate code
  if new.affiliate_code is null then return new; end if;
  if new.payment_status not in ('Paid in Full', '50% Deposit Paid') then return new; end if;
  if coalesce(new.amount_paid, 0) <= 0 then return new; end if;

  -- Only act on the change into paid (or a changed amount), not every update
  if tg_op = 'UPDATE' and old.amount_paid is not distinct from new.amount_paid
     and old.payment_status is not distinct from new.payment_status then
    return new;
  end if;

  -- Active affiliate with that code
  select id into aff_id from affiliates
   where code = new.affiliate_code and status = 'active';
  if aff_id is null then return new; end if;

  -- First or repeat: count this client's earlier paid orders
  select count(*) into paid_before from orders
   where client_email = new.client_email
     and id <> new.id
     and payment_status in ('Paid in Full', '50% Deposit Paid')
     and created_at < new.created_at;
  o_type := case when paid_before = 0 then 'first' else 'repeat' end;
  c_rate := case when o_type = 'first' then 0.60 else 0.20 end;

  -- Target commission on the amount actually paid
  target := round(new.amount_paid * c_rate, 2);

  -- Commission already recorded for this order (ignore reversed ones)
  select coalesce(sum(amount), 0) into already from commissions
   where order_id = new.id and status <> 'reversed';

  amt := round(target - already, 2);
  if amt <= 0 then return new; end if;

  insert into commissions (affiliate_id, order_id, order_type, rate, amount, status, available_on)
  values (aff_id, new.id, o_type, c_rate, amt, 'pending', now() + interval '14 days');

  return new;
end;
$$;

drop trigger if exists orders_affiliate_commission on orders;
create trigger orders_affiliate_commission
  after insert or update of payment_status, amount_paid on orders
  for each row
  execute function create_affiliate_commission();
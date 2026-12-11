-- Save the affiliate code on each order (null for non-affiliate orders)
alter table orders add column if not exists affiliate_code text;

create index if not exists orders_affiliate_code_idx on orders(affiliate_code);
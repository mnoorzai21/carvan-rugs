-- A price that is safe to show: empty when "Show price" is off
alter table public.items
  add column public_price numeric
  generated always as (case when show_price then price end) stored;

-- Visitors may read every column except the private prices
revoke select on public.items from anon;

do $$
declare
  cols text;
begin
  select string_agg(quote_ident(column_name), ', ')
    into cols
    from information_schema.columns
   where table_schema = 'public'
     and table_name = 'items'
     and column_name not in ('price', 'sold_price');

  execute format('grant select (%s) on public.items to anon', cols);
end $$;
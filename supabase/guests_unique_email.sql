
-- Stops two guests sharing one email (case-insensitive, ignoring spaces).
-- Run the check first. If it returns rows, merge or fix those guests, then create the index.

-- 1) Duplicates today (must return 0 rows before step 2)
select lower(trim(email)) as email, count(*) as copies, array_agg(id) as guest_ids
from public.guests
where email is not null
group by 1
having count(*) > 1;

-- 2) The rule itself
create unique index if not exists guests_email_unique
  on public.guests (lower(trim(email)))
  where email is not null;

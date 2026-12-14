-- =====================================================================
-- The Wild Oasis - DEMO project, step 2: fake data.
-- Run in the SQL Editor of the DEMO project after step 1.
-- It is safe to run again: it wipes the five tables and refills them with
-- dates around TODAY, so the dashboard always looks alive.
-- All names and e-mails are invented (example.com is a reserved domain).
-- =====================================================================

create or replace function public.seed_demo_data()
returns void
language plpgsql
as $$
declare
  today        date := (now() at time zone 'utc')::date;
  breakfast    numeric := 15;
  cabin        record;
  v_start      date;
  v_cursor     date;
  v_nights     integer;
  v_guests     integer;
  v_guest_id   bigint;
  v_breakfast  boolean;
  v_status     text;
  v_paid       boolean;
  v_cabin_cost numeric;
  v_extras     numeric;
  v_booking_id bigint;
  anchor_start date;
  anchor_nights integer;
  anchor_done  boolean;
  guest_count  integer;
  item         text;
begin
  truncate public.restaurant_bills, public.bookings, public.guests,
           public.cabins, public.settings restart identity cascade;

  insert into public.settings
    ("minBookingLength", "maxBookingLength", "maxGuestsPerBooking", "breakfastPrice")
  values (2, 30, 8, breakfast);

  insert into public.cabins (name, "maxCapacity", "regularPrice", discount, image, description)
  values
    ('001', 2, 250,   0, '/demo-cabins/cabin-001.svg', 'A small cabin at the edge of the pine forest. Wood stove, deep tub and a porch for two.'),
    ('002', 2, 350, 25, '/demo-cabins/cabin-002.svg', 'Quiet lakeside cabin with a private jetty and a loft bed under the roof window.'),
    ('003', 4, 300, 50, '/demo-cabins/cabin-003.svg', 'Family cabin with two bedrooms, a full kitchen and a fire pit in the garden.'),
    ('004', 4, 500, 80, '/demo-cabins/cabin-004.svg', 'Bright cabin on the hill with a wall of glass facing the valley.'),
    ('005', 6, 350,  0, '/demo-cabins/cabin-005.svg', 'Spacious cabin for small groups: three bedrooms and a long dining table.'),
    ('006', 6, 800, 100,'/demo-cabins/cabin-006.svg', 'Timber lodge with a sauna, hot tub and views of the whole mountain range.'),
    ('007', 8, 600, 100,'/demo-cabins/cabin-007.svg', 'Large lodge for gatherings, with a stone fireplace and a games room.'),
    ('008', 10,1400, 0, '/demo-cabins/cabin-008.svg', 'Our biggest lodge: five bedrooms, a private chef kitchen and a sunset terrace.');

  insert into public.guests ("fullName", email, "nationalID", nationality, "countryFlag")
  select g.name,
         lower(replace(g.name, ' ', '.')) || '@example.com',
         lpad((1000000000 + g.n * 7919)::text, 10, '0'),
         g.country,
         'https://flagcdn.com/' || g.code || '.svg'
  from (values
    (1,'Maya Lindqvist','Sweden','se'),     (2,'Tomás Herrera','Spain','es'),
    (3,'Aiko Tanaka','Japan','jp'),         (4,'Liam O''Connor','Ireland','ie'),
    (5,'Sofia Ricci','Italy','it'),         (6,'Noah Fischer','Germany','de'),
    (7,'Chloé Moreau','France','fr'),       (8,'Ethan Walker','United States','us'),
    (9,'Priya Nair','India','in'),          (10,'Lucas Almeida','Portugal','pt'),
    (11,'Emma Jansen','Netherlands','nl'),  (12,'Oliver Brown','United Kingdom','gb'),
    (13,'Ingrid Solberg','Norway','no'),    (14,'Mateo Silva','Brazil','br'),
    (15,'Zara Haddad','Lebanon','lb'),      (16,'Jakub Nowak','Poland','pl'),
    (17,'Hana Kim','South Korea','kr'),     (18,'Daniel Cohen','Israel','il'),
    (19,'Elena Petrova','Bulgaria','bg'),   (20,'Marcus Webb','Canada','ca'),
    (21,'Layla Mansour','Egypt','eg'),      (22,'Felix Berg','Denmark','dk'),
    (23,'Camila Torres','Argentina','ar'),  (24,'Arjun Mehta','India','in'),
    (25,'Nina Kovač','Croatia','hr'),       (26,'Sam Mitchell','Australia','au'),
    (27,'Yara Santos','Brazil','br'),       (28,'Leo Meier','Switzerland','ch'),
    (29,'Dana Levy','Israel','il'),         (30,'Ava Thompson','New Zealand','nz')
  ) as g(n, name, country, code);

  select count(*) into guest_count from public.guests;

  -- One timeline per cabin, walking from 100 days ago to 35 days ahead, so
  -- the same cabin is never booked twice at the same time.
  -- Cabins 1-4 get a stay that starts or ends today, so the dashboard's
  -- "Today" list is never empty.
  for cabin in select * from public.cabins order by id loop
    v_cursor := today - 100;
    anchor_start := case cabin.id when 1 then today when 2 then today
                                  when 3 then today - 4 when 4 then today - 3 end;
    anchor_nights := case cabin.id when 1 then 4 when 2 then 3
                                   when 3 then 4 when 4 then 3 end;
    anchor_done := anchor_start is null;

    while v_cursor <= today + 35 loop
      v_nights := 2 + floor(random() * 8)::integer;

      if not anchor_done and v_cursor + v_nights > anchor_start then
        v_start := anchor_start;
        v_nights := anchor_nights;
        anchor_done := true;
      else
        v_start := v_cursor;
      end if;

      v_guests := 1 + floor(random() * cabin."maxCapacity")::integer;
      v_guest_id := 1 + floor(random() * guest_count)::bigint;
      v_breakfast := random() < 0.55;

      v_status := case
        when v_start + v_nights < today then 'checked-out'
        when v_start < today           then 'checked-in'
        else 'unconfirmed' end;
      v_paid := case v_status
        when 'unconfirmed' then random() < 0.3
        else true end;

      v_cabin_cost := v_nights * (cabin."regularPrice" - cabin.discount);
      v_extras := case when v_breakfast then v_nights * v_guests * breakfast else 0 end;

      insert into public.bookings
        (created_at, "startDate", "endDate", "numNights", "numGuests",
         "cabinPrice", "extrasPrice", "totalPrice", status, "hasBreakfast",
         "isPaid", observations, "cabinId", "guestId")
      values (
        least(now() - interval '1 hour',
              (v_start::timestamp - (1 + floor(random() * 25)) * interval '1 day')),
        v_start::timestamp at time zone 'utc',
        (v_start + v_nights)::timestamp at time zone 'utc',
        v_nights, v_guests, v_cabin_cost, v_extras, v_cabin_cost + v_extras,
        v_status, v_breakfast, v_paid,
        (array['', '', '', 'Late arrival, after 8 pm.', 'Celebrating an anniversary.',
               'Needs a baby cot.', 'Vegetarian breakfast, please.'])[1 + floor(random() * 7)::integer],
        cabin.id, v_guest_id
      )
      returning id into v_booking_id;

      -- Guests who are staying right now have restaurant bills
      if v_status = 'checked-in' then
        for item in
          select i from unnest(array['Lunch','Dinner','Drinks','Room Service','Other']) as i
          order by random() limit 1 + floor(random() * 3)::integer
        loop
          insert into public.restaurant_bills ("bookingId", item, amount)
          values (v_booking_id, item, 12 + floor(random() * 70));
        end loop;
      end if;

      v_cursor := v_start + v_nights + floor(random() * 4)::integer;
      if not anchor_done then v_cursor := least(v_cursor, anchor_start); end if;
    end loop;
  end loop;
end;
$$;

-- Only the project owner (SQL Editor / pg_cron) may run it. Without this,
-- anyone could call it through the API and wipe the demo data.
revoke execute on function public.seed_demo_data() from public, anon, authenticated;

select public.seed_demo_data();

-- OPTIONAL: refill every Monday so dates never go stale
-- (enable the pg_cron extension under Database > Extensions first):
-- select cron.schedule('refresh-demo-data', '0 3 * * 1', 'select public.seed_demo_data()');
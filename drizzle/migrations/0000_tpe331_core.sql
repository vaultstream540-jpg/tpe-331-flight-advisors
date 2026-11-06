
create type public.app_role as enum ('admin');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "own roles readable" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(),'admin'));

create or replace function public.claim_first_admin()
returns boolean language plpgsql security definer set search_path = public as $$
declare _email text; _confirmed timestamptz;
begin
  if auth.uid() is null then return false; end if;
  if exists (select 1 from public.user_roles where role='admin') then
    return public.has_role(auth.uid(),'admin');
  end if;
  select email, email_confirmed_at into _email, _confirmed from auth.users where id = auth.uid();
  if lower(_email) <> 'scottloudon@yahoo.com' or _confirmed is null then return false; end if;
  insert into public.user_roles(user_id, role) values (auth.uid(),'admin');
  return true;
end $$;
revoke all on function public.claim_first_admin() from public, anon;
grant execute on function public.claim_first_admin() to authenticated;

create or replace function public.admin_exists()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where role='admin')
$$;
grant execute on function public.admin_exists() to anon, authenticated;

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;

create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "settings public read" on public.site_settings for select to anon, authenticated using (true);
create policy "settings admin write" on public.site_settings for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create trigger site_settings_touch before update on public.site_settings for each row execute function public.touch_updated_at();

create table public.service_categories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image_key text not null default 'engine',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create table public.services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.service_categories(id) on delete cascade,
  name text not null,
  description text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.service_categories, public.services to anon, authenticated;
grant insert, update, delete on public.service_categories, public.services to authenticated;
grant all on public.service_categories, public.services to service_role;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
create policy "cats public read" on public.service_categories for select to anon, authenticated using (true);
create policy "cats admin write" on public.service_categories for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "svc public read" on public.services for select to anon, authenticated using (true);
create policy "svc admin write" on public.services for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 255),
  company text check (company is null or char_length(company) <= 120),
  aircraft_type text check (aircraft_type is null or char_length(aircraft_type) <= 120),
  service_received text not null check (char_length(service_received) between 1 and 160),
  rating int not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 2000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  featured boolean not null default false,
  review_date date not null default current_date,
  created_at timestamptz not null default now()
);
grant insert on public.reviews to anon, authenticated;
grant select, update, delete on public.reviews to authenticated;
grant all on public.reviews to service_role;
alter table public.reviews enable row level security;
create policy "anyone submits review" on public.reviews for insert to anon, authenticated
  with check (status = 'pending' and featured = false);
create policy "admin manage reviews" on public.reviews for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create or replace function public.reviews_guard() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.has_role(auth.uid(),'admin') then return new; end if;
  new.status := 'pending'; new.featured := false; new.review_date := current_date;
  new.email := lower(trim(new.email));
  if exists (select 1 from public.reviews where email = new.email and created_at > now() - interval '24 hours') then
    raise exception 'A review from this email was already received recently. Thank you!';
  end if;
  if exists (select 1 from public.reviews where body = new.body) then
    raise exception 'This review has already been submitted.';
  end if;
  return new;
end $$;
create trigger reviews_guard before insert on public.reviews for each row execute function public.reviews_guard();

create or replace function public.get_public_reviews(_featured_only boolean default false)
returns table (id uuid, customer_name text, company text, aircraft_type text, service_received text, rating int, body text, featured boolean, review_date date)
language sql stable security definer set search_path = public as $$
  select id, customer_name, company, aircraft_type, service_received, rating, body, featured, review_date
  from public.reviews where status = 'approved' and (not _featured_only or featured)
  order by review_date desc, created_at desc
$$;
grant execute on function public.get_public_reviews(boolean) to anon, authenticated;

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 255),
  phone text not null default '' check (char_length(phone) <= 40),
  company text check (company is null or char_length(company) <= 120),
  aircraft_type text not null default '' check (char_length(aircraft_type) <= 120),
  aircraft_location text not null default '' check (char_length(aircraft_location) <= 160),
  service_required text not null default '' check (char_length(service_required) <= 160),
  consultation_method text not null default '' check (char_length(consultation_method) <= 60),
  message text not null check (char_length(message) between 10 and 3000),
  source text not null default 'contact' check (char_length(source) <= 40),
  status text not null default 'new' check (status in ('new','contacted','in_progress','completed')),
  created_at timestamptz not null default now()
);
grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;
grant all on public.enquiries to service_role;
alter table public.enquiries enable row level security;
create policy "anyone submits enquiry" on public.enquiries for insert to anon, authenticated with check (status = 'new');
create policy "admin manage enquiries" on public.enquiries for all to authenticated
  using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create or replace function public.enquiries_guard() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.has_role(auth.uid(),'admin') then return new; end if;
  new.status := 'new'; new.email := lower(trim(new.email));
  if (select count(*) from public.enquiries where email = new.email and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'Too many enquiries from this email. Please try again later or call us.';
  end if;
  return new;
end $$;
create trigger enquiries_guard before insert on public.enquiries for each row execute function public.enquiries_guard();

insert into public.site_settings(key, value) values
('business', jsonb_build_object('name','TPE 331 CONSULTING','tagline','Expertise. Precision. Aviation Excellence.','email','scottloudon@yahoo.com','phone','772-571-7616','whatsapp','','location','Sebastian, Florida, USA','socials', jsonb_build_object('facebook','','linkedin','','instagram','','x',''))),
('home', jsonb_build_object('heading','TPE 331 CONSULTING','headline','Specialized TPE 331 Engine Expertise. Professional Aviation Technical Support.','supporting','Providing experienced technical consultation, troubleshooting, engine performance support, inspections and pre-purchase technical consultation for TPE 331 engines and associated aircraft.','hero_image','')),
('about', jsonb_build_object('heading','About TPE 331 CONSULTING','body', E'TPE 331 CONSULTING provides specialized technical consultation and support for TPE 331 turboprop engines and aircraft equipped with these engines.\n\nOur expertise is backed by over 40 years of experience as an FAA-licensed Airframe and Powerplant (A&P) professional, along with a degree in Aircraft Maintenance from Embry-Riddle Aeronautical University in Daytona Beach, Florida.\n\nWith 25 years of experience building new and overhauling turboprop engines and 20 years specializing in TPE 331 engines, we bring extensive hands-on aviation experience and technical knowledge to every consultation.\n\nOur commitment is to provide dependable technical support, professional guidance, precision and safety to aircraft owners, operators and prospective buyers.','image','')),
('seo', jsonb_build_object('title','TPE 331 Engine Consulting & Troubleshooting | TPE 331 CONSULTING','description','TPE 331 engine consulting, troubleshooting, inspections and pre-purchase technical consultation from Sebastian, Florida. 40+ years aviation experience. On-site and remote support.','keywords','TPE 331 engine consulting, TPE 331 troubleshooting, TPE 331 inspection, turboprop technical support, TPE 331 pre-purchase inspection')),
('sections', jsonb_build_object('show_highlights', true, 'show_featured_reviews', true, 'show_cta', true));

with c as (
  insert into public.service_categories(title, description, image_key, sort_order) values
  ('Engine Troubleshooting & Diagnostics','Systematic, experience-driven diagnosis of TPE 331 engine faults — in the air and on the ground.','inspection',1),
  ('Engine Performance & Adjustments','Precise adjustments that bring your TPE 331 back to specified performance and smooth operation.','engine',2),
  ('Engine & Aircraft Rigging','Correct rigging and diagnostics for engines and airframes equipped with TPE 331 powerplants.','hangar',3),
  ('Flight Operations & Performance Monitoring','Guidance on operating limits and performance trends to protect your engine and your mission.','cockpit',4),
  ('Inspections & Pre-Purchase Consultation','Independent technical assessment for owners and prospective buyers of TPE 331-powered aircraft.','aircraft',5)
  returning id, sort_order
)
insert into public.services(category_id, name, sort_order)
select c.id, s.name, s.ord from c join (values
 (1,'In-Flight Engine Troubleshooting',1),(1,'Ground Engine Troubleshooting',2),(1,'Engine Starting Issues',3),
 (2,'Propeller Blade Angle Settings for Optimal Performance',1),(2,'Torque Transducer Adjustments',2),(2,'Temperature Compensator Adjustments',3),(2,'Fuel Control Adjustments',4),(2,'Propeller Governor Adjustments',5),
 (3,'Engine Rigging',1),(3,'Aircraft Rigging',2),(3,'Aircraft Diagnostics',3),
 (4,'Temperature and Torque Limits',1),(4,'In-Flight Knob Splits',2),(4,'Engine Performance Consultation',3),
 (5,'TPE 331 Engine Inspections',1),(5,'Pre-Purchase Technical Consultation',2),(5,'Technical Assessment for Prospective Aircraft Buyers',3),(5,'Engine Condition and Performance Evaluation',4)
) as s(cat, name, ord) on s.cat = c.sort_order;

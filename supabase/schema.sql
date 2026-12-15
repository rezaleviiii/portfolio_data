-- =====================================================================
--  SETUP SUPABASE UNTUK WEBSITE PORTOFOLIO
--  Jalankan SEKALI di: Supabase Dashboard > SQL Editor > New query
--
--  SEBELUM DIJALANKAN, ganti satu baris ini (cari tanda ">>> GANTI <<<"):
--  email admin = email yang kamu pakai untuk login di halaman /admin.
--  File ini aman dijalankan ulang.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Siapa yang boleh mengubah isi website?
--    Hanya akun dengan email di bawah ini. Dengan begitu, walau ada orang
--    lain berhasil membuat akun di project Supabase kamu, mereka tetap
--    TIDAK bisa mengubah isi website.
-- ---------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = lower('rezamuhammadpahlevi962@gmail.com');  -- >>> GANTI <<<
$$;


-- ---------------------------------------------------------------------
-- 2. Isi website (satu baris berisi seluruh konten dalam format JSON)
-- ---------------------------------------------------------------------
create table if not exists public.site_content (
  id         int primary key default 1,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint site_content_single_row check (id = 1)
);

insert into public.site_content (id, data)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

alter table public.site_content enable row level security;

drop policy if exists "content_public_read" on public.site_content;
create policy "content_public_read" on public.site_content
  for select to anon, authenticated using (true);

drop policy if exists "content_admin_insert" on public.site_content;
create policy "content_admin_insert" on public.site_content
  for insert to authenticated with check (public.is_admin());

drop policy if exists "content_admin_update" on public.site_content;
create policy "content_admin_update" on public.site_content
  for update to authenticated using (public.is_admin()) with check (public.is_admin());


-- ---------------------------------------------------------------------
-- 3. Pesan dari formulir kontak
--    Siapa saja boleh MENGIRIM pesan; hanya admin yang boleh MEMBACA/MENGHAPUS.
-- ---------------------------------------------------------------------
create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name)    between 1 and 100),
  email      text not null check (char_length(email)   between 3 and 200),
  message    text not null check (char_length(message) between 1 and 3000),
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

drop policy if exists "messages_anyone_insert" on public.messages;
create policy "messages_anyone_insert" on public.messages
  for insert to anon, authenticated with check (is_read = false);

drop policy if exists "messages_admin_select" on public.messages;
create policy "messages_admin_select" on public.messages
  for select to authenticated using (public.is_admin());

drop policy if exists "messages_admin_update" on public.messages;
create policy "messages_admin_update" on public.messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "messages_admin_delete" on public.messages;
create policy "messages_admin_delete" on public.messages
  for delete to authenticated using (public.is_admin());


-- ---------------------------------------------------------------------
-- 4. Penyimpanan gambar (foto profil, tangkapan layar proyek)
--    Siapa saja boleh MELIHAT gambar; hanya admin yang boleh mengunggah/menghapus.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio', 'portfolio', true, 5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "portfolio_public_read" on storage.objects;
create policy "portfolio_public_read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'portfolio');

drop policy if exists "portfolio_admin_insert" on storage.objects;
create policy "portfolio_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists "portfolio_admin_update" on storage.objects;
create policy "portfolio_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists "portfolio_admin_delete" on storage.objects;
create policy "portfolio_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'portfolio' and public.is_admin());

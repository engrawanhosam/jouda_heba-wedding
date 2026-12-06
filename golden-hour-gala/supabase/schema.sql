-- ============================================================
-- Golden Hour Gala — دفتر الأمنيات (Supabase)
-- شغّلوا هذا الملف كاملاً في: Supabase ← SQL Editor ← New query ← Run
-- ============================================================
create extension if not exists "pgcrypto";

create table if not exists public.wishes (
  id          uuid primary key default gen_random_uuid(),
  guest_name  text not null check (char_length(guest_name) between 1 and 40),
  message     text not null check (char_length(message) between 1 and 400),
  status      text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at  timestamptz not null default now()
);

alter table public.wishes enable row level security;

-- الزوار (anon): قراءة المعتمدة فقط + إضافة رسالة جديدة. لا تعديل ولا حذف (لا توجد سياسة لهما).
drop policy if exists "read approved wishes" on public.wishes;
create policy "read approved wishes" on public.wishes for select to anon using (status = 'approved');

drop policy if exists "insert wishes" on public.wishes;
create policy "insert wishes" on public.wishes for insert to anon
  with check (
    status = 'pending'                                   -- الوضع الافتراضي: مراجعة قبل الظهور
    and char_length(guest_name) between 1 and 40
    and char_length(message) between 1 and 400
    and guest_name !~ '[<>]' and message !~ '[<>]'       -- لا HTML
  );

revoke all on public.wishes from anon;
grant select, insert on public.wishes to anon;

-- حماية بسيطة من الإغراق: حد أقصى 15 رسالة في الدقيقة لكل الدعوة (security definer ليرى الصفوف المعلّقة)
create or replace function public.wishes_throttle() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.wishes where created_at > now() - interval '1 minute') >= 15 then
    raise exception 'rate limit';
  end if;
  return new;
end $$;
drop trigger if exists wishes_throttle_trg on public.wishes;
create trigger wishes_throttle_trg before insert on public.wishes for each row execute function public.wishes_throttle();

-- ============================================================
-- المراجعة: من Table Editor افتحوا الجدول wishes وغيّروا status إلى approved لإظهار الرسالة (أو rejected لإخفائها).
--
-- بديل: إظهار الرسائل فوراً بدون مراجعة (وفي هذه الحالة اضبطوا wishes.autoApprove = true في data/invitation.ts):
--   alter table public.wishes alter column status set default 'approved';
--   drop policy "insert wishes" on public.wishes;
--   create policy "insert wishes" on public.wishes for insert to anon
--     with check (status = 'approved' and char_length(guest_name) between 1 and 40 and char_length(message) between 1 and 400
--                 and guest_name !~ '[<>]' and message !~ '[<>]');
-- ملاحظة: في هذا الوضع يستطيع من يعرف REST أن يرسل status='approved' فقط، وهو المقصود. أما التعديل والحذف فيبقيان ممنوعين.
-- ============================================================

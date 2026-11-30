create extension if not exists pgcrypto;
create table if not exists public.feedback_responses (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 overall text not null check(overall in ('Ótimo','Bom','Ruim','Péssimo')),
 idea_rating text not null check(idea_rating in ('Excelente ideia','Boa ideia','Mais ou menos','Não gostei da ideia')),
 learning_rating text not null check(learning_rating in ('Sim, com certeza','Sim, um pouco','Talvez','Não')),
 watch_interest text not null check(watch_interest in ('Sim, com certeza','Talvez','Não')),
 liked_text text check(liked_text is null or char_length(liked_text)<=700),
 improvement_text text check(improvement_text is null or char_length(improvement_text)<=700),
 full_name text not null check(char_length(trim(full_name)) between 2 and 120),
 is_student boolean not null, grade text, class_name text,
 constraint student_fields_consistency check((is_student=true and grade is not null and class_name is not null) or (is_student=false and grade is null and class_name is null))
);
create index if not exists feedback_created_idx on public.feedback_responses(created_at desc);
create index if not exists feedback_grade_idx on public.feedback_responses(grade);
create table if not exists public.admin_users(user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz not null default now(), note text);
alter table public.feedback_responses enable row level security;
alter table public.admin_users enable row level security;
drop policy if exists "Public can submit feedback" on public.feedback_responses;
create policy "Public can submit feedback" on public.feedback_responses for insert to anon,authenticated with check(true);
drop policy if exists "Admins can read feedback" on public.feedback_responses;
create policy "Admins can read feedback" on public.feedback_responses for select to authenticated using(exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "Admins can read own access" on public.admin_users;
create policy "Admins can read own access" on public.admin_users for select to authenticated using(user_id=auth.uid());
revoke all on public.feedback_responses from anon,authenticated;
grant insert on public.feedback_responses to anon,authenticated;
grant select on public.feedback_responses to authenticated;
revoke all on public.admin_users from anon,authenticated;
grant select on public.admin_users to authenticated;

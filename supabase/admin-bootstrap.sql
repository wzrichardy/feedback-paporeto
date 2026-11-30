-- Após criar o admin em Supabase Auth, substitua pelo UUID real e execute:
insert into public.admin_users(user_id,note)
values ('00000000-0000-0000-0000-000000000000','Administrador Papo Reto')
on conflict(user_id) do nothing;

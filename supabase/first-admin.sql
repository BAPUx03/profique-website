-- Run once, after the user exists under Authentication > Users. Put that user's email here.
insert into public.admins (user_id)
select id from auth.users where email = 'connect@profique.in'
on conflict (user_id) do nothing
returning user_id;

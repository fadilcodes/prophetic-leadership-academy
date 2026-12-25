insert into public.site_settings (key, value)
values ('whatsapp_admin', to_jsonb('6285890044993'::text))
on conflict (key) do update set value = excluded.value;

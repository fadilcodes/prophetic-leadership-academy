begin;

create policy admin_profile_media_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'pla-public-media'
    and (storage.foldername(name))[1] in ('founder', 'educators')
    and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

commit;

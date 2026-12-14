-- Explicit correlation: animation_projects also has a name column.
alter policy project_asset_insert on storage.objects with check (bucket_id='academy-private' and (storage.foldername(storage.objects.name))[1]='projects' and exists(select 1 from public.animation_projects p where p.id=((storage.foldername(storage.objects.name))[2])::uuid and p.owner_id=auth.uid()));

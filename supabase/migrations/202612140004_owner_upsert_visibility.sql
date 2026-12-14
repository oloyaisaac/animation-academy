-- ON CONFLICT needs direct visibility of a newly inserted owner row;
-- the stable membership helper alone cannot see that same-statement insert.
alter policy project_read on public.animation_projects using (owner_id=auth.uid() or public.project_access(id,false));

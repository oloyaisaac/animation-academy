-- Additive AI-animation transcript cases; generated from the published v6 baseline.
-- Reviewed publication only: preserves existing lesson content and all learner records.
-- This file is NOT executed by the generator. Requires the exact v6 published/latest revisions.
begin;
do $ai_animation_notes$
declare
  target record;
  document jsonb;
  current_revision integer;
  latest_revision integer;
  sort_position integer;
  required_ids text[];
  is_published boolean;
  draft_revision integer;
begin
  perform pg_advisory_xact_lock(hashtext('academy-curriculum-editor'));
  for target in select key, value from jsonb_each('{"day-6":{"revision":4,"cases":[{"title":"Transcript case: Turn an idea into a shot-ready script","poor":"A learner asks for a 3D cartoon about a boy getting ready for school and starts generating pictures without deciding characters, scenes or dialogue.","improved":"Describe the idea and answer planning questions: two characters (Ben and his mom), their looks, and the animation style. Make a script, then list each shot''s action, text-to-image prompt, image-to-video prompt and exact narration or dialogue.","why":"Emmanuel Crown''s supplied transcript demonstrates using Animation Script Builder in ChatGPT for these building blocks; Jack also recommends planning performance, camera angles, lighting and sound before generation (3:12-3:42). The learner still reviews the script."}]},"day-11":{"revision":4,"cases":[{"title":"Transcript case: Separate still-image and motion prompts","poor":"A learner copies one vague prompt into both an image tool and a video tool, expecting it to define both a still composition and movement.","improved":"For each shot, keep a still-image brief (subject, framing, lighting, aspect ratio) and a separate motion brief (start state, action and camera move). Emmanuel Crown uses a regular GPT-4o chat in the demo, carries over character descriptions and asks for shot images at 3:2; Jack uses Claude prompts in OpenArt and compares two 16:9, 2K image generations (4:12-5:05).","why":"The transcript describes GPT-4o as a workaround because the custom GPT used an older image model at the time; that is not a claim about current availability. Both presenters treat prompts as editable briefs, not guarantees."}]},"day-13":{"revision":4,"cases":[{"title":"Transcript case: Reuse and refresh approved character references","poor":"A character''s clothing or face changes across a long sequence, but the learner compares each new result only with the previous image.","improved":"Save approved front views (white background) and descriptions for each character, keep one chat for shot generation, and re-upload the approved image when consistency drifts. Emmanuel Crown mentions later scenes 8-10; Jack reuses approved characters, dragons, a location and the amulet as references (6:47-7:28).","why":"References are a continuity tool, not a guarantee. Compare each output with the same approved master and reject unintended redesigns; a paper reference pack is an equally valid no-account exercise."}]},"day-15":{"revision":4,"cases":[{"title":"Transcript case: Use draft motion tests and an anchor reference","poor":"A generation confuses which dragon attacks; the learner repeatedly regenerates the full scene without clarifying the action or checking what changed.","improved":"Jack generated a still showing Pyra''s dragon turning to fire at the hero, then supplied it as an anchor reference; the next generation corrected the confusion (9:03-10:32). He tests a 30-second scene in draft mode, then generates at 1080p once satisfied. Emmanuel Crown animates stills in Kling AI and suggests 1.6 for static shots and 2.0 for fast motion; Runway is another option in the demo.","why":"An anchor reference shows the intended action instead of only describing it. Use draft tests and a fixed comparison; model names and credit observations are from the supplied transcripts, not current guarantees."}]},"day-16":{"revision":4,"cases":[{"title":"Transcript case: Select usable clips, not the most impressive generation","poor":"A learner keeps an awkward final shot or repeated motion because the rest of a generation looks polished.","improved":"Jack keeps the good scene but plans to trim the awkward final shot and cut into the next one (10:39-10:55). Mark usable in/out points, preserve the original, and compare each clip with its neighbours for identity, action and continuity.","why":"A single beautiful frame is not evidence of a usable clip. The final decision is based on how the moment fits the sequence; rejected material can still be saved as a versioned experiment."}]},"day-18":{"revision":4,"cases":[{"title":"Transcript case: Add dialogue and lip sync without losing the performance","poor":"A learner lets the video model invent speech and then tries to fix every mouth movement without a separate dialogue track.","improved":"Use the exact script dialogue; Emmanuel Crown generates narration and dialogue in ElevenLabs, then uploads it through Kling Lip Sync / Upload Local Dubbing (or uses a voice actor''s file). Runway offers Actions / Lip Sync, while Act One can use a live or pre-recorded performance video to drive a character image or video.","why":"These are tools demonstrated in the supplied transcript, not a guarantee that lip sync will work on every shot. Keep dialogue separate, inspect mouth closures and listening poses, and use only voices or performances you have permission to use."}]},"day-19":{"revision":3,"cases":[{"title":"Transcript case: Separate music, cut for clarity and design the sound","poor":"A learner edits clips with music baked in; every cut causes the score to jump, and an animation error is left in because the rest of the shot looks good.","improved":"Jack separates audio in Fuzz-Puppy, mutes unwanted music, downloads the clean audio/video, then unlinks audio from video and fades it across cuts (12:17-14:16). He trims a jacket-zip animation error, combines retained score with new music, and adds quiet rain and wind. Emmanuel Crown assembles clips in CapCut and adds music and effects; Premiere Pro is another option.","why":"Keep dialogue clear and preserve the original files. The transcript describes a free audio-separation method and a hybrid score approach; tool availability and pricing are not verified here. A simple rough cut and permitted sound sources are enough to practice."}]},"day-21":{"revision":5,"cases":[{"title":"Transcript case: Build a repeatable AI animation pipeline","poor":"A team generates attractive assets without a handoff, then cannot tell which character reference, prompt or clip version was approved.","improved":"Use script > character and world references > shot list > still-image prompts > motion prompts > draft clips > review > final clips > audio and edit. Jack prepares reusable assets before animation and revises from anchor references; Emmanuel Crown reuses the same chat and re-uploads approved references for longer scripts.","why":"The supplied transcripts show two compatible approaches: Jack demonstrates 30-second scenes and anchor references; Emmanuel Crown demonstrates shot-by-shot stills and animation. Keep versions and review decisions visible so another person can repeat the workflow."}]}}'::jsonb) loop
    select l.content, l.revision, l.position, l.prerequisite_ids, l.published
      into document, current_revision, sort_position, required_ids, is_published
      from public.lessons l where l.id = target.key for update;
    if not found or is_published is distinct from true then
      raise exception 'Missing published lesson: %', target.key;
    end if;
    if current_revision is distinct from (target.value->>'revision')::integer then
      raise exception 'CONFLICT: published revision changed for %', target.key;
    end if;
    select coalesce(max(v.revision), 0) into latest_revision
      from public.lesson_versions v where v.lesson_id = target.key;
    if latest_revision is distinct from current_revision then
      raise exception 'CONFLICT: another draft exists for %', target.key;
    end if;
    if jsonb_typeof(document#>'{beginner,worked}') is distinct from 'array' then
      raise exception 'Missing beginner worked examples for %', target.key;
    end if;
    if exists (
      select 1 from jsonb_array_elements(target.value->'cases') as new_case
      where exists (
        select 1 from jsonb_array_elements(document#>'{beginner,worked}') as old_case
        where old_case.value->>'title' = new_case.value->>'title'
      )
    ) then
      raise exception 'CONFLICT: transcript case already exists for %', target.key;
    end if;
    document := jsonb_set(document, '{beginner,worked}',
      (document#>'{beginner,worked}') || (target.value->'cases'), false);
    draft_revision := public.save_curriculum_draft(
      document, sort_position, required_ids, current_revision, current_revision);
    perform public.publish_curriculum_revision(target.key, draft_revision, current_revision);
  end loop;
end
$ai_animation_notes$;
commit;

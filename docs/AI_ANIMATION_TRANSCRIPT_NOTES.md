# AI animation: notes from the supplied video transcripts

## Video 1 — Jack: from visual assets to an edited animated film

Source: user-provided transcript of a video by Jack. Timestamps below are from that transcript. No video link was supplied; tool names and claims are reported as spoken, not independently verified. The speaker says OpenArt sponsored the video (4:38).

### The workflow at a glance

| Stage | What to do | Timestamp |
| --- | --- | --- |
| 1. Plan the story | Write a script before generating anything. Include performance, camera angles, lighting and sound; approach it like a director. | 3:12–3:42 |
| 2. Create the visual assets | Use Claude to turn character descriptions into reference-sheet prompts. Generate images in OpenArt, then revise and approve them before animation. | 3:44–7:39 |
| 3. Animate in short scenes | Upload approved assets to the same Claude chat for context. Turn each script scene into a video prompt, then test it in draft mode before committing to higher resolution. | 7:41–8:33 |
| 4. Troubleshoot with references | If the model confuses characters or actions, generate an **anchor reference**: a still image showing exactly what should happen, then supply it to the video model. | 9:03–10:27 |
| 5. Edit and finish | Separate unwanted music, trim awkward shots and animation errors, smooth audio transitions, and add a deliberate soundtrack and ambient sound. | 12:06–15:40 |

### Tools and settings mentioned

- **Claude**: used to write image and video prompts. The speaker says their custom animation skill is an `.md` file and can also be used with **ChatGPT, Grok or Gemini**. It is described as a free download from their school community; no download link was supplied in the transcript. (3:44–4:10)
- **OpenArt**: the platform used for both images and video. The transcript calls the image model **“Sea Dream 5.5”** and the video model **“Sea Dance 2.5”**; spellings are retained as transcribed. (4:30–4:54, 8:00–8:08)
- **Image settings**: 16:9, 2K, and a batch of two for comparison. The speaker uses approved images as references when creating new characters or assets so they feel part of the same world. (4:54–5:05, 6:23–7:28)
- **Video settings**: 30 seconds per scene for this example; draft mode for testing, then 1080p once satisfied. (7:51–8:30, 10:28–10:39)
- **Fuzz-Puppy**: named as a free video-audio separator. The speaker also mentions stem separation in **DaVinci Resolve** and **CapCut Pro**, and says it is coming to **Premiere Pro**. The edit itself is demonstrated in Premiere Pro; the speaker says the editing techniques transfer to the other apps. (12:17–13:10)

### Practical examples worth keeping

- **Build a consistent cast and world:** the speaker creates reference sheets for the hero, villain and two dragons, a masked version of the hero, a location still and an amulet prop. They keep using approved assets as references. (6:47–7:28)
- **Make targeted image edits:** after generating the hero, they remove the upper bridge of his glasses, most of the zips and red parts of his beard, and replace the shirt under the costume with a plain white T-shirt. (5:20–5:57)
- **Fix ambiguity visually:** in the first video, the green dragon (intended as the hero’s ally) attacks the gray dragon. A still showing Pyra’s dragon turning to shoot fire at the hero fixes the confusion in the next generation. (9:03–10:32)
- **Separate audio before editing:** upload each generation, separate the audio, mute the music track, and download the audio or video. The speaker recommends doing this for all generations. (12:37–12:58)
- **Cut for clarity and continuity:** remove empty or awkward footage and animation errors (for example, a jacket zipper beneath the belt); unlink audio from video and fade it into the previous shot to avoid clicks or pops. (13:12–14:16)
- **Use sound deliberately:** the example combines some original generated music with two short scores; rain and wind quietly tie the edit together. The final adjustment layer adds sharpening and saturation. (14:18–15:36)

### Main takeaway

Start with a script, lock down visual consistency, test short scenes in draft mode, use still-image references to fix ambiguity, and refine the result in the edit. The speaker stresses that AI animation is still a process of trial and error—not something that is automatically quick or easy. They estimate that a traditional studio could charge **over $50,000** and take months to make a film of this quality; that is their claim, not a verified price benchmark. (1:46–2:00, 11:34–12:04, 17:34–18:03)

## Video 2 — Emmanuel Crown: consistent characters and shot-by-shot animation

Source: the second user-provided transcript. It identifies **Emmanuel Crown** as the creator of the **Animation Script Builder** GPT; it does not identify the speaker separately. No timestamps or verified official tool links were supplied. Tool names below are normalized where the transcript appears to mis-transcribe them. Model availability and credit claims are the presenter’s observations at the time, not verified current information.

### The workflow

| Step | What to do |
| --- | --- |
| 1. Plan with the custom GPT | In ChatGPT, go to **Explore GPTs** and search for **Animation Script Builder** by Emmanuel Crown. Give it a script or describe the project in detail. The example is a 3D cartoon about a boy, Ben, getting ready for school with his mom. |
| 2. Generate the building blocks | The GPT asks clarifying questions about characters and style, then can produce character descriptions, scene-by-scene shot lists, text-to-image prompts, image-to-video prompts, and narration or dialogue. Review and edit its output; it is a starting point, not a finished script. |
| 3. Move to a regular ChatGPT chat | At the time of the video, the custom GPT used the older image model (transcribed as “Deli”); the presenter says the newer model was not supported inside custom GPTs. Copy the character descriptions and generated script/shot prompts into a fresh regular chat and select **GPT-4o** (“GPT40” in the transcript). |
| 4. Create character and shot images | Generate front views of each character on a white background, then ask for each shot in order in the same chat. The presenter requests **3:2**, described as the widest available option in that demonstration. The same chat helps retain character, clothing and room consistency. |
| 5. Animate each still | Upload an image to **Kling AI** (transcribed as “Clean AI”), paste its image-to-video prompt and edit it as needed. The presenter adds a camera zoom; **Runway** is another option for stylized 3D/cartoon animation. |
| 6. Generate dialogue and lip sync | Use **ElevenLabs** (“11 Labs”) for narration or dialogue, then upload the audio for lip sync in Kling or Runway. Runway **Act One** can instead drive a performance from a recorded or live video. |
| 7. Assemble and add sound | Arrange and trim the clips in **CapCut** (also called “Caput” in the transcript) or **Premiere Pro**. Add background music, sound effects and sound design to finish. |

### Tools and practical tips

- **Keep characters consistent:** in the new chat, keep the character descriptions and shot list together. Generate and keep approved front-view character images. If consistency starts slipping in a longer script (the presenter mentions scenes 8–10), re-upload the approved character image and use it as a reference for the next shot. The transcript also uses shot 52 as an example of a later shot needing a refreshed reference.
- **Kling 1.6 vs. 2.0:** the presenter recommends starting with **1.6** for most shots because it uses fewer credits and was sufficient for static scenes. They say **2.0** gave smoother results with fewer artifacts and better prompt adherence on a fast-motion shot of Ben running out of the room. This is a subjective comparison from the video, not a current benchmark.
- **Kling lip sync:** open **Lip Sync → Upload Local Dubbing** and upload the dialogue generated in ElevenLabs, or audio from a voice actor. The presenter says it is not always the best option.
- **Runway:** the transcript mentions **Gen 4** and **Turbo** for stylized animation. For lip sync, select **Actions → Lip Sync**, let it detect a human face, then upload the audio. The presenter says Runway is strong at stylized animation and lip sync but is not their recommendation for a generous free plan; they believe it offers a one-time 125 credits, which was not independently verified.
- **Runway Act One:** upload a character image or a video (including one generated in Runway or Kling), then record or upload a video of a person acting out the dialogue. The presenter says it can produce more natural lip sync when it works; it drives the performance rather than just syncing an audio file. They used a video of Ben’s mom sipping coffee to preserve existing motion.
- **ElevenLabs voice changer:** optionally upload an original recording, choose a voice, and generate a changed version. The presenter says this is how they changed their voice for the Act One demonstration.
- **Final edit:** CapCut is demonstrated as the editor; Premiere Pro is the presenter’s usual choice. The last step is sound design—background music and effects—not just assembling the clips.

### Main takeaway

Build a shot-by-shot workflow: script and prompts → approved character references → still images → animation → dialogue and lip sync → editing and sound. Reuse the same chat and re-upload references when consistency drifts. The presenter recommends treating generated prompts as building blocks and choosing the animation model according to the motion in each shot, rather than using the more credit-intensive option for everything.

## How the two videos complement each other

- **Jack’s video:** emphasizes 30-second scene generation, anchor references when the model confuses actions or characters, and separating unwanted AI-generated music before editing.
- **Emmanuel Crown’s video:** emphasizes shot-by-shot stills in ChatGPT, refreshing character references in longer projects, and explicit dialogue, lip-sync and performance options.

## Where these notes appear in the course

The existing core lessons now include worked examples from both supplied transcripts. Look for **Transcript case:** under **Worked poor/improved examples**; each targeted lesson also links there from the top of its study notes.

| Course day | Added worked example |
| --- | --- |
| Day 6 | Turn an idea into a shot-ready script |
| Day 11 | Separate still-image and motion prompts |
| Day 13 | Reuse and refresh approved character references |
| Day 15 | Use draft motion tests and an anchor reference |
| Day 16 | Select usable clips, not the most impressive generation |
| Day 18 | Add dialogue and lip sync without losing the performance |
| Day 19 | Separate music, cut for clarity and design the sound |
| Day 21 | Build a repeatable AI animation pipeline |

The bundled course includes these additions; the hosted course uses published database content. The targeted, atomic publication SQL is prepared at `content/ai-animation-notes.sql` and was **not** executed against a hosted database. Regenerate or check it with `npx tsx scripts/ai-animation-notes.ts` or `npx tsx scripts/ai-animation-notes.ts --check`. Existing lesson identities, prerequisites, exercises, and worked examples are preserved.

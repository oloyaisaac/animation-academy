import { beginnerLessons, type BeginnerLesson } from "./curriculum/beginner";
import type { Supplements } from "./curriculum/supplements";
import { foundationWorkshops } from "./foundation-workshops";
export const stages = [
  {
    id: 1,
    title: "Animation fundamentals",
    short: "The magic of movement",
    description:
      "Understand frames, timing, spacing and the principles that bring things to life.",
    color: "#e99a49",
    icon: "sparkles",
    topics: "Frames · FPS · Keyframes · 12 principles",
    project: "A bouncing ball and a simple character movement",
  },
  {
    id: 2,
    title: "Animation styles & techniques",
    short: "Find your creative language",
    description:
      "Explore hand-drawn worlds, stop motion, anime, CGI and hybrid production.",
    color: "#869b78",
    icon: "layers",
    topics: "2D · Anime · 3D · Stop motion · Hybrid",
    project: "An animation style comparison journal",
  },
  {
    id: 3,
    title: "Storytelling & scriptwriting",
    short: "Every great frame starts with a story",
    description:
      "Turn a small idea into a story with a character, a goal and a surprising ending.",
    color: "#bc8ea0",
    icon: "book",
    topics: "Structure · Conflict · Dialogue · Episodes",
    project: "Three original cartoon stories",
  },
  {
    id: 4,
    title: "Character development & design",
    short: "Meet your original cast",
    description:
      "Create memorable personalities, silhouettes and reusable character bibles.",
    color: "#c5a361",
    icon: "users",
    topics: "Silhouettes · Colour · Turnarounds · Expressions",
    project: "Three original recurring characters",
  },
  {
    id: 5,
    title: "Storyboarding & cinematography",
    short: "Think in shots",
    description:
      "Plan clear camera choices, staging and visual continuity before generating.",
    color: "#7f9da9",
    icon: "panels",
    topics: "Composition · Camera · Continuity · Animatics",
    project: "An episode storyboard",
  },
  {
    id: 6,
    title: "AI image generation",
    short: "Direct your first images",
    description:
      "Build intentional prompts and choose strong, usable production references.",
    color: "#9c92b8",
    icon: "image",
    topics: "Prompts · References · Lighting · Aspect ratios",
    project: "A character pack and three environments",
  },
  {
    id: 7,
    title: "Character consistency",
    short: "The same hero, every scene",
    description:
      "Protect identity with references, measurable design rules and quality review.",
    color: "#7ca79b",
    icon: "scan",
    topics: "Identity · Seeds · References · Variations",
    project: "20 consistent character variations",
  },
  {
    id: 8,
    title: "AI video generation",
    short: "From still image to moving scene",
    description:
      "Direct simple motion, manage a generation budget and select usable clips.",
    color: "#d78e72",
    icon: "video",
    topics: "Image-to-video · Motion · Camera · Clip selection",
    project: "Five usable character clips",
  },
  {
    id: 9,
    title: "Character acting, voice & audio",
    short: "Give your characters a voice",
    description:
      "Make movement meaningful and dialogue clear with ethical voice and audio work.",
    color: "#a392b5",
    icon: "audio",
    topics: "Body language · Voice · Lip-sync · Mixing",
    project: "A two-character conversation",
  },
  {
    id: 10,
    title: "Editing & post-production",
    short: "Bring the story together",
    description:
      "Cut for meaning, balance sound and export a polished first episode.",
    color: "#80a2aa",
    icon: "film",
    topics: "Timeline · Sound · Subtitles · Exports",
    project: "A 30–60 second episode",
  },
  {
    id: 11,
    title: "Professional production",
    short: "Build a repeatable creative process",
    description:
      "Organize assets and people, learn manual tools and keep a series consistent.",
    color: "#a5aa7c",
    icon: "clapper",
    topics: "Pipelines · Libraries · Blender · Krita · QA",
    project: "Three connected episodes",
  },
  {
    id: 12,
    title: "Build an animation brand",
    short: "An original world of your own",
    description:
      "Create a responsible publishing strategy and a sustainable original brand.",
    color: "#ca9b76",
    icon: "flag",
    topics: "Identity · Ownership · Publishing · Licensing",
    project: "An original brand and publishing plan",
  },
];
export const schedule = [
  { title: "Review & reconnect", minutes: 10 },
  { title: "Learn a new concept", minutes: 25 },
  { title: "Watch & demonstrate", minutes: 20 },
  { title: "Study examples", minutes: 15 },
  { title: "Make something", minutes: 35 },
  { title: "Reflect & assess", minutes: 10 },
  { title: "Save your work", minutes: 5 },
];
// Authored lesson material, independent of presentation. Expanded curriculum remains an open editorial story.
const units = [
  [
    "What makes a picture move?",
    "Animation is a sequence of still images shown quickly enough that we perceive movement. Each image is a frame. FPS means frames per second: 12 FPS shows 12 frames in one second. A 24 FPS film can hold each drawing for two frames, so it need not contain 24 different drawings each second.",
    "A circle at x=0, 10, 20 and 30 moves evenly. At x=0, 2, 10 and 30 it speeds up even though each frame lasts equally long. Timing is how long the action takes; spacing is the distance between positions. Apparent motion involves visual processing; “persistence of vision” alone is an incomplete explanation.",
    "Make an eight-picture moving dot flipbook",
    "Number eight small paper panels.|Draw a horizon at the same height in every panel.|Draw a circle, moving it one equal step right in each panel.|Flip the panels or photograph them in order.|Repeat with small gaps first and larger gaps later.|Compare the two versions and describe the perceived speed.",
    "At 12 FPS, how long do 24 frames last?",
    "2 seconds",
    "FPS|Frames per second: the number of images displayed in one second.;Spacing|Distance between successive positions.;Keyframe|An important pose or value at a specific time.",
  ],
  [
    "A bouncing ball that feels alive",
    "A ball slows as it rises, pauses briefly near its highest point, then speeds up toward the floor. Its positions are close together near the top and farther apart near impact. This spacing makes gravity readable.",
    "Block the highest pose, contact pose and rebound before adding in-betweens. Use an arc for sideways travel. Squash briefly on contact and stretch just before impact while preserving approximate volume. A bowling ball should deform much less than a rubber ball. Anticipation prepares an action; follow-through lets loose parts settle afterward.",
    "Animate a one-second bouncing ball",
    "Draw a ground line and a ball above it.|Plan 12 frames: high on 1, contact on 6, rebound peak on 11.|Place in-betweens close near peaks and wide near the floor.|Widen and flatten the contact drawing without making it bigger overall.|Play at 12 FPS; compare against even spacing.|Save a rigid-ball and a soft-ball version.",
    "Where should frame positions be closest in a bounce?",
    "Near the highest point",
    "Squash and stretch|Deformation that suggests weight and flexibility.;Arc|A curved motion path.;In-between|A pose between key poses.",
  ],
  [
    "A world of animation styles",
    "Traditional 2D draws successive poses by hand; digital 2D can use raster drawings or vector shapes. Cut-out animation moves separate pieces, sometimes controlled by a digital rig. Anime is a broad Japanese animation tradition, not a single software technique.",
    "Compare the labour being reused. Frame-by-frame work needs many drawings but allows expressive shape changes. Rigged cut-outs reuse assets but can look stiff without pose variation. Stop motion photographs physical objects one frame at a time; clay animation is a form of stop motion. 2.5D uses flat artwork with depth, layers or a moving camera.",
    "Create a six-style comparison board",
    "Draw six boxes labelled hand-drawn, cut-out, anime, CGI, stop motion and motion graphics.|Describe what physically changes between frames in each.|Write one strength and one limitation per technique.|Choose the best method for a paper bird story.|Use only your own sketches as illustrations.|Explain your choice in five sentences.",
    "Is clay animation a form of stop motion?",
    "Yes",
    "CGI|Computer-generated imagery.;Rig|A controllable structure used to pose an asset.;Cut-out|Animation using separate movable pieces.",
  ],
  [
    "Study the method, not the character",
    "Use famous productions to notice decisions, not to copy designs. Classic Tom and Jerry shorts use expressive hand-drawn poses and physical comedy. Donald Duck shorts combine character acting, voice and clear silhouettes. Dragon Ball Z uses hand-drawn anime layouts, held poses and selective bursts of movement.",
    "Boonie Bears is a useful contrast in 3D CGI character production. Specific episodes, films and eras can differ; do not assume a franchise has one identical pipeline forever. CGI reuses models, rigs, textures and lighting but still requires acting and review. A hybrid workflow can combine AI backgrounds, hand-planned poses and an externally edited sound track.",
    "Plan an original hybrid short",
    "Use legally available excerpts or official trailers, not downloaded copies.|Note one timing choice, one acting choice and one camera choice.|Compare what each method reuses.|Write a 20-second idea with original characters.|Choose tools for design, movement, voice and editing.|Record likely bottlenecks without inventing dollar costs.",
    "Does a 3D rig automatically create good acting?",
    "No",
    "Hybrid workflow|A pipeline combining multiple animation methods.;Hold|Keeping a pose on screen for multiple frames.;Pipeline|The ordered process from concept to delivery.",
  ],
  [
    "A character wants something",
    "A story becomes easier to follow when someone wants a clear thing, something stops them, and their choice changes the outcome. Conflict can be a stubborn door or a misunderstanding; it does not need a villain or violence.",
    "Use three beats: setup introduces goal; complication makes the goal harder; resolution follows a choice. Example: Nia the tiny gardener wants to water a seed. Her watering can leaks. She notices the leak has watered a trail of flowers and uses a leaf to guide the last water to the seed. The ending grows from the problem.",
    "Write three original story outlines",
    "Invent three different goals.|For each, name a specific obstacle.|Write the choice that changes the ending.|Make each outline exactly three sentences.|Read them aloud without explaining extra context.|Select the clearest outline and explain why.",
    "What connects a protagonist’s goal and obstacle?",
    "Conflict",
    "Protagonist|The character whose goal we follow.;Conflict|An obstacle or opposing need.;Resolution|The outcome of the story’s central problem.",
  ],
  [
    "Write a short episode script",
    "A script tells us what we see and hear. A scene heading identifies location and time; action describes visible behaviour; dialogue records words. Avoid writing invisible thoughts unless you show them through action.",
    "For a 45-second cartoon, test timing by reading aloud and allowing room for movement. Comedy often uses setup, expectation and a surprising but understandable payoff. Suspense lets the viewer anticipate an uncertain outcome. An episodic story resolves its main problem; a serialized story continues a larger problem across episodes.",
    "Write a 45-second script",
    "Start with an exterior or interior scene heading.|Describe the opening visual in one sentence.|Write no more than six short dialogue lines.|Give each speaker a different intention.|Time a read-through and add action pauses.|Revise any line that repeats what the picture already shows.",
    "Should screen action describe something visible or only a private thought?",
    "Visible",
    "Scene|A unit of action in one time and place.;Dialogue|Words spoken by characters.;Beat|A small change in action, information or feeling.",
  ],
  [
    "A silhouette with personality",
    "Character design means choosing visual features that help the audience recognize a person and understand their role. Start with large simple shapes before tiny details. A silhouette is the filled-in outer shape.",
    "Give your character a dominant shape, a clear proportion rule and one memorable accessory. For an original seed courier, try an oval body, short legs and a triangular satchel. Draw the figure at thumbnail size: if the satchel and head disappear, simplify. Shape associations are creative conventions, not rules about real people.",
    "Design three original cast members",
    "Write a goal, strength and flaw for each.|Build each body from three simple shapes.|Fill the outlines with black.|Change overlapping limbs until each pose reads clearly.|Choose three main colours with light/dark contrast.|Compare recognition at small size, not artistic skill.",
    "What is a silhouette?",
    "The filled outer shape",
    "Silhouette|The readable outer shape of a figure.;Proportion|The size relationship between parts.;Palette|A chosen set of colours.",
  ],
  [
    "Build your first character bible",
    "A character bible is a reusable source of truth: visual rules, personality, relationships, voice and approved references. A turnaround shows the same figure from front, side and back without changing proportions.",
    "Use guide lines for the top of head, chin, shoulders, waist and feet. Copy those heights across all views. Make expression sheets by changing eyebrows, eyes and mouth while retaining face proportions. Separate approved versions from experiments; keep an old version when changing clothing or colours.",
    "Create a character reference pack",
    "Select one silhouette.|Draw front, side and back on shared guide lines.|Add happy, worried and surprised expressions.|Write fixed clothing and colour rules.|Write a voice description without imitating a real actor.|Save version 1 and list what is approved.",
    "Why keep an approved reference?",
    "To preserve character identity",
    "Turnaround|Aligned views of a character from multiple angles.;Character bible|Shared visual and behavioural character rules.;Expression sheet|Multiple facial expressions for one character.",
  ],
  [
    "Tell the story in six panels",
    "A storyboard is a sequence of planned shots with notes about action, camera and sound. It is not finished artwork. A wide shot establishes where we are; a medium shot shows interaction; a close-up makes a detail or emotion important.",
    "Stage one clear idea per panel. In the seed story, begin wide to establish the garden, move closer to reveal the leak, then show the gardener noticing the flower trail. Put the important action where a viewer can find it quickly. Arrows describe motion; they do not appear in the final film.",
    "Draw a six-panel storyboard",
    "Divide a page into six equal rectangles.|Write a shot number beneath each.|Draw the goal, obstacle, reaction, choice, action and outcome.|Label shot size and camera angle.|Add dialogue or sound notes only when needed.|Show it silently to your partner and ask them to retell it.",
    "Which shot is useful for showing a small emotional reaction?",
    "Close-up",
    "Storyboard|A visual plan of the shots.;Wide shot|A view showing a subject and environment.;Close-up|A tight view emphasizing a detail.",
  ],
  [
    "Continuity and the timed animatic",
    "Continuity helps the audience understand where characters are and how actions connect. If a character moves left to right in one shot, changing direction without explanation can confuse the viewer.",
    "Place a line between two speaking characters and initially keep cameras on the same side: this is a useful 180-degree guideline, not an absolute law. An animatic puts storyboard images on a timeline with rough sound. Timing a simple animatic is cheaper than discovering a confusing edit after generating finished clips.",
    "Time your storyboard as an animatic",
    "Assign a duration to every panel.|Add the durations to find total length.|Use paper with a stopwatch or an external editor.|Hold complex information longer than a simple reaction.|Check screen direction across every cut.|Revise the panel order until the story reads silently.",
    "What adds timing to a storyboard?",
    "An animatic",
    "Animatic|A timed sequence of storyboard images.;Screen direction|Movement direction as seen on screen.;Establishing shot|A view that introduces the setting.",
  ],
  [
    "Write a controllable image prompt",
    "A prompt is a production instruction, not a guarantee. Describe subject, action, environment, framing, lighting and style. Start with a small clear request and change one variable at a time.",
    "Example: “Original oval seed courier with a green satchel, standing in a small garden, full-body front view, soft morning side light, simple flat shapes, plain cream background.” Avoid named copyrighted characters or living-artist imitation. The adult may run an eligible tool; the younger learner writes art direction and sketches alternatives without using age-restricted services.",
    "Make a prompt comparison sheet",
    "Describe an original subject in one sentence.|Add a single pose and simple background.|Specify framing and lighting.|Create three versions changing only framing.|Adult: generate only in an age-eligible service, if available.|Both: compare against the written brief; paper mockups are valid.",
    "Should a comparison change one variable or all variables at once?",
    "One variable",
    "Prompt|Written instructions given to a model.;Aspect ratio|Image width divided by height.;Reference image|A visual guide whose usage rights you control.",
  ],
  [
    "Environments, references and selection",
    "A production background must serve a shot: it needs space for characters and consistent light. A pretty image can still be unusable if its perspective, resolution or composition does not match the scene.",
    "Choose 16:9 for a horizontal planning frame and 9:16 for a vertical one. These ratios do not imply a particular pixel resolution. Use an image-to-image or reference workflow only when the chosen tool actually supports it. Preserve original files; record model, prompt and settings rather than assuming a seed is available.",
    "Build three environment briefs",
    "List the same garden at morning, afternoon and evening.|Mark character standing positions.|Keep landmarks consistent across briefs.|Check horizon and light direction.|Rate each result for composition, defects and story usefulness.|Keep only images you have rights to use and save provenance.",
    "Does an aspect ratio alone specify resolution?",
    "No",
    "Composition|Arrangement of elements within a frame.;Image-to-image|Generating a new image using an existing one as input.;Provenance|The recorded origin and rights of an asset.",
  ],
  [
    "Define what must never change",
    "Consistency means preserving recognizable identity while pose, expression and shot change. Create an identity checklist with fixed head shape, proportions, colour placement, clothing and signature accessories.",
    "A seed can help reproduce a result only within a compatible tool, model and settings; it is not a universal character identity lock. References and explicit descriptions reduce drift but cannot guarantee identity. Test one pose first, then an angle, then a setting instead of asking for everything at once.",
    "Create a character identity checklist",
    "Choose the approved character sheet.|List five fixed visual traits.|List three allowed variations.|Write a reusable identity paragraph.|Test or sketch four poses.|Reject any variation that changes a fixed trait.",
    "Is a seed a universal identity guarantee?",
    "No",
    "Identity drift|Unwanted changes in recognizable character features.;Seed|A tool-specific starting value for generation randomness.;Invariant|A trait that must remain fixed.",
  ],
  [
    "Review twenty variations",
    "A consistency review compares each output with an approved master, not just with the previous output. Otherwise small errors accumulate. Separate experimental images from approved production references.",
    "Create a 20-row review log: four angles, five actions per angle. Score head shape, palette, clothing and proportions as pass/revise. A technically sharp image that swaps the satchel colour fails identity. Keep the prompt, reference version and review reason with each image. Generation limits can be managed over several days; drawing mockups is acceptable.",
    "Build a 20-variation review log",
    "Create 20 numbered slots.|Assign angle and action to every slot.|Attach a sketch or eligible adult-generated image.|Compare all five fixed traits with the master.|Mark approve, revise or reject with a reason.|Retain experiments; do not overwrite the approved master.",
    "Should each variant be compared with the master or only the previous variant?",
    "The master",
    "Review log|A record of tests and approval decisions.;Version|A preserved state of an asset.;Reference-based generation|Generation guided by supplied visual references.",
  ],
  [
    "Direct one simple motion",
    "Text-to-video begins from words; image-to-video begins with an image. Reference-to-video uses visual guidance where a model supports it. A first-frame or last-frame control is a specific feature, not something every tool provides.",
    "Keep the first test simple: one character, one action, one camera instruction. Example: “The courier slowly raises one hand and waves once. Feet stay planted. Locked camera.” Too many actions in a short clip can cause morphing. Flow is 18+; the younger learner directs a paper animatic while the adult handles any eligible generation.",
    "Plan five short clips",
    "List five single actions for the approved character.|Choose a reference and camera plan for each.|Estimate duration before generation.|Adult: check actual model capability and credit cost in the service.|Save prompt and every result with a new version.|Both: review silhouette, motion and continuity.",
    "Why begin with one action?",
    "To reduce ambiguity",
    "Image-to-video|Generating motion starting from an image.;Locked camera|A camera that does not move.;Motion prompt|Instructions describing movement over time.",
  ],
  [
    "Select clips like an editor",
    "A usable clip meets the shot brief, not merely a visual wow test. Check identity, anatomy, timing, camera, background stability and the start and end frames. Small defects can become obvious when a clip repeats.",
    "Record duration, resolution and aspect ratio from the actual file. Do not infer them from a tool name. If a shot fails, shorten the action or simplify the camera before spending more credits. Plan transition handles: extra material at the beginning and end helps trimming. Export restrictions and watermarking must be recorded from current tool policy.",
    "Approve five usable clips or animatic equivalents",
    "Create a clip review checklist.|Watch every clip at normal speed.|Pause at start, midpoint and end.|Reject identity changes and broken anatomy.|Record the reason and a revised prompt.|Choose five clips that can cut into a coherent scene.",
    "Does a beautiful clip automatically meet the shot brief?",
    "No",
    "Handle|Extra footage around an intended edit point.;Resolution|Pixel dimensions of a frame.;Morphing|Unwanted shape changes over time.",
  ],
  [
    "Act before you animate",
    "Acting communicates a goal through posture, gaze and rhythm. A sad walk is not simply a slow happy walk: weight, eye line and pauses also change. Begin with clear key poses before adding motion.",
    "Observe a safe everyday action such as sitting down. Break it into contact, weight shift and settle. For a jump, plan anticipation, takeoff, flight, landing and recovery. Follow-through affects sleeves and accessories after the torso stops. Use your own performance references with consent; do not upload a minor’s face to AI tools.",
    "Create an emotion pose sheet",
    "Pick the same simple goal: reaching for a cup.|Perform it happy, worried and tired.|Sketch three key poses for each.|Draw an eye-line arrow.|Choose a single supporting secondary action.|Ask your partner to identify the feeling without dialogue.",
    "What should an acting pose communicate?",
    "A clear intention",
    "Eye line|The direction a character looks.;Body language|Meaning expressed by posture and movement.;Secondary action|Supporting motion that enriches the main action.",
  ],
  [
    "A clear two-character conversation",
    "Record voices in a quiet soft-furnished room, with consistent microphone distance. Use an original voice direction such as “warm, measured, slightly breathy”, not an imitation of a recognizable person. Consent is required for voice cloning.",
    "Separate dialogue, effects, ambience and music tracks. Keep dialogue intelligible when music plays. Lip-sync matches mouth shapes and closures to speech, not just random mouth movement. Test plosive closures for sounds like M, B and P. In a simple animatic, a held pose and clear dialogue are better than distracting false lip-sync.",
    "Record and mix a short exchange",
    "Write two lines per character.|Record three takes with silence before and after.|Choose takes based on performance and clarity.|Add a quiet background sound you own.|Listen on headphones and a phone speaker.|Save raw takes and a separate final mix.",
    "Which must remain easiest to hear in a dialogue scene?",
    "Dialogue",
    "Ambience|Continuous environmental sound.;Lip-sync|Matching mouth motion to speech.;Mix|Balancing multiple audio sources.",
  ],
  [
    "Build a 30–60 second episode",
    "An editor arranges shots on a timeline to control what the audience understands and feels. Cutting chooses a new shot; trimming changes the start or end of an existing shot. Use external editing software; the Studio manages assets, not professional timeline editing.",
    "Start with a rough cut using your animatic. Replace one panel at a time with approved clips. Cut when information changes; do not add transitions just because they exist. Keep dialogue on a separate audio track. Watch once without sound to check visual meaning, then listen without picture to check sound clarity.",
    "Assemble a rough episode",
    "Import approved files into a free external editor.|Set project frame rate and dimensions deliberately.|Arrange shots in storyboard order.|Trim pauses while preserving readable reactions.|Add dialogue and balance background audio.|Export a review copy, leaving source files unchanged.",
    "What does trimming change?",
    "The start or end of a clip",
    "Timeline|A time-based arrangement of media.;Rough cut|An early assembled version.;Transition|The connection between consecutive shots.",
  ],
  [
    "Export, subtitles and quality review",
    "Rendering creates a playable file from the edit. Compression reduces file size with trade-offs in detail. A common delivery format is an MP4 container with H.264 video and AAC audio, but always check the destination’s current requirements.",
    "A horizontal 1920×1080 frame and vertical 1080×1920 frame need different compositions. Reframe rather than blindly crop heads or captions. Subtitles should be readable, synchronized and within safe margins. Colour correction aims for consistent exposure and colour between shots; it cannot repair every generated inconsistency.",
    "Export two episode formats",
    "Duplicate the edit before reframing.|Create a horizontal and a vertical version.|Add accurate captions and check spelling.|Watch the full exported files, not just the editor preview.|Check beginning, end, audio and dropped frames.|Save export settings and complete the quality checklist.",
    "Should you review the exported file or only the editor timeline?",
    "The exported file",
    "Codec|A method used to encode or decode media.;Container|A file format holding video, audio and metadata.;Safe margin|An area kept clear to protect essential content.",
  ],
  [
    "A repeatable production pipeline",
    "A pipeline turns an idea into a repeatable set of decisions: concept, script, characters, storyboard, assets, animation, audio, editing, review and publication. Each handoff needs an owner, input, output and completion condition.",
    "Name files consistently: project_episode_scene_asset_v003.ext. Keep raw, experimental, approved and final assets distinct. Never silently overwrite an approved design. A small team can share roles, but one person should clearly approve each handoff. Budget time for review and revisions, not only generation.",
    "Plan three connected episodes",
    "Write a one-sentence concept for each.|List reusable characters, locations and props.|Create production tasks with an assignee and deadline.|Identify dependencies and blocked work.|Assign one reviewer per handoff.|Schedule a small achievable release cadence.",
    "Should approved assets be silently replaced?",
    "No",
    "Handoff|A transfer of work with clear inputs and outputs.;Dependency|Work that must finish before another task can proceed.;Asset library|Organized reusable production materials.",
  ],
  [
    "Introduce Krita and Blender gradually",
    "Krita supports frame-by-frame raster animation and storyboards. Blender supports modelling, rigging, animation, materials, lighting and rendering. Both require practice: software does not automatically make acting or storytelling decisions.",
    "In Krita, start with a small bouncing ball and onion skin; long high-resolution sequences can consume substantial memory. In Blender, learn moving, rotating and scaling simple objects before character rigging. A model defines shape; texture adds surface detail; lighting shapes visibility; rendering produces frames. Facial rigs and lip-sync can come later.",
    "Make a tiny manual animation study",
    "Choose Krita or Blender, not both today.|Use official documentation to locate the timeline.|Create two key states of a simple object.|Preview and adjust timing.|Export a short test or frame sequence.|Write how this manual control could improve your AI workflow.",
    "What is rendering?",
    "Producing output frames",
    "Onion skin|A translucent view of neighbouring frames.;Texture|Surface detail applied to a model.;Rendering|Computing final output images.",
  ],
  [
    "An original brand with clear ownership",
    "A brand is a recognizable promise about the stories you tell. Its name, tone, visual identity and audience should agree. Develop original characters and check proposed names for conflicts before public release.",
    "Keep a rights ledger for scripts, artwork, music, voices, fonts and AI outputs. Record source, creator, permission, licence and restrictions. AI commercial use depends on current tool terms and underlying inputs; an output is not automatically exclusive or copyright-protectable everywhere. Get appropriate legal advice before important licensing decisions.",
    "Create a one-page brand bible",
    "Write your audience and story promise.|Choose three original candidate names.|Sketch a simple original logo.|Define tone, colours and recurring character roles.|Start a rights ledger with every asset source.|Have the adult review privacy and naming before any publication.",
    "Does an AI output automatically guarantee exclusive rights?",
    "No",
    "Brand identity|Consistent signals of a creative project’s promise.;Licence|Permission to use work under stated conditions.;Rights ledger|A record of sources and usage permissions.",
  ],
  [
    "Publish responsibly and plan ahead",
    "Publishing needs explicit adult authorization, platform-appropriate accounts and a finished quality review. The Studio records publication details; it never automatically posts your videos. Keep the younger learner’s real name, school and location private.",
    "Create a calendar that is sustainable for learning. Track title, description, thumbnail, platform, date and manual performance notes. Views are signals, not a measure of personal worth. Monetization and distribution terms vary; do not promise revenue. A future feature film needs story development, budget, rights, crew and a tested short-form pipeline first.",
    "Build a four-week publishing strategy",
    "Choose one platform appropriate for adult management.|Draft four episode concepts without publishing them.|Prepare a title, description and thumbnail brief.|Complete copyright and privacy checks.|Set a review date and record authorized links only after publication.|Write a learning goal for each release, not a revenue promise.",
    "Does saving a publishing record automatically publish a video?",
    "No",
    "Distribution|Making a finished work available to an audience.;Content calendar|A schedule of planned releases.;Engagement|Audience interactions such as comments or likes.",
  ],
];
const introductoryLessons = units.map((u, i) => ({
  id: `day-${i + 1}`,
  day: i + 1,
  stage: Math.floor(i / 2) + 1,
  title: u[0],
  simple: u[1],
  detailed: u[2],
  assignment: u[3],
  steps: u[4].split("|"),
  question: u[5],
  answer: u[6],
  terms: u[7].split(";").map((t) => {
    const [term, definition] = t.split("|");
    return { term, definition };
  }),
  objectives: [
    `Explain the main idea of ${u[0].toLowerCase()}.`,
    `Produce and review: ${u[3].toLowerCase()}.`,
  ],
  prerequisites:
    i === 0
      ? "No experience needed. Bring paper, a pencil and curiosity."
      : `Complete Day ${i} and bring your saved work.`,
  adult: `${u[3]}. Add a director’s note comparing two approaches, including one production constraint and a justified revision.`,
  young: `${u[3]}. Use paper or age-appropriate offline tools. Focus on one clear idea; explain it in three simple sentences.`,
  shared:
    "Take turns being creator and director. Each person gives one specific observation and one kind, actionable suggestion. Revise one thing together.",
  criteria: [
    "Save the practical output with a meaningful name.",
    "Explain one decision using today’s terminology.",
    "Compare the result with the brief and make one revision.",
  ],
  reflection: [
    "What changed after your partner’s feedback?",
    "What would you test differently next time?",
  ],
  research: `Find a second example of ${u[0].toLowerCase()} in an official production breakdown. Record the source and what it demonstrates.`,
  submission: `In Personal workspace, create a project called Day ${i + 1} — ${u[0]}. Save your output, decision note and reflection. Submit it only after checking the criteria.`,
  // Retained for stored-curriculum round-trip compatibility. The reader no longer
  // surfaces this generic link: each day lists its own verified references with
  // a checked date, and book citations carry no links at all.
  reading: Math.floor(i / 2) === 0
    ? "https://docs.krita.org/en/user_manual/animation.html"
    : Math.floor(i / 2) === 7
      ? "https://support.google.com/flow/answer/16353333?hl=en"
      : "https://docs.blender.org/manual/en/latest/animation/index.html",
  video: i < 2 ? "uDqjIdI4bF4" : null,
  next: i < units.length - 1 ? `day-${i + 2}` : null,
}));
export type Workshop = (typeof foundationWorkshops)[number];
export type Lesson = (typeof introductoryLessons)[number] & {
  beginner?: BeginnerLesson;
  workshop?: Workshop;
  supplements?: Supplements;
};
// Day labels 1–24 remain stable for saved workspace selections and assessments.
export const lessons: Lesson[] = [
  ...introductoryLessons,
  ...foundationWorkshops.map((w, i) => ({
    ...w,
    day: 25 + i,
    stage: 1,
    workshop: w,
    submission: `Save the numbered drawings or playback, A/B versions, annotated chart and reflection in My workspace as “Day ${25 + i}: ${w.title}”. Set status Submitted when ready. Link that record in this lesson’s assessment. Paper work may be photographed or described in detailed notes. Retain originals; promotion to Studio creates an Experimental copy, not approval.`,
    reading:
      w.id === "foundation-pendulum"
        ? "https://docs.blender.org/manual/en/latest/editors/graph_editor/fcurves/introduction.html"
        : "https://docs.krita.org/en/user_manual/animation.html",
    video: "uDqjIdI4bF4",
    next: null,
  })),
];
export const recommendedLessonIds = [
  "day-1",
  "day-2",
  ...foundationWorkshops.map((w) => w.id),
  ...introductoryLessons.slice(2).map((l) => l.id),
];
export const recommendedLessons = recommendedLessonIds.map((id) =>
  lessons.find((l) => l.id === id)!,
);
for (const lesson of lessons) {
  const pack = beginnerLessons[lesson.id];
  if (pack) {
    lesson.beginner = pack;
  }
}
for (let i = 0; i < recommendedLessons.length; i++)
  recommendedLessons[i].next = recommendedLessons[i + 1]?.id || null;
export const videos = [
  {
    id: "uDqjIdI4bF4",
    title: "12 Principles of Animation (Official Full Series)",
    creator: "AlanBeckerTutorials",
    duration: "24:03",
    url: "https://www.youtube.com/watch?v=uDqjIdI4bF4",
    verified: "2026-12-14",
    reason:
      "Clear side-by-side demonstrations of movement, staging and acting.",
    observe:
      "Day 1: watch timing (16:11) and slow in/out (11:17). Day 2: watch squash/stretch (0:10) and arcs (12:57). Use the 20-minute lesson block for selected sections and your own replay.",
    stage: 1,
  },
];
export const tools = [
  {
    name: "Google Flow",
    category: "AI filmmaking · adult only",
    url: "https://labs.google/fx/tools/flow",
    source: "https://support.google.com/flow/answer/16353333?hl=en",
    description:
      "Text/image-guided generation and editing; exact model features vary. Official help currently documents 50 daily credits without a subscription. Check the balance and model cost before every session.",
    limits:
      "18+ with verified age, Google account and supported region. Desktop Chromium recommended; mobile not fully optimized. Some features require a subscription. Outputs include SynthID; visible watermark rules vary.",
    rights:
      "Commercial rights and input permissions require current Terms review. No commercial-rights guarantee made here.",
    beginner: "Adult-guided, with a small generation budget.",
    verified: "2026-12-14",
  },
  {
    name: "Krita",
    category: "Drawing · 2D animation",
    url: "https://krita.org",
    source: "https://docs.krita.org/en/user_manual/animation.html",
    description:
      "Free/open-source raster drawing, frame-by-frame animation and storyboard workflow. Start with short low-resolution tests.",
    limits:
      "Installed app; hardware/memory limit long sequences. No generation credits. Render support depends on your installed version. Account not needed for local work.",
    rights:
      "Use original or licensed input assets. Separate third-party brush, font and reference licences still apply.",
    beginner:
      "Good for short beginner exercises; paper is a valid alternative.",
    verified: "2026-12-14",
  },
  {
    name: "Blender",
    category: "3D · manual animation",
    url: "https://www.blender.org",
    source: "https://www.blender.org/about/license/",
    description:
      "Free/open-source modelling, rigging, animation, lighting and rendering. No registration or internet required for local work.",
    limits:
      "Desktop app; rendering depends on hardware. No artificial export watermark or credit allowance. Begin with primitives, not complex character rigs.",
    rights:
      "Official licence permits commercial artwork. Third-party assets and add-ons have their own licences.",
    beginner: "Powerful but gradual introduction recommended.",
    verified: "2026-12-14",
  },
];

import type { DesignStudy } from "./design-studies";
export const pathwayStudies: DesignStudy[] = [
  {
    id: "krita-progression",
    task: 25,
    lessonId: "day-22",
    title: "Krita: drawing layers to a small animated scene",
    teach:
      "Work in successive small studies, not one oversized first project. First create a small canvas, choose a simple brush and test size/opacity on a separate test layer. Separate sketch, clean lines, flats, shading and background; name layers and toggle visibility to prove you understand the stack. Paint a three-value environment before texture, preserve a clean character silhouette and keep a native project alongside export copies. Next create a short animated layer with keys on the timeline and onion skin to compare neighbouring drawings. A static background should not be repainted on every frame. Check frame exposure and playback rather than treating every drawing as equally timed by accident. Finally assemble a short character/background study and export frames or a supported movie route, verifying the actual local setup. Imported AI art is optional: only use cleared inputs and repaint defects manually; it does not replace drawing practice.",
    example:
      "Original practice ladder: a shaded lamp on five named layers; a three-value workshop background; an eight-drawing bouncing glow on an animated layer; then a tiny shot combining the background and glow. The native file retains editable layers while an exported frame sequence is a separate review artifact.",
    adult:
      "Complete four studies over multiple sessions: brush/layer lamp, value background, short animated object and combined scene. Record canvas/FPS, layer map, native/export references, one onion-skin spacing repair and any local export limitation.",
    young:
      "Use a small offline canvas with adult setup or named paper overlays. Draw the lamp, background and eight frames separately; explain which layer changes and which remains still.",
    shared:
      "Open the native file or reconstruct the paper stack from the layer map. Find one unnamed or misplaced layer and repair the handoff instructions.",
    question:
      "Why retain a native layered project as well as an exported image or movie?",
    answer:
      "The native project preserves editable layers and animation structure; an export is for viewing/use and does not replace the source.",
    criteria: [
      "Four progressively harder studies retain named layers and original source work.",
      "Frame exposure/onion-skin review produces a documented spacing correction.",
      "Native/export outputs and setup limitations are recorded without assuming a working movie encoder.",
    ],
    deliverable:
      "Krita progression portfolio or labeled paper equivalent with native/export evidence",
  },
  {
    id: "blender-progression",
    task: 25,
    lessonId: "day-22",
    title: "Blender: primitives, materials, light and a first rig test",
    teach:
      "Start by navigating the viewport and identifying Outliner, Properties and timeline. Practice moving, rotating and scaling a primitive and undoing the change before modeling a simple prop from separate shapes. Distinguish Object Mode transforms from Edit Mode changes to mesh geometry. Assign a simple material and one light, then frame a camera and render a still; viewport appearance alone is not the final render. Animate one transform with two keys and compare interpolation in playback. Only then try a simple armature: bones define a rest construction in Edit Mode, while Pose Mode changes the performance; moving the armature in Object Mode moves the whole object rather than posing individual bones. Deformation also depends on parenting/weights and must be tested, not assumed correct. Use a very simple original puppet before full character rigs. Cleared image assets can be reference or texture inputs, but inspect scale, UV/material use and rights rather than assuming they become usable3D automatically.",
    example:
      "Build an original lamp from a cylinder base, stem and shade. Render one lit still, animate a head tilt, then make a separate two-bone paper-puppet-style test to learn rest versus pose. A broken elbow deformation is a test result to inspect, not a reason to begin a complex facial rig immediately.",
    adult:
      "Complete viewport/transform exercises, a primitive lamp with material/light/camera render, a keyed tilt and a two-bone pose/deformation test. Keep native files and annotate modes, keys, renderer/settings and one repair.",
    young:
      "Use adult-guided offline primitives if hardware permits, or build a paper lamp and two-hinge puppet. Label object movement versus joint pose; no account or purchase is required.",
    shared:
      "Ask the partner to reproduce a camera view and pose from your notes. Identify a missing mode or transform instruction before adding complexity.",
    question:
      "Does moving an armature object in Object Mode pose its individual bones?",
    answer:
      "No. Object Mode moves the whole armature object; use Pose Mode for bone posing and Edit Mode for rest construction.",
    criteria: [
      "Primitive model/material/light/camera still and keyed transform are retained.",
      "Simple rest/pose/deformation test documents modes and a correction.",
      "Native/render references or honest hardware/paper limitations are recorded.",
    ],
    deliverable:
      "Beginner-to-intermediate Blender study ladder and simple rig test",
  },
  {
    id: "pipeline-handoffs",
    task: 26,
    lessonId: "day-21",
    title: "Run the existing Studio as a controlled production pipeline",
    teach:
      "Use the existing Studio rather than create another asset database. Projects/series define scope, scripts define action, character/reference records define identity, scenes/boards define shots, prompt/media/audio records retain sources, and assembly/publishing records track post-production and authorized release. Each handoff needs an input version, output, owner, reviewer and acceptance condition. A task deadline without dependencies can be misleading: boards depend on a sufficiently stable script, and animation depends on approved designs. One person may hold multiple roles but should record which role made a decision. Keep experimental and approved references separate; changing an approved input requires identifying downstream work to re-review. Do not mark every pipeline column complete because files exist. A release record stores a decision; it does not post or prove audience access.",
    example:
      "For the courier pilot, scriptv2 feeds boardv1; board feedback changes the pickup action, so scriptv3 and boardv2 are linked in notes. Character masterv1 stays fixed. The animation task is blocked on board review, not arbitrarily moved to Approved to make the dashboard green.",
    adult:
      "Use Studio to organize one original episode across project, script, character, scene/board, media/audio and assembly records. Create tasks with owner, dependencies and review conditions; run one handoff and record a rejected/revised result.",
    young:
      "Own a safe art-direction or paper-board task with a clear input/output. Adult handles accounts and file operations; explain when your work is ready for partner review rather than declaring the whole film approved.",
    shared:
      "Swap creator/reviewer roles for a handoff. Attempt the next step only from the recorded inputs and report a missing version or unclear acceptance rule.",
    question:
      "Does the existence of an uploaded file prove that its production handoff is accepted?",
    answer:
      "No. Review the defined acceptance conditions, correct input version and actual output before approval.",
    criteria: [
      "Existing Studio records form a traceable episode chain without duplication.",
      "Tasks include owners/dependencies/review conditions and one real handoff revision.",
      "Approval decisions and downstream effects are explicit, not inferred from file presence.",
    ],
    deliverable: "Repeatable Studio episode pipeline and handoff evidence",
  },
  {
    id: "pipeline-restore",
    task: 26,
    lessonId: "day-21",
    title: "Version, schedule and rehearse a restore",
    teach:
      "Choose a stable filename pattern such as project_episode_shot_asset_v003.ext and retain raw, experimental, reviewed and final outputs separately. A backup is useful only if it contains recoverable work; a copied project file without linked media may fail to open elsewhere. Maintain a source manifest, export copies and a separate backup location appropriate to privacy and available storage. Test restoration on copies, never delete the only original to prove a backup works. Local preview records, uploaded browser files and cloud records have different storage paths; verify the actual current save mode and completed sync before assuming another device can retrieve anything. Schedule from measured small tasks with review/rework time and dependencies, not generation speed alone. Record blocked work and choose a useful independent task. Collaboration within one household learner switch is not a private account boundary or proof of cross-account sharing.",
    example:
      "A restored native edit opens but shows offline media because the backup excluded the audio folder. The restore test fails honestly; add the missing source folder and repeat on a copy. Record the recovered project version and whether assets, fonts and captions actually relink.",
    adult:
      "Build a version/source manifest and a two-week capacity plan from measured work. Export an Academy backup using existing controls and rehearse a non-destructive restore/relink with test copies; document local/cloud/files coverage and omissions.",
    young:
      "Create a paper folder tree and version labels. Compare two copies of a drawing and tell which is newer; adult performs restore/file operations while you check the recovered content.",
    shared:
      "Perform a handoff/restore checklist and ask what would happen if the device were unavailable. Log unknown recovery paths rather than assuming cloud sync is a backup.",
    question:
      "Is copying only the editor project file always a complete backup?",
    answer:
      "No. Linked media, fonts, captions and other dependencies may be missing; test restoration on copies.",
    criteria: [
      "Naming/version/source manifest distinguishes raw/review/final records.",
      "Capacity plan includes dependency, review and rework time.",
      "Non-destructive restore report proves what recovered and lists missing storage coverage.",
    ],
    deliverable:
      "Versioned production manual, realistic schedule and tested restore report",
  },
  {
    id: "feature-development",
    task: 27,
    lessonId: "day-21",
    title: "Develop a feature argument before a feature schedule",
    teach:
      "A feature begins with a story worth sustaining, not an enlarged short-film deadline. Compare several original concepts through logline, audience, genre, theme as a question and a central conflict with consequences. A treatment tells the whole story including the ending; it is not marketing copy withholding the resolution. Develop character wants/needs, opposing pressures and a causal sequence of choices before drafting the screenplay. Map subplots to the main arc so they do not become filler. Runtime is a hypothesis informed by read-throughs and animatics, not a promise from page count. A short pilot can test production and audience clarity but does not prove a feature’s dramatic structure works. Preserve concept/treatment/script revisions and seek critique on the complete argument. Famous films can be studied for decisions, never copied for characters, designs or scenes.",
    example:
      "Lantern Reach could become a feature only if the delivery problem expands into a sustained community conflict and a complete character arc with new consequences. A treatment that repeats ten similar deliveries lacks escalation even if it has many pages. Compare an alternative central dilemma before committing to expensive production.",
    adult:
      "Write three feature loglines, select one with a rationale, then produce a complete beginning-to-ending treatment, arc/subplot map and screenplay development plan. Draft the actual full screenplay over realistic milestones; mark unwritten scenes explicitly.",
    young:
      "Contribute an original character goal, world rule and three scene drawings. Read a short adult-written synopsis and identify a confusing cause; no feature-length writing quota is required.",
    shared:
      "Test the treatment by retelling choices and consequences. Record a structural question and revise before locking boards or budgeting the entire film.",
    question:
      "Does a longer list of events automatically make a short concept feature-ready?",
    answer:
      "No. A feature needs sustained causal escalation, development and a complete resolution, not repeated filler.",
    criteria: [
      "Concept comparison and complete treatment communicate a sustained central conflict.",
      "Arc/subplot map supports a full screenplay with unwritten material clearly identified.",
      "Feedback/revision and runtime assumptions are documented without a fixed quick-completion promise.",
    ],
    deliverable:
      "Original feature concept/treatment/arc package and actual screenplay development evidence",
  },
  {
    id: "feature-preproduction",
    task: 27,
    lessonId: "day-21",
    title: "Build the feature package and test its production risks",
    teach:
      "A feature development package joins story, design and feasibility. Include versioned screenplay, character/environment/world bibles, boards/animatic, shot and asset inventories, voice approach, rights ledger, crew roles, schedule, budget and a risk register. Missing pieces stay visibly missing. Derive estimates from a representative shot test: include design, animation, review, sound, edit, rendering and rejected attempts. Split uncertain costs into assumptions/ranges and do not confuse free software with free labour, electricity, storage or licensed assets. Prioritize a difficult representative sequence as a test before promising the whole feature. Dependencies and reuse can save effort only when quality and continuity survive. A green spreadsheet is not production readiness; a reviewer should inspect actual outputs and unresolved risks.",
    example:
      "A ninety-second workshop sequence tests two characters, a prop pickup, dialogue and changing light. If a ten-second shot takes multiple sessions to repair, use that measured effort to revise the feature plan. Do not multiply only generation time and ignore performance, cleanup or sound.",
    adult:
      "Assemble a feature-package index with links to actual versions or explicit gaps. Produce a representative sequence test, measured effort log and range-based budget/schedule; rank five risks by impact/likelihood and mitigation.",
    young:
      "Help index original character/place cards and test one short board sequence. Identify one hard-to-draw action and suggest a simpler shot; adult owns budget/contracts/scheduling.",
    shared:
      "Run a go/revise/hold review of the package. Cite evidence for each decision and agree on one bounded next milestone instead of approving an untested feature.",
    question:
      "Why estimate from a representative sequence rather than only a generation speed advertisement?",
    answer:
      "Real production includes design, failures, review, sound, editing and delivery; measured end-to-end work exposes those costs.",
    criteria: [
      "Package index links story/design/boards/voice/rights and marks missing items.",
      "Representative sequence provides measured effort and explicit cost assumptions.",
      "Risk register and human readiness decision define a manageable next milestone.",
    ],
    deliverable:
      "Complete feature pre-production package or honest gap index with sequence feasibility evidence",
  },
  {
    id: "feature-production",
    task: 28,
    lessonId: "day-21",
    title: "Produce a feature through bounded scene and shot milestones",
    teach:
      "Break approved sequences into scenes and shots with stable IDs, duration estimates, dependencies and acceptance conditions. Reuse character/location assets only when versions, lighting and story state match. Plan a small production batch, perform animation/background/voice tasks, review them together, then correct before multiplying errors across the film. Record actual effort and remaining work; a completed shot does not mean a completed scene if sound or continuity is missing. Use existing Studio records/tasks for status and source references instead of maintaining a conflicting parallel approval system. Keep working copies and backups recoverable. Workload depends on style, runtime, crew, hardware and skill; two hours a day is a capacity limit, not evidence a professional feature will finish in a few weeks. If the representative test fails, revise scope or return to development.",
    example:
      "Sequence03 is split into six workshop shots. A master costume change affects four of them; the change-impact review blocks those four until references and animation are updated. The two unaffected environment inserts can proceed independently with their own QA.",
    adult:
      "Produce one bounded original sequence with shot IDs, actual versioned outputs and Studio task dependencies. Record design/animation/background/voice/sound effort and a continuity review before scheduling the next batch.",
    young:
      "Contribute one safe scene asset or paper motion test with clear input/output. Review an on-screen prop state with the adult; no feature workload or public identity requirement.",
    shared:
      "Review a complete small batch, identify repeated defects and decide whether to repair the source rule before continuing. Save rejected versions and the rationale.",
    question:
      "Does completing picture animation alone make a feature shot fully delivered?",
    answer:
      "Not necessarily. Its acceptance may also require sound, continuity, compositing and reviewed export evidence.",
    criteria: [
      "Bounded sequence has actual versioned shot outputs or explicitly missing work.",
      "Existing Studio tasks track dependencies, owners and full acceptance conditions.",
      "Measured effort and batch review revise the remaining plan without unrealistic promises.",
    ],
    deliverable:
      "Studio-connected feature production milestone and measured progress report",
  },
  {
    id: "feature-post",
    task: 28,
    lessonId: "day-20",
    title: "Assemble, finish and audit long-form continuity",
    teach:
      "Assemble reviewed sequences early enough to test pacing and emotional development across scene boundaries. Temporary sound and boards may reveal missing transitions before final rendering, but label them as temporary. Track dialogue, effects, ambience and music sources with rights and version references. Compositing, VFX and grading should serve the story and match adjacent shots; check masks, edges, flicker and colour in motion. Long-form QA needs a defect log with timestamp, severity, owner, affected version and retest result. Inspect full exports for sync, missing frames, captions, credit accuracy and encode errors; spot checks alone cannot prove a whole feature is clean. Archive the reproducible project and sources separately from delivery encodes. Festival/distributor specifications must be checked for the chosen recipient, not assumed from a social-media preset.",
    example:
      "A sequence plays clearly by itself but repeats a revelation already shown earlier. The assembly review removes the redundancy and retimes a reaction. Later a full-file check finds one audio dropout near a reel boundary, logged for repair and retest in a new export.",
    adult:
      "Assemble the produced sequence milestone into a long-form workprint plan, perform picture/sound/continuity QA and save a timestamped defect/retest log. For a full feature, retain complete-file playback evidence before claiming delivery.",
    young:
      "Review one short section for story clarity, repeated information and caption spelling with an adult. Explain one confusing transition without taking responsibility for full-film technical mastering.",
    shared:
      "Separate creative notes from technical defects. Agree on release-blocking issues and verify repairs in the new exported file rather than only in the editor.",
    question:
      "Can spot-checking a few shots prove a full feature export has no technical defects?",
    answer:
      "No. Full-file playback and targeted retests are needed; preserve unresolved issues explicitly.",
    criteria: [
      "Assembly review considers cross-scene pacing, continuity and temporary material.",
      "Timestamped picture/sound/VFX/caption defects have owners and retest evidence.",
      "Full-file delivery/archive requirements are recipient-specific and incomplete outputs remain labeled.",
    ],
    deliverable:
      "Feature workprint/post-production plan, exported milestone and film QA log",
  },
  {
    id: "business-rights",
    task: 29,
    lessonId: "day-23",
    title: "Own the original brand and document permissions",
    teach:
      "A brand is an audience promise expressed through original stories, names, designs, tone and consistent presentation. Copyright, trademarks, contracts and ownership are different questions and vary by jurisdiction; this course is not legal advice. Record who created each script, drawing, recording, font and music asset and what permission covers the intended use. A licence may allow viewing but not adaptation, commercial merchandise or redistribution. Collaboration needs written expectations for credit, ownership, payment, permitted uses and how changes/disputes are handled; obtain appropriate professional advice for consequential agreements. AI output terms do not guarantee exclusive rights, protectability or clearance of underlying inputs. Check names and visual identity for conflicts before investing in merchandise or a public launch. Preserve evidence, not just a tick saying “copyright safe”.",
    example:
      "The original Lantern Reach brand uses a newly drawn lamp mark and a rights ledger. A freely downloadable font has unclear merchandise terms, so the adult replaces it or secures permission rather than placing it on shirts. A collaborator’s background remains credited with documented usage scope.",
    adult:
      "Create an original brand bible and rights ledger covering every capstone input. Compare three candidate names, record conflict-check limits and draft a collaboration brief for legal review where needed; leave unclear permissions blocked.",
    young:
      "Suggest original names, colours and a story promise. Mark your own drawings and avoid using real school/location/name details; adult handles contracts and public checks.",
    shared:
      "Choose one asset and trace its creator, source, licence and intended use. If the chain breaks, replace it or leave release blocked instead of guessing.",
    question:
      "Does a service allowing commercial output guarantee exclusive copyright ownership everywhere?",
    answer:
      "No. Tool terms, underlying rights and legal protectability are separate and jurisdiction-dependent.",
    criteria: [
      "Original brand bible states audience/promise/tone and documented name-check limits.",
      "Asset-specific rights ledger covers intended uses and unresolved permissions.",
      "Collaborator credit/ownership/consent questions are explicit rather than assumed.",
    ],
    deliverable:
      "Original brand bible, rights/ownership ledger and collaboration brief",
  },
  {
    id: "business-release",
    task: 29,
    lessonId: "day-24",
    title: "Plan adult-managed distribution without revenue promises",
    teach:
      "Choose a release goal before choosing a platform: private feedback, a festival, a series audience or a distributor require different materials and permissions. Adult controls accounts, uploads, contracts and contact; the younger learner can help with story/thumbnail ideas without exposing personal information. YouTube/TikTok terms, regional availability, age features, monetization rules and submission specifications must be checked at actual use time. No follower threshold, payout or eligibility is promised here. A festival can have premiere, runtime, fee, music and AI-disclosure rules; read its own current terms before submission. Use a sustainable calendar, honest thumbnails, descriptions/credits and required sponsorship disclosures. Analytics are evidence about audience behaviour, not a child’s worth. Compare retention/questions qualitatively with the intended story; do not buy engagement or promise sponsorship. Merchandising and licensing need separate rights and realistic costs.",
    example:
      "The adult plans a private review first, then researches one suitable public outlet without uploading yet. Four original episode ideas have learning goals and thumbnail briefs. A festival’s premiere restriction may conflict with public posting, so the adult resolves the order before release instead of submitting everywhere blindly.",
    adult:
      "Build a four-week publishing strategy, one festival/distribution comparison and a launch budget with assumptions. Record dated platform eligibility/privacy/rights checks, consent, credits, disclosure needs and manual analytics review goals; public posting is optional.",
    young:
      "Draw two truthful thumbnail ideas and write a sentence about the intended audience feeling. Adult handles accounts/comments/contacts; no real personal details or monetization target.",
    shared:
      "Review the package as an audience member and privacy reviewer. Ask what can be learned from the release and what would justify revising the next episode.",
    question:
      "Does saving a Studio publishing record upload or monetize a film?",
    answer:
      "No. It records planning/details only; external adult-authorized release and platform eligibility are separate.",
    criteria: [
      "Strategy includes sustainable calendar, audience goals, privacy and adult authorization.",
      "Actual platform/festival terms are dated or clearly unverified; no income claim is invented.",
      "Credits/disclosures/rights and manual learning-oriented analytics plan are retained.",
    ],
    deliverable:
      "Original brand publishing/distribution strategy and release-readiness evidence",
  },
  {
    id: "short-capstone",
    task: 30,
    lessonId: "day-24",
    title: "Original short-film capstone: prove the complete chain",
    teach:
      "Choose a small original30–60second film that can be completed and reviewed, not a miniature feature promise. Start with an audience, goal/obstacle/choice and feasible cast/locations. Carry the project through concept, complete script, approved original identity references, boards/timing, asset/voice/sound work, edit, captions, credits and horizontal/vertical exports. Use drawings and consenting human performance as complete alternatives to generation. Save rejected experiments and revisions so assessment can inspect decisions, not only a polished final frame. The capstone gate index below points to existing Studio evidence; it does not create the artifacts or approve them. Demonstrate practical competence through actual outputs, explanation and revision with household review. Watching lessons, filling templates and passing a form do not certify professional readiness.",
    example:
      "A courier short about returning a lost lantern uses two characters, one workshop and one clear choice. A paper animatic tests the story before detailed art. The final package must contain actual playable exports; an excellent outline or an empty assembly record is still incomplete.",
    adult:
      "Produce the complete original short using existing Studio records and source files. Link versioned evidence for every gate, seek specific review, repair defects and retain final exports plus a reproducible archive.",
    young:
      "Contribute original concepts, acting/pose drawings, boards or safe sound ideas at an appropriate workload. Adult handles services/privacy/files; explain one decision and revision from your own contribution.",
    shared:
      "Review the complete film without explanation, then inspect the evidence chain. Mark gates needing revision honestly and retest the actual corrected output.",
    question:
      "Can a completed planning checklist substitute for the capstone’s actual film exports?",
    answer:
      "No. Plans support production; actual outputs, review and revisions are required to demonstrate the complete chain.",
    criteria: [
      "Actual original short, both exports and source/archive evidence are accessible.",
      "Concept-to-delivery chain includes assessment/review and documented revisions.",
      "Each learner explains their practical contribution without claiming independent professional certification.",
    ],
    deliverable:
      "Original short-film capstone, two-format package and complete evidence review",
  },
  {
    id: "feature-pathway",
    task: 30,
    lessonId: "day-21",
    title: "Keep the feature pathway separate and audit honestly",
    teach:
      "The short capstone demonstrates a bounded pipeline; it is not a completed feature or proof of professional mastery. A feature pathway requires a sustained story, full development package, feasibility sequence, measured schedule/budget, production batches and long-form post/QA. Work in reviewed milestones with explicit missing artifacts and risks. Keep household self-assessment distinct from independent certification. At course level, audit all thirty major tasks against accessible teaching, differentiated practice, assessments, resources, persistent evidence and tests. A heading, page, draft button or assigned project is not proof that every acceptance criterion is fulfilled. Record known gaps such as unverified hosted sign-in, untested hardware, unavailable source terms or missing full-character demonstrations. Continue independent implementation rather than using one external blocker to excuse unrelated gaps.",
    example:
      "A learner finishes the courier short but has only a feature logline and an incomplete treatment. The short gate may be ready for household review while feature development remains open. The audit records those two states separately; it does not mark the feature pathway complete because the same characters appear in both.",
    adult:
      "Audit short and feature evidence separately, rank unresolved course/production gaps and plan the next bounded development milestone. Check actual versioned outputs and test results before declaring any gate accepted.",
    young:
      "Explain what you completed in the short and choose one safe next learning goal. Do not take on a feature deadline or a professional label from lesson completion.",
    shared:
      "Inspect two apparently complete gates and ask what evidence would change your assessment. Record disagreement and a concrete next test instead of forcing a pass.",
    question:
      "Does completing a short-film capstone prove that a feature film is developed and delivered?",
    answer:
      "No. The feature has separate story, feasibility, production and long-form delivery evidence requirements.",
    criteria: [
      "Short capstone and feature milestone evidence are tracked separately.",
      "Thirty-task audit distinguishes teaching, functionality, tests and remaining acceptance.",
      "Next milestone is evidence-based and realistic, with no unfinished completion claim.",
    ],
    deliverable:
      "Truthful30-task evidence audit and separate feature development pathway",
  },
];

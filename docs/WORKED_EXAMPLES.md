# Original worked examples

This increment supplies inspectable teaching media, not a polished professional short or proof of learner mastery. Open **Worked original visual, animation, audio and editable-source examples** in a supplemented lesson, or inspect `public/examples/`.

## Inspect and compare

- `first-light-horizontal.mp4`: 36 seconds, 12 FPS, 640×360. Six original procedural shots: waiting lamp, courier noticing, arrival of a seed, choice to place it, returning light, shared light. Pause every six seconds and identify the cause/effect chain. Rewrite one shot to improve clarity without captions.
- `first-light-vertical.mp4`: 360×640 re-layout rather than destructive centre crop. Compare action visibility and intentionally small picture area; redesign the composition before calling this a finished vertical deliverable.
- `storyboard.png`: six panels. Match each panel to the timed cut and identify information added by movement/sound.
- `acting-sheet.png`, `acting-keys.gif`: five contrasting facial keys on stable geometric construction. Held keys and slight motion, **not** advanced emotional transitions. Redraw a stronger body-led emotional change.
- `courier-walk.gif`: twelve-frame stylized geometric construction study, not a complete anatomical gait demonstration. Annotate contact/passing and propose a better weight shift.
- `foley-clean.wav`, `foley-clipped-bad.wav`: actual synthesized non-vocal A/B cue. Listen quietly; compare distortion and explain why playback volume cannot undo clipped samples.
- `scene-foley.wav`: complete 36-second cue track used with the animatic. No spoken voice, music or lip-sync is claimed.
- `first-light.vtt`: English descriptive study captions, not a dialogue transcript.
- `courier-layered.ora`: genuine two-layer OpenRaster archive with named background/courier layers and merged preview. Editable interchange, **not native `.kra`**. Krita GUI opening, layer editing and native save/reopen remain unverified. Native projects are supplied separately below.
- `manifest.json`: output sizes and SHA256 hashes for integrity checks.

## Reproduce

From the repository root, with Python 3 and sufficient disk space:

```sh
python3 -m venv .venv
.venv/bin/pip install -r scripts/examples/requirements.txt
.venv/bin/python scripts/examples/build_examples.py
```

The generator uses Pillow, NumPy and the executable distributed with imageio-ffmpeg. No downloaded artwork, music, voice or recognizable franchise character is used. All artwork and non-vocal sound are original procedural educational examples authored for this repository. Dependency/license obligations still apply to redistributed tools; this is not a grant over third-party software. Byte-for-byte outputs can vary with codec/platform versions; inspect generated results as well as hashes.

## Native projects and spoken lip-sync (follow-up)

- `first-light-bounce.blend`: original procedural scene with six keyed location/scale channels, labeled impact/apex timeline markers, materials, lights, camera and an embedded READ ME. Built with **Blender bpy 4.2.0**; the saved file was reopened by Blender, six channels and frame12 impact height asserted, then CPU Cycles rendered `blender-impact-preview.png`. `blender-acceptance.json` records this headless acceptance; this is not a desktop GUI/hardware claim. Edit the spacing of impacts12/31/46 and restore volume during squash. No external asset dependencies.
- `first-light-keys.kra`: genuine native Krita ZIP container with two tiled BGRA paint layers, named/locked background, original courier pixels, keys0/6/12 and a12FPS timeline. It is **not** the ORA renamed. Metadata/tile format reviewed against KDE/krita `dd38ea7195ac956f0a9f36bddf374fc999625eae`, `KisTileCompressor2` raw storage and native animation test metadata. The generator independently encodes raw tiles; no fixture pixels are copied. ZIP/XML/three-frame pixel round-trip PASS. **Krita application native read/save/reopen now verified in CI** (see acceptance section below). The sandbox AppImage retrieval was initially unavailable; a standard distro runtime in isolated CI resolved that testing blocker. `krita-acceptance.json` records local structural checks only; separate `krita-ci-acceptance.json` binds actual application proof to the file hash. Before production use, open a backup in Krita, inspect layers/timeline, add an in-between, save as a new KRA and reopen.
- `spoken-lipsync.mp4`:8.56 seconds,24FPS, two original geometric characters, actual spoken audio and changing mouth drawings. `spoken-dialogue.wav` isolates the speech; VTT supplies the exact transcript. `dialogue-cues.json` contains59 synthesizer phoneme events/rest cues and coarse viseme labels. Local **eSpeak NG**, via `espeakng-loader0.2.4`, uses English with two pitch settings: clearly synthetic robot speech, no real voice cloning, not expressive actor-quality performance. Stress markers are stripped for shape lookup. This is a timing example, not a claim automatic phoneme onsets perfectly model visible coarticulation. Pause on Pip/move/blue/Fine; compare MBP/FV closures and adjust timing by1–2frames. Preserve the supplied track as A for an A/B comparison.

### Reproduce follow-up assets

```sh
.venv/bin/pip install -r scripts/examples/requirements-native.txt
.venv/bin/python scripts/examples/build_krita.py
.venv/bin/python scripts/examples/build_dialogue.py
# With the standard Blender Linux runtime libraries installed:
.venv/bin/python scripts/examples/build_blender.py
.venv/bin/python scripts/examples/update_manifest.py
```

Blender initially failed on missing graphical libraries. This sandbox ultimately ran it with privately extracted standard X11/GL shared libraries from the Porteus repository, pinned commit `dbc43fc92aded9971ea2375cbed76050caa2aa37`, and the xkbcommon library supplied in the `opencv-python4.11.0.86` wheel. No runtime binaries are committed. These are sandbox-specific dependencies, not a recommendation to replace operating-system libraries. Prefer an official supported Blender installation for learner work. Python generators, pinned package requirements and media are committed; native library availability remains environment-specific. eSpeak NG/software licensing applies to redistributed tools; no software license is silently transferred to an actor or cloned voice.

## Remaining acceptance

Manual tablet interaction, nuanced acting, full character rigging, target-device/hardware validation and polished final delivery remain outside these compact examples. Blender native data reopen/render and actual spoken lip-sync are now implemented and tested, rather than deferred. These compact examples supplement, not replace, individual practical evidence and household review. None demonstrates a completed professional curriculum or feature.

## Native Krita application acceptance — supersedes the earlier runtime blocker

The sandbox AppImage download restriction was resolved for testing by adding a normal GitHub CI job with the distro Krita runtime under Xvfb, without sending any learner data or credentials to CI. [Run49502190567](https://github.com/oloyaisaac/animation-academy/actions/runs/49502190567) **PASS** at commit69a362b. Real Krita reads the authored KRA and writes a new native KRA; a separate fresh process reopens it and exports PNG. Assertions verify both named paint layers, animation keys0/6/12 and rendered pixels within tolerance3/255. This is native application/format read-write-reopen/render validation, not a claim of manual tablet use. The supplied project is editable native teaching material.

The first fidelity runs correctly failed: enabled onion skins exported green next-key ghosts into the image. Disabling onionskins (while keeping the layer visible in the timeline) fixed the real issue; no pixel assertion was relaxed. Strict native regression now passes. `krita-ci-acceptance.json` binds the successful test to the input KRA SHA256; unit tests reject a changed artifact with stale proof. The generator's separate structural report does not impersonate application acceptance. After regenerating the KRA, rerun CI and update the proof for the new hash. `scripts/examples/verify_krita.sh` can be run with an installed Krita/Xvfb/Pillow environment.

Remaining limits are manual hardware/device interaction, advanced acting/rigging and polished final production, not missing native project files or absent spoken lip-sync.

## Lantern Route full pilot/world package (local revision3, 2026-12-14)

`src/lib/worked-cases.ts` supplies three distinct original concepts, a complete twelve-scene pilot with a caused ending, scene-level structural analysis, an actual A/B exposition/ending revision, relationship subplot and explicit episode/feature scope boundaries. This is a complete authored development draft, not a filmed5–7minute pilot or independently approved screenplay. Runtime is an estimate pending timed read/boards. Existing36second First Light study remains separate.

The world case includes geography/culture/history/rules, three-location layout/perspective/light/continuity specifications, prop state ledger, reusable asset IDs and handoff defects. `public/examples/series/` contains a labelled SVG route map; three separate960×540 original procedural environment plates; foreground/midground/background PNGs and genuine layered OpenRaster interchange sources; actual24frame dock parallax; one/two/three-point coherent cube projection studies; SHA256 manifest. These are finite educational plates, not polished commissioned art, unrestricted3D environments or newly nativeKRA sources. Build with `.venv/bin/python scripts/examples/build_series.py` (Pillow and NumPy).

Cases are part of optional validated lesson supplements for days5/6/12, not a hosted-client fallback. Downloadable full text and learner-specific, versioned Draft case-analysis records integrate with My workspace. Empty evidence blocked; analysis does not submit/approve work or mark any lesson complete. Hostedv2 remains unchanged until deliberate trusted publication of migration008 and `supabase/seeds/curriculum-v3.sql`, followed by application deployment. v3SHA256:d29dcb84987411852638303e80e2532c47e1ff3917033f9bc6b7fa08897603cf. Export script deliberately uses immutablev2 input; review any intervening editorial changes before publication. The SQL refuses revisions other than the auditedv2 base and only adds workedCases; every existing teaching/study field remains untouched.

Validation:79/79unit/integration, typecheck, production build, two focused mobilebrowser testsPASS (full pilot visibility, empty/repeated/versioned save, reload, separate profiles unchanged, map/layer links/nooverflow, existing native/spoken examples playback). EmbeddedPostgres applies008/v3, reads through authenticated delivery, preserves existing editorial changes/studies/learnerfixtures, denies learner publication and replays idempotently. Full44browser suite not rerun for this increment. Initial database test incorrectly compared a deliberately revised earlier lesson against pristine authored JSON; corrected to assert new payload parity while preserving that actual editorial revision. Initial TS optional-field guard corrected before tests passed.

## Character/motion/feature implementation checkpoint — 2026-12-14

Added original Mira/Pip turnaround/expression/acting sheets and character bibles;20actual variantPNGfiles with technical identity ledger(no fabricated human approval);eight actual controlled imageA/Brepairs and frame18temporal-pop comparison;14actual36frame action studies;15second five-emotion animation;36second six-shot safe cartoon comedy/original synthetic sound;three original non-cloned voiceprofiles/WAVs; genuine two-bone weighted Blenderlamp/ribbon native project saved/reopened/rendered and evaluated1unit vertexdeformation. Native initial wrong-axis twist correctlyfailed displacementassertion; fixed bendaxis, unchangedassertionPASS. Added feature complete-treatment/32scene-outline/sample-script/budget/risk/milestone/brand package with explicit unwritten full screenplay/missing Neri/archive/feature-footage gaps; NOT a fullfeaturefilmclaim. Actual files/media/transcripts/downloads integrated through validated database lesson supplements and versioned per-learner case analyses; original50studies/30lessons/progress retained.

86/86unit/integration,typecheck,buildPASS. Fullbrowserregression started; resultpending atthischeckpoint. v3catalogSHA062073e8b5dd36c2018e81cd403987e073f674c5d350ca20eabba335682bb49d;15lessonrevisions appendworkedcases only. Hostedpublication/deploymentnext. Generatorsandmedia hashes included. No existinglearnerrecords altered. Do not close all30from proceduralassets/tests; final criterion-level reconciliation still required.

## Ten-role asset pack and actual visual review

`scripts/examples/build_asset_pack.py` runs AFTER character/series generators. It verifies the manual reviewed input hashes in `scripts/examples/identity-visual-review.json` before attaching20authored AI-assisted visual observations to the identity ledger. The twenty actual output images were inspected together; front/two-eye/strap/badge, narrower profile/one-eye, rear face/badge occlusion and onefin/tunic/boots checked. Decisions approve the written schematic course identity brief, not human art direction or learner competence. Regenerating changed art without new review fails the bound-hash check rather than silently reapproving it.

The actual ten-role ZIP contains portrait/fullbody/threeexpressions/threesampledposes/originalhatprop/originalworkshopplate. Manifest records actual sources/dimensions/hashes/workflow/QA. Existingpublishedv3lessonbytes remain immutable; a conditional media-renderer link exposes the newpack only when its published identity case is present. Final link/asset update88unitPASS,typecheck/buildPASS,threeaffectedbrowserPASS; full45browserPASSonprecedingf730875runtime. Allmedia are original course procedural work, not copied franchises, paid cloud outputs, polished production-film or human-review claims.

Runorder: `.venv/bin/python scripts/examples/build_series.py`, then `build_character_lab.py`, then `build_asset_pack.py`. Voiceprofiles: `build_voice_profiles.py` with the existing pinned dialogue environment. Rig: actualbpy4.2via `LD_LIBRARY_PATH=.cache/native/lib:.venv/lib/python3.11/site-packages/opencv_python.libs .venv/bin/python scripts/examples/build_rig.py` in this workspace's prepared environment; cachedLinuxlibraries are not bundledapplicationrequirementsorlearnercompatibilityproof. The script suppresses incidentalBlenderbackupcopies; keep only the intendednativeartifact/renders/report inGit.

## Final deployment checkpoint —2026-12-14

Finalruntimea5250372a862c27b73b679d3f5b486ec56060486,deploymentdpl_CVw17mw2fpR1qB7cZ8NxReFmFLaKREADY/PROMOTED,https://animation-academy-phi.vercel.app. Bothfinalassetpack/characterlabmanifestsexactSHAverifiedoverrealHTTP200; no pendingpublication/deploymentfortheimplementedv3package. Database15v3lessons/8cases/50studies/all30v1preserved.88unit/integration,typecheck/buildPASS;full45browserPASSbeforelinkonlydelta;threeaffectedbrowserPASSafterfinalrebuild.11additionalfreshsessionHTTPacceptancechecksandfixturecleanuprecordedinHOSTED_ACCEPTANCE. OfficialResolveStudio21.2.1hardwaresectionnowreadinfull/versionbounded;exact21.2.2unknown,Kdenlivefreefallbacksupported.

Current30rowauditdocs/PLAN30_CURRENT_ACCEPTANCE.md:26complete;23/27/28/30remainin_progressforrealpolishededit,production-readyfeatureartifactsandactualfeature-specificworkprint/umbrellaacceptance. No all30completionorprofessionalfilmmasteryclaim. Workcontinuesfromtheseopencriteria,notfromstalehosted/native/pilotblockers. PR5wasalreadymergedexternallyate6d2876; newfollowupPR6https://github.com/oloyaisaac/animation-academy/pull/6OPENfromsamefixedbranch. No merge/switchperformedinthisturn. Lateststatus/researchcommitsaftera525areonlydocs/PRD; runtimeunchanged.

## Actual finish/sequence implementation — 2026-12-14

Delivered original54second Three Places, One Question edit and84second actual Shared Signal S13–16 workprint, not the previous hat proxy;12feature shots/8short shots, separate original robot voice takes/stems/mix, captions, boards, real native Blender4.2picture edits save/reopen/source-resolution/frame-render, new Neri three-pose model/archive layered PNGs,32scene beginning-to-ending condensed Fountain narrative, handoff/QA/source ZIP and92file hashmanifest. Source scripts under scripts/examples/build_finish*.py/verify_finish.py/package_finish.py. Actual visual review found/repaired mirrored costume and opaque beam across face. Native build lacks Audaspace: ZERO sound strips claimed, external WAVs actually mixed by FFmpeg. Full54s/84s decode/framecounts/stem/caption/A-B checksPASS. Actual machine render71s is not artist labour.

Integrated project supplement into days23/24/27/28/30; ordinary nine linked Studio Draft import is idempotent per owner and does not award progress/reviews/approval. Immutable published DBv3lesson documents/learner data unchanged; original case gap notes are explicitly historical, not silently overwritten. Native picture/audio limitation and condensed screenplay status visible. Task28accepted at bounded worked-example execution scope;27total complete,23/27/30remainopen: professional short polish and feature-length production screenplay are NOT done.90unit/integrationPASS;typecheck/buildPASS; fullbrowser final result recorded next. Hosted finish deployment not yet verified at this checkpoint. PR6 was found MERGED externally; no merge/switch performed. Continue same fixed branch; followup PR needed.

## Finish v1 verified deployment and regression — 2026-12-14

Implementation commit `1ed714a952a35a9a9eed3ef6233bee0c803e3851` pushed on the same fixed branch. PR6 was already MERGED externally; follow-up PR7 OPEN: https://github.com/oloyaisaac/animation-academy/pull/7. Vercel `dpl_29s59kwfh7k2QPtaSSSuAHSoXeNW` explicitly **READY/PROMOTED**, exact1ed714a source, productionalias https://animation-academy-phi.vercel.app. Production `/examples/finish/native-editor-acceptance.json` retrieved successfully and matches both native timeline records including hashes/no-Audaspace boundary. This is not a new signed-in hosted persistence test or remote full-movie playback claim.

**90/90 unit/integration, typecheck, production build and FULL46/46 browser PASS**. Browser includes actual54second metadata/dimensions, mobile navigation, idempotent nine-linked-draft import, no adult/young completion/review awards, dark desktop/mobile and all prior regression coverage. Earlier attempt overlapped rebuilding `.next` under a running server; three later tests failed/timed out and run was interrupted. Restarted against finalized unchanged build and reran ENTIRE suite:46passed in5.7minutes, no application/test assertions loosened. Earlier first focused test also found a test-only wrong state.progress field; corrected assertion to real profiles.adult/young.completed/evidenceReviews, then fullPASS. Source package initially raced last native render causing hash test failure; repackaged AFTER render completion,90testsPASS with exact hashes. No hidden failed acceptance.

Actual media decode/native/repair reports under `public/examples/finish/`; manifestSHA256 `dbc71d0107ea3d0e89c5592f44e207396c688b1e564e61a5ddfcce367cf01cbb`, shortSHA `f71caea84e8aeba56dd5091d77b49b24435b5212713a34de6e03d4fef4e80eae`, workprintSHA `2cec86da241a4c5648753cf51484866593a910a86b85f12cf4c4330d5c266cc0`. No DB migration or existing learner mutation. Exactly30major tasks retained;27complete;23/27/30OPEN. Existing draft is condensed, NOT feature-length production screenplay. Short is actual edited example, NOT professionally polished acceptance. Full-film release HOLD. Next actual work: stronger short performance/polish and full screenplay read-through/expansion/revision/design turnaround, not another false all30audit closure.

## Final three deliverables implementation — 2026-12-14 (publication in progress)

Actual new fine-cut2 short54seconds/10shots/24fpsdrawings with intentional holds, directed arm/gaze/brow/settle, antialiased puppets, question/reaction edit, resolved return-answer/duty ending, designed portrait, separate48kHzstereo losslessFLAC stems and actual encoded master measured-16.18LUFS/-1.94dBTP. V1 remains immutable. Real independent source-ZIP extraction/native picture reopen/10cliprelink/frame97pixelcomparisonPASS. No Audaspace/nativeaudio/GUI claim.

Full original feature-development screenplay revision2:15241words/64scenes/48naturallytypeset12ptCourierpages, all action/dialogue/ending. Adds actual garden-tray stake/Pipcapacitypromises/Neriownrecordrigidityarcs, replaces duplicate/contradictory rehearsal beats. Authored67minute blocking budget is estimated, NOT measured screen runtime; actual local synthetic full-text read5819.136s/64scenes includes directions, NOT human read or proof of film length. New Neri4views/8expressions and real archiveORA. Authored production handoff accepted for representative development work; wholefilm performance/production/release lock remain actual future gates. Previous84sworkprint is explicitly draft1compressedadaptation, not silentlyv2footage.

Corrected lesson mapping: major tasks27/28/30 are NOT nonexistent day-27/day-28/day-30lessonIDs (those daynumbers belong to immutable foundationIDs). Final supplement uses actual day20/21/23/24software/feature/capstone lessons. Ten linked v2Studio drafts separate short/featureepisode records, keep originalv1imports/learnerwork, noapproval/progress. V4catalog appends finalcase tofourlessons only; basev3 SHA062073...bb49d unchanged. Trusted publisher rejects editorialdrift and learnerexecute, preserves everyotherfield/history/50studies. EmbeddedPostgres real publish/replay/conflict/unchangedhistory/progressPASS;93unit/typecheck/buildPASS; FULL46browser running against finalized build (do not rebuild under it). Production publication/deployment pending; don't claim final30closure before those checks. PR7foundMERGEDexternally; samefixedbranch, no switch/merge performed.

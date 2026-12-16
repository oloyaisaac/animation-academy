## Passwordless/public-entry increment — local verified; hosted Google/deployment OPEN

User authorized removal of app-specific password UX. Inspected auth/proxy/callback/server cookies, cloud ownership/RLS, PRD/requirements and live read-only auth metadata. Public `/` now renders existing browser-local Academy with device-only warning, not cloud state. `/app`, `/account` and private APIs retain authentication/RLS/readiness. Continue with Google uses real Supabase PKCE OAuth; signed-in Connect Google uses linkIdentity; existing-account-only magic links preserve recovery without a new password. Legacy auth URLs show the same passwordless entry. No identities/UUIDs migrated, no DB/RLS/config/environment changes, no dependencies, no deployment.

Hosted public Auth settings: Google disabled, email enabled. Baseline/post-test:1confirmedemailuser/1profile/2learners/0cloudprojects/0Studiorecords; learner progress fingerprint63d3733f60d540ba04cb93026bde894d unchanged. This is not live Google acceptance. Exact Google/Supabase settings, linking safeguards, public/private map and acceptance checklist: docs/PASSWORDLESS_AUTH.md. Do not retire existing recovery or manufacture replacement accounts; preserve original UUID and AI allowlist. Provider client secret belongs only in Supabase dashboard, never chat/source/client.

129unit/integration + typecheck + productionbuild PASS; full59browserPASS(5.8min), targeted16PASS. Real SDK PKCE/session/refresh/signout tests use MOCK transport; no real Google sign-in or email delivery. Lint attempted but no lint script exists; no lint pass claimed. First browser alert-selector and JWT-fixture failures corrected in tests, all rerun. AUTH-02 in_progress: owner Google provider configuration/manual-link/redirect/email validation, reviewed deployment and real session/ownership/two-account/cloudCAS acceptance remain OPEN. New increment supersedes older hosted-entry lock/password-UI guidance, not historical evidence.

## RELEASE LIVE — implementation complete; authenticated browser acceptance OPEN

Productionruntime99c3bdda4e44988f747c13d0a4560c75191262a1 verified exact-SHA READY/PROMOTED dpl_EoCAPiJKGTdAUY9C8Br8Zb8torUr with alias https://animation-academy-phi.vercel.app. FINAL122unit/integration/typecheck/build/FULL57browserPASS. Hosted014ledger20261215150903/guards enabled;2learners and fingerprint395df3ca17e3391a69fc6d1212e2a458 unchanged. Real postdeploy server-side HTTPS login200/anonymouscloud401/curriculum401PASS, not authenticated UI proof. All implementation/deployment blockers for requested draft hardening, coverage/lifecycle controls, study/revision-specific Brain identities and hosted migration are closed.

Only remaining requested acceptance: fresh authorized production browser save/reload/two-tab CAS conflict check. This sandbox cannot connect to production HTTPS directly; GitHub Actions secrets access denied403. No credentials or fixtures were created, no RLS weakened, no real user password requested. Exact next action: owner signs in normally and follows docs/PRODUCTION_DRAFT_ACCEPTANCE.md; report pass/fail steps without posting passwords/cookies/private backups. APIkeys are NOT needed. Optional AI remains disabled pending separate provider eligibility review and secure server setup.

Commits a8e958f (draft safety/source IDs),95a9141(revision provenance),99c3bdd(draft lifecycle manager); PR10OPENhttps://github.com/oloyaisaac/animation-academy/pull/10. Do not reapply014. This final checkpoint supersedes deployment-pending notes below.

## Draft lifecycle controls complete / hosted browser action remains — 2026-12-14

FULL56browser suite PASS on runtime95a9141. Final small addition: Settings exposes per-learner raw draft export/key count/individually confirmed discard to free bounded storage without deleting attempts, reviews, plans, records or approved assets. Account sign-out still completes when sessionStorage is blocked. Typecheck/buildPASS and final7affectedbrowserPASS (all5draft tests plus desktop/mobile every-view dark audits).122unit/integrationPASS unchanged by this small UI delta.

Runtime95a9141 verified productionREADY/PROMOTEDdpl_94zL1wijxzDKtYf6VWfVSswTyghX; final draft-manager runtime deploynext. Migration014 already applied/verified and must NOT be reapplied. Real server-side HTTPS smoke: production login200, anonymouscloud401/curriculum401; these are NOT authenticated browser acceptance. PR10OPENhttps://github.com/oloyaisaac/animation-academy/pull/10 (PR9 externally merged).

Only outstanding requested acceptance: fresh authenticated production browser cloud-save/reload/conflict proof. Exact safe owner checklist: docs/PRODUCTION_DRAFT_ACCEPTANCE.md. Sandbox direct production network unavailable; GitHub integration cannot access Actions secrets (403). No real password/session requested, no APIkeys needed, no fixtureaccounts created and AI remains disabled. Do not claim all requested acceptance complete without that signed-in observation.

## Hosted014 applied / final revision provenance — 2026-12-14

Hosted migration ledger20261215150903 advanced_day_drafts_and_brain_sources applied from immutablea8e958f28adf4014c0dc3f86c118a495b074b80c with SHA25688caa0cf6ccfbd0b0e750347c4439f2e7e1eafee3c83a9b724e5c8891a034e8d verification. Both learner guards enabledO; valid tree accepted/forbidden constructor key rejected. Existing2learner fingerprint395df3ca17e3391a69fc6d1212e2a458 unchanged. No new credentials/fixtureusers/AIactivation.

Final small runtime correction follows original revision target IDs back to their advanced study without rewriting history, so advanced correction work cannot leak into the parent's Brain eligibility/weakness/counters.122unit/integration,typecheck/buildPASS. FULL54browserPASS before final bounds/revision-provenance delta; FINAL11affectedbrowserPASS (includes all7draft/database tests plus scheduler/daily workflows). Production final-runtime deployment next; authenticated hosted browser acceptance still requires authorized network/session, not APIkeys.

# Real hosted acceptance — publication, storage and household reviews

These are **real HTTPS requests**, not mocked browser responses or embedded SQL. Target: `https://animation-academy-phi.vercel.app` and its configured Supabase project `wqzuukeolaayqljaskqb`. The connector recorded service timestamps on2026-12-15; the session's task/checkpoint date is2026-12-14.

## Isolation and method

Two random isolated fixture accounts, owner `9cd395b0-050a-4e16-9d50-ccca17bc149c` and outsider `4db14672-3d2e-4a9d-9b58-509386420221`, were provisioned through trusted SQL in `auth.users`/`auth.identities`, with random passwords and non-deliverable `example.invalid` email addresses. Only these synthetic identities were confirmed. **No email was sent, no real learner account modified, no global signup/confirmation/security setting changed, no admin API key created.** This tests real password sign-in, not self-service registration/email recovery.

A restricted non-exposed `academy_acceptance` schema held transient passwords and HttpOnly cookie values while the test ran; PUBLIC/anon/authenticated privileges were revoked. They were never returned by the query or put in repository files. PostgreSQL's already-installed restricted HTTP extension called the deployed app's normal `/api/auth`, `/api/cloud`, `/api/readiness`, `/api/files` and `/api/curriculum` routes with real Origin/Cookie headers. Each sign-in produced real Supabase sessions and app HttpOnly cookies. The HTTP client timeout was increased from5seconds to45seconds after the first multi-step test transaction timed out; that transaction rolled back its local helper/results. Real HTTP side effects were not falsely described as rolled back.

## Observed results (21/21 passed before final deployment)

| Check | Result |
|---|---|
| Owner password sign-in |200; HttpOnly cookies|
| Outsider password sign-in |200; HttpOnly cookies|
| Authenticated cloud bootstrap |200; two learner tracks|
| Authenticated published curriculum |200;30lessons,50studies|
| Hosted readiness |200; authenticated session, profiles, independent save/read, private upload/read, anonymous/public denial all passed|
| Real private multipart text upload |200|
| Same immutable upload retry |200|
| Different bytes at same upload ID |400 rejected|
| Owner download |200; exact original bytes|
| Other signed-in account download |400 denied|
| Public storage URL |400 denied|
| Submitted workspace evidence + current lesson-rubric review save |200; cloud revision3|
| Independent cloud review read-back |200; same record and review|
| Other account records/reviews |200; empty, no owner data|
| Rewrite existing review history |400; append-only enforcement|
| Add review for nonexistent/stale version99 |400; current evidence required|
| Save stale cloud revision |409 CONFLICT|
| Anonymous cloud read |401|
| Anonymous file read |401|
| Independent second owner session password sign-in |200|
| Second session evidence/review retrieval |200; exact saved state|

The review intentionally says **Needs improvement**, with all criteria false and observations explicitly labeled synthetic. No learner competency, release approval, examiner role or separate reviewer permission was granted. The app's reviewer workflow is an append-only **household review**, not a professional certification service. Second-session HTTP persistence is not a claim that a physical second device or hosted browser GUI was manually tested. Local production-build Playwright tests cover the actual reviewer UI separately.

## Cleanup and final-deployment verification

**Production deployed:** application commit `bb59663864511ba990941b6ae5ba8729bf0aa4ca`, Vercel `dpl_BxN8WuVWsFSgugQurbZnXwo3jihK`, READY/PROMOTED with `animation-academy-phi.vercel.app` assigned. Build succeeded, production dependency audit0 vulnerabilities; non-fatal npm cache-dir/install-script warnings were observed.

**10/10 post-deployment checks passed:** fresh real password sign-in; exact SHA256 of hosted asset manifest (`919d09f9a2a35b7f55037034a7cc0a74735556fcaacd1b6d01cd0a00a3cc9a91`); successful HEAD for native KRA/BLEND, spoken MP4/WAV; authenticated30lesson/50study curriculum; real cloud evidence/review save; independent second-session read-back; exact bytes of the previously stored private file. These are in addition to the21checks above, not a replacement for them. Local final76unit/integration and43Playwright tests/typecheck/build passed. A browser test caught expanded-media overflow; player widths and grid shrinking were fixed, and the full suite passed on rerun.

**Cleanup verified independently:** both fixture accounts/identities/sessions, public profiles/learners/Studio rows and private objects are gone (all counts0). The restricted credential/helper schema is absent. Temporary fixture-only delete policy absent. Normal household-review trigger enabled (`O`). No secrets or sessions were exported into the repository.

Important cleanup observations: the bucket intentionally has no normal DELETE policy. Its first Storage API DELETE returned200 with an empty deletion list; independent metadata verification caught that objects still existed. A temporary DELETE policy was therefore scoped to only the synthetic owner UUID and its two exact fixture paths (including the readiness probe), never to a real learner or general prefix. Storage API then confirmed two actual removals, and a separate query confirmed zero remaining objects. The policy was removed. A subsequent combined fixture/account-cleanup call and first read-back checks hit management-API502 gateway errors. Project health remained ACTIVE_HEALTHY. No blind mutation replay was made: after the query endpoint recovered, reads confirmed the transaction had not committed; cleanup was split into smaller inspected operations. Only fixture learner rows were removed in a short transaction with review-history trigger restored before commit. Profiles/Auth fixtures and transient schema were then removed. Final independent counts and trigger/policy metadata proved cleanup rather than inferring it from a successful request.

A trusted SQL comparison also verified `(current content - supplements) = revision1 content` for **all30lessons**. Live curriculum migration history: `20261215082213 publish_reviewed_supplement_bundle_v2`.

## Explicit limits

Manual Krita tablet/device interaction, email confirmation/recovery delivery, physical-device/browser hosted interaction, external examiner authorization and human educational review are not asserted by these HTTP results. No authenticated learner data was exported for testing.

## Final corrected-artifact deployment

The initial deployment above is superseded by **cc14d27ff2e1c5eddf3dbfd0ab0257c24bae7790**, Vercel **dpl_DepEDuZ5ec3Y4zJRRGCoxeaC9hEd READY/PROMOTED**, same public alias. Krita native runtime validation is no longer blocked: [actual application CI49502190567](https://github.com/oloyaisaac/animation-academy/actions/runs/49502190567) passes read/save/reopen, two-layer/three-key preservation and strict rendered pixel comparison. The supplied native artifact is corrected to omit onion-skin export ghosts. Final76unit/typecheck/build/FULL43browser tests pass.

After final promotion, real HTTPS checks confirmed hosted asset manifest SHA256 `361a384f8e5a982040412e3430fb03c61c50b7af6bae4a50c07428e848f7525b`, native acceptance proofHTTP200/true, native input hash `9b0c36f8d87a39c06c9340cbbfda52903ad516614ac7e79582d0fe061b3c1540`, and anonymouscloud401. No new fixture accounts were needed: API/cloud/review implementation is byte-unchanged from the31check accepted deployment; only native artifacts, worked-example wording, tests and evidence changed. Earlier fixturecleanup remains verified. All four requested follow-up areas are complete at this explicit scope; physical devices/human educational judgment are not fabricated.

## v3 publication and fresh-session foundation/case persistence —2026-12-14

Applied SHA-verified migration008/catalogv3 from immutablef730875805435c722c07d890b86cda3019ea1ab2through trusted Supabase migration. Migration firstfailed because http lives in existingcurriculum_transportschema, not extensions; transaction rolledback. Read actual function namespace, corrected schema, reran successfully. No security-filter bypass. v3SHA062073e8b5dd36c2018e81cd403987e073f674c5d350ca20eabba335682bb49d;15immutablev3lessonrevisions,8uniquecases,50studies,all30v1documents. Hashchecks inside transaction preserved baselinev1teaching/learners/Studio; publishedv2minusaddedworkedCases remains byte-equivalent asJSON. Ordinary learners cannot execute publisher. Productionf730875 Verceldpl_BAJF25pCeiT54gFpBpjE2SpV1aFfREADY/PROMOTED.

Eleven additional realHTTPchecksPASS: actual passwordlogin/HttpOnlycookie; authenticated30lessonv3caseGET; POSTcloudstate(preparation/glossarybookmarks/resourcebookmarks/workspacecaseanalysis); independent newpasswordlogin and GETconfirmallfourpersist; adult/youngisolation; adultnoautomaticcompletion; anonymouscurriculum401;productionmediaJSONmanifest200. Checknames/count record11(thelogin itself additionally asserted). An initialtestquery used nonexistentjsonb_object_lengthandrolledback; replaced it withcount(jsonb_object_keys())usingactualPostgresoperators. HTTPloginsare external sideeffects, so cleanupremoved allfixtureauthsessionsviauserdeletionratherthanassumingSQLrollbackremovedthem.

Restricted syntheticfixturefc05b66b-3277-42df-9aab-f408b85f969c only; no realaccount login/settings touched. RemovedfixtureStudio/learners/profile/identities/user and temporaryschema/functions/credentials. Independenttransaction resultfixtureusers0/learners0/Studio0,harnessabsent,reviewtriggerenabled. Onepreexistingotheraccount remains unchanged. No privatefiles uploaded in this experiment and no APIkeyscreated. Prior31storage/reviewer/authchecks remain separate evidence, not rerun claims. Finalassetpacklink/visualreviewupdate requires a laterapplicationdeployment; v3curriculumisalready published and immutable.

## Final deployment checkpoint —2026-12-14

Finalruntimea5250372a862c27b73b679d3f5b486ec56060486,deploymentdpl_CVw17mw2fpR1qB7cZ8NxReFmFLaKREADY/PROMOTED,https://animation-academy-phi.vercel.app. Bothfinalassetpack/characterlabmanifestsexactSHAverifiedoverrealHTTP200; no pendingpublication/deploymentfortheimplementedv3package. Database15v3lessons/8cases/50studies/all30v1preserved.88unit/integration,typecheck/buildPASS;full45browserPASSbeforelinkonlydelta;threeaffectedbrowserPASSafterfinalrebuild.11additionalfreshsessionHTTPacceptancechecksandfixturecleanuprecordedinHOSTED_ACCEPTANCE. OfficialResolveStudio21.2.1hardwaresectionnowreadinfull/versionbounded;exact21.2.2unknown,Kdenlivefreefallbacksupported.

Current30rowauditdocs/PLAN30_CURRENT_ACCEPTANCE.md:26complete;23/27/28/30remainin_progressforrealpolishededit,production-readyfeatureartifactsandactualfeature-specificworkprint/umbrellaacceptance. No all30completionorprofessionalfilmmasteryclaim. Workcontinuesfromtheseopencriteria,notfromstalehosted/native/pilotblockers. PR5wasalreadymergedexternallyate6d2876; newfollowupPR6https://github.com/oloyaisaac/animation-academy/pull/6OPENfromsamefixedbranch. No merge/switchperformedinthisturn. Lateststatus/researchcommitsaftera525areonlydocs/PRD; runtimeunchanged.

## Finish v1 verified deployment and regression — 2026-12-14

Implementation commit `1ed714a952a35a9a9eed3ef6233bee0c803e3851` pushed on the same fixed branch. PR6 was already MERGED externally; follow-up PR7 OPEN: https://github.com/oloyaisaac/animation-academy/pull/7. Vercel `dpl_29s59kwfh7k2QPtaSSSuAHSoXeNW` explicitly **READY/PROMOTED**, exact1ed714a source, productionalias https://animation-academy-phi.vercel.app. Production `/examples/finish/native-editor-acceptance.json` retrieved successfully and matches both native timeline records including hashes/no-Audaspace boundary. This is not a new signed-in hosted persistence test or remote full-movie playback claim.

**90/90 unit/integration, typecheck, production build and FULL46/46 browser PASS**. Browser includes actual54second metadata/dimensions, mobile navigation, idempotent nine-linked-draft import, no adult/young completion/review awards, dark desktop/mobile and all prior regression coverage. Earlier attempt overlapped rebuilding `.next` under a running server; three later tests failed/timed out and run was interrupted. Restarted against finalized unchanged build and reran ENTIRE suite:46passed in5.7minutes, no application/test assertions loosened. Earlier first focused test also found a test-only wrong state.progress field; corrected assertion to real profiles.adult/young.completed/evidenceReviews, then fullPASS. Source package initially raced last native render causing hash test failure; repackaged AFTER render completion,90testsPASS with exact hashes. No hidden failed acceptance.

Actual media decode/native/repair reports under `public/examples/finish/`; manifestSHA256 `dbc71d0107ea3d0e89c5592f44e207396c688b1e564e61a5ddfcce367cf01cbb`, shortSHA `f71caea84e8aeba56dd5091d77b49b24435b5212713a34de6e03d4fef4e80eae`, workprintSHA `2cec86da241a4c5648753cf51484866593a910a86b85f12cf4c4330d5c266cc0`. No DB migration or existing learner mutation. Exactly30major tasks retained;27complete;23/27/30OPEN. Existing draft is condensed, NOT feature-length production screenplay. Short is actual edited example, NOT professionally polished acceptance. Full-film release HOLD. Next actual work: stronger short performance/polish and full screenplay read-through/expansion/revision/design turnaround, not another false all30audit closure.

## Final acceptance —2026-12-14: all30course deliverables verified

**30/30complete at documented authored teaching/worked-example scope.** Remaining23/27/30nowclosed from actual fine-cut2/story/design/source/integration evidence, not tests alone. Full feature movie, confirmed screen runtime, independent human approval, financed production and learner competency are NOT claimed. Exactly30stable major tasks and original30lessonIDs/12stages/50studies/historicalprogress remain. Current30rowtable docs/PLAN30_CURRENT_ACCEPTANCE.md; prior27/30table archived docs/history/PLAN30_FINISH_V1_ACCEPTANCE.md. Full67minute screenplay timing is an estimate; actual5819.136second synthetic all-text read includes directions, not film runtime/human table-read approval. Authored development handoff is ready for representative boards/design/budget; whole-film production/release remain separate future gates.

Runtime/content commit5c2bc59d077fdd032c4e1cdbdbc61da9981119d0; Verceldpl_BNbB7MKHuqEFN6ruootkTAer3949explicitREADY/PROMOTED, https://animation-academy-phi.vercel.app. Real production manifestGET200/exactSHAeae6098a1565eddfdae38f7df9f632d42a5f261598355a08cd3d93597da5c20c; nativeevidenceGET200/10picture/0audio. ActualHEAD200/exactbytes:short3117411,portrait2427533,sourceZIP13050117,PDF98193. HEAD is not remote fullbinary/playback validation. Local actual fullAVdecode and framechecksPASS. Source native restore extracted independent ZIP/reopened/resolved10clips/renderedframe97/maxchanneldiff0PASS, not GUI/audio/nativefullfilmproof.

Hostedv4published from exact reviewed GitHub source/hash2173b96867208a12816cbac7c740c01cfe28f3c5761d1ca584ecaaacd991cf18. Four append-only revisionsday20/21/24=4,day23=3;30publishedlessons/30v1versions/50studies/finalcaseon4lessons. Replay0; publisherdeniedanon/authenticated; allhistoricalversionrows and profile/learner/StudiofingerprintscomparedwithintransactionUNCHANGED. No newfixture/account/key/privateuserdata mutation. Existing prior hostedauth/storage/reviewerchecksremainhistorical, NOTnewfreshsessionclaims.

**93/93unit/integration,typecheck,productionbuild,FULL46/46browserPASS(5.6min)**. Browser includes actual54smedia/PDF, tenlinkedv2draftidempotence/persistence, distinctshort/featureepisode relationships, no learnerapproval/progress, dark desktop/mobile and all oldregressions. Final closure onlychangesPRD/docs/ledgerassertion; no runtime change after5c2. SourceZIP losslessFLAC reduces newtrackedassetfolder27MB, not74MBrawWAV duplication.

Observed implementation failures fixed without hiding acceptance: FFmpegloudnessJSON had trailingprogress ->raw_decodecorrectlyparses; actualportraitdecodecaught25fps/1349frames ->explicit24fpssource/output and54s now1296frames; initialsyntheticreadsplitignoredB-suffix ->regexnowcoversall64scenes, actualreadtime5819.136s; embeddedDBtestcomparedunrelatedearlierday1editorialedit tobasecatalog ->assertionsnowexplicitlyverifyunchangedexistingedit/history, publisheralreadyrefuseddrift. No tests relaxed to call filmprofessional. NativeAudaspacelimitationremainsvisible; finalauthorqualitybrief distinguishes schematic syntheticperformance fromhumanacting. PR7alreadymergedexternally; samefixedbranch retained, followupPRcreationnext.

export const preparationChecked = "2026-12-14";
export type PreparationState = {
  checked: string[];
  notes: string;
  route: "paper" | "krita" | "blender";
};
export const preparationLessons = [
  {
    id: "files",
    title: "1. Find, name and reopen your files",
    teaching:
      "An application is the tool; a document is your saved work. Closing a window is not the same as saving it. A native project keeps editable layers or scenes; an exported image or movie is a delivery copy and may not preserve editing controls. File extensions help identify the format: .kra for a Krita project, .blend for a Blender project, .png for a still image. Do not rename an extension to pretend you converted a file.",
    steps: [
      "Create AnimationAcademy/Practice/Flipbook/ with subfolders source, references, exports and review. Use your file manager, not a command you do not understand.",
      "Save an original text note as flipbook_notes_v001.txt in review. Close the editor, find the file in the file manager and reopen it.",
      "Make a second version called flipbook_notes_v002.txt. Keep v001 so you can compare; avoid names such as final_final_really.",
    ],
    adult:
      "Write the folder path and explain which files would let another person resume editing.",
    young:
      "Create a labelled paper folder map, then practise opening one adult-approved local file. No account needed.",
    shared:
      "One person saves; the other finds and reopens the file using only its name and folder path.",
    evidence: "Folder map plus a note explaining native project versus export.",
    check:
      "I reopened a saved file from its actual folder, not only a recent-files shortcut.",
  },
  {
    id: "browser",
    title: "2. Use the browser and internet deliberately",
    teaching:
      "A browser opens websites; your file manager opens local folders. The address bar shows where you are. HTTPS encrypts the connection but does not prove a site is honest. Bookmark a verified official source instead of clicking a sponsored look-alike. Do not disable browser security, install a download manager or share passwords to get a tutorial. On limited data, plan downloads with an adult and reuse official offline manuals where offered.",
    steps: [
      "Locate the address bar, back button, downloads list and browser update information. Ask before changing a managed school or shared computer.",
      "Compare the exact official source address below with a search advertisement; do not download from a mirror you cannot verify.",
      "Open the Academy, save a harmless note, reload, then check it. A cached page is not proof the whole hosted Academy works offline.",
    ],
    adult:
      "Record your browser version and whether the device is managed. Plan a small download budget without assuming local internet prices.",
    young:
      "Ask the adult to open the official page. Practise back, bookmark and download-folder navigation without registering anywhere.",
    shared:
      "Explain what a browser tab, a downloaded installer and an installed application each do.",
    evidence:
      "Browser/navigation notes and an internet/download plan, with no account secrets.",
    check:
      "I can distinguish an official address from an advertisement and locate downloaded files.",
  },
  {
    id: "hardware",
    title: "3. Choose a workload your device can handle",
    teaching:
      "RAM is working memory; storage keeps files after power is off. A GPU helps draw and render images but its video memory is not the same as system RAM. Minimum requirements mean an application may run, not that complex scenes will be comfortable. Do not buy equipment to start: paper, pencil and a way to keep numbered drawings are enough for the first motion study. A phone photograph is optional, not proof of a finished animation.",
    steps: [
      "With an adult, read system settings for operating system, RAM and available storage. Write unknown rather than guessing GPU compatibility. Do not upload serial numbers.",
      "Choose paper first, Krita for small drawing tests if compatible, or Blender only after its full current requirements are checked.",
      "Test eight simple frames or a simple primitive scene. Save, reopen and note responsiveness. Reduce canvas, scene complexity or preview quality if needed; stop if the device overheats or repeatedly crashes.",
    ],
    adult:
      "Record a real small-test result and one bottleneck; separate an observed limit from a future equipment wish.",
    young:
      "Use eight numbered paper drawings or a small offline drawing test. No expensive tablet or GPU is required for this exercise.",
    shared:
      "Compare two workloads while keeping the drawing idea constant. Pick the simpler reliable route.",
    evidence:
      "Device/workload note with unknowns and an observed small-test result.",
    check:
      "I chose a route using a small saved/reopened test, not a promise based on hardware marketing.",
  },
  {
    id: "install",
    title: "4. Install safely—or continue on paper",
    teaching:
      "Only the adult or device administrator should approve installations. Get a stable installer from the official project, check operating-system compatibility, and follow the publisher’s instructions. Keep normal operating-system protections enabled. A store version can have a price even when an official desktop download is free. Avoid cracked software, untrusted extensions and nightly builds for beginner production.",
    steps: [
      "Check the dated source records below before selecting a desktop application. No installation is needed for the paper route.",
      "Adult: confirm disk space and permission, download the stable official package, then follow platform-specific instructions. Do not grant remote access to strangers.",
      "Launch, create a tiny original test, save a native file, close and reopen it. If installation fails, record the exact error without credentials and continue on paper rather than bypassing security.",
    ],
    adult:
      "Supervise installation and write down the version and source used; do not install on a work/school machine without approval.",
    young:
      "Design the test on paper while the adult handles installation. Open only an approved installed application.",
    shared:
      "Use a teach-back: show launch, save, reopen and exit without losing the original.",
    evidence: "Install/reopen result or documented paper-route choice.",
    check:
      "The adult approved the source and installation, or we deliberately chose the paper route.",
  },
  {
    id: "backup",
    title: "5. Prove you can restore, not just save",
    teaching:
      "A second filename on the same device is a version, not protection against device loss. Keep a working copy, another copy on a separate device or drive, and where safely available a separate-location copy. This is a resilience goal, not a required purchase. Sync can copy accidental deletion; test restoration. Academy metadata export is not a full media backup: original source, image, audio and video files must be retained separately.",
    steps: [
      "Save a tiny source file and an export, then copy them to a separate available location with adult permission. Never use private family material for the test.",
      "Close the app. Open the backup copy and confirm its contents. Keep the working original unchanged.",
      "In Academy Settings, export metadata; retain original attached media separately. Document where each copy lives and when you last tested it. If no second storage is available, record the limitation and retain paper originals.",
    ],
    adult:
      "Own the backup schedule and verify a restoration. Do not put private data into a public shared link.",
    young:
      "Number and protect paper originals; ask the adult to help restore a harmless test file.",
    shared:
      "One person hides the working copy’s location; the other finds the backup and explains how to restore it without overwriting newer work.",
    evidence:
      "A dated restore-test note, copy locations described without passwords, and known gaps.",
    check:
      "I successfully reopened a separate backup copy, or documented the missing backup and mitigation.",
  },
  {
    id: "accounts",
    title: "6. Keep AI accounts optional and age-safe",
    teaching:
      "No AI account is needed to learn frames, spacing, story, drawing or acting. “Free” can mean a limited trial, shared credits, a watermark, restricted exports or a plan without required commercial rights. Availability and billing can differ by country and change over time. Do not assume an adult account authorizes a child to use a service. Where allowed, an eligible adult may operate the service while the younger learner supplies an offline plan; check the actual provider terms first.",
    steps: [
      "Start with the offline route. Before any future AI tool, the adult must verify current age, guardian rules, country availability, privacy, price/renewal, credits, exports and output rights from official sources.",
      "Write the verification date and official links. If any required fact is unknown, mark the service Not cleared and use original drawings instead.",
      "Never enter a false date of birth, school/private documents, identity papers, another person’s voice or account password into a generator. Do not spend money merely to complete a lesson.",
    ],
    adult:
      "Prepare the eligibility checklist without registering or paying. Any later eligible generation remains adult-operated under the checked terms.",
    young:
      "Draw the intended image or motion plan on paper. Do not sign up for an unverified service or borrow the adult’s login.",
    shared:
      "Compare a handmade output with the proposed AI workflow: what decision would automation help, and what would it not solve?",
    evidence:
      "An offline plan plus a service-clearance checklist with every unknown explicitly Not cleared.",
    check:
      "No younger learner is directed to an unverified account; the offline route is ready.",
  },
  {
    id: "rights",
    title: "7. Work with original, safe material",
    teaching:
      "Owning software does not grant rights to someone else’s character, music, photographs or voice. The software’s GPL licence is not a licence to copy third-party assets. Use original examples for production; study famous animation to describe timing or staging rather than tracing its designs. Ask permission before recording a person and do not publish the younger learner’s face, location, school or personal contact details as practice evidence.",
    steps: [
      "Invent a dot, ball or simple original paper creature. Record who made each reference or asset and what permission allows its use.",
      "Keep study references separate from production-ready assets. Unknown licence means do not publish that asset.",
      "Agree on kind review language and safe filming. Cartoon action is fictional staging, never a real-world fighting or injury demonstration.",
    ],
    adult:
      "Review consent, permissions and privacy before uploading or sharing any material. A tool’s output licence alone does not clear all rights.",
    young:
      "Make an original character from simple shapes and avoid names, faces or private details from school.",
    shared:
      "Audit one practice folder: identify original work, references and anything that should not be shared.",
    evidence:
      "A simple asset/permission note and an original safe practice subject.",
    check:
      "Our practice uses original/cleared material and contains no private identifying details.",
  },
  {
    id: "routine",
    title: "8. Rehearse a realistic study session",
    teaching:
      "Two hours is a study budget, not a guarantee of professional mastery or feature-film readiness. Keep making, reviewing and revising visible. An interrupted session can continue another day. Save decisions as well as exports so you can explain how the work changed. Academy is for learning evidence; Studio is a connected production system, and an Experimental copy is not an approved production asset.",
    steps: [
      "Plan 10 minutes review, 15 learn, 20 observe, 15 study examples, 35 make, 10 reflect and 5 save: 120 minutes total. Take appropriate short breaks and reduce the plan when needed.",
      "Run a miniature session: make an eight-frame paper motion test, ask for one specific observation, revise one spacing choice, and retain both attempts.",
      "Save your preparation evidence in My workspace. Describe a remaining risk and the next lesson; do not mark animation competency from this checklist.",
    ],
    adult:
      "Plan director/creator turns and record an actual time constraint; choose a smaller deliverable rather than skipping review.",
    young:
      "Explain the change in three sentences or an annotated drawing. Ask for one kind, specific suggestion.",
    shared:
      "Trade roles, compare A/B versions and agree on the next small test. Each person keeps their own learning record.",
    evidence:
      "Two small attempts, feedback, a reflection and a saved next-session plan.",
    check: "We saved a small original A/B test and know what to practise next.",
  },
] as const;
export function preparationProgress(value?: PreparationState) {
  const known = new Set(preparationLessons.map((l) => l.id));
  return new Set(
    (value?.checked ?? []).filter((id) =>
      known.has(id as (typeof preparationLessons)[number]["id"]),
    ),
  ).size;
}
export function validatePreparation(value: unknown) {
  if (value === undefined) return;
  const p = value as PreparationState;
  if (
    !p ||
    !Array.isArray(p.checked) ||
    p.checked.length > preparationLessons.length ||
    p.checked.some((id) => !preparationLessons.some((l) => l.id === id)) ||
    new Set(p.checked).size !== p.checked.length ||
    typeof p.notes !== "string" ||
    p.notes.length > 12000 ||
    !["paper", "krita", "blender"].includes(p.route)
  )
    throw new Error("Invalid preparation record");
}

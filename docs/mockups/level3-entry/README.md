# Level 3 Landing Entry Mockups

Created July 29, 2026 to resolve the homepage density introduced by adding
Level 3 student registration and sign-in links to the classroom-code panel.

## Product context

Level 3 Open Water is a separate student journey from classroom assessments:

- Grades 9-12
- 40 questions in 40 minutes
- 75% passing threshold
- Scheduled testing windows
- One attempt per student per window
- Student account required

The classroom-code flow is educator-directed and does not require a student
account. The landing page should not present these as interchangeable actions
under an "or" divider.

## Concept A - Segmented mode

![Segmented student entry](concept-a-segmented-mode.png)

Use a full-width, clearly noticeable mode switch for `Classroom code` and
`Level 3 Open Water`. Only the selected mode's controls render, so the student
panel remains focused.

Best when Level 3 must remain a permanent, first-class route on the landing
page. The tradeoff is that one side of the switch is hidden until selected.

## Concept A2 - Compact persistent selector

![Compact selector with classroom code selected](concept-a2-compact-selector-classroom.png)

![Compact selector with Open Water selected](concept-a2-compact-selector-open-water.png)

This is an alternative refinement. A content-width, 38-40px segmented control
remains visible at the top of the student pane without becoming the pane's
main visual element:

- `Classroom code` shows only the educator-issued code form.
- `Open Water` shows student sign-in, account creation, study material, and
  the account-based testing-date/status route.
- A small amber dot can communicate new or currently relevant window state
  without claiming registration is open at all times.

This preserves permanent Level 3 access while keeping each selected state
focused. The control should use `role="tablist"` with two tabs and support
arrow-key selection.

## Concept B - Two explicit paths

![Two student pathways](concept-b-two-paths.png)

Keep both student journeys visible, but structure them as two named pathways:
classroom assessment first, scheduled Level 3 certification second. A single
divider and concise metadata replace the current "or" block and scattered
links.

Best for maximum discoverability. It remains the densest option and should
only be used if both flows must be visible without interaction.

## Concept C - Window status band

![Level 3 testing-window banner](concept-c-window-banner.png)

Move Level 3 into a slim status band below the main navigation. The original
classroom-code panel returns to its focused form, while the band appears only
when registration or testing is active.

This is visually clean, but it is no longer the recommended direction because
students must be able to sign in and check future exam dates even when no
registration or testing window is active.

When no window is active, hide the band or replace it with a quiet `Level 3`
navigation link to the study/status page. Do not show false `Registration open`
copy outside an active registration period.

## Interaction notes

- Amber remains a status and hover color, not a dominant page color.
- Pressed controls use a small transform.
- On mobile, place the status band below the header and above the student pane.
- Keep the banner compact: one status sentence, one metadata line, one action.
- The action should route signed-out students to registration and signed-in
  students to their Level 3 dashboard.
- Preserve the classroom-code form as the default student action.
- Keep the selector visible in both states; do not make Level 3 access
  conditional on an active testing window.

## July 30, 2026 implementation decision

The selected direction is the original Concept A, using the larger full-width
selector so both student journeys are immediately recognizable. It has been
implemented in `src/components/home/EntryGateway.tsx`:

- `Classroom code` is the default tab and renders only the educator-issued
  exam-code form.
- `Level 3 Open Water` remains available at all times and renders student
  sign-in and account-creation actions for checking scheduled testing dates,
  registration status, and previous results.
- The component uses an accessible tablist and maintains the existing amber
  hover and pressed-transform interaction language.

## Source context

- Vault planning page:
  `LakeSafe Initiative/Testing Material & Registration Idea/Planning File
  (LakeSafe Initiative Certification Idea).md`
- Vault Level 3 receipt:
  `raw/lakesafe/2026-07-10_lakesafe-level3-open-water-certification.md`
- Current component:
  `src/components/home/EntryGateway.tsx`

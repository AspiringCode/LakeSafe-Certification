# Production launch smoke test

**Date:** 2026-07-23
**URL tested:** https://lakesafe-certification.vercel.app (Vercel default URL;
`certify.lakesafeinitiative.org` not yet resolving pending the DNS request in
`docs/dns-request.md`)
**Method:** live browser automation (Playwright) against the deployed
production app and its production Neon database branch.

All test data (educator account, roster, sessions, attempts, certificate) was
deleted from the production database after the run. Final state confirmed:
0 users, 0 rosters — production launches with only its seeded content
(2 levels, 123 questions) and no test artifacts.

## Results

| # | Step | Result |
|---|------|--------|
| 1 | Homepage entry gateway renders (student/educator panes, no header sign-in button) | ✅ Pass |
| 2 | Register an educator account | ✅ Pass — landed on `/dashboard` |
| 3 | Create a roster with label-only members | ✅ Pass — "Smoke Test Student 1" label, no PII collected |
| 4 | Start a session for Level 1, obtain an access code | ✅ Pass — code issued, dashboard session-status table correct |
| 5 | Complete an exam via the entry-gateway code form | ✅ Pass |
| 6 | Answer questions of multiple types | ✅ Pass — encountered `mc`, `scenario`, `tf_justify`, and `ordering` (2 instances) in this randomized draw. Ordering's keyboard Move up/down controls work and reorder correctly. ⚠️ Pending/manual verification — live `signage` rendering was not performed in this run; it was not drawn in this particular randomized selection. Existing component-test coverage is retained as evidence, but does not replace live verification. |
| 7 | Submit and confirm results render | ✅ Pass — "Passed", 14/15, full per-topic breakdown (5 topics, correct counts) |
| 8 | On pass, download the certificate PDF | ✅ Pass — valid PDF (`%PDF-1.7` magic bytes), HTTP 200, `application/pdf`, 1803 bytes |
| 9 | Verify the certificate record by ID on `/verify` | ✅ Pass — exact required wording: "A certificate record exists for **Smoke Test Student 1**, LakeSafe Shoreline - Level 1, issued 2026-07-23. This confirms a record exists under the name entered at the exam; it does not verify the identity of any individual." |
| 10 | Refresh mid-exam and confirm the attempt resumes | ✅ Pass — new attempt, answered Q1, reloaded the page directly by URL: same question, answer still checked, "1/15 answered" persisted, timer continued correctly from elapsed time (not reset) |
| 11 | Invalid access code shows a clear inline error | ✅ Pass — "Invalid access code" |
| 12 | Already-used access code is rejected | ✅ Pass — "Code already used" (confirms atomic single-use redemption works in production) |
| 13 | Closed session rejects new starts | ✅ Pass — "This exam session is closed. Ask your educator for a new code." |
| 14 | Unknown certificate ID shows "not found" | ✅ Pass — "No certificate record found for that ID." |
| 15 | Google OAuth confirmed off | ✅ Pass — `/login` RSC payload shows `googleEnabled:false`, no "Continue with Google" button rendered |
| 16 | Core public pages reachable | ✅ Pass — `/`, `/resources`, `/verify` all HTTP 200 |

## Not independently re-verified this run

- **Full real-time timer auto-submit — pending/manual verification:** waiting
  out the actual 15-minute exam window to observe a live forced submission was
  not performed. This exact logic (`computeExpiry`, `isExpired`,
  `effectiveSubmitTime`, and the server-side auto-submit path in
  `submitAttempt`) is covered by the automated suite, which passed (29 files /
  75 tests) before this deploy.
- **Signage question type — pending/manual verification:** live rendering was
  not performed because it was not drawn in this attempt's randomized
  selection. Existing component-test coverage is retained as evidence.

## Minor findings (not blocking, folded into the whole-branch review)

- `/favicon.ico` returns 404 (console error on every page load). Cosmetic.
- The initial baseline test-run count was briefly inflated by
  `.worktrees/lakesafe-entry-gateway` duplicating the whole suite inside
  itself; the worktree has since been removed. No lasting effect, noted for
  the record.
- Quiet Google-account-linking-by-email behavior in `src/auth/config.ts`
  (verified Google sign-in matches an existing Credentials account by email
  with no additional check) — likely intentional, undocumented. Carried from
  the Task 1 review.

## Conclusion

**Launch gate: CONDITIONAL.** The deployed production build, backed by the
isolated Neon production branch, correctly executes the tested educator →
roster → session → student exam → certificate → verification flow and
correctly rejects every tested failure path. Final launch approval remains
conditional pending manual verification of live signage rendering and
real-time timer auto-submit. No blocking issues were found among the checks
performed.

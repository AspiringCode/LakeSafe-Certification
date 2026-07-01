# Security Findings

| Area | Severity | Status | Notes |
| --- | --- | --- | --- |
| Teacher ownership on roster/session reads | High | Fixed | Added shared authz guards and used them in session reads and mutations to prevent cross-teacher IDOR. |
| Access-code redemption race | High | Fixed | Added `redemptionDecision` and conditional `used = false -> true` claim before fresh attempt creation. |
| Registration validation | Medium | Fixed | Added explicit email/password/name validation and normalized duplicate-email response. |
| Login error messaging | Low | Verified | Login UI remains generic and does not distinguish unknown-email from wrong-password. |
| Correct answers in client payload | High | Fixed | Added `toClientQuestion` regression test to lock the mapper to non-secret fields only. |
| Session close/reopen enforcement | Medium | Fixed | Closed sessions reject fresh code redemption with a learner-facing error. |
| Secrets in repo | High | Verified | `.env.local` is not tracked; `.gitignore` keeps `.env*` out of git except `.env.example`. |
| HTTP security headers | Medium | Fixed | Added HSTS, `nosniff`, frame deny, referrer policy, and permissions policy in `next.config.ts`. |
| Dependency advisories | Medium | Accepted | `npm audit --omit=dev` reports two moderate advisories in Next's bundled PostCSS path. npm only offers `audit fix --force`, which would downgrade Next to `9.3.3`; deferred pending a non-breaking upstream Next patch. |

## Accessibility and Responsive Sweep

| Area | Status | Notes |
| --- | --- | --- |
| Form labels and errors | Fixed | Login, registration, exam-code entry, and roster creation use visible labels with inline error text. |
| Keyboard ordering question | Verified | Ordering keeps visible Up/Down buttons with item-specific `aria-label`s, so drag is not required. |
| Focus states | Fixed | Global `:focus-visible` ring and primitive-level focus styles are applied to controls. |
| Touch targets | Fixed | Primary buttons, code controls, and navigation links use minimum 40-44px heights; dense tables are horizontally scrollable on small screens. |
| Color contrast | Fixed | Dark brand surfaces use light text; pass/fail result banner avoids dark text on dark backgrounds. |
| Reduced motion | Verified | Global reduced-motion CSS disables transitions and animation for users who request it. |
| Responsive layout | Verified | Public, auth, dashboard, roster, session, exam, and result pages use responsive grids/overflow guards instead of fixed-width layouts. |

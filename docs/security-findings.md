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
| Dependency advisories | Medium | Blocked | `npm audit --omit=dev` hit sandboxed network/cache limits, and the escalated retry is currently blocked by the approval usage limit. Re-run when approvals reset. |

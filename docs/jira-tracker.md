# Portfolio Issue and Delivery Tracker

**Last reconciled:** 2026-12-09  
**Repository:** [JMG3000/JMG3000.github.io](https://github.com/JMG3000/JMG3000.github.io)  
**Production site:** [https://jmg3000.github.io/](https://jmg3000.github.io/)  
**GitHub Project:** [My portfolio — Project #2](https://github.com/users/JMG3000/projects/2)  
**Jira site:** [jakeinc.atlassian.net](https://jakeinc.atlassian.net)

This document contains a current dated reconciliation followed by the preserved November 19 snapshot. GitHub issues remain authoritative for open/closed state; Project #2 custom fields are not inferred. Legacy Jira PIMP IDs are historical crosswalks only.

## Live reconciliation — December 9, 2026

**Scope:** `JMG3000/JMG3000.github.io`, protected `dev` and `main`; GitHub issues/PRs, Actions and linked Jira mirrors. This is a dated evidence report, not an automated field synchronization.

| Item | Verified December status | Decision / next step |
| --- | --- | --- |
| [PR #37](https://github.com/JMG3000/JMG3000.github.io/pull/37) | **Merged to `dev`** on December 9 as `e81d12d11baa0c1b78c98a8cc296df955ea72294`; required CI passed. | Closed/merged; release not yet on `main`. |
| [PR #25](https://github.com/JMG3000/JMG3000.github.io/pull/25) | **Closed unmerged**, original November 13 tracker superseded by merged #37; its history is retained. | Closure completed after verifying the legacy crosswalk survives in the newer tracker. |
| [PR #38](https://github.com/JMG3000/JMG3000.github.io/pull/38) / [Issue #35](https://github.com/JMG3000/JMG3000.github.io/issues/35) | Contact Me redesign **merged into `dev`** as `d00faf33c42f58e4ab3834efd373e081f7c78b97` after passing required CI and the patched dependency baseline. | Browser/device UX verification and persistent analytics remain separately open in #35; the client-side event hook is not durable tracking. |
| [PR #39](https://github.com/JMG3000/JMG3000.github.io/pull/39) | **Draft release PR**, tracking the latest `dev` including #37, #38 and #41; #40 is being synchronized separately. | Final merge is not authorized while draft; review the final combined diff and verify main-targeted CI before deployment. |
| [Issue #14](https://github.com/JMG3000/JMG3000.github.io/issues/14) | Layout navigation/footer regression coverage merged in PR #37. | Owner reviews remaining acceptance criteria and closure. |
| [Issues #8–17](https://github.com/JMG3000/JMG3000.github.io/issues) | Completed issues #8, #9, #11, #12, #16 and #17 **closed with two-pass evidence**; #10, #13, #14 and #15 remain open for incomplete acceptance checks. | Only deterministically complete tickets were closed; remaining unresolved items are preserved. |
| [Issues #27](https://github.com/JMG3000/JMG3000.github.io/issues/27) and [#29](https://github.com/JMG3000/JMG3000.github.io/issues/29) | Research implementation #27 closed after verification of the index and all five public document URLs; CI/CD #29 remains open because tracking custom-field work is not verified. | #27 closed as completed, #29 remains open for unresolved scope/field evidence. |
| [Issue #36](https://github.com/JMG3000/JMG3000.github.io/issues/36) | Critical `cross-spawn@7.0.6` transitive advisory resolved in `dev` via merged PR #41 (patched `7.1.2`); current CI reported seven moderate advisories, SonarCloud passed recent checks, CircleCI remains non-required/misconfigured. | Triage seven moderate advisories without broad upgrade; decide CircleCI disposition; verify Project #2 custom fields. |
| [JMGDEV-11](https://jakeinc.atlassian.net/browse/JMGDEV-11) / [JMGDEV-12](https://jakeinc.atlassian.net/browse/JMGDEV-12) | Jira mirrors of GitHub #27 / #29; December release facts tracked in GitHub and prior Jira notes. | Keep distinct from deferred #35/#36 and do not infer Done from a PR merge. |

**Counts from GitHub after acceptance reconciliation on December 9:** 22 issues (10 open, 12 closed; PRs excluded); production `main` is still `883e5e5dc461e710658f13fa9ec24be492a6c93e`. The live GitHub Issues and Project views govern status changes.

**Website:** Owner confirmed `/research` renders; fresh HTTP/content checks also verified Home, Portfolio, Research index, and five document routes. Interactive mobile/device/accessibility audits remain unverified. Public UX observations and the Contact Me specification are maintained in [the follow-up backlog](website-follow-up-backlog.md).

**Workflow:** Every implementation uses a feature/docs branch and protected PR into `dev`, with deterministic diff and required CI validation; escalate only unresolved blockers. Production is staged through a separate reviewed `dev` → `main` PR. Do not merge draft release #39 or claim the new Contact Me feature is published until production deployment succeeds.

---



## Historical snapshot — 2026-11-19

- **22 GitHub issues total:** 17 open, 5 closed (pull requests excluded).
- **Open pull requests:** PR #25 at the time of review.
- **Project #2:** issue membership was previously confirmed by the owner. Current Status/Priority field values remain unverified and are tracked in [Issue #36](https://github.com/JMG3000/JMG3000.github.io/issues/36).
- **Production:** `main` is deployed. [Actions run #44060986767](https://github.com/JMG3000/JMG3000.github.io/actions/runs/44060986767) completed validation and GitHub Pages deployment successfully.
- **Research:** the owner confirmed that [`/research`](https://jmg3000.github.io/research) renders. Individual detail routes have not each been separately confirmed.
- **Issue closure:** no open issue was closed during this review. Closure decisions remain with the owner.

## Historical November GitHub issue assessments

| Issue | Current assessment | Next disposition |
|---|---|---|
| [#36](https://github.com/JMG3000/JMG3000.github.io/issues/36) | Deferred platform maintenance and Project #2 field verification. | Triage later; no release blocker. |
| [#35](https://github.com/JMG3000/JMG3000.github.io/issues/35) | Deferred website UX/UI and Contact Me behavior requirements. | Design and implement in a later approved pass. |
| [#29](https://github.com/JMG3000/JMG3000.github.io/issues/29) | CI/CD and production release completed; residual maintenance moved to #36. | Owner review/closure. |
| [#27](https://github.com/JMG3000/JMG3000.github.io/issues/27) | Research Pages implemented and released; owner confirms index loads. | Owner review/closure. |
| [#24](https://github.com/JMG3000/JMG3000.github.io/issues/24) | Agent-instruction proposal remains deferred and unimplemented. | Retain for later approval. |
| [#17](https://github.com/JMG3000/JMG3000.github.io/issues/17) | README source-of-truth objective appears implemented. | Owner closure review. |
| [#16](https://github.com/JMG3000/JMG3000.github.io/issues/16) | Active app versus preserved legacy structure is documented. | Owner closure review. |
| [#15](https://github.com/JMG3000/JMG3000.github.io/issues/15) | Global CSS does not appear to conflict with Chakra's global typography/color strategy. | Owner closure review. |
| [#14](https://github.com/JMG3000/JMG3000.github.io/issues/14) | Home, Portfolio, and Research tests exist; shared layout coverage is being added. | Review cleanup PR CI. |
| [#13](https://github.com/JMG3000/JMG3000.github.io/issues/13) | Production CI passed; full manual route/device review remains. | Owner/browser verification. |
| [#12](https://github.com/JMG3000/JMG3000.github.io/issues/12) | Tutorials navigation target is absent from the current navigation. | Owner closure review. |
| [#11](https://github.com/JMG3000/JMG3000.github.io/issues/11) | Blog reader supports both `.md` and `.markdown`. | Owner closure review. |
| [#10](https://github.com/JMG3000/JMG3000.github.io/issues/10) | Internal links use NextLink; external social links use safe new-tab attributes. | Review cleanup PR CI. |
| [#9](https://github.com/JMG3000/JMG3000.github.io/issues/9) | Reported stray JSX text is absent from current shared layout. | Owner closure review. |
| [#8](https://github.com/JMG3000/JMG3000.github.io/issues/8) | Portfolio contains site-specific content and tests reject starter-template artifacts. | Owner closure review. |
| [#3](https://github.com/JMG3000/JMG3000.github.io/issues/3) | Project #2 exists; requested Status/Priority values remain unverified. | Owner verifies fields; see #36. |
| [#1](https://github.com/JMG3000/JMG3000.github.io/issues/1) | Original roadmap/project-board placeholder may be superseded by current setup. | Owner decides whether to close or re-scope. |

Closed GitHub issues at this snapshot: #2, #4, #5, #6, and #7.

## Historical November pull request status

| PR | State | Assessment |
|---|---|---|
| [#25](https://github.com/JMG3000/JMG3000.github.io/pull/25) | Open | Documentation-only; changes `docs/jira-tracker.md`; head was 65 commits behind `dev` at review. Do not merge as-is. The current cleanup PR refreshes this tracking record from the production baseline. Owner review required before closing or merging either PR. |
| [#26](https://github.com/JMG3000/JMG3000.github.io/pull/26) | Merged | Research source package integrated into `dev`. |
| [#28](https://github.com/JMG3000/JMG3000.github.io/pull/28) | Merged | Static Research routes integrated into `dev`. |
| [#30](https://github.com/JMG3000/JMG3000.github.io/pull/30) | Merged | CI contract tests and delivery documentation integrated into `dev`. |
| [#34](https://github.com/JMG3000/JMG3000.github.io/pull/34) | Merged | Owner-authorized `dev` to `main` release; production deployment succeeded. |

## Historical November Jira tracking

| Jira issue | Current Jira status | GitHub relationship | Assessment |
|---|---|---|---|
| [JMGDEV-11](https://jakeinc.atlassian.net/browse/JMGDEV-11) | In Progress | [GitHub #27](https://github.com/JMG3000/JMG3000.github.io/issues/27) | Research Pages delivered; owner closure review pending. |
| [JMGDEV-12](https://jakeinc.atlassian.net/browse/JMGDEV-12) | In Progress | [GitHub #29](https://github.com/JMG3000/JMG3000.github.io/issues/29) and [#36](https://github.com/JMG3000/JMG3000.github.io/issues/36) | Production CI/CD delivered; deferred maintenance separated into #36. |

### Legacy Jira PIMP crosswalk

These identifiers and priorities are retained as historical references from the former `jmg-github-revamp.atlassian.net` tracker. They are not current Jira status or priority assertions.

| GitHub issue | Historical Jira key | Historical priority |
|---|---|---|
| #17 | PIMP-11 | Medium |
| #16 | PIMP-13 | Medium |
| #15 | PIMP-10 | Medium |
| #14 | PIMP-12 | Low |
| #13 | PIMP-9 | Low |
| #12 | PIMP-7 | Highest |
| #11 | PIMP-8 | Highest |
| #10 | PIMP-6 | High |
| #9 | PIMP-4 | High |
| #8 | PIMP-5 | High |

## Related planning records

- [Website follow-up backlog](website-follow-up-backlog.md) — deferred Contact Me behavior, UI/UX review candidates, future enhancements, and maintenance.
- [Issue #35 — Website UX/UI backlog](https://github.com/JMG3000/JMG3000.github.io/issues/35).
- [Issue #36 — Deferred platform maintenance](https://github.com/JMG3000/JMG3000.github.io/issues/36).

## Tracking rules

- Issue open/closed state, PR merge state, Project #2 fields, and deployment are separate facts; do not infer one from another.
- Do not mark issues closed merely because code appears present. The owner reviews the evidence and decides closure.
- Keep the old PIMP identifiers as historical crosswalk only.
- Update this dated snapshot when the owner approves a material tracking change.

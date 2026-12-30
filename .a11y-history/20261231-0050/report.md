# Web Accessibility Audit

An audit of web content, run on 2026-12-30. Read the executive summary for the verdict, the priorities section for what to do first, and the findings tables for detail.

## Metadata

What was audited, with what, and under which settings.

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Scope | 2 items |
| Skills run | aria-specialist, contrast-master, keyboard-navigator |
| Tooling | node v24.16.0, a11y-mcp-server 7.1.0 |
| Scan configuration | defaults, no config file found |
| Checks counted | 17 |

Audited:

- `src/app/globals.css`
- `src/components/Hero.tsx`

## Executive summary

Pass. No critical or serious findings.

The headline numbers for this run.

| Measure | Value |
|---|---|
| Score | 100 out of 100 |
| Grade | A |
| Findings | 0 |
| Blocking (critical plus serious) | 0 |
| Verdict | Pass |

## Severity breakdown

Counts by severity, highest impact first.

| Severity | Count | What it means |
|---|---:|---|
| critical | 0 | Blocks a person from completing the task |
| serious | 0 | Major barrier with a difficult workaround |
| moderate | 0 | Real friction, workaround exists |
| minor | 0 | Noticeable but rarely blocking |

## Findings

No findings. Every check listed under "What passed" ran and came back clean.

## Remediation priorities

Nothing to remediate.

## Delta tracking

Movement since the previous report.

| Change | Count |
|---|---:|
| Fixed | 0 |
| New | 0 |
| Persistent | 0 |
| Regressed | 0 |

Score moved from 100 to 100.

## What passed

17 checks ran and found nothing.

- After the dialog exits, focus moves to the Hero heading.
- All four feature cards and the primary Enter action are native buttons with distinct accessible names.
- Feature cards use a stronger charcoal border and the amber number badge uses dark text for adequate contrast.
- Portrait captions now sit on an opaque charcoal plate with light text, so the cream transition gradient cannot reduce caption contrast.
- Production browser check: activating Enter Portfolio removes the gate and moves focus to the Hero heading.
- Production browser check: reduced motion bypasses the gate without forcing focus onto the Hero heading.
- Production browser check: the portrait border changes from rgba(164,87,61,.78) at day to rgba(96,165,250,.96) at night.
- Production browser check: the time slider remains keyboard operable at both 0 and 100 percent.
- Reduced-motion preferences disable the floating-card loop and the gate transition.
- Short-viewport check: floating cards are hidden when the viewport is too short to keep them clear of the title and entry action.
- Short-viewport production screenshot: the cover title and enter action remain unobstructed when decorative cards are hidden.
- The day-mode portrait frame uses a visible terracotta border and warm shadow; the night-mode rim transitions to cyan.
- The intro dialog is named by its visible heading and exposes modal semantics.
- The intro gate focuses the Enter Portfolio action, wraps keyboard focus within its controls, and supports Escape.
- The intro title, entry action, labels, and text remain legible on the opaque cream cover.
- The page background remains inert through the gate exit; after exit the Hero heading receives focus.
- The page background, including navigation and other sections, remains inert while the gate is present and exiting.

## Needs a human

Items a skill could not decide, or could not check automatically.

- **keyboard-navigator**: The keyboard specialist's focus-transfer finding was fixed by moving focus in an effect after the Hero inert state clears.
- **keyboard-navigator**: The automated accessibility Playwright scan could not run because its isolated Playwright installation is unavailable; targeted checks were performed in the integrated browser.
- **contrast-master**: The contrast specialist's badge, card-boundary, and caption findings were corrected after review.
- **contrast-master**: Contrast was reviewed from source values and the rendered production page; no full-page automated contrast scan was performed.
- **aria-specialist**: The ARIA specialist's modal-background and exit-focus findings were addressed and checked in the production browser.
- **aria-specialist**: This is a targeted component review, not a complete accessibility audit of the portfolio.

## Next steps

1. Keep the current checks in continuous integration so this does not regress.
2. Re-audit when the interface changes materially, or quarterly.
3. Confirm the automated result with a manual screen reader and keyboard pass.

Automated checks find a minority of accessibility barriers. A passing score is a floor, not a guarantee.

## Findings data

The merged findings, embedded so the next run can compute a delta without parsing this document.

```json a11y-findings
{
  "skills": [
    "aria-specialist",
    "contrast-master",
    "keyboard-navigator"
  ],
  "scope": [
    "src/app/globals.css",
    "src/components/Hero.tsx"
  ],
  "findings": [],
  "passed": [
    "After the dialog exits, focus moves to the Hero heading.",
    "All four feature cards and the primary Enter action are native buttons with distinct accessible names.",
    "Feature cards use a stronger charcoal border and the amber number badge uses dark text for adequate contrast.",
    "Portrait captions now sit on an opaque charcoal plate with light text, so the cream transition gradient cannot reduce caption contrast.",
    "Production browser check: activating Enter Portfolio removes the gate and moves focus to the Hero heading.",
    "Production browser check: reduced motion bypasses the gate without forcing focus onto the Hero heading.",
    "Production browser check: the portrait border changes from rgba(164,87,61,.78) at day to rgba(96,165,250,.96) at night.",
    "Production browser check: the time slider remains keyboard operable at both 0 and 100 percent.",
    "Reduced-motion preferences disable the floating-card loop and the gate transition.",
    "Short-viewport check: floating cards are hidden when the viewport is too short to keep them clear of the title and entry action.",
    "Short-viewport production screenshot: the cover title and enter action remain unobstructed when decorative cards are hidden.",
    "The day-mode portrait frame uses a visible terracotta border and warm shadow; the night-mode rim transitions to cyan.",
    "The intro dialog is named by its visible heading and exposes modal semantics.",
    "The intro gate focuses the Enter Portfolio action, wraps keyboard focus within its controls, and supports Escape.",
    "The intro title, entry action, labels, and text remain legible on the opaque cream cover.",
    "The page background remains inert through the gate exit; after exit the Hero heading receives focus.",
    "The page background, including navigation and other sections, remains inert while the gate is present and exiting."
  ],
  "notes": [
    {
      "skill": "keyboard-navigator",
      "note": "The keyboard specialist's focus-transfer finding was fixed by moving focus in an effect after the Hero inert state clears."
    },
    {
      "skill": "keyboard-navigator",
      "note": "The automated accessibility Playwright scan could not run because its isolated Playwright installation is unavailable; targeted checks were performed in the integrated browser."
    },
    {
      "skill": "contrast-master",
      "note": "The contrast specialist's badge, card-boundary, and caption findings were corrected after review."
    },
    {
      "skill": "contrast-master",
      "note": "Contrast was reviewed from source values and the rendered production page; no full-page automated contrast scan was performed."
    },
    {
      "skill": "aria-specialist",
      "note": "The ARIA specialist's modal-background and exit-focus findings were addressed and checked in the production browser."
    },
    {
      "skill": "aria-specialist",
      "note": "This is a targeted component review, not a complete accessibility audit of the portfolio."
    }
  ],
  "counts": {
    "critical": 0,
    "serious": 0,
    "moderate": 0,
    "minor": 0
  },
  "components": [],
  "score": 100,
  "grade": "A",
  "penalty": 0,
  "checks": 17,
  "generated": "2026-12-30",
  "template": "web"
}
```

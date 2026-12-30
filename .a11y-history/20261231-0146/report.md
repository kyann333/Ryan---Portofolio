# Web Accessibility Audit

An audit of web content, run on 2026-12-30. Read the executive summary for the verdict, the priorities section for what to do first, and the findings tables for detail.

## Metadata

What was audited, with what, and under which settings.

| Field | Value |
|---|---|
| Date | 2026-12-30 |
| Scope | 3 items |
| Skills run | alt-text-headings, aria-specialist, contrast-master, keyboard-navigator, modal-specialist |
| Tooling | node v24.16.0, a11y-mcp-server 7.1.0 |
| Scan configuration | defaults, no config file found |
| Checks counted | 23 |

Audited:

- `src/app/globals.css`
- `src/components/Experience.tsx`
- `src/components/Hero.tsx`

## Executive summary

Pass. No critical or serious findings.

The headline numbers for this run.

| Measure | Value |
|---|---|
| Score | 99 out of 100 |
| Grade | A |
| Findings | 1 |
| Blocking (critical plus serious) | 0 |
| Verdict | Pass |

## Severity breakdown

Counts by severity, highest impact first.

| Severity | Count | What it means |
|---|---:|---|
| critical | 0 | Blocks a person from completing the task |
| serious | 0 | Major barrier with a difficult workaround |
| moderate | 0 | Real friction, workaround exists |
| minor | 1 | Noticeable but rarely blocking |

## Findings

1 findings, ordered by severity then by rule.

### Minor (1)

Each row names the rule, the criterion it fails, where it is, and what to change.

| Rule | WCAG | Location | Problem | Fix |
|---|---|---|---|---|
| `MODAL-001` | n/a | src/components/Hero.tsx:241 | The intro uses a custom role-based dialog rather than the native dialog element. | Consider migrating to a native dialog during a future modal refactor; retain the tested focus cycle, background inerting, Escape behavior, exit animation, and post-exit focus transfer. |

## Remediation priorities

The remaining 1 moderate and minor findings can follow in normal work.

## Delta tracking

Movement since the previous report.

| Change | Count |
|---|---:|
| Fixed | 0 |
| New | 1 |
| Persistent | 0 |
| Regressed | 0 |

Score moved from 100 to 99.

## What passed

22 checks ran and found nothing.

- A localized role=status message announces the number of experiences after filtering.
- Both responsive timeline SVGs are hidden from assistive technology.
- Desktop and mobile SVG timeline paths remain decorative and hidden from the accessibility tree.
- Entry transfers focus to the Hero heading after the masked zoom and cover exit.
- Experience filters expose their selected state through aria-pressed.
- Inactive experience filters and card metadata use full-opacity espresso or charcoal text.
- Reduced-motion preferences skip the intro and disable the floating-card and node-pulse animations.
- The SVG letter-mask animation completes before the dialog unmounts.
- The background Hero remains inert and aria-hidden until the gate exits.
- The desktop and mobile timeline paths are decorative and do not enter the focus order.
- The dialog has an accessible name, keyboard focus is contained, the background is inert, and focus transfers to the Hero heading after exit.
- The dock is hidden outside the Hero viewport and remains present while the slider itself has focus.
- The intro cover uses an opaque cream mask stage with charcoal text and a high-contrast charcoal entry button.
- The intro dialog has an accessible name and modal semantics; its SVG text mask is hidden from assistive technology while a real heading names the dialog.
- The intro entry action is keyboard-operable and receives initial focus.
- The intro mask SVG is decorative and the dialog keeps a semantic PORTFOLIO heading.
- The live Hero retains its H1, followed by the Experience H2 and experience-card H3 headings.
- The time-of-day dock uses an opaque cream surface, charcoal labels and icons, and a terracotta slider indicator.
- The time-of-day range remains a native keyboard-operable slider with a 0–100 range.
- Timeline category filters are native buttons with visible focus styling and 44-pixel minimum height.
- Timeline nodes and the active path use the terracotta accent against cream surfaces.
- Twilight Hero text uses off-white foregrounds on a darkened terracotta-to-espresso range.

## Needs a human

Items a skill could not decide, or could not check automatically.

- **aria-specialist**: Clicking the cover surface to enter is intentional per the requested interaction; the explicit Enter Portfolio button remains available to keyboard and assistive-technology users.
- **contrast-master**: Source colors were reviewed after the changes; no full-page automated contrast scan was run.
- **keyboard-navigator**: Browser verification confirmed entry, heading focus transfer, and that the fixed dock is absent at the Experience section. A full manual keyboard and screen-reader session was not run.
- **modal-specialist**: The recommendation to prefer native dialog is a non-blocking implementation preference; a dedicated screen-reader test was not performed.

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
    "alt-text-headings",
    "aria-specialist",
    "contrast-master",
    "keyboard-navigator",
    "modal-specialist"
  ],
  "scope": [
    "src/app/globals.css",
    "src/components/Experience.tsx",
    "src/components/Hero.tsx"
  ],
  "findings": [
    {
      "rule": "MODAL-001",
      "wcag": "n/a",
      "severity": "minor",
      "confidence": "medium",
      "location": "src/components/Hero.tsx:241",
      "summary": "The intro uses a custom role-based dialog rather than the native dialog element.",
      "fix": "Consider migrating to a native dialog during a future modal refactor; retain the tested focus cycle, background inerting, Escape behavior, exit animation, and post-exit focus transfer.",
      "evidence": "The current motion.div declares role=dialog and aria-modal=true and maintains modality with explicit focus and inert logic.",
      "foundBy": [
        "modal-specialist"
      ]
    }
  ],
  "passed": [
    "A localized role=status message announces the number of experiences after filtering.",
    "Both responsive timeline SVGs are hidden from assistive technology.",
    "Desktop and mobile SVG timeline paths remain decorative and hidden from the accessibility tree.",
    "Entry transfers focus to the Hero heading after the masked zoom and cover exit.",
    "Experience filters expose their selected state through aria-pressed.",
    "Inactive experience filters and card metadata use full-opacity espresso or charcoal text.",
    "Reduced-motion preferences skip the intro and disable the floating-card and node-pulse animations.",
    "The SVG letter-mask animation completes before the dialog unmounts.",
    "The background Hero remains inert and aria-hidden until the gate exits.",
    "The desktop and mobile timeline paths are decorative and do not enter the focus order.",
    "The dialog has an accessible name, keyboard focus is contained, the background is inert, and focus transfers to the Hero heading after exit.",
    "The dock is hidden outside the Hero viewport and remains present while the slider itself has focus.",
    "The intro cover uses an opaque cream mask stage with charcoal text and a high-contrast charcoal entry button.",
    "The intro dialog has an accessible name and modal semantics; its SVG text mask is hidden from assistive technology while a real heading names the dialog.",
    "The intro entry action is keyboard-operable and receives initial focus.",
    "The intro mask SVG is decorative and the dialog keeps a semantic PORTFOLIO heading.",
    "The live Hero retains its H1, followed by the Experience H2 and experience-card H3 headings.",
    "The time-of-day dock uses an opaque cream surface, charcoal labels and icons, and a terracotta slider indicator.",
    "The time-of-day range remains a native keyboard-operable slider with a 0–100 range.",
    "Timeline category filters are native buttons with visible focus styling and 44-pixel minimum height.",
    "Timeline nodes and the active path use the terracotta accent against cream surfaces.",
    "Twilight Hero text uses off-white foregrounds on a darkened terracotta-to-espresso range."
  ],
  "notes": [
    {
      "skill": "aria-specialist",
      "note": "Clicking the cover surface to enter is intentional per the requested interaction; the explicit Enter Portfolio button remains available to keyboard and assistive-technology users."
    },
    {
      "skill": "contrast-master",
      "note": "Source colors were reviewed after the changes; no full-page automated contrast scan was run."
    },
    {
      "skill": "keyboard-navigator",
      "note": "Browser verification confirmed entry, heading focus transfer, and that the fixed dock is absent at the Experience section. A full manual keyboard and screen-reader session was not run."
    },
    {
      "skill": "modal-specialist",
      "note": "The recommendation to prefer native dialog is a non-blocking implementation preference; a dedicated screen-reader test was not performed."
    }
  ],
  "counts": {
    "critical": 0,
    "serious": 0,
    "moderate": 0,
    "minor": 1
  },
  "components": [],
  "score": 99,
  "grade": "A",
  "penalty": 0.7,
  "checks": 23,
  "generated": "2026-12-30",
  "template": "web"
}
```

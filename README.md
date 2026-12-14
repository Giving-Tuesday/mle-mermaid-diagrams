# MLE Process Diagrams

Mermaid.js diagrams for GivingTuesday's **MLE Processes 2025-27** document, with dates shifted to align with the July-June fiscal year.

These diagrams were originally embedded in a Google Doc (exported as PDF). The Appendix of that document notes: "Charts in this doc are made with mermaid.js." This project provides the source files and a build environment to regenerate and modify them.

## Prerequisites

- [Node.js](https://nodejs.org/) (v22.13 or later, required by mermaid-cli 12)

## Installation

```bash
cd diagrams
npm install
```

This installs `@mermaid-js/mermaid-cli` and its `puppeteer` peer dependency locally, which provides the `mmdc` command for rendering Mermaid diagrams.

## Building

```bash
# Build all diagrams (SVG + PNG)
npm run build

# Build only SVGs
npm run build:svg

# Build only PNGs
npm run build:png

# Clean build artifacts
npm run clean
```

Output files are written to `output/`.

## Diagram Inventory

### Gantt Timelines (4)

| File | Description | Original PDF Section |
|---|---|---|
| `team-okr-timeline.mmd` | Team OKR annual process | Team Accountability & Adaptation (p.12) |
| `individual-okr-timeline.mmd` | Individual OKR annual process | Individual Accountability System (p.23) |
| `storytelling-timeline.mmd` | Storytelling metrics cycle | Storytelling Metrics System (p.31) |
| `learning-timeline.mmd` | Learning/AAR annual process | Learning System (p.40) |

### Flowcharts (2)

| File | Description | Original PDF Section |
|---|---|---|
| `kr-review-flowchart-team.mmd` | KR review decision tree (Team) | Team Accountability (p.11) |
| `kr-review-flowchart-individual.mmd` | KR review decision tree (Individual) | Individual Accountability (p.22) |

### Other (1)

| File | Description | Notes |
|---|---|---|
| `venn-mle-system.svg` | MLE system Venn diagram | Hand-crafted SVG (Mermaid doesn't support Venn diagrams) |

## Date Shift

All dates are shifted **+6 months** from the original document to align with GivingTuesday's fiscal year (July-June):

| Original | Shifted |
|---|---|
| January (New Year) | July (FY Start) |
| May (First Review) | November |
| September (Second Review) | March |
| December (Final Eval) | June |

## Brand

Diagrams use GivingTuesday brand colors and typography from the [gt-styles](https://github.com/Giving-Tuesday/gt-styles) framework:

- **Navy** `#001548` - primary color (text, borders, task bars)
- **Lavender** `#CAC7F8` - section backgrounds
- **Light Blue** `#6CF4FF` - accent / active elements
- **Beige** `#FDF7F7` - light backgrounds
- **Red** `#ED132E` - critical items only
- **Teal** `#0fb5c3` - interactive elements
- **Font**: Montserrat (with Arial fallback)

The shared theme is defined in `mermaid-config.json`.

## Editing

To modify a diagram, edit the corresponding `.mmd` file in `src/`, then run `npm run build` to regenerate output. The [Mermaid Live Editor](https://mermaid.live) is useful for previewing changes (paste the `.mmd` content there).

For the Venn diagram, edit `src/venn-mle-system.svg` directly in any text or SVG editor.

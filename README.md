# Data Analysis Presentation Framework

A reusable web slide deck for data analysis and machine learning projects. It is built with React, Vite, Tailwind CSS, Recharts, Framer Motion, KaTeX and Lucide icons.

It ships filled in with **Team 5, "After the Crash: Will Gold Go Up or Down Next Month?"** (Data Analysis 2, AUPP). Every number in it comes from the report.

## Install and run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build
```

The component gallery is at `/?deck=gallery`. It uses placeholder data and shows every visual type.

## Controls

| Action | Key / button |
|---|---|
| Next / previous | → ↓ Space PageDown / ← ↑ Shift+Space PageUp, or the arrow buttons |
| First / last slide | Home / End |
| Table of contents | `T` or the list icon |
| Slide overview | `O` or the grid icon |
| Dark / light mode | `D` or the moon/sun icon |
| Fullscreen | `F` or the expand icon (click the margin to advance) |
| Deep link | `#slide-12` in the URL |

You can click the progress bar's section markers to jump to a section.

## Project structure

```
src/
├── components/
│   ├── presentation/   Deck, Stage, Controls, ProgressBar, TOC, Overview
│   ├── layouts/        Slide layouts + registry (index.js)
│   ├── charts/         Visual components + Visual.jsx type registry
│   ├── tables/         StatTable, ModelComparisonTable
│   └── ui/             Formula, KPICard, Takeaway, Workflow, BulletList, Icon, Rich
├── slides/<section>/   One file per section: the slide content
├── config/
│   ├── presentation.js Meta, section order, options, references
│   ├── theme.js        Colours, fonts, slide size
│   ├── buildDeck.js    Auto numbering / TOC (no topic logic)
│   └── examples/       component-gallery.js
├── data/               Result numbers (gold-results.js)
└── hooks/              useDeck, useTheme, useFullscreen, useScale
public/figures/         Images exported from Python / the report
```

## Change the research topic

1. Edit `meta` in `src/config/presentation.js`: title, authors, lecturer, institution, date, logo and references.
2. Put your results in `src/data/` and your exported plots in `public/figures/`.
3. Rewrite the section files in `src/slides/`. The core app doesn't need any changes.

## Add, remove or reorder slides and sections

- **Sections:** edit the `sections` array in `presentation.js`. Section numbers (01, 02, …) update automatically. Add `hidden: true` to a section to skip it.
- **Slides:** each section file has a `slides` array. Add, delete or reorder objects in it, or add `hidden: true` to one.
- **Subsections:** `subsection: 'Missing Values'` gets a letter automatically (A., B., …). Slides with the same subsection share a letter.
- **Section title slides:** set `options.sectionDividers: false` to turn them all off, or `divider: false` on one section.

A slide looks like this:

```js
{
  layout: 'analysis',              // see layouts below
  subsection: 'Bivariate Analysis',
  title: 'Headline that states the finding',
  lead: 'Optional sub-heading',
  visual: { type: 'bar', data: [...], ... },
  visualTitle: 'Chart title',
  interpretation: ['Point one', 'Point **two**'],
  takeaway: 'One-sentence key takeaway',
}
```

In text you can write `**bold**`, `==accent highlight==` and inline math as `\\( x^2 \\)`.

### Layouts

| layout | Use for | Main fields |
|---|---|---|
| `title` | Opening slide | (uses `meta`) |
| `analysis` | Chart or table + interpretation + takeaway | `visual`, `interpretation`, `ratio`, `side` |
| `split` | Two or three columns | `columns: [{ heading, icon, tone, bullets, visual, text }]` |
| `kpis` | Headline numbers | `kpis: [{ value, label, sub, tone }]`, optional `visual` |
| `bullets` | Text slides | `bullets`, `numbered`, optional `visual` |
| `formulas` | Formula cards | `formulas: [{ label, tex, note }]` |
| `workflow` | Process diagrams | `steps: [{ title, text, icon }]`, optional `visual` |
| `statement` | One big message | `kicker`, `statement`, `support`, `kpis` |
| `references` / `end` | Closing | — |

To add your own layout, create a component in `components/layouts/` and register it in `layouts/index.js`.

## Update charts and tables

Every visual is a plain object with a `type`. The other keys are passed to the component as props:

| type | Key props |
|---|---|
| `bar` | `data [{label, value}]`, `series`, `horizontal`, `highlight`, `referenceLine`, `domain`, `valueFormat` |
| `histogram` | `values` (raw) + `bins`, or `precomputed` |
| `count` | same as `bar` |
| `box` / `violin` | `groups [{ label, values }]` (box also accepts `min, q1, median, q3, max`) |
| `scatter` | `groups [{ name, points: [{x, y}] }]`, `xLabel`, `yLabel` |
| `heatmap` | `matrix`, `xLabels`, `yLabels`, `scale: 'sequential' \| 'diverging'` |
| `correlation` | `labels`, `matrix` |
| `confusion` | `matrix [[TN, FP], [FN, TP]]`, `labels` |
| `roc` | `curves [{ name, auc, points: [[fpr, tpr]] }]` |
| `donut` / `pie` | `data [{ label, value, color }]`, `centerValue`, `centerLabel` |
| `forest` | `rows [{ label, estimate, low, high, p }]` (odds ratios) |
| `interval` | `bands [{label, low, high}]`, `point`, `marker` (forecast ranges) |
| `table` | `columns [{ key, label, align, mono, primary }]`, `rows` (`_highlight`, `_bold`) |
| `models` | `models [{ name, type: 'baseline', selected, metrics }]`, `metrics [{ key, label, format }]` |
| `image` | `src: 'figures/plot.png'`, `caption` (Matplotlib / Seaborn / Jupyter exports) |
| `formula`, `workflow`, `kpi`, `bullets` | see the components in `ui/` |

Colours can be theme keys (`'accent'`, `'accent2'`, `'up'`, `'down'`, `'muted'`) or hex values. To add a new visual type, register it in `components/charts/Visual.jsx`.

## Customize the theme

Edit `src/config/theme.js`:

- `modes.light` / `modes.dark` set the canvas, surface, text, accent and up/down colours.
- `series` sets the multi-series chart palette.
- `fontFamily` sets the font. Inter is bundled. For Poppins, run `npm i @fontsource/poppins`, import it in `index.css` and change `fontFamily`.
- `defaultMode` sets light or dark at start. The viewer's own choice is remembered.
- `slide` sets the canvas size (default 1600×900). Everything scales to fit the screen.

## Deploy to Vercel

1. Push the project to GitHub.
2. On vercel.com, choose **Add New → Project** and import the repo.
3. The framework preset is **Vite**: build command `npm run build`, output directory `dist`. Then click Deploy.

To deploy from the command line instead, run `npm i -g vercel && vercel --prod`.

`vercel.json` is included. Asset paths are relative (`base: './'`), so the same `dist/` folder also works on GitHub Pages or Netlify.

## Data integrity

The gold deck uses only figures from the report (Tables 2–12, Figures 1–11). The PNG figures were extracted from the report PDF. The confusion matrix values come from Figure 8b. The ΔAIC chart is Table 9 minus the best AIC. The gallery deck (`?deck=gallery`) uses placeholder data, and it is labelled as such.

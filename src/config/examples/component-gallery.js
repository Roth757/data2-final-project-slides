// Component gallery — open with ?deck=gallery
// ALL DATA HERE IS PLACEHOLDER DATA, generated only to demonstrate the
// reusable visual components. It is not taken from any project.

const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const r = rng(42)
const normal = (mu, sd) => mu + sd * Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r())
const sample = (n, mu, sd) => Array.from({ length: n }, () => +normal(mu, sd).toFixed(2))

const A = sample(120, 0, 1)
const B = sample(120, 0.8, 1.4)
const C = sample(120, -0.4, 0.7)

const PLACEHOLDER = 'Placeholder data — replace with project results.'

export default {
  meta: {
    title: 'Component Gallery',
    shortTitle: 'Component Gallery (placeholder data)',
    subtitle: 'Every reusable visual, rendered with clearly labelled placeholder data',
    kicker: 'Framework demo',
    course: 'Template',
    authors: [{ name: 'Your Name' }],
    institution: 'Your Institution',
    date: 'Date',
    references: ['Reference list goes here.'],
  },
  opening: [{ layout: 'title' }],
  sections: [
    {
      id: 'distributions',
      title: 'Distributions',
      summary: PLACEHOLDER,
      slides: [
        { layout: 'analysis', subsection: 'Histogram', title: 'Histogram', visual: { type: 'histogram', values: [...A, ...B], bins: 18 }, interpretation: PLACEHOLDER },
        { layout: 'split', subsection: 'Box & Violin', title: 'Box plot and violin plot', columns: [
          { heading: 'Box plot', visual: { type: 'box', groups: [{ label: 'Group A', values: A }, { label: 'Group B', values: B }, { label: 'Group C', values: C }] } },
          { heading: 'Violin plot', visual: { type: 'violin', groups: [{ label: 'Group A', values: A }, { label: 'Group B', values: B }, { label: 'Group C', values: C }] } },
        ], takeaway: PLACEHOLDER },
        { layout: 'split', subsection: 'Counts & Shares', title: 'Count plot and donut chart', columns: [
          { heading: 'Count plot', visual: { type: 'count', data: [{ label: 'Class 0', value: 410 }, { label: 'Class 1', value: 190 }] } },
          { heading: 'Donut', visual: { type: 'donut', data: [{ label: 'Class 0', value: 410 }, { label: 'Class 1', value: 190 }], centerValue: '600', centerLabel: 'rows' } },
        ], takeaway: PLACEHOLDER },
      ],
    },
    {
      id: 'relationships',
      title: 'Relationships',
      summary: PLACEHOLDER,
      slides: [
        { layout: 'analysis', subsection: 'Scatter', title: 'Scatter plot', visual: { type: 'scatter', xLabel: 'Feature X', yLabel: 'Feature Y', groups: [{ name: 'Class 0', points: A.map((x, i) => ({ x, y: +(x * 0.6 + C[i]).toFixed(2) })) }, { name: 'Class 1', points: B.map((x, i) => ({ x, y: +(x * 0.3 + A[i]).toFixed(2) })) }] }, interpretation: PLACEHOLDER },
        { layout: 'analysis', subsection: 'Correlation Matrix', title: 'Correlation matrix', visual: { type: 'correlation', labels: ['x1', 'x2', 'x3', 'x4'], matrix: [[1, 0.62, -0.31, 0.05], [0.62, 1, -0.12, 0.2], [-0.31, -0.12, 1, -0.55], [0.05, 0.2, -0.55, 1]] }, interpretation: PLACEHOLDER },
      ],
    },
    {
      id: 'models',
      title: 'Model Results',
      summary: PLACEHOLDER,
      slides: [
        { layout: 'split', subsection: 'Classification', title: 'ROC curve and confusion matrix', columns: [
          { heading: 'ROC', visual: { type: 'roc', curves: [{ name: 'Model A', auc: 0.82, points: [[0, 0], [0.05, 0.4], [0.15, 0.62], [0.3, 0.8], [0.55, 0.92], [1, 1]] }, { name: 'Model B', auc: 0.71, points: [[0, 0], [0.1, 0.3], [0.3, 0.6], [0.6, 0.85], [1, 1]] }] } },
          { heading: 'Confusion matrix', visual: { type: 'confusion', matrix: [[120, 30], [25, 85]], labels: ['Negative', 'Positive'] } },
        ], takeaway: PLACEHOLDER },
        { layout: 'analysis', subsection: 'Comparison', title: 'Model comparison table', visual: { type: 'models', models: [
          { name: 'Majority class', type: 'baseline', metrics: { acc: 0.63, f1: 0.0, auc: 0.5 } },
          { name: 'Model A', selected: true, metrics: { acc: 0.79, f1: 0.71, auc: 0.82 } },
          { name: 'Model B', metrics: { acc: 0.74, f1: 0.66, auc: 0.71 } },
        ], metrics: [{ key: 'acc', label: 'Accuracy', format: (v) => v.toFixed(2) }, { key: 'f1', label: 'F1', format: (v) => v.toFixed(2) }, { key: 'auc', label: 'ROC-AUC', format: (v) => v.toFixed(2) }] }, interpretation: PLACEHOLDER },
        { layout: 'formulas', subsection: 'Formulas', title: 'Formula cards (KaTeX)', formulas: [
          { label: 't-test', tex: 't = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}' },
          { label: 'Cohen’s d', tex: 'd = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p}' },
          { label: 'F1 score', tex: 'F_1 = 2\\cdot\\frac{\\text{precision}\\cdot\\text{recall}}{\\text{precision}+\\text{recall}}' },
          { label: 'Bonferroni', tex: '\\alpha^{*} = \\alpha / m' },
        ] },
        { layout: 'kpis', subsection: 'KPIs', title: 'KPI cards', kpis: [{ value: '600', label: 'Rows' }, { value: '12', label: 'Features' }, { value: '0.82', label: 'Best AUC', tone: 'accent' }], takeaway: PLACEHOLDER },
      ],
    },
  ],
  closing: [{ layout: 'end' }],
}

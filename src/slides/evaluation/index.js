import { testResults, confusionPcaLogit, december, arimaForecast } from '../../data/gold-results'

const pct = (v) => `${Math.round(v * 100)}%`

export default {
  id: 'evaluation',
  title: 'Model Evaluation',
  summary: 'How the models did on 58 unseen months — and what they say about December 2026.',
  slides: [
    {
      layout: 'analysis',
      subsection: 'Model Comparison',
      title: 'No model beat “always up” on 2022–2026',
      visual: {
        type: 'models',
        models: testResults,
        metrics: [
          { key: 'acc', label: 'Accuracy', format: pct },
          { key: 'ci', label: '95% CI', best: false },
          { key: 'prec', label: 'Precision', format: (v) => v.toFixed(2), best: false },
          { key: 'rec', label: 'Recall', format: (v) => v.toFixed(2), best: false },
          { key: 'auc', label: 'ROC-AUC', format: (v) => v.toFixed(2) },
        ],
      },
      ratio: '2.3fr 1fr',
      interpretation: [
        { text: 'Gold rose in **59%** of test months → “always up” = 59% accuracy.' },
        { text: 'Best ranking ability: **logistic (GLM)**, AUC only **0.51**.' },
        { text: 'The CV pick, PCA + logistic, scored **0.57** accuracy and **0.44** AUC.' },
        { text: 'Bootstrap intervals are wide (≈ **±13 pp**) — differences may be luck.' },
      ],
      interpretationTitle: 'RQ3',
    },
    {
      layout: 'split',
      subsection: 'ROC Curve & Confusion Matrix',
      title: 'ROC curves hug the diagonal; the CV pick mostly says “up”',
      ratio: '1.35fr 1fr',
      columns: [
        { heading: 'ROC curves, test months', visual: { type: 'image', src: 'figures/fig08a-roc.png', alt: 'ROC curves of all models on the test months' }, caption: 'Figure 8a — diagonal = random guess' },
        { heading: 'PCA + logistic', visual: { type: 'confusion', matrix: confusionPcaLogit, labels: ['Down', 'Up'] }, caption: 'Figure 8b — 26 of 34 up months caught, but 17 of 24 down months missed' },
      ],
    },
    {
      hidden: true,
      layout: 'analysis',
      subsection: 'Feature Importance',
      title: 'Random forest: no feature dominates',
      visual: { type: 'image', src: 'figures/fig09-feature-importance.png', alt: 'Random forest feature importance', caption: 'Figure 9 — feature importance, training period' },
      ratio: '1.7fr 1fr',
      interpretation: [
        { text: 'Top features: ==vix==, ==gpr==, ==drawdown==.' },
        { text: 'Importances are spread fairly evenly.' },
        { text: 'Fits the picture of a **weak, noisy signal** (RQ2).' },
      ],
    },
    {
      layout: 'analysis',
      subsection: 'December 2026 Outlook',
      title: 'All six models lean “up” — combined probability 60%',
      lead: 'Models retrained on Jan 2008 – Oct 2026 and fed data from 25 November 2026.',
      visual: {
        type: 'bar',
        horizontal: true,
        data: december.map((d) => ({ label: d.label, value: d.value })),
        series: [{ key: 'value', name: 'P(up in December)' }],
        highlight: { 'Combined (average)': 'accent2' },
        domain: [0, 100],
        valueFormat: (v) => `${v}%`,
        referenceLine: { value: 50, label: 'coin flip' },
        categoryWidth: 200,
      },
      visualTitle: 'Probability gold is higher at end of December than on 25 Nov (Table 12)',
      ratio: '1.5fr 1fr',
      interpretation: [
        { text: 'But their **test AUCs are 0.30–0.51** — at or below random.' },
        { text: 'The plain (unregularised) logistic says **87%**, driven by real_yield and ret_3m.' },
        { text: 'Today’s deep drawdown and high real rate are far outside most training data → **extrapolation**.' },
      ],
      interpretationTitle: 'Caveat',
    },
    {
      layout: 'analysis',
      subsection: 'December 2026 Outlook',
      title: 'ARIMA: a rise or fall of several hundred dollars is equally normal',
      visual: {
        type: 'interval',
        bands: [
          { label: '95%', low: arimaForecast.pi95[0], high: arimaForecast.pi95[1] },
          { label: '80%', low: arimaForecast.pi80[0], high: arimaForecast.pi80[1] },
        ],
        point: { label: 'Forecast', value: arimaForecast.central },
        marker: { label: '25 Nov', value: arimaForecast.latest },
        domain: [3150, 4050],
        format: (v) => `$${v.toLocaleString()}`,
      },
      visualTitle: 'ARIMA(0,0,1) forecast for end of December 2026',
      ratio: '2fr 1fr',
      interpretation: [
        { text: 'Central forecast **$3,587** vs today’s **$3,536**.' },
        { text: '80% range: **$3,363 – $3,827**.' },
        { text: '95% range: **$3,249 – $3,960**.' },
      ],
      takeaway: 'The forecast range comfortably includes both “up” and “down”.',
    },
  ],
}

import { modelCatalogue, cvResults, arimaAic } from '../../data/gold-results'

export default {
  id: 'modeling',
  title: 'Model Development',
  summary: 'Two baselines and six models, tuned with time-series cross-validation.',
  slides: [
    {
      layout: 'split',
      subsection: 'Train–Test Splitting',
      title: 'Split by time — never shuffle the months',
      ratio: '1.6fr 1fr',
      columns: [
        { visual: { type: 'image', src: 'figures/fig05-split.png', alt: 'Time-series cross-validation folds and final train/test split', caption: 'Figure 5 — five rolling CV folds (grey = train, blue = check); bottom: final split' } },
        {
          visual: {
            type: 'donut',
            data: [
              { label: 'Train 2008–2021', value: 168, color: 'accent' },
              { label: 'Test 2022–Oct 2026', value: 58, color: 'accent2' },
            ],
            centerValue: '226',
            centerLabel: 'months',
          },
        },
      ],
      takeaway: 'Settings chosen by 5-fold rolling cross-validation on the training years, scored with ROC-AUC (0.5 = random, 1.0 = perfect).',
    },
    {
      hidden: true,
      layout: 'analysis',
      subsection: 'Baselines & Model Selection',
      title: 'Two baselines and six models from the course',
      visual: {
        type: 'table',
        size: 'md',
        columns: [
          { key: 'model', label: 'Model', primary: true, width: '28%' },
          { key: 'type', label: 'Type', width: '28%' },
          { key: 'idea', label: 'Idea in one sentence' },
        ],
        rows: modelCatalogue.map((m) => ({ ...m, _highlight: m.type === 'Baseline' ? 'muted' : undefined })),
      },
      ratio: '2.2fr 1fr',
      interpretation: [
        { text: 'A model is only useful if it beats the baselines.' },
        { text: '==Always up== is right whenever gold rises — a tough benchmark when gold rises 55–59% of months.' },
      ],
      interpretationTitle: 'Rule',
    },
    {
      layout: 'analysis',
      subsection: 'Hyperparameter Tuning',
      title: 'PCA + logistic won cross-validation — chosen before seeing the test set',
      visual: {
        type: 'bar',
        horizontal: true,
        data: cvResults,
        series: [{ key: 'value', name: 'CV ROC-AUC' }],
        highlight: { 'PCA + logistic': 'accent', 'Always up': 'muted', Momentum: 'muted' },
        domain: [0, 0.7],
        valueFormat: (v) => v.toFixed(3),
        referenceLine: { value: 0.5, label: 'random' },
        categoryWidth: 190,
      },
      visualTitle: 'Average ROC-AUC over 5 folds (Table 8)',
      ratio: '1.4fr 1fr',
      interpretation: [
        { text: 'Best: **PCA + logistic** (C = 0.1, 2 components) — CV AUC **0.612**.' },
        { text: 'Logistic: C = 0.01. Tree: depth 3, leaf ≥ 10. Forest: leaf ≥ 20. k-NN: k = 5.' },
        { text: 'All chosen settings are **very cautious** — typical when data hold far more noise than signal.' },
      ],
    },
    {
      hidden: true,
      layout: 'analysis',
      subsection: 'Model Training',
      title: 'ARIMA: monthly gold returns have almost no memory',
      visual: {
        type: 'bar',
        data: arimaAic.map((d) => ({ label: d.label, value: +(d.value - arimaAic[0].value).toFixed(1) })),
        series: [{ key: 'value', name: 'ΔAIC vs best' }],
        highlight: { '(0,0,1)': 'accent' },
        domain: [0, 3],
        valueFormat: (v) => `+${v.toFixed(1)}`,
        barSize: 80,
      },
      visualTitle: 'AIC above the best model, ARIMA(p,0,q), training period (Table 9: best AIC = 1014.8)',
      interpretation: [
        { text: 'Searched p, q ≤ 2; winner **ARIMA(0, 0, 1)**.' },
        { text: 'Beats the “no pattern” ARIMA(0,0,0) by only **2.7 AIC points**.' },
        { text: 'Agrees with Ljung–Box (p = 0.137).' },
        { text: 'Test period: re-estimated every month, predicts “up” when the forecast return is positive.' },
      ],
    },
    {
      hidden: true,
      layout: 'analysis',
      subsection: 'Model Training',
      title: 'The decision tree: a few readable yes/no rules',
      visual: { type: 'image', src: 'figures/fig07-decision-tree.png', alt: 'Decision tree chosen by cross-validation', caption: 'Figure 7 — first three levels of the tree chosen by cross-validation' },
      ratio: '2fr 1fr',
      interpretation: [
        { text: '**Decision tree:** easiest to read.' },
        { text: '**Random forest:** averages 500 trees on random samples of months and features.' },
        { text: '**k-NN:** the k most similar past months vote.' },
        { text: '**Bootstrap:** 2,000 resamples of the 58 test months give accuracy intervals.' },
      ],
    },
  ],
}

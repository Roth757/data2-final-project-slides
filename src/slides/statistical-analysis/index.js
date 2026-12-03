import { diagnostics, logit } from '../../data/gold-results'

export default {
  id: 'statistical-analysis',
  title: 'Statistical Analysis',
  summary: 'Diagnostic tests on returns, then a logistic regression to see which factors matter.',
  slides: [
    {
      layout: 'analysis',
      subsection: 'Hypothesis Testing',
      title: 'Model returns, not prices — and expect little memory',
      visual: {
        type: 'table',
        size: 'md',
        columns: [
          { key: 'test', label: 'Test', primary: true, width: '27%' },
          { key: 'on', label: 'Applied to', width: '17%' },
          { key: 'p', label: 'p-value', align: 'right', width: '11%' },
          { key: 'meaning', label: 'What it means' },
        ],
        rows: diagnostics.map((d) => ({ ...d, _highlight: d.p === '0.137' ? 'accent' : undefined })),
        note: 'Table 6 — monthly data, 2008–2021.',
      },
      ratio: '1.9fr 1fr',
      interpretation: [
        { text: '**ADF:** the gold price wanders without returning to a fixed level; returns are stationary.' },
        { text: '**Jarque–Bera:** returns have fatter tails than normal.' },
        { text: '**Ljung–Box:** this month’s return says almost nothing about next month’s (linearly).' },
      ],
    },
    {
      hidden: true,
      layout: 'formulas',
      subsection: 'Statistical Methods',
      title: 'Methods and formulas',
      formulas: [
        { label: 'Logistic regression (GLM, logit link)', tex: '\\log\\frac{p_t}{1-p_t} = \\beta_0 + \\sum_{j=1}^{11} \\beta_j z_{j,t}', note: '\\(p_t\\) = P(gold up next month); \\(z_j\\) = standardised feature.' },
        { label: 'Odds ratio per 1 s.d.', tex: '\\mathrm{OR}_j = e^{\\beta_j}', note: 'OR > 1 → more likely up; OR < 1 → less likely up.' },
        { label: 'Model selection (ARIMA)', tex: '\\mathrm{AIC} = 2k - 2\\ln \\hat{L}', note: 'Rewards fit, punishes complexity; lower is better.' },
        { label: 'Bootstrap 95% interval', tex: '\\left[\\hat\\theta^{*}_{(2.5\\%)},\; \\hat\\theta^{*}_{(97.5\\%)}\\right],\\quad B = 2000', note: 'Resample months with replacement, recompute the statistic.' },
      ],
    },
    {
      layout: 'analysis',
      subsection: 'Effect Size & Significance',
      title: 'Only the real interest rate is significant — and that may be the period',
      visual: { type: 'forest', rows: logit, domain: [0.35, 3], ticks: [0.5, 1, 2] },
      visualTitle: 'Odds ratio per 1 s.d. with 95% CI (Table 10, 168 months)',
      ratio: '1.35fr 1fr',
      interpretation: [
        { text: '==real_yield==: odds × **1.72** per s.d. (p = 0.01) → more likely up.' },
        { text: '==real_yield_chg==: odds × **0.60** per s.d. (p = 0.03) → less likely up.' },
        { text: 'Whole model vs no features: **p = 0.053**.' },
        { text: 'With 11 features and 168 months, one or two “significant” results can appear **by chance**.' },
      ],
      takeaway: 'Treat this model as a description of 2008–2021, not a law of nature.',
    },
  ],
}

export default {
  id: 'feature-engineering',
  title: 'Feature Engineering',
  summary: 'Building the features, scaling them, and compressing them with PCA.',
  slides: [
    {
      hidden: true,
      layout: 'formulas',
      subsection: 'Feature Construction',
      title: 'How the key features are defined',
      formulas: [
        { label: 'Target', tex: '\\text{up\\_next}_t = \\mathbb{1}\\left[P_{t+1} > P_t\\right]', note: '\\(P_t\\) = gold price at month end.' },
        { label: 'Return over k months', tex: '\\text{ret}_{k,t} = 100\\left(\\frac{P_t}{P_{t-k}} - 1\\right),\; k \\in \\{1,3\\}', note: 'ret_1m and ret_3m; also used for dxy_1m and spx_1m.' },
        { label: 'Drawdown', tex: '\\text{DD}_t = 100\\left(\\frac{P_t}{\\max_{s \\le t} P_s} - 1\\right)', note: 'How far gold is below its highest price so far. Nov 2026: −33.5%.' },
        { label: 'Standardisation', tex: 'z_{j,t} = \\frac{x_{j,t} - \\bar{x}_j}{s_j}', note: 'Applied before logistic regression, PCA and k-NN.' },
      ],
    },
    {
      layout: 'analysis',
      subsection: 'Dimensionality Reduction (PCA)',
      title: 'PCA: up and down months are completely mixed',
      visual: { type: 'image', src: 'figures/fig06-pca.png', alt: 'PCA explained variance and month scatter on PC1 vs PC2', caption: 'Figure 6 — (a) variance explained, (b) months on PC1/PC2; star = November 2026' },
      ratio: '1.8fr 1fr',
      interpretation: [
        { text: 'First two components explain **50%** of the variation.' },
        { text: '**PC1** ← drawdown, epu, vix. **PC2** ← dxy_1m, spx_1m, vol_1m.' },
        { text: 'Up (gold) and down (blue) months overlap completely.' },
        { text: 'November 2026 (★) sits **far from most past months** — an unusual situation.' },
      ],
    },
  ],
}

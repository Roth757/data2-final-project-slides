export default {
  id: 'discussion',
  title: 'Discussion',
  summary: 'Weighing mixed signals, and using a weak model responsibly.',
  slides: [
    {
      layout: 'split',
      subsection: 'Interpretation of Findings',
      title: 'The signals for December are mixed',
      divided: true,
      columns: [
        {
          heading: 'Pointing up',
          icon: 'TrendingUp',
          tone: 'up',
          size: 'md',
          bullets: [
            '**6 of 6** models vote “up” (combined 60%)',
            'Gold has already fallen **34%** from its peak',
            'ARIMA central forecast **$3,587** > today’s $3,536',
          ],
        },
        {
          heading: 'Pointing down',
          icon: 'TrendingDown',
          tone: 'down',
          size: 'md',
          bullets: [
            'Recent **momentum**: November was a **−9.3%** month',
            'After past deep falls gold rose only about **half** the time',
            '**No model** beat “always up” on the test years',
          ],
        },
      ],
    },
    {
      hidden: true,
      layout: 'statement',
      kicker: 'Answer to RQ4',
      statement: 'Slightly more likely ==up== than down — but close to a coin flip.',
      support: 'A weak lean, not a reliable prediction, and certainly not investment advice.',
      kpis: [
        { value: '60%', label: 'Combined P(up)', tone: 'accent' },
        { value: '0.51', label: 'Best test AUC' },
        { value: '59%', label: '“Always up” accuracy' },
      ],
    },
    {
      layout: 'split',
      subsection: 'Ethics & Responsible Use',
      title: 'Privacy, bias and responsible use',
      columns: [
        {
          heading: 'Privacy (GDPR)',
          icon: 'ShieldCheck',
          tone: 'navy',
          bullets: [
            'No personal data — only market prices and public indices.',
            'An app built on the model **would** fall under GDPR: lawful basis, data minimisation, human review of automated decisions (Art. 22).',
          ],
        },
        {
          heading: 'Bias in the models',
          icon: 'Scale',
          tone: 'accent',
          bullets: [
            '**Look-ahead** — avoided via publication dates',
            '**Regime** — trained on a low-rate era',
            '**Small sample** — one deep-fall episode',
            '**Optimism** — models lean “up”',
          ],
        },
        {
          heading: 'Responsible use',
          icon: 'AlertTriangle',
          tone: 'down',
          bullets: [
            '74–89% of retail CFD accounts lose money (ESMA, 2018).',
            'We always show the **baseline** and **bootstrap intervals** next to every result.',
            'Data used within each provider’s terms.',
          ],
        },
      ],
    },
    {
      hidden: true,
      layout: 'bullets',
      subsection: 'Research Limitations',
      title: 'Limitations',
      bullets: [
        { text: '**Small test set:** 58 months → accuracy intervals of roughly ±13 percentage points.' },
        { text: '**One deep-fall episode:** all >30% drawdown months come from 2013–2019.' },
        { text: '**Regime change:** models learned from 2008–2021; today’s rates and drawdown are outside that range.' },
        { text: '**Monthly granularity:** only 226 labelled observations for 11 features.' },
        { text: '**Direction only:** we predict up/down, not how much gold moves.' },
      ],
    },
  ],
}

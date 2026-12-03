import { sources, features } from '../../data/gold-results'

export default {
  id: 'dataset',
  title: 'Dataset Overview',
  summary: 'Four public providers merged into one monthly dataset, January 2008 – November 2026.',
  slides: [
    {
      layout: 'analysis',
      subsection: 'Data Sources',
      title: 'Four public data providers, 58,110 daily rows',
      visual: {
        type: 'table',
        size: 'md',
        columns: [
          { key: 'provider', label: 'Provider', primary: true, width: '24%' },
          { key: 'what', label: 'What we used' },
          { key: 'freq', label: 'Freq.', width: '9%' },
          { key: 'rows', label: 'Rows', align: 'right', width: '10%' },
        ],
        rows: sources,
        note: 'All downloaded on 27 November 2026. Raw files saved unchanged with download time and a hash fingerprint.',
      },
      ratio: '2fr 1fr',
      interpretation: [
        { text: '**Unit of analysis:** one month' },
        { text: '**Coverage:** Jan 2008 – Nov 2026' },
        { text: '**226** complete months + Nov 2026 (no answer yet)' },
        { text: '**Train:** 2008–2021 (168 months)' },
        { text: '**Test:** 2022 – Oct 2026 (58 months)' },
      ],
      interpretationTitle: 'Dimensions',
    },
    {
      layout: 'analysis',
      subsection: 'Variables & Target',
      title: '11 numerical features, one binary target',
      visual: {
        type: 'table',
        size: 'sm',
        columns: [
          { key: 'feature', label: 'Feature', mono: true, primary: true, width: '18%' },
          { key: 'group', label: 'Group', width: '17%' },
          { key: 'meaning', label: 'Meaning' },
          { key: 'nov', label: 'Nov 2026', align: 'right', width: '13%' },
        ],
        rows: [...features, { feature: 'up_next', group: 'Target', meaning: '1 if gold is higher at the end of next month, else 0', nov: 'unknown', _highlight: 'accent', _bold: true }],
      },
      ratio: '2.1fr 1fr',
      interpretation: [
        { text: 'All features are **numerical**; the target is **binary** (up / down).' },
        { text: 'Key feature for our topic: ==drawdown== — how far gold is below its all-time high.' },
        { text: 'In November 2026 the drawdown is **−33.5%**.' },
      ],
    },
  ],
}

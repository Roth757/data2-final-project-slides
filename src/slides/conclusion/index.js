export default {
  id: 'conclusion',
  title: 'Conclusion',
  summary: 'What we found, and what we would do next.',
  slides: [
    {
      layout: 'split',
      subsection: 'Summary of Findings',
      title: 'Four answers',
      ratio: '1fr 1fr',
      columns: [
        {
          numbered: true,
          size: 'sm',
          bullets: [
            { tag: 'RQ1', text: '**No reliable rebound** after big falls: >30% below peak → up 55% of the time, mostly from 2013–2019.' },
            { tag: 'RQ2', text: '**No single factor** predicts next month well; the real interest rate is the only significant link and may be period-specific.' },
          ],
        },
        {
          numbered: true,
          size: 'sm',
          bullets: [
            { tag: 'RQ3', text: '**Simple beats complex:** no model beat “always up” (59% accuracy) on 2022–2026.' },
            { tag: 'RQ4', text: '**December 2026:** slight lean up (60%), but momentum points down and ARIMA’s 80% range ($3,363–$3,827) covers both.' },
          ],
        },
      ],
    },
    {
      hidden: true,
      layout: 'bullets',
      subsection: 'Future Improvements',
      title: 'Future work',
      numbered: true,
      bullets: [
        { text: 'Use **weekly data** to get more examples.' },
        { text: 'Add **central-bank gold buying** and **gold-fund flows**.' },
        { text: 'Predict **volatility** (how much gold moves), which is more predictable than direction.' },
        { text: '**Re-run monthly** as new data arrive.' },
      ],
    },
  ],
}

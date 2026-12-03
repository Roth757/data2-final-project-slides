import { price } from '../../data/gold-results'

export default {
  id: 'introduction',
  title: 'Introduction',
  summary: 'Gold hit a record in January 2026, then fell by a third. Is the fall over?',
  slides: [
    {
      layout: 'kpis',
      subsection: 'Research Background',
      title: 'Gold rose six-fold in 18 years — then lost a third in ten months',
      lead: 'XAU/USD is the price of one troy ounce of gold in US dollars, a classic “safe haven” asset.',
      kpis: [
        { value: `$${price.start2008}`, label: 'Start of 2008', sub: 'First month of our data' },
        { value: `$${price.ath.toLocaleString()}`, label: 'All-time high', sub: '29 January 2026', tone: 'accent' },
        { value: `$${price.latest.toLocaleString()}`, label: 'Latest price', sub: '25 November 2026' },
        { value: `${price.drawdownPct}%`, label: 'Below the record', sub: 'Drawdown today', tone: 'down' },
      ],
      visual: { type: 'image', src: 'figures/fig01-price-drawdown.png', alt: 'Gold price and drawdown 2008–2026', caption: 'Figure 1 — Gold price (log scale) and drawdown; grey = test period 2022–2026' },
    },
    {
      hidden: true,
      layout: 'bullets',
      subsection: 'Problem Statement',
      title: 'Is the fall over, or will gold keep going down?',
      bullets: [
        { text: 'Gold pays no interest, yet investors and **central banks** buy it as a store of value.', sub: 'Central banks bought more than 1,000 tonnes a year since 2022 (World Gold Council, 2025).' },
        { text: 'Its price is linked to **interest rates**, the **US dollar** and global **uncertainty**.' },
        { text: 'After a rebound to $4,698 in August 2026, gold fell to ==$3,536== — 33.5% below the record.' },
        { text: 'We turn the investor question into a testable one: **will gold be higher at the end of next month?**' },
      ],
    },
    {
      layout: 'bullets',
      subsection: 'Research Questions',
      title: 'Four research questions',
      numbered: true,
      size: 'md',
      bullets: [
        { tag: 'RQ1', text: 'After gold fell a lot from its peak, did it usually go **up or down** the next month?' },
        { tag: 'RQ2', text: 'Which factors — gold’s own moves, the dollar, stocks, interest rates, uncertainty — are linked with next month’s direction?' },
        { tag: 'RQ3', text: 'Can statistical and ML models predict the direction **better than always guessing “up”**?' },
        { tag: 'RQ4', text: 'What do the models say about **December 2026**, and how much should we trust them?' },
      ],
      takeaway: 'We also cover ethics: privacy (GDPR), model bias, and the risk of treating a model as financial advice.',
    },
  ],
}

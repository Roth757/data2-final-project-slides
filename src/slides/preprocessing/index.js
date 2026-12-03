import { cleaning, outliers } from '../../data/gold-results'

export default {
  id: 'preprocessing',
  title: 'Data Preprocessing',
  summary: 'Clean, align by publication date, and aggregate daily data to months.',
  slides: [
    {
      hidden: true,
      layout: 'analysis',
      subsection: 'Data Quality & Cleaning',
      title: 'Seven automated cleaning steps, every fix logged',
      visual: {
        type: 'bar',
        horizontal: true,
        data: cleaning.map((c) => ({ label: `${c.source}: ${c.issue}`, value: c.rows })),
        series: [{ key: 'value', name: 'Rows affected' }],
        categoryWidth: 470,
        valueFormat: (v) => v.toLocaleString(),
      },
      visualTitle: 'Rows affected per issue (Table 3)',
      ratio: '1.7fr 1fr',
      interpretation: [
        { text: '**Different calendars:** kept only days when both gold and NYSE were open.' },
        { text: '**Broken price bars (2007–2011):** close outside high–low; close verified against GLD, high/low repaired.' },
        { text: '**Blank values:** FRED rates empty on bond holidays → last available value.' },
      ],
    },
    {
      layout: 'workflow',
      subsection: 'Avoiding Look-ahead Bias',
      title: 'Use only information that was really available',
      lead: 'Every value is attached to the date it was published — otherwise the model looks better than it is.',
      steps: [
        { title: 'Download', text: 'Raw files + timestamp + hash', icon: 'Download' },
        { title: 'Clean', text: 'Calendars, broken bars, blanks', icon: 'Sparkles' },
        { title: 'Align', text: 'FRED: next working day. GPR: one week later', icon: 'CalendarClock' },
        { title: 'Aggregate', text: 'Daily → one row per month', icon: 'Layers' },
        { title: 'Features', text: '11 features + up_next target', icon: 'Table2' },
      ],
      visual: {
        type: 'table',
        size: 'md',
        columns: [
          { key: 'what', label: 'Monthly aggregation', primary: true, width: '40%' },
          { key: 'how', label: 'Rule' },
        ],
        rows: [
          { what: 'Prices and VIX', how: 'Value on the last trading day of the month' },
          { what: 'GPR and EPU news indices', how: 'Average over the month (they jump day to day)' },
          { what: 'Gold volatility', how: 'Day-to-day movement over the last 21 trading days' },
        ],
      },
      takeaway: 'Yahoo’s daily gold price is fixed at 13:30 New York time, before the 16:00 stock close — small for monthly data, but it shows why checking timing matters.',
    },
    {
      layout: 'analysis',
      subsection: 'Missing Values & Outliers',
      title: 'No missing values after Jan 2008; outliers kept on purpose',
      visual: {
        type: 'bar',
        data: outliers,
        series: [{ key: 'value', name: 'Monthly return (%)' }],
        highlight: { 'Oct 2008': 'down' },
        domain: [-20, 20],
        valueFormat: (v) => `${v > 0 ? '+' : ''}${v}%`,
        referenceLine: { value: 0 },
      },
      visualTitle: 'Largest monthly gold moves',
      interpretation: [
        { text: 'Early 2008 lacked history for some features → dataset starts **January 2008**.' },
        { text: 'Extreme months coincide with the **2008 crisis** and the **2011 gold peak** — they are real.' },
        { text: 'Removing them would hide exactly the situations we want to understand.' },
        { text: 'Instead: robust models (trees) and **standardised features** for logistic, PCA and k-NN.' },
      ],
    },
  ],
}

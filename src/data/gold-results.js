// All numbers below are copied from the project report
// "After the Crash: Will Gold Go Up or Down Next Month?" (Team 5, 27 Nov 2026).
// Table / figure references point to the report.

export const price = {
  start2008: 857,
  ath: 5318, // 29 Jan 2026
  rebound: 4698, // Aug 2026
  latest: 3536, // 25 Nov 2026
  drawdownPct: -33.5,
}

// Table 2
export const sources = [
  { provider: 'Yahoo Finance', what: 'Gold futures (GC=F), US dollar index, S&P 500, VIX', freq: 'Daily', rows: '21,269' },
  { provider: 'FRED (St. Louis Fed)', what: '10-year real interest rate (DFII10)', freq: 'Daily', rows: '6,234' },
  { provider: 'Caldara & Iacoviello', what: 'Geopolitical Risk index', freq: 'Daily', rows: '15,302' },
  { provider: 'Baker, Bloom & Davis', what: 'Economic Policy Uncertainty index', freq: 'Daily', rows: '15,305' },
]

// Table 3
export const cleaning = [
  { source: 'Yahoo gold', issue: 'Holiday rows with empty OHLC', rows: 7, action: 'Dropped' },
  { source: 'Yahoo DXY', issue: 'Bars stamped on a weekend (Sunday session)', rows: 1038, action: 'Dropped' },
  { source: 'Yahoo DXY', issue: 'Holiday rows with empty OHLC', rows: 6, action: 'Dropped' },
  { source: 'Yahoo VIX', issue: 'Holiday rows with empty OHLC', rows: 182, action: 'Dropped' },
  { source: 'Calendar', issue: 'Gold sessions with no NYSE close', rows: 5, action: 'Excluded from calendar' },
  { source: 'Yahoo gold', issue: 'Close/open outside [low, high]', rows: 149, action: 'Repaired high / low' },
  { source: 'FRED DFII10', issue: 'Blank values on bond-market holidays', rows: 256, action: 'Dropped, then as-of filled' },
]

// Table 4 (values as of 25 Nov 2026)
export const features = [
  { feature: 'ret_1m', group: 'Gold price', meaning: 'Gold return, last month (%)', nov: '−9.31' },
  { feature: 'ret_3m', group: 'Gold price', meaning: 'Gold return, last 3 months (%)', nov: '−21.10' },
  { feature: 'drawdown', group: 'Gold price', meaning: 'Distance below all-time high (%)', nov: '−33.52' },
  { feature: 'vol_1m', group: 'Gold price', meaning: 'Volatility, last month (annualised %)', nov: '33.67' },
  { feature: 'dxy_1m', group: 'Other markets', meaning: 'US dollar index change (%)', nov: '1.76' },
  { feature: 'spx_1m', group: 'Other markets', meaning: 'S&P 500 return (%)', nov: '−5.24' },
  { feature: 'vix', group: 'Other markets', meaning: 'VIX “fear index”, month end', nov: '28.29' },
  { feature: 'real_yield', group: 'Interest rates', meaning: '10-year real rate, month end (%)', nov: '2.79' },
  { feature: 'real_yield_chg', group: 'Interest rates', meaning: 'Change in real rate (points)', nov: '0.16' },
  { feature: 'gpr', group: 'Uncertainty', meaning: 'Geopolitical risk, monthly avg.', nov: '157.47' },
  { feature: 'epu', group: 'Uncertainty', meaning: 'Policy uncertainty, monthly avg.', nov: '295.92' },
]

// Section 3.6 — largest monthly moves (kept, not removed)
export const outliers = [
  { label: 'Oct 2008', value: -18.0 },
  { label: 'Nov 2008', value: 13.9 },
  { label: 'Nov 2009', value: 13.6 },
  { label: 'Aug 2011', value: 12.3 },
]

// Table 5
export const returnSummary = [
  { period: 'Training 2008–2021', months: 168, avg: '0.60', sd: '5.08', best: '13.87', worst: '−18.01', skew: '−0.13', kurt: '0.65', up: '53.57' },
  { period: 'Test 2022–2026', months: 59, avg: '1.25', sd: '5.16', best: '10.60', worst: '−12.07', skew: '−0.36', kurt: '−0.03', up: '57.63' },
  { period: 'All months', months: 227, avg: '0.77', sd: '5.10', best: '13.87', worst: '−18.01', skew: '−0.19', kurt: '0.44', up: '54.63', _bold: true },
]

// Table 6
export const diagnostics = [
  { test: 'Augmented Dickey–Fuller', on: 'log price', p: '0.626', meaning: 'Unit root — do not model the price level' },
  { test: 'Augmented Dickey–Fuller', on: 'monthly return', p: '<0.001', meaning: 'Stationary — good to model' },
  { test: 'Jarque–Bera', on: 'monthly return', p: '0.003', meaning: 'Not normal — more extreme months' },
  { test: 'Ljung–Box (12 lags)', on: 'monthly return', p: '0.137', meaning: 'No clear pattern from past returns' },
]

// Section 4.3 — share of months followed by a rise, after a down vs up month
export const momentum = [
  { label: 'Whole sample', afterDown: 51, afterUp: 57 },
  { label: 'Test 2022–2026', afterDown: 42, afterUp: 71 },
]

// Table 7
export const modelCatalogue = [
  { model: 'Always up', type: 'Baseline', idea: 'Always predicts “up”' },
  { model: 'Momentum', type: 'Baseline', idea: 'Next month goes the same way as this month' },
  { model: 'ARIMA', type: 'Time series', idea: 'Next return from past returns' },
  { model: 'Logistic regression', type: 'GLM (binomial, logit)', idea: 'Features → probability of “up”' },
  { model: 'PCA + logistic', type: 'Dim. reduction + GLM', idea: '11 features → few uncorrelated components' },
  { model: 'Decision tree', type: 'Classification', idea: 'A few yes/no rules' },
  { model: 'Random forest', type: 'Ensemble', idea: 'Average of 500 trees' },
  { model: 'k-nearest neighbours', type: 'Classification', idea: 'Vote of the k most similar months' },
]

// Table 8
export const cvResults = [
  { label: 'PCA + logistic', value: 0.612, setting: 'C = 0.1, n_components = 2', tried: 6 },
  { label: 'Logistic (GLM)', value: 0.599, setting: 'C = 0.01', tried: 4 },
  { label: 'Decision tree', value: 0.581, setting: 'max_depth = 3, min_samples_leaf = 10', tried: 9 },
  { label: 'k-NN', value: 0.547, setting: 'n_neighbors = 5', tried: 4 },
  { label: 'Random forest', value: 0.519, setting: 'max_features = sqrt, min_samples_leaf = 20', tried: 6 },
  { label: 'Always up', value: 0.5, setting: '—', tried: 1 },
  { label: 'Momentum', value: 0.474, setting: '—', tried: 1 },
]

// Table 9
export const arimaAic = [
  { label: '(0,0,1)', value: 1014.8 },
  { label: '(1,0,0)', value: 1015.0 },
  { label: '(1,0,1)', value: 1016.8 },
  { label: '(0,0,2)', value: 1016.8 },
  { label: '(2,0,0)', value: 1016.9 },
]

// Table 10 — logistic regression on standardised features
export const logit = [
  { label: 'ret_1m', coef: -0.27, estimate: 0.76, low: 0.48, high: 1.21, p: 0.25 },
  { label: 'ret_3m', coef: -0.41, estimate: 0.66, low: 0.43, high: 1.02, p: 0.06 },
  { label: 'drawdown', coef: -0.25, estimate: 0.78, low: 0.49, high: 1.22, p: 0.28 },
  { label: 'vol_1m', coef: -0.28, estimate: 0.76, low: 0.48, high: 1.19, p: 0.22 },
  { label: 'dxy_1m', coef: -0.07, estimate: 0.93, low: 0.62, high: 1.41, p: 0.74 },
  { label: 'spx_1m', coef: -0.26, estimate: 0.77, low: 0.48, high: 1.24, p: 0.28 },
  { label: 'vix', coef: 0.06, estimate: 1.06, low: 0.54, high: 2.1, p: 0.86 },
  { label: 'real_yield', coef: 0.54, estimate: 1.72, low: 1.13, high: 2.64, p: 0.01 },
  { label: 'real_yield_chg', coef: -0.51, estimate: 0.6, low: 0.38, high: 0.94, p: 0.03 },
  { label: 'gpr', coef: -0.32, estimate: 0.72, low: 0.49, high: 1.06, p: 0.1 },
  { label: 'epu', coef: 0.49, estimate: 1.64, low: 0.95, high: 2.81, p: 0.07 },
]

// Table 11 — test results, Jan 2022 – Oct 2026 (58 months)
export const testResults = [
  { name: 'Always up', type: 'baseline', metrics: { acc: 0.59, ci: '47–71%', prec: 0.59, rec: 1.0, auc: 0.5 } },
  { name: 'Momentum', type: 'baseline', metrics: { acc: 0.59, ci: '47–71%', prec: 0.59, rec: 1.0, auc: 0.36 } },
  { name: 'Logistic regression (GLM)', metrics: { acc: 0.48, ci: '36–60%', prec: 0.56, rec: 0.56, auc: 0.51 } },
  { name: 'PCA + logistic', selected: true, metrics: { acc: 0.57, ci: '45–69%', prec: 0.6, rec: 0.76, auc: 0.44 } },
  { name: 'Decision tree', metrics: { acc: 0.43, ci: '31–55%', prec: 1.0, rec: 0.03, auc: 0.5 } },
  { name: 'Random forest', metrics: { acc: 0.48, ci: '36–62%', prec: 0.58, rec: 0.41, auc: 0.37 } },
  { name: 'k-nearest neighbours', metrics: { acc: 0.47, ci: '34–60%', prec: 0.55, rec: 0.47, auc: 0.5 } },
  { name: 'ARIMA(0, 0, 1)', metrics: { acc: 0.38, ci: '26–50%', prec: 0.47, rec: 0.53, auc: 0.3 } },
]

// Figure 8b — confusion matrix of PCA + logistic on the test months
// rows = actual (down, up), cols = predicted (down, up)
export const confusionPcaLogit = [
  [7, 17],
  [8, 26],
]

// Table 12 — P(up in December 2026)
export const december = [
  { label: 'Logistic (GLM)', value: 62, auc: 0.51 },
  { label: 'Decision tree', value: 61, auc: 0.5 },
  { label: 'ARIMA(0,0,1)', value: 61, auc: 0.3 },
  { label: 'Random forest', value: 60, auc: 0.37 },
  { label: 'k-NN', value: 60, auc: 0.5 },
  { label: 'PCA + logistic', value: 56, auc: 0.44 },
  { label: 'Combined (average)', value: 60, auc: null },
]

export const arimaForecast = {
  central: 3587,
  pi80: [3363, 3827],
  pi95: [3249, 3960],
  latest: 3536,
}

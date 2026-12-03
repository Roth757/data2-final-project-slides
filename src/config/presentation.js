// ─────────────────────────────────────────────────────────────
// Central presentation configuration.
// Edit this file (and the section files in src/slides/) to change
// the topic. Section numbers, subsection letters, slide numbers and
// the table of contents are generated automatically.
// ─────────────────────────────────────────────────────────────
import introduction from '../slides/introduction'
import dataset from '../slides/dataset'
import preprocessing from '../slides/preprocessing'
import eda from '../slides/eda'
import statisticalAnalysis from '../slides/statistical-analysis'
import featureEngineering from '../slides/feature-engineering'
import modeling from '../slides/modeling'
import evaluation from '../slides/evaluation'
import discussion from '../slides/discussion'
import conclusion from '../slides/conclusion'

const presentation = {
  meta: {
    title: 'After the Crash: Will Gold Go Up or Down Next Month?',
    shortTitle: 'After the Crash — Gold (XAU/USD)',
    subtitle: 'Predicting the monthly direction of gold after its fall from the $5,318 all-time high',
    kicker: 'Data Analysis 2 · Final Project',
    course: 'Data Analysis 2',
    topic: 'Monthly direction of gold (XAU/USD)',
    authors: [{ name: 'Lim Petnikola' }, { name: 'Sarchea Tesroth' }],
    supervisor: { role: 'Lecturer', name: 'Dr. Has Sothea' },
    institution: 'American University of Phnom Penh',
    date: '27 November 2026',
    logo: 'figures/aupp-logo.png',
    durationMinutes: 12,
    dataset: {
      name: 'Monthly gold dataset',
      period: 'Jan 2008 – Nov 2026',
      rows: 227,
      features: 11,
      target: 'up_next (1 = gold higher at end of next month)',
    },
    references: [
      'Akaike, H. (1974). A new look at the statistical model identification. IEEE Transactions on Automatic Control, 19(6), 716–723.',
      'Baker, S. R., Bloom, N., & Davis, S. J. (2026). Daily news-based Economic Policy Uncertainty index [Data set].',
      'Baur, D. G., & Lucey, B. M. (2010). Is gold a hedge or a safe haven? Financial Review, 45(2), 217–229.',
      'Box, G. E. P., Jenkins, G. M., Reinsel, G. C., & Ljung, G. M. (2015). Time series analysis (5th ed.). Wiley.',
      'Breiman, L. (2001). Random forests. Machine Learning, 45(1), 5–32.',
      'Breiman, L., Friedman, J. H., Olshen, R. A., & Stone, C. J. (1984). Classification and regression trees. Wadsworth.',
      'Caldara, D., & Iacoviello, M. (2026). Geopolitical Risk (GPR) Index: Daily data [Data set].',
      'Cover, T., & Hart, P. (1967). Nearest neighbor pattern classification. IEEE Trans. Information Theory, 13(1), 21–27.',
      'Dickey, D. A., & Fuller, W. A. (1979). Distribution of the estimators for autoregressive time series with a unit root. JASA, 74, 427–431.',
      'Efron, B. (1979). Bootstrap methods: Another look at the jackknife. The Annals of Statistics, 7(1), 1–26.',
      'Erb, C. B., & Harvey, C. R. (2013). The golden dilemma. Financial Analysts Journal, 69(4), 10–42.',
      'European Securities and Markets Authority. (2018). ESMA agrees to prohibit binary options and restrict CFDs. ESMA71-98-128.',
      'European Parliament and Council. (2016). Regulation (EU) 2016/679 (General Data Protection Regulation).',
      'Fawcett, T. (2006). An introduction to ROC analysis. Pattern Recognition Letters, 27(8), 861–874.',
      'Federal Reserve Bank of St. Louis. (2026). FRED, Federal Reserve Economic Data [Data set].',
      'Hosmer, D. W., Lemeshow, S., & Sturdivant, R. X. (2013). Applied logistic regression (3rd ed.). Wiley.',
      'Hyndman, R. J., & Athanasopoulos, G. (2021). Forecasting: Principles and practice (3rd ed.). OTexts.',
      'James, G., Witten, D., Hastie, T., & Tibshirani, R. (2021). An introduction to statistical learning (2nd ed.). Springer.',
      'Jarque, C. M., & Bera, A. K. (1987). A test for normality of observations and regression residuals. Int. Statistical Review, 55(2).',
      'Jolliffe, I. T., & Cadima, J. (2016). Principal component analysis: A review and recent developments. Phil. Trans. R. Soc. A, 374.',
      'Ljung, G. M., & Box, G. E. P. (1978). On a measure of lack of fit in time series models. Biometrika, 65(2), 297–303.',
      'Nelder, J. A., & Wedderburn, R. W. M. (1972). Generalized linear models. JRSS A, 135(3), 370–384.',
      'O’Connor, F. A., Lucey, B. M., Batten, J. A., & Baur, D. G. (2015). The financial economics of gold — A survey. IRFA, 41, 186–205.',
      'O’Neil, C. (2016). Weapons of math destruction. Crown.',
      'Pedregosa, F., et al. (2011). Scikit-learn: Machine learning in Python. JMLR, 12, 2825–2830.',
      'World Gold Council. (2025). Gold demand trends: Full year 2024.',
      'Yahoo Finance. (2026). Historical daily prices for GC=F, DX-Y.NYB, ^GSPC, ^VIX and others [Data set].',
    ],
  },

  options: {
    sectionDividers: false, // set true to insert a title slide before each section
  },

  opening: [{ layout: 'title' }],

  // Reorder, remove or add sections here. Set `hidden: true` to skip one.
  sections: [introduction, dataset, preprocessing, eda, statisticalAnalysis, featureEngineering, modeling, evaluation, discussion, conclusion],

  closing: [{ layout: 'references', title: 'References' }, { layout: 'end', title: 'Thank you', subtitle: 'Questions & discussion' }],
}

export default presentation

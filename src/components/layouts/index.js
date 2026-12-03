// Layout registry: slide.layout -> component. Add custom layouts here.
import TitleLayout from './TitleLayout'
import DividerLayout from './DividerLayout'
import BulletsLayout from './BulletsLayout'
import AnalysisLayout from './AnalysisLayout'
import SplitLayout from './SplitLayout'
import KPILayout from './KPILayout'
import StatementLayout from './StatementLayout'
import FormulaLayout from './FormulaLayout'
import WorkflowLayout from './WorkflowLayout'
import ReferencesLayout from './ReferencesLayout'
import EndLayout from './EndLayout'

export const LAYOUTS = {
  title: TitleLayout,
  divider: DividerLayout,
  bullets: BulletsLayout,
  analysis: AnalysisLayout,
  split: SplitLayout,
  kpis: KPILayout,
  statement: StatementLayout,
  formulas: FormulaLayout,
  workflow: WorkflowLayout,
  references: ReferencesLayout,
  end: EndLayout,
}

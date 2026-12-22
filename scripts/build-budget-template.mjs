// Builds public/templates/aviary-monthly-budget-template.xlsx, the free download on /tools/monthly-budget-template.
// Run from the repo root: node scripts/build-budget-template.mjs
// Only formulas that work the same in Excel and Google Sheets.
import ExcelJS from 'exceljs'

const SALARY = 50000
// Same split as the salary planner: needs 50%, wants 30%, savings 20%.
const CATEGORIES = [
  ['Rent', 'Needs', 0.3], ['Groceries', 'Needs', 0.1], ['Bills and phone', 'Needs', 0.05], ['Transport', 'Needs', 0.05],
  ['Eating out', 'Wants', 0.12], ['Shopping', 'Wants', 0.09], ['Fun and subscriptions', 'Wants', 0.06], ['Gifts', 'Wants', 0.03],
  ['Emergency fund', 'Savings', 0.1], ['Investments', 'Savings', 0.07], ['Yearly costs', 'Savings', 0.03],
]
const YEARLY = [['Health insurance', 9000, 12], ['Diwali gifts', 4200, 6]]
const SPARE_ROWS = 6
const LOG_ROWS = 1000
const FIRST = 9
const LAST = FIRST + CATEGORIES.length + SPARE_ROWS - 1

const INR = '[>=10000000]"₹"##\\,##\\,##\\,##0;[>=100000]"₹"##\\,##\\,##0;"₹"##,##0'
const fill = (argb) => ({ type: 'pattern', pattern: 'solid', fgColor: { argb } })
const INPUT = fill('FFFFF6DC')
const HEAD = fill('FF1F2A24')
const header = (row) => row.eachCell((c) => { c.fill = HEAD; c.font = { bold: true, color: { argb: 'FFFFFFFF' } } })
const note = { italic: true, color: { argb: 'FF6B7280' } }

const wb = new ExcelJS.Workbook()
wb.creator = 'Aviary'
wb.calcProperties.fullCalcOnLoad = true

const budget = wb.addWorksheet('Budget', { views: [{ state: 'frozen', ySplit: FIRST - 1 }] })
budget.columns = [{ width: 26 }, { width: 12 }, { width: 12 }, { width: 14 }, { width: 14 }, { width: 14 }]
budget.getCell('A1').value = 'Monthly budget'
budget.getCell('A1').font = { bold: true, size: 16 }
budget.getCell('A2').value = 'Change the yellow cells. Everything else works itself out.'
budget.getCell('A2').font = note
const setup = [
  ['Take-home salary', SALARY, INR],
  ['Month (any date in it)', { formula: 'TODAY()', result: new Date() }, 'mmm yyyy'],
  ['Left to assign', { formula: `B4-SUM(D${FIRST}:D${LAST})`, result: 0 }, INR],
]
setup.forEach(([label, value, numFmt], i) => {
  const row = budget.getRow(4 + i)
  row.getCell(1).value = label
  row.getCell(1).font = { bold: true }
  Object.assign(row.getCell(2), { value, numFmt })
  if (i < 2) row.getCell(2).fill = INPUT
})
budget.getCell('C6').value = 'Aim for ₹0. Every rupee should have a job.'
budget.getCell('C6').font = note
budget.getRow(FIRST - 1).values = ['Category', 'Type', 'Share', 'Budget', 'Spent', 'Left']
header(budget.getRow(FIRST - 1))
for (let r = FIRST; r <= LAST; r++) {
  const [name, type, share] = CATEGORIES[r - FIRST] ?? []
  const row = budget.getRow(r)
  row.values = [
    name ?? null, type ?? null, share ?? null,
    { formula: `$B$4*C${r}`, result: SALARY * (share ?? 0) },
    { formula: `IF(A${r}="",0,SUMIFS(Expenses!$D$2:$D$${LOG_ROWS + 1},Expenses!$C$2:$C$${LOG_ROWS + 1},A${r},Expenses!$A$2:$A$${LOG_ROWS + 1},">"&EOMONTH($B$5,-1),Expenses!$A$2:$A$${LOG_ROWS + 1},"<"&(EOMONTH($B$5,0)+1)))`, result: 0 },
    { formula: `D${r}-E${r}`, result: SALARY * (share ?? 0) },
  ]
  for (const c of [1, 2, 3]) row.getCell(c).fill = INPUT
  row.getCell(3).numFmt = '0%'
  for (const c of [4, 5, 6]) row.getCell(c).numFmt = INR
  row.getCell(2).dataValidation = { type: 'list', allowBlank: true, formulae: ['"Needs,Wants,Savings"'] }
}
const total = budget.getRow(LAST + 1)
total.values = ['Total', null, ...['C', 'D', 'E', 'F'].map((c, i) => ({ formula: `SUM(${c}${FIRST}:${c}${LAST})`, result: [1, SALARY, 0, SALARY][i] }))]
total.font = { bold: true }
total.getCell(3).numFmt = '0%'
for (const c of [4, 5, 6]) total.getCell(c).numFmt = INR
const red = { font: { color: { argb: 'FFB42318' }, bold: true } }
for (const ref of ['B6', `F${FIRST}:F${LAST}`]) budget.addConditionalFormatting({ ref, rules: [{ type: 'cellIs', operator: 'lessThan', formulae: [0], style: red, priority: 1 }] })

const log = wb.addWorksheet('Expenses', { views: [{ state: 'frozen', ySplit: 1 }] })
log.columns = [{ width: 14 }, { width: 30 }, { width: 26 }, { width: 14 }]
log.getRow(1).values = ['Date', 'What', 'Category', 'Amount']
header(log.getRow(1))
for (let r = 2; r <= LOG_ROWS + 1; r++) {
  const row = log.getRow(r)
  row.getCell(1).numFmt = 'dd mmm yyyy'
  row.getCell(4).numFmt = INR
  row.getCell(3).dataValidation = { type: 'list', allowBlank: true, formulae: [`Budget!$A$${FIRST}:$A$${LAST}`], showErrorMessage: true, errorTitle: 'Pick a category', error: 'Use a category from the Budget tab, or add it there first.' }
}

const yearly = wb.addWorksheet('Yearly costs', { views: [{ state: 'frozen', ySplit: 1 }] })
yearly.columns = [{ width: 26 }, { width: 14 }, { width: 18 }, { width: 22 }]
yearly.getRow(1).values = ['Cost', 'Amount', 'Months until due', 'Set aside a month']
header(yearly.getRow(1))
const YEARLY_LAST = 16
let monthly = 0
for (let r = 2; r <= YEARLY_LAST; r++) {
  const [name, amount, months] = YEARLY[r - 2] ?? []
  const aside = amount ? Math.ceil(amount / months / 100) * 100 : 0
  monthly += aside
  const row = yearly.getRow(r)
  row.values = [name ?? null, amount ?? null, months ?? null, { formula: `ROUNDUP(B${r}/MAX(1,C${r}),-2)`, result: aside }]
  for (const c of [1, 2, 3]) row.getCell(c).fill = INPUT
  row.getCell(2).numFmt = INR
  row.getCell(4).numFmt = INR
}
const yearlyTotal = yearly.getRow(YEARLY_LAST + 1)
yearlyTotal.values = ['Total', null, null, { formula: `SUM(D2:D${YEARLY_LAST})`, result: monthly }]
yearlyTotal.font = { bold: true }
yearlyTotal.getCell(4).numFmt = INR
yearly.getCell(`A${YEARLY_LAST + 3}`).value = 'Set your Yearly costs budget on the first tab to at least this total.'
yearly.getCell(`A${YEARLY_LAST + 3}`).font = note

await wb.xlsx.writeFile('public/templates/aviary-monthly-budget-template.xlsx')

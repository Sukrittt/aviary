import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { ContentPage, SoftCta } from '@/src/components/content/ContentPage'
import { postLinks } from '@/lib/blog'
import { jsonLd } from '@/src/components/JsonLd'

export const metadata = pageMetadata('/tools/monthly-budget-template')

const TEMPLATE = '/templates/aviary-monthly-budget-template.xlsx'
const SIMPLE_TEMPLATE = '/templates/aviary-envelope-budget-template.csv'

/** The Budget tab's starting categories, as built by scripts/build-budget-template.mjs. They add up to ₹50,000. */
const CATEGORIES: [string, string, string, string][] = [
  ['Rent', 'Needs', '30%', '₹15,000'], ['Groceries', 'Needs', '10%', '₹5,000'], ['Bills and phone', 'Needs', '5%', '₹2,500'], ['Transport', 'Needs', '5%', '₹2,500'],
  ['Eating out', 'Wants', '12%', '₹6,000'], ['Shopping', 'Wants', '9%', '₹4,500'], ['Fun and subscriptions', 'Wants', '6%', '₹3,000'], ['Gifts', 'Wants', '3%', '₹1,500'],
  ['Emergency fund', 'Savings', '10%', '₹5,000'], ['Investments', 'Savings', '7%', '₹3,500'], ['Yearly costs', 'Savings', '3%', '₹1,500'],
]

const FAQS = [
  { q: 'Is this budget template really free?', a: 'Yes. There’s no sign-up and no email to hand over. Download the file and it’s yours to change.' },
  { q: 'Does the template work in Google Sheets?', a: 'Yes. Upload the Excel file to Google Drive and open it with Google Sheets. The formulas, dropdowns and ₹ formatting use features both apps support.' },
  { q: 'Can I use it for a different salary?', a: 'Yes. Change the take-home salary on the Budget tab and every category updates. Change the share next to a category to give it more or less.' },
  { q: 'Do I need a new file every month?', a: 'No. Keep logging in the same Expenses tab. The Budget tab shows the current month, and you can type an older date to look back. Unspent money doesn’t carry over on its own, so add it by hand if you want it to.' },
]

export default function MonthlyBudgetTemplatePage() {
  return <ContentPage section="tools" path="/tools/monthly-budget-template" title="Free monthly budget template in rupees" lede={<>A budget sheet for Excel and Google Sheets, made for a salary in ₹. Type what you take home, log what you spend, and see what’s left in every category.</>} related={[...postLinks('money-reset-2027', 'student-budget-india', 'zero-based-budgeting-salary-india', 'why-budgets-fail'), '/tools/salary-budget-planner', '/tools/sinking-fund-calculator', '/compare/budget-spreadsheet']}>
    <p><a className="lp-button lp-button--dark" href={TEMPLATE} download>Download the template (.xlsx)</a></p>
    <p>No sign-up. It opens in Excel, and in Google Sheets once you upload it to Drive.</p>

    <h2>What’s inside</h2>
    <ul>
      <li><strong>Budget.</strong> Your salary split into 11 categories, with what you’ve spent and what’s left in each one. Go over and the number turns red.</li>
      <li><strong>Expenses.</strong> One row per spend: date, what it was, category and amount. The category is a dropdown, so nothing gets lost to a typo. There’s room for 1,000 rows.</li>
      <li><strong>Yearly costs.</strong> List things like insurance and Diwali with the months left until they’re due. It tells you how much to put aside each month.</li>
    </ul>

    <h2>The split, for a ₹50,000 salary</h2>
    <p>The sheet starts with half for needs, 30% for wants and 20% for savings. Change any share to fit your life. Just keep Left to assign at ₹0.</p>
    <div className="table-scroll"><table>
      <thead><tr><th scope="col">Category</th><th scope="col">Type</th><th scope="col">Share</th><th scope="col">Budget</th></tr></thead>
      <tbody>
        {CATEGORIES.map(([name, type, share, amount]) => <tr key={name}><th scope="row">{name}</th><td>{type}</td><td>{share}</td><td>{amount}</td></tr>)}
        <tr><th scope="row">Total</th><td /><td>100%</td><td>₹50,000</td></tr>
      </tbody>
    </table></div>

    <h2>How to use it in Excel</h2>
    <ol>
      <li>Open the file and click Enable Editing if Excel asks.</li>
      <li>On the Budget tab, type your take-home salary in the yellow cell. Use the amount that lands in your bank, not your CTC.</li>
      <li>Change the shares until they match your real rent and bills. If Left to assign goes red, you’ve planned more than you earn.</li>
      <li>Log each spend in the Expenses tab. Spent and Left update on their own.</li>
    </ol>

    <h2>How to use it in Google Sheets</h2>
    <ol>
      <li>Download the file, then upload it to <strong>Google Drive</strong>.</li>
      <li>Right-click it and choose <strong>Open with &gt; Google Sheets</strong>.</li>
      <li>Pick <strong>File &gt; Save as Google Sheets</strong> so you have an editable copy of your own.</li>
      <li>Install the Sheets app on your phone. You’ll log far more often if you can do it at the counter.</li>
    </ol>

    <h2>Add your own categories</h2>
    <p>There are six spare rows under Yearly costs. Type a name, give it a share, and take that share from somewhere else. The new category shows up in the Expenses dropdown straight away. School fees, money for your parents and a home loan EMI are good ones to add.</p>
    <p>Not sure what your split should be? See worked budgets for <Link href="/tools/budget-for-25000-salary">₹25,000</Link>, <Link href="/tools/budget-for-35000-salary">₹35,000</Link>, <Link href="/tools/budget-for-45000-salary">₹45,000</Link> and <Link href="/tools/budget-for-70000-salary">₹70,000</Link> salaries.</p>

    <h2>Want something simpler?</h2>
    <p>There’s also a <a href={SIMPLE_TEMPLATE} download>one-page envelope budget (CSV)</a> for a ₹45,000 salary. It has four columns: envelope, assigned, spent and left. You type the totals in yourself, and it opens in anything.</p>

    <h2>Where a sheet gets hard</h2>
    <p>The formulas are the easy part. Remembering to open the sheet on a Tuesday night is what most people struggle with. If you’ve stopped filling in a budget sheet before, read our <Link href="/compare/budget-spreadsheet">comparison of a spreadsheet and an app</Link> before you start another one.</p>

    <h2>Questions about the template</h2>
    {FAQS.map(({ q, a }) => <section key={q}><h3>{q}</h3><p>{a}</p></section>)}
    {jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}
    <SoftCta title="The same budget, without the typing" placement="tool_budget_template">Aviary keeps your categories, nudges you when you usually spend, and logs it in one tap. Try it free for 30 days.</SoftCta>
  </ContentPage>
}

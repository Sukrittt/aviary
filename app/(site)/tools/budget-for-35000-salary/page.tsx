import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { SalaryBudget } from '@/src/components/content/SalaryBudget'

export const metadata = pageMetadata('/tools/budget-for-35000-salary')

export default function Budget35kPage() {
  return <SalaryBudget salary={35000} path="/tools/budget-for-35000-salary" faqs={[
    { q: 'Is ₹35,000 a month a good salary in India?', a: 'For one person, yes. It covers a shared flat or a PG in most big cities and still leaves ₹7,000 a month to save. Supporting a family on it in a metro is tight, and rent is usually the reason.' },
    { q: 'How much should I save from a ₹35,000 salary?', a: '₹7,000 a month, which is 20%. That’s ₹84,000 a year before returns. Living with family and paying no rent? You could save ₹17,500 a month.' },
    { q: 'How much rent can I afford on ₹35,000?', a: '₹8,500 is comfortable and ₹10,500 is a stretch. At ₹14,000 rent, wants drop to ₹7,000 and savings stay at ₹7,000.' },
    { q: 'What is ₹35,000 a month in LPA?', a: '₹35,000 in hand is ₹4.2 lakh a year. Your CTC will be higher than that, because it also counts things like the employer’s PF contribution that don’t land in your bank account.' },
  ]} intro="₹35,000 a month in hand is a common first salary, or the first real jump after one. It’s enough to live on your own and save, as long as rent doesn’t get there first.">
    <h2>Budget the in-hand number</h2>
    <p>If ₹35,000 is what your offer letter says, check your payslip before you plan anything. PF and other deductions come off first, so a little less than that reaches your bank. Type the amount that actually lands into the planner above. A budget built on money you never see is short from day one.</p>

    <h2>Rent: ₹10,500 is the line</h2>
    <p>The plan gives rent ₹10,500, which is 30%. In Bengaluru, Pune or Gurugram that’s usually a room in a shared flat or a decent PG. Your own place at ₹14,000? Type it in. Wants fall from ₹10,500 to ₹7,000, and savings hold at ₹7,000. You can live on that, but it’s the edge.</p>
    <p>A deposit is the other half of the rent decision. Two or three months upfront can take a whole salary, so save for the move before you sign.</p>

    <h2>₹10,500 for wants</h2>
    <p>That’s ₹4,200 for eating out, ₹3,100 for shopping and ₹3,200 for fun and subscriptions. Split over a month, eating out comes to about ₹1,000 a week. Two food delivery orders and a coffee can finish that by Thursday, so it’s the category to check before you order.</p>

    <h2>Your first ₹52,500</h2>
    <p>Essentials on this plan come to ₹17,500 a month. Three months of that is ₹52,500, and it’s the first goal worth having. At ₹3,500 a month it takes 15 months. Send the full ₹7,000 there and it takes 8. Then split your savings between a bigger fund and a SIP.</p>

    <h2>Sending money home</h2>
    <p>Lots of people on this salary send something to their parents. Treat it like rent: a fixed amount, moved on salary day, in its own category. If it’s ₹5,000, take it out of wants first. Our guide to <Link href="/blog/budget-money-for-parents">budgeting money for parents</Link> covers how to pick a number you can keep up.</p>
    <p>Expecting a raise? See what changes on a <Link href="/tools/budget-for-45000-salary">₹45,000 salary</Link> before the extra money finds its own plans.</p>
  </SalaryBudget>
}

import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { SalaryBudget } from '@/src/components/content/SalaryBudget'

export const metadata = pageMetadata('/tools/budget-for-45000-salary')

export default function Budget45kPage() {
  return <SalaryBudget salary={45000} path="/tools/budget-for-45000-salary" faqs={[
    { q: 'Is ₹45,000 a month a good salary in India?', a: 'Yes, for a single person almost anywhere, and for a couple in most cities. This plan covers rent, food and travel and still saves ₹9,000 a month. A big EMI is what usually makes it feel small.' },
    { q: 'How much should I save from a ₹45,000 salary?', a: '₹9,000 a month, which is 20%. That’s ₹1.08 lakh a year before returns.' },
    { q: 'How much rent can I afford on ₹45,000?', a: '₹11,000 is comfortable and ₹13,500 is a stretch. Rent and EMIs together should stay within 40% of take-home, which is ₹18,000.' },
    { q: 'How much EMI can I afford on a ₹45,000 salary?', a: 'Take ₹18,000 and subtract your rent. With ₹11,000 rent that leaves ₹7,000 for every EMI you have, added together. A bank may offer you more than that, but the bank isn’t the one living on what’s left.' },
  ]} intro="On ₹45,000 a month take-home, the basics stop being a worry and choices start. A better flat, a bike, a phone on EMI. You can have some of them. The plan below shows how many.">
    <h2>Rent and EMIs share one limit</h2>
    <p>The plan puts rent at ₹13,500. The <Link href="/tools/rent-affordability-calculator">rent calculator</Link> calls ₹11,000 comfortable. But rent is only half of it at this salary, because this is where loans start turning up.</p>
    <p>Keep rent and EMIs together under ₹18,000, which is 40% of take-home. Here’s what that leaves for EMIs:</p>
    <div className="table-scroll"><table>
      <thead><tr><th scope="col">Your rent</th><th scope="col">Room for all EMIs</th></tr></thead>
      <tbody>
        <tr><th scope="row">₹9,000</th><td>₹9,000</td></tr>
        <tr><th scope="row">₹11,000</th><td>₹7,000</td></tr>
        <tr><th scope="row">₹13,500</th><td>₹4,500</td></tr>
        <tr><th scope="row">₹18,000</th><td>Nothing</td></tr>
      </tbody>
    </table></div>
    <p>Loan eligibility calculators often show a bigger number. That’s what you could borrow, not what you’d be comfortable paying every month for years.</p>

    <h2>₹13,500 for wants</h2>
    <p>₹5,400 for eating out, ₹4,000 for shopping and ₹4,100 for fun and subscriptions. If you take an EMI, it comes out of here first. A ₹4,500 bike EMI leaves ₹9,000 for everything fun. Try living on that for two months before you sign. If it’s easy, buy the bike. If it isn’t, you found out for free.</p>

    <h2>₹9,000 a month in savings</h2>
    <p>Essentials on this plan are ₹22,500 a month, so a six-month emergency fund is ₹1.35 lakh. Put the full ₹9,000 there and it takes 15 months. Split it with a SIP and it takes 30.</p>

    <h2>Try it in a sheet first</h2>
    <p>Want to see your own month laid out? The free <Link href="/tools/monthly-budget-template">monthly budget template</Link> for Excel and Google Sheets works out every category from your salary. Change it to ₹45,000 and add your real rent. Or see what the next step up looks like on a <Link href="/tools/budget-for-50000-salary">₹50,000 salary</Link>.</p>
  </SalaryBudget>
}

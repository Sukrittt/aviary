import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { SalaryBudget } from '@/src/components/content/SalaryBudget'

export const metadata = pageMetadata('/tools/budget-for-70000-salary')

export default function Budget70kPage() {
  return <SalaryBudget salary={70000} path="/tools/budget-for-70000-salary" faqs={[
    { q: 'Is ₹70,000 a month a good salary in India?', a: 'Yes. It pays for a 1BHK in most cities, a good social life and ₹14,000 a month in savings. For a family of four in a metro it still works, but school fees and rent together need a plan.' },
    { q: 'How much should I save from a ₹70,000 salary?', a: 'At least ₹14,000 a month, which is 20%. That’s ₹1.68 lakh a year before returns. Pay ₹17,000 in rent instead of ₹21,000 and it’s ₹18,000 a month.' },
    { q: 'How much rent can I afford on ₹70,000?', a: '₹17,500 is comfortable and ₹21,000 is a stretch. At ₹25,000 rent, wants drop to ₹17,000 and savings stay at ₹14,000.' },
    { q: 'How much home loan EMI can I afford on ₹70,000?', a: 'Keep all your EMIs plus any rent within ₹28,000, which is 40% of take-home. If you’ll live in the home, the EMI takes over from rent. If you’re paying rent until it’s ready, both have to fit.' },
  ]} intro="₹70,000 a month take-home is enough to live well and save properly at the same time. Most people manage the first part. The second needs a decision, because nothing forces you to make it.">
    <h2>Where the last raise went</h2>
    <p>Think back to when you earned ₹50,000. Are you saving more now? On this plan you’d save ₹14,000 a month, against ₹10,000 on a <Link href="/tools/budget-for-50000-salary">₹50,000 salary</Link>. If your savings haven’t moved, the raise went to rent, food delivery and a nicer phone, a little at a time.</p>
    <p>The fix is dull and it works. Move savings out on salary day, then live on what’s left.</p>

    <h2>Rent: ₹17,500 to ₹21,000</h2>
    <p>The plan sets rent at ₹21,000. Pay ₹17,000 and the ₹4,000 you don’t spend goes to savings, not wants. Pay ₹25,000 and wants drop from ₹21,000 to ₹17,000. That’s still a good month, so a better flat close to work can be worth it. Just choose it knowing what it costs.</p>

    <h2>₹14,000 a month, in order</h2>
    <ol>
      <li><strong>Emergency fund.</strong> Essentials come to ₹35,000 a month, so six months is ₹2.1 lakh. The full ₹14,000 gets you there in 15 months.</li>
      <li><strong>Health insurance.</strong> Cover from work ends when the job does. Check whether you want a policy of your own.</li>
      <li><strong>Long-term money.</strong> After the fund is built, ₹14,000 a month into a SIP or PPF is ₹1.68 lakh a year before returns.</li>
    </ol>

    <h2>Thinking about a home?</h2>
    <p>Test the EMI before you take the loan. Say it would be ₹28,000 and your rent today is ₹18,000. Move the ₹10,000 difference to a separate account every month for six months. If you don’t miss it, you can afford the EMI, and you’ve saved ₹60,000 towards the down payment. If you keep dipping into it, look at a smaller loan.</p>

    <h2>The costs that aren’t monthly</h2>
    <p>Insurance, flights home, Diwali, school admissions. On this salary they can pass ₹60,000 a year, which is ₹5,000 a month you haven’t planned for. List yours in the <Link href="/tools/sinking-fund-calculator">sinking fund calculator</Link>. Then see how the plan shifts on <Link href="/tools/budget-for-80000-salary">₹80,000 a month</Link>.</p>
  </SalaryBudget>
}

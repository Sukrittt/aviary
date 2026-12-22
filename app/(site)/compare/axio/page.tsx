import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import { COMPARE_CHECKED } from '@/lib/content'
import { CompareTable, ContentPage, SoftCta, Sources } from '@/src/components/content/ContentPage'

export const metadata = pageMetadata('/compare/axio')

export default function AxioPage() {
  return <ContentPage section="compare" path="/compare/axio" title="Aviary vs axio" kicker={`Compare · Facts checked ${COMPARE_CHECKED}`} lede={<>axio, formerly Walnut, tracks your spending by reading transactional SMS from your bank. It’s also a credit platform with Pay Later, EMIs and personal loans. Aviary is a budget you log yourself. It never reads your SMS and has nothing to lend you.</>} related={['/compare/walnut', '/features/budget-without-bank-linking', '/features/recurring-expenses']}>

    <h2>The short version</h2>
    <p>If you want a budget, not just a record of what you spent, Aviary is the better fit.</p>
    <ul>
      <li><strong>Your messages stay private.</strong> Aviary never asks for SMS access or a bank login.</li>
      <li><strong>A plan before you spend.</strong> Your salary gets split into categories at the start of the month, so you always know what’s left.</li>
      <li><strong>No loans, no Pay Later.</strong> Aviary makes money from your subscription, not from lending to you.</li>
      <li><strong>Your history comes too.</strong> Email yourself axio’s statement CSV and upload it when you set up Aviary.</li>
    </ul>
    <p>axio still makes sense if you want spends tracked from SMS for free and you’re open to its credit products.</p>

    <h2>Side by side</h2>
    <CompareTable them="axio" rows={[
      ['Price', '₹199 a month in India or $4.99 a month on the web elsewhere, after a 30-day free trial', 'Free to install'],
      ['How spends get in', 'You log them, with nudges, one-line catch-up, bill scanning and recurring expenses', 'Reads transactional SMS. axio says it doesn’t read personal SMS'],
      ['Budgeting', 'Assign all your money to categories; see what’s left before you spend', 'Spending limits with alerts'],
      ['Credit products', 'None', 'Pay Later, no-cost EMIs, personal loans (14% to 35% a year, per its listing), fixed deposits'],
      ['Bill reminders', 'Recurring expenses and subscriptions, with renewal heads-ups', 'Yes'],
      ['Receipts', 'Scan a bill into spends', 'Attach bill photos to transactions'],
      ['Platforms', 'Android and web', 'Android. We couldn’t confirm a working iPhone listing'],
    ]} />

    <h2>Where Aviary is stronger</h2>
    <ul>
      <li><strong>Privacy.</strong> No SMS permission, no bank login. You decide what goes in.</li>
      <li><strong>You notice your spending.</strong> Auto-tracking files spends away quietly. Logging a spend takes a second, and that second is when you notice it. Aviary makes it one tap with habit nudges. More on that on <Link href="/features/budget-without-bank-linking">budgeting without linking your bank</Link>.</li>
      <li><strong>A plan, not just a log.</strong> You give your salary jobs at the start of the month, so you always know what’s left for each one.</li>
      <li><strong>No upsell.</strong> There’s nothing to borrow in Aviary. Your subscription is the business.</li>
    </ul>

    <h2>Where axio is stronger</h2>
    <ul>
      <li><strong>Automatic tracking.</strong> Card and bank spends show up without you typing.</li>
      <li><strong>Free.</strong> No subscription to track spending.</li>
      <li><strong>Credit when you want it.</strong> If you need Pay Later or a loan, it’s in the same app.</li>
    </ul>

    <h2>Bring your history over in one upload</h2>
    <p>Your axio spending history can come with you. It’s one file and one review screen.</p>
    <ol>
      <li>In axio’s Money Manager tab, tap your profile at the top right.</li>
      <li>Under Expense Tracking, tap Email Statements. Check Spam or Promotions if the email doesn’t show up.</li>
      <li>Start Aviary, pick “I’m switching apps”, then axio, and upload the CSV from that email, not the PDF.</li>
      <li>Check what Aviary found, then tap “Looks right, set me up”.</li>
    </ol>
    <p>Your categories and transaction history come along. Already using Aviary? Import from Settings instead. That adds your older history and leaves your current budget as it is. <Link href="/sign-in">Sign in to start the import</Link>.</p>

    <Sources checked={COMPARE_CHECKED} links={[
      ['https://play.google.com/store/apps/details?id=com.daamitt.walnut.app', 'axio on Google Play'],
      ['https://www.axio.co.in/', 'axio’s website'],
    ]} />
    <SoftCta title="A budget that doesn’t read your messages" placement="compare_axio">Try Aviary free for 30 days. No SMS access, no bank link, no card to start.</SoftCta>
  </ContentPage>
}

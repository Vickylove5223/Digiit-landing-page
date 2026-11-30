import { getAllPosts } from '@/lib/blog'
import { faqItems } from '@/lib/faq'
import { SITE_URL } from '@/lib/seo'

// Built once at build time from the same data the pages use, so it never goes stale.
export const dynamic = 'force-static'

export function GET() {
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`)
    .join('\n')

  const faq = faqItems.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')

  const body = `# Digiit

> Digiit (by FundiT Finance Limited) gives employees of partner organisations in Nigeria instant, confidential salary-backed loans, repaid automatically through payroll deduction. Employers pay nothing and carry no lending risk. No collateral, no paperwork.

## Key facts
- Provider: Digiit, a product of FundiT Finance Limited, a lender licensed by the Central Bank of Nigeria.
- Who it serves: employees of companies that have partnered with Digiit, and the HR teams that run the benefit.
- How it works: the company signs an agreement and onboards staff; staff activate their Digiit account and request a loan; funds are paid to the employee's bank account; repayments are deducted from salary on payday.
- Cost to employers: none. Loans are funded by Digiit's licensed lending partners, with no impact on the employer's balance sheet.
- Location: 6, Babatunde Jose Street, Off Ademola Adetokunbo, Victoria Island, Lagos, Nigeria.
- Contact: support@digiit.com.ng, +234 708 642 9380 (WhatsApp), Monday to Friday, 08:00 to 17:00 WAT.

## Main pages
- [Home](${SITE_URL}/): How salary-backed loans work for employees and employers
- [About](${SITE_URL}/about): Company, mission, values and leadership
- [Apply](${SITE_URL}/apply): Employee loan application and employer partnership registration
- [Contact](${SITE_URL}/contact): Partnerships, demos and support
- [Blog](${SITE_URL}/blog): Articles on workplace financial wellness, HR and data protection

## Articles
${posts}

## Frequently asked questions
${faq}

## Policies
- [Privacy Policy](${SITE_URL}/privacy)
- [Data Protection Policy](${SITE_URL}/data-protection)
- [Cookie Policy](${SITE_URL}/cookies)
- [Complaints Policy](${SITE_URL}/complaints)
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

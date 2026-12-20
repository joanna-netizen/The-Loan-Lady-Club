import { getCollection } from 'astro:content';

// /llms.txt: a plain-text summary that AI assistants can read to understand
// who Joanna Perry is and which pages to cite. New blog posts are added automatically.
export async function GET() {
  const SITE = 'https://loanladyclub.com';
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const postLines = posts
    .map((p) => `- [${p.data.title}](${SITE}/blog/${p.id}): ${p.data.description}`)
    .join('\n');

  const body = `# The Loan Lady Club, Joanna Perry, California Mortgage Broker

> Joanna Perry (NMLS 243348) is a California mortgage broker and the founder of The Loan Lady Club, a trade name of Xpert Home Lending, Inc. (NMLS 2179191), with a branch office at 6939 Sunrise Blvd, Suite 225, Citrus Heights, CA 95610 (Branch NMLS 2863372). She serves homebuyers and homeowners across California, with an education-first process: every client sees their loan options side by side before committing to anything.

## Who she helps
- First-time homebuyers, including CalHFA down payment assistance programs
- Veterans and active military (VA loans)
- Self-employed borrowers and real estate investors (bank statement and DSCR loans)
- Families helping a parent buy or move (reverse mortgage referrals and conventional options)
- Buyers told "no" elsewhere who want a second opinion

## Loan programs
FHA, VA, conventional, CalHFA, jumbo, DSCR, bridge, renovation and HELOC loans, through 130+ wholesale lending partners.

## How to start
The first step is a free 30-minute phone consultation, with no credit pull: https://link.theradcrm.com/widget/bookings/phone-meeting-joanna

## Key pages
- [About Joanna Perry](${SITE}/joanna-perry)
- [The Buyer's Edge process](${SITE}/buyers-edge)
- [Loan products](${SITE}/loan-products)
- [First-time buyers](${SITE}/first-time-buyers)
- [VA loans](${SITE}/va-loans)
- [Self-employed borrowers](${SITE}/self-employed)
- [Investment properties](${SITE}/investment-properties)
- [Digital HELOC](${SITE}/heloc)
- [Corporate relocation homebuying benefit for California employers](${SITE}/corporate-relocation)
- [The Monthly Roundup email sign-up](${SITE}/subscribe)
- [Blog RSS feed](${SITE}/rss.xml)
- [Refinancing](${SITE}/refinancing)
- [Contact](${SITE}/contact)
- [Blog](${SITE}/blog)

## Blog posts
${postLines}

## Licensing
Joanna Perry, NMLS 243348. The Loan Lady Club, a trade name of Xpert Home Lending, Inc., NMLS 2179191. Branch NMLS 2863372. California Licensed Mortgage Broker. Verify at https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/243348
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

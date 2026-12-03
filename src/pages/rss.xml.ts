import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

// /rss.xml: the blog's feed. Feed readers, AI tools and email automations
// (for example a Zapier "new item in feed" trigger) watch this address.
// New posts appear here automatically when they are merged and deployed.
export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: 'The Loan Lady Club Blog by Joanna Perry, California Mortgage Broker',
    description:
      'Real stories and plain answers about buying, refinancing and investing in California homes, from Joanna Perry (NMLS 243348), The Loan Lady Club.',
    site: context.site ?? 'https://loanladyclub.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}`,
      categories: [post.data.category],
      author: 'joanna@loanlady.club (Joanna Perry)',
      customData: post.data.image
        ? `<enclosure url="https://loanladyclub.com${post.data.image}" type="image/jpeg" length="0" />`
        : undefined,
    })),
    customData: '<language>en-us</language>',
    trailingSlash: false,
  });
}

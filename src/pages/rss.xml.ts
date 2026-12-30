import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const now = new Date();
  const blog = await getCollection('blog', ({ data }) => !data.draft && new Date(data.publishedAt) <= now);
  // Mais recente primeiro: a ordem da colecção é a dos ficheiros, não a das datas.
  const posts = [...blog].sort((a, b) =>
    new Date(b.data.publishedAt).getTime() - new Date(a.data.publishedAt).getTime()
  );
  const site = context.site ?? new URL('https://camarneiro.com');

  const feed = await rss({
    title: 'Bruno Camarneiro | Blog',
    description: 'Thoughts on software engineering, architecture, and building great products.',
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedAt,
      description: post.data.description,
      link: `/blog/${post.id}/`,
    })),
    // O endereço do próprio feed, para os leitores saberem onde o voltar a pedir
    customData: `<language>en-us</language><atom:link href="${new URL('/rss.xml', site).href}" rel="self" type="application/rss+xml" />`,
  });

  // O prefixo `atom` só é válido com o namespace declarado na raiz, que o @astrojs/rss não escreve
  const xml = (await feed.text()).replace(
    '<rss version="2.0"',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"'
  );
  return new Response(xml, { headers: feed.headers });
}

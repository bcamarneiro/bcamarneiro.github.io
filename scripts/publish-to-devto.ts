#!/usr/bin/env node
/**
 * DEV.to Cross-Posting Script
 *
 * This script publishes blog posts to DEV.to using their API.
 *
 * Usage:
 *   npm run publish:devto <post-slug>                 creates a draft on DEV.to
 *   npm run publish:devto <post-slug> -- --publish    publishes it
 *   npm run publish:devto <post-slug> -- --dry-run    prints what would be sent
 *
 * Environment variables:
 *   DEVTO_API_KEY - Your DEV.to API key (get from https://dev.to/settings/extensions)
 *
 * Example:
 *   DEVTO_API_KEY=your_key npm run publish:devto hello-world
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEVTO_API_KEY = process.env.DEVTO_API_KEY;
const DEVTO_API_URL = 'https://dev.to/api/articles';
const SITE_URL = 'https://camarneiro.com';

interface DevToArticle {
  title: string;
  body_markdown: string;
  published: boolean;
  tags?: string[];
  canonical_url?: string;
  series?: string;
  main_image?: string;
  description?: string;
}

interface DevToResponse {
  id: number;
  url: string;
  title: string;
  published: boolean;
}

// DEV.to does not draw mermaid, so each diagram becomes a PNG served by the site
// (public/blog-diagrams/<slug>-<n>.png, made by scripts/diagrams-to-png.mjs).
function diagramsToImages(content: string, slug: string): string {
  let n = 0;
  return content.replace(/^```mermaid[ \t]*\n([\s\S]*?)^```[ \t]*$/gm, (_, code: string) => {
    const file = `blog-diagrams/${slug}-${++n}.png`;
    if (!fs.existsSync(path.join(__dirname, '..', 'public', file))) {
      throw new Error(`Missing public/${file}: run node scripts/diagrams-to-png.mjs ${slug}`);
    }
    const alt = code.match(/accTitle:\s*(.+)/)?.[1].trim() ?? 'Diagram';
    return `![${alt}](${SITE_URL}/${file})`;
  });
}

async function publishToDevTo(slug: string, { publish, dryRun }: { publish: boolean; dryRun: boolean }) {
  if (!DEVTO_API_KEY && !dryRun) {
    console.error('❌ Error: DEVTO_API_KEY environment variable is required');
    console.log('Get your API key from https://dev.to/settings/extensions');
    process.exit(1);
  }

  // Read the blog post
  const postPath = path.join(__dirname, '..', 'src', 'content', 'blog', `${slug}.md`);

  if (!fs.existsSync(postPath)) {
    console.error(`❌ Error: Post not found at ${postPath}`);
    process.exit(1);
  }

  const fileContent = fs.readFileSync(postPath, 'utf-8');
  const { data: frontmatter, content } = matter(fileContent);

  if (frontmatter.draft || new Date(frontmatter.publishedAt) > new Date()) {
    console.error('❌ Error: this post is not live on the site yet, so the canonical URL would be a 404');
    process.exit(1);
  }

  // Check if already published
  if (frontmatter.crosspost?.devTo?.published) {
    console.log('⚠️  This post is already published to DEV.to');
    console.log(`   URL: ${frontmatter.crosspost.devTo.url}`);
    console.log('   To update, use the update command instead.');
    return;
  }

  // Prepare the article for DEV.to
  const canonicalUrl = frontmatter.canonicalUrl || `${SITE_URL}/blog/${slug}/`; // with the slash, like the canonical on the site

  const article: DevToArticle = {
    title: frontmatter.title,
    body_markdown: diagramsToImages(content, slug),
    published: publish,
    tags: frontmatter.tags?.slice(0, 4).map((t: string) => t.replace(/[^a-z0-9]/gi, '').toLowerCase()), // max 4, letters and digits only
    canonical_url: canonicalUrl,
    description: frontmatter.description,
  };

  if (dryRun) {
    console.log(JSON.stringify(article, null, 2));
    return;
  }

  console.log(`📝 Publishing "${frontmatter.title}" to DEV.to...`);
  console.log(`   Canonical URL: ${canonicalUrl}`);
  console.log(`   Tags: ${article.tags?.join(', ') || 'none'}`);
  console.log(`   Status: ${article.published ? 'Published' : 'Draft'}`);

  try {
    const response = await fetch(DEVTO_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': DEVTO_API_KEY!,
      },
      body: JSON.stringify({ article }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`DEV.to API error: ${JSON.stringify(error, null, 2)}`);
    }

    const result: DevToResponse = await response.json();

    console.log('✅ Successfully published to DEV.to!');
    console.log(`   ID: ${result.id}`);
    console.log(`   URL: ${result.url}`);
    console.log('');
    console.log('Next steps:');
    console.log('1. Update your blog post frontmatter with:');
    console.log('');
    console.log('crosspost:');
    console.log('  devTo:');
    console.log('    published: true');
    console.log(`    id: ${result.id}`);
    console.log(`    url: ${result.url}`);
    console.log('');
    console.log('2. For Medium, manually import from:');
    console.log(`   ${canonicalUrl}`);
    console.log('   Go to: https://medium.com/p/import');

  } catch (error) {
    console.error('❌ Error publishing to DEV.to:', error);
    process.exit(1);
  }
}

// Main
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));

if (!slug) {
  console.error('Usage: npm run publish:devto <post-slug>');
  console.error('Example: npm run publish:devto hello-world');
  process.exit(1);
}

await publishToDevTo(slug, { publish: args.includes('--publish'), dryRun: args.includes('--dry-run') });

import type { BlogBlock, BlogPostFull } from './types';
import { blogPosts } from './posts';

function blockText(block: BlogBlock): string {
  switch (block.type) {
    case 'p':
    case 'h2':
    case 'h3':
      return block.text;
    case 'ul':
      return block.items.join(' ');
    case 'table':
      return [...block.headers, ...block.rows.flat()].join(' ');
    case 'cta':
      return `${block.title} ${block.text}`;
    case 'image':
      return block.caption ?? block.alt;
    default:
      return '';
  }
}

export function blogBodyWordCount(body: BlogBlock[]): number {
  const text = body
    .map(blockText)
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return 0;
  return text.split(' ').filter(Boolean).length;
}

function postWordCount(
  post: BlogPostFull | { title?: string; desc?: string; body?: BlogBlock[]; faqs?: { q: string; a: string }[] },
): number {
  const parts = [post.title ?? '', post.desc ?? ''];
  if (post.body?.length) parts.push(post.body.map(blockText).join(' '));
  if ('faqs' in post && post.faqs?.length) {
    parts.push(post.faqs.map((f) => `${f.q} ${f.a}`).join(' '));
  }
  return blogBodyWordCount([{ type: 'p', text: parts.join(' ') } as BlogBlock]);
}

/** Reading time from title, excerpt, body, and FAQs (~200 wpm). */
export function getEffectiveReadTime(
  post: BlogPostFull | { readTime: string; body?: BlogBlock[]; title?: string; desc?: string; faqs?: { q: string; a: string }[] },
): string {
  if (!post.body?.length) return post.readTime;
  const words = postWordCount(post);
  const mins = Math.max(1, Math.min(25, Math.ceil(words / 200)));
  return `${mins} min read`;
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function formatBlogDate(d: Date): string {
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

/** Staggered publish dates from Oct 2025 — spread by list order + length bias. */
const SCHEDULED_DATES = new Map<string, string>(
  blogPosts.map((post, index) => {
    const extra = Math.floor(blogBodyWordCount(post.body) / 900);
    const base = new Date(2025, 9, 12);
    base.setDate(base.getDate() + index * 3 + extra);
    return [post.slug, formatBlogDate(base)];
  }),
);

export function getEffectivePublishDate(post: BlogPostFull): string {
  return SCHEDULED_DATES.get(post.slug) ?? post.date;
}

export function getEffectiveReadMinutes(post: BlogPostFull): number {
  const match = getEffectiveReadTime(post).match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}
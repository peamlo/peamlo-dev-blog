import { getCollection } from 'astro:content';

// Teletext page numbers: home P100, about P199, posts from P201, numbered oldest first.
// ponytail: numbers follow date order, so back-dating a post renumbers the newer ones; add a
// `page` frontmatter field if numbers must never move.
export const HOME_PAGE = 100;
export const ABOUT_PAGE = 199;

// Published posts, newest first, each with its page number.
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  posts.sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  return posts.map((post, i) => ({ post, page: 201 + i })).reverse();
}

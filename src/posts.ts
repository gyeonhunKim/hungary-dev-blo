import { getCollection } from 'astro:content';

// 초안(draft: true)은 로컬 개발 서버에서만 보이고, 실제 사이트에는 올라가지 않습니다.
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

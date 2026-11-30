import { getCollection } from 'astro:content';

// 공개 조건: 초안이 아니고, 발행일(pubDate)이 지난 글.
// 발행일이 미래인 글은 예약 글로, 매일 자동 빌드 때 날짜가 되면 공개됩니다.
// 로컬 개발 서버(npm run dev)에서는 모든 글이 보입니다.
export async function getPosts() {
  // BLOG_NOW로 날짜를 바꿔서 미래 시점의 사이트를 미리 빌드해 볼 수 있습니다 (예: BLOG_NOW=2026-12-31)
  const now = process.env.BLOG_NOW ? new Date(process.env.BLOG_NOW) : new Date();
  const posts = await getCollection(
    'posts',
    ({ data }) => import.meta.env.DEV || (!data.draft && data.pubDate <= now),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

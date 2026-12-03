import type { APIRoute } from 'astro';
import { ARCHIVE_POOL, GALLERY_POOL, archiveOrdered, type GalleryImage } from '@/data/gallery';

/**
 * 门厅客户端数据（modern-web 优化第四期）：轮换池 + 首抽层 + 灯箱片单的
 * 构建期 JSON。src 只存 R2 key（前缀全站同源），客户端以 r2 + '/' + k
 * 还原完整 URL——此前这些数据经 WorksSection 的客户端 import 整体打进
 * chunk（885KB / gzip 309KB），现在只剩一份可独立缓存的 JSON。
 */
const R2 = 'https://r2.xn--seeker-ng2jm403afb4a.club';
const keyOf = (src: string) => src.slice(R2.length + 1);
const slim = (i: GalleryImage) => ({
  k: keyOf(i.src),
  w: i.w,
  h: i.h,
  alt: i.alt,
  author: i.author,
  title: i.title ?? '',
  series: i.series ?? '',
});
const arOf = (i: GalleryImage) => i.w / i.h;

export const GET: APIRoute = () => {
  const data = {
    r2: R2,
    h: ARCHIVE_POOL.filter(i => {
      const ar = arOf(i);
      return ar >= 1.48 && ar <= 1.62;
    }).map(slim),
    v: ARCHIVE_POOL.filter(i => {
      const ar = arOf(i);
      return ar >= 0.657 && ar <= 0.686;
    }).map(slim),
    first: [...GALLERY_POOL, ...ARCHIVE_POOL.filter(i => i.src.endsWith('cover.webp'))].map(slim),
    slides: archiveOrdered().map(i => ({
      k: keyOf(i.src),
      title: i.title ?? '',
      series: i.series ?? '',
      author: i.author,
    })),
  };
  return new Response(JSON.stringify(data).replace(/</g, '\\u003c'), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

/**
 * 全池缩略图管线（Gallery 3.1，用户裁决：R2 除公益「带上她的眼睛」外全部
 * 图片皆可作画廊素材）：R2 原图 → 长边 960 WebP q82 → R2
 * `thumbs/<原 key 去扩展名>.webp` 镜像（gallery/Feiyu.jpg → thumbs/gallery/Feiyu.webp，
 * activities/2026-01/01.webp → thumbs/activities/2026-01/01.webp）。
 * 档案馆网格用缩略图，原图只进灯箱——2100+ 张 2560px 原图直进格子是
 * 「一次几十 MB 的加载」，不是展览级体验。
 *
 * 双档（2026-12-03 起，配 srcset）：
 *   --tier 960（默认）：R2 原图 → 960 档 → thumbs/（桌面 / DPR≥2）
 *   --tier 480：R2 960 档缩略图 → 降采样 480 档 → thumbs-480/（小屏 / DPR1）
 *   480 档从 960 档派生（每张 50–150KB，比重拉 2–5MB 原图快一个量级；
 *   480 显示尺寸下与原图派生不可分辨）。
 *
 * 池范围与 src/data/gallery.ts 的 ARCHIVE_POOL 保持一致：
 * - gallery/*.jpg（问卷精选 33）
 * - activities/**（活动期数 + 追光之旅；剔除画幅 ≥3 或 ≤1/3 的长卷条幅）
 * - 不含 welfare/**（公益「带上她的眼睛」素材，用户明令排除）
 *
 * 用法：
 *   node scripts/make-gallery-thumbs.mjs                  # 960 档生成 → stage
 *   node scripts/make-gallery-thumbs.mjs --upload         # 生成后上传 R2
 *   node scripts/make-gallery-thumbs.mjs --tier 480       # 480 档生成 → stage
 *   node scripts/make-gallery-thumbs.mjs --tier 480 --upload
 *   node scripts/make-gallery-thumbs.mjs --tier 480 --retry-failed
 *       （只重传上一轮失败清单 .gallery-thumbs-stage-t480/failed-keys.json，
 *         并发降为 8；清单为空时提示并退出）
 *
 * ⚠️ R2 immutable 缓存坑：同 key 重传后 CDN 可能仍返旧内容。本管线只写
 * 首次 key（960 → thumbs/、480 → thumbs-480/ 各自独立目录）；若改参数重新
 * 生成，请换新目录（如 thumbs-480-v2/）勿原地覆盖。
 *
 * 上传命令（与 AGENTS.md 约定一致）：
 *   wrangler r2 object put seeker-homepage-assets/<前缀>/<key>.webp \
 *     --file <f> --remote --content-type image/webp \
 *     --cache-control "public, max-age=31536000, immutable"
 */
import { exec as execCb } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const R2 = 'https://r2.xn--seeker-ng2jm403afb4a.club';
const BUCKET = 'seeker-homepage-assets';
const tierIdx = process.argv.indexOf('--tier');
const TIER = tierIdx > -1 ? Number(process.argv[tierIdx + 1]) || 960 : 960;
if (TIER !== 960 && TIER !== 480) {
  throw new Error(`不支持的档位：${TIER}（960 / 480）`);
}
const STAGE = path.resolve(
  TIER === 960 ? '.gallery-thumbs-stage' : `.gallery-thumbs-stage-t${TIER}`,
);
const LONG_EDGE = TIER;
const WEBP_QUALITY = 82;
const R2_PREFIX = TIER === 960 ? 'thumbs' : `thumbs-${TIER}`;
/** 480 档的源 = 960 档缩略图（R2），960 档的源 = 原图 */
const SOURCE_URL = key =>
  TIER === 960
    ? `${R2}/${key.split('/').map(encodeURIComponent).join('/')}`
    : `${R2}/thumbs/${thumbPathOf(key).split('/').map(encodeURIComponent).join('/')}`;
const UPLOAD = process.argv.includes('--upload');
const RETRY_FAILED = process.argv.includes('--retry-failed');
const FAILED_FILE = () => path.join(STAGE, 'failed-keys.json');
const UPLOAD_CONCURRENCY = RETRY_FAILED ? 8 : 20;

/** 池清单：[R2 key, ...]——gallery.ts 问卷层 + activity-image-meta 活动层（剔条幅） */
const keys = [
  // 问卷精选 33：src/data/gallery.ts 内 /gallery/<名>.jpg
  ...(await readFile('src/data/gallery.ts', 'utf8').then(t =>
    [...t.matchAll(/\/gallery\/([^"`]+?)\.jpg/g)].map(m => `gallery/${m[1]}.jpg`),
  )),
  // 活动层：activity-image-meta.ts 全 key，剔画幅 ≥3 或 ≤1/3 长卷
  ...(await readFile('src/lib/activity-image-meta.ts', 'utf8').then(t =>
    [...t.matchAll(/'(activities\/[^']+)': \{ w: (\d+), h: (\d+) \}/g)]
      .filter(([, , w, h]) => {
        const ar = Number(w) / Number(h);
        return ar < 3 && ar > 1 / 3;
      })
      .map(([, k]) => k),
  )),
];

const unique = RETRY_FAILED
  ? await readFile(FAILED_FILE(), 'utf8')
      .then(JSON.parse)
      .catch(() => {
        throw new Error(`失败清单不存在或不可读：${FAILED_FILE()}（先跑一轮 --upload 生成清单）`);
      })
  : [...new Set(keys)];
if (!RETRY_FAILED && unique.length < 2000) {
  throw new Error(`池解析异常：仅 ${unique.length} 项（预期 ~2150）——检查正则与数据文件`);
}
console.log(`全池 ${unique.length} 张（${TIER} 档 → ${R2_PREFIX}/<key>.webp）`);

await mkdir(STAGE, { recursive: true });

/** 简易并发池（上传 20 / 生成 8 worker），任一失败即抛出 */
async function pool(items, worker, width = 8) {
  let i = 0;
  let ok = 0;
  const run = async () => {
    while (i < items.length) {
      const item = items[i++];
      await worker(item);
      ok++;
      if (ok % 100 === 0 || ok === items.length) {
        console.log(`[${ok}/${items.length}]`);
      }
    }
  };
  await Promise.all(Array.from({ length: width }, run));
}

const thumbPathOf = key => key.replace(/\.(jpg|jpeg|png)$/i, '.webp');

console.log(`生成 ${TIER} 档缩略图…`);
await pool(unique, async key => {
  const outFile = path.join(STAGE, thumbPathOf(key));
  try {
    await writeFile(outFile, await readFile(outFile));
    return; // 断点续跑
  } catch {
    /* 首次生成 */
  }
  await mkdir(path.dirname(outFile), { recursive: true });
  let sourceBuf;
  const res = await fetch(SOURCE_URL(key));
  if (res.ok) {
    sourceBuf = Buffer.from(await res.arrayBuffer());
  } else if (res.status === 404 && TIER === 480) {
    // 2026-11 定版后 JPEG 直出的 key（如十一月篇）没有 960 档——回退原图
    const orig = await fetch(`${R2}/${key.split('/').map(encodeURIComponent).join('/')}`);
    if (!orig.ok) {
      throw new Error(`源图拉取失败 ${orig.status}：${key}`);
    }
    sourceBuf = Buffer.from(await orig.arrayBuffer());
  } else {
    throw new Error(`源图拉取失败 ${res.status}：${key}`);
  }
  const webp = await sharp(sourceBuf)
    .resize(LONG_EDGE, LONG_EDGE, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toBuffer();
  await writeFile(outFile, webp);
});

if (!UPLOAD) {
  console.log(`\n已生成 ${unique.length} 张 → ${STAGE}/（未上传，加 --upload 上传 R2）`);
  process.exit(0);
}

console.log(`\n开始上传 ${unique.length} 张到 ${BUCKET}/${R2_PREFIX}/ …`);
// ⚠️ 必须用异步 exec（execSync 会阻塞事件循环把并发池退化成串行，实测教训）。
// npx wrangler 每次 spawn ~2.5s，20 真并发 ≈ 8/s（高并发下 wrangler 有瞬时
// 失败率，--retry-failed 用 8 并发收敛）。单个失败不炸全局：记入 failed，
// 结尾持久化清单（--retry-failed 定向重试）
const exec = promisify(execCb);
const failed = [];
await pool(
  unique,
  async key => {
    const local = path.join(STAGE, thumbPathOf(key));
    const thumbKey = `${R2_PREFIX}/${thumbPathOf(key)}`;
    try {
      await exec(
        `npx wrangler r2 object put ${BUCKET}/${thumbKey} --file "${local}" --remote ` +
          `--content-type image/webp --cache-control "public, max-age=31536000, immutable"`,
      );
    } catch {
      failed.push(key);
    }
  },
  UPLOAD_CONCURRENCY,
);
if (failed.length > 0) {
  await writeFile(FAILED_FILE(), JSON.stringify(failed, null, 1));
  console.error(
    `\n${failed.length} 张上传失败（清单已写 ${FAILED_FILE()}，` + `用 --retry-failed 定向重试）：`,
    failed.slice(0, 10),
  );
  process.exit(1);
}
try {
  await writeFile(FAILED_FILE(), '[]');
} catch {
  /* 清单写不进不影响上传结果 */
}
console.log(`\n上传完成——${TIER} 档全池生效。`);

/**
 * 画廊灯箱共享引擎（首页门厅 WorksSection 与档案馆 /gallery 共用）。
 * 第五期（灯箱重构第 1 步）：手写模拟弹层迁移原生 <dialog> + showModal()——
 * - 顶层渲染：天然压过壳层全部元素（导航 1002 / 进度点 1000 / 七周年角卡
 *   1200），z-index 军备竞赛就此退役；
 * - 焦点圈禁与 Esc 关闭交还平台（showModal 自带；Esc 走 cancel→close）；
 * - 焦点还原：平台在 close 时自动归还，引擎内不再手工记录。
 * （保留：html overflow 锁滚动、触屏轻滑、←→ 翻页、错误态、计数、图注、
 *   「在档案馆查看 →」走廊；portal 到 body 维持不变）
 *
 * 片单制：打开与翻页时经 getSlides() 现读当前片单——门厅传全池展示序
 * （灯箱成为门厅与档案馆之间的走廊，可 ←/→ 翻遍全部作品），档案馆传
 * 洗牌后的墙上序（每次到访随机，墙上位置 ↔ 灯箱位置始终联动）。
 * 计数「N / 总数」永远与片单一致。
 *
 * 触发按钮由调用方绑定（打开序位因页面而异），本引擎只负责灯箱本体；
 * 返回 { open, close } 句柄供调用方打开指定序位。
 *
 * 灯箱 DOM 约定（root 为 <dialog class="gl-lightbox">，内含）：
 *   button.gl-close / button.gl-prev / button.gl-next
 *   .gl-stage > img.gl-img + figcaption.gl-cap（内含 span.gl-cap-text；
 *     archiveHref 提供时自动追加 a.gl-cap-link「在档案馆查看 →」）
 *   p.gl-count
 */

export interface LightboxSlide {
  /** 大图 URL */
  full: string;
  /** 作品名（无题作品传空串） */
  title: string;
  /** 所属系列（活动图期数，如「2021年9月」；无作品名时以「series · @author」呈现） */
  series?: string;
  /** 作者 ID */
  author: string;
}

export interface GalleryLightboxOptions {
  /** 灯箱根元素（<dialog class="gl-lightbox">） */
  root: HTMLDialogElement;
  /** 每次打开/翻页时返回当前片单 */
  getSlides: () => readonly LightboxSlide[];
  /** 提供时，图注下显示「在档案馆查看 →」链接 */
  archiveHref?: string;
  /** 图注格式化（缺省：《title》 @author / series · @author / @author 三分支） */
  captionOf?: (slide: LightboxSlide) => string;
}

export interface GalleryLightboxHandle {
  /** 打开灯箱并定位到片单第 index 项（越界自动回 0） */
  open: (index: number) => void;
  close: () => void;
}

export function initGalleryLightbox({
  root,
  getSlides,
  archiveHref,
  captionOf,
}: GalleryLightboxOptions): GalleryLightboxHandle {
  // Portal 到 body：与文档位置解耦（showModal 本身就在顶层渲染，
  // portal 只是让「灯箱挂在哪」这件事继续与页面结构无关）
  if (root.parentElement !== document.body) {
    document.body.appendChild(root);
  }

  const img = root.querySelector<HTMLImageElement>('.gl-img');
  const capText = root.querySelector<HTMLElement>('.gl-cap-text');
  const cap = root.querySelector<HTMLElement>('.gl-cap');
  const count = root.querySelector<HTMLElement>('.gl-count');

  let current = -1;
  let lastFocus: HTMLElement | null = null;

  const renderSlide = () => {
    const slide = getSlides()[current];
    if (!img || !capText || !count || !slide) {
      return;
    }
    img.classList.remove('gl-img--error');
    img.src = slide.full;
    img.alt = slide.title ? `《${slide.title}》——${slide.author}作品` : `${slide.author}作品`;
    capText.textContent = captionOf
      ? captionOf(slide)
      : slide.title
        ? `《${slide.title}》 @${slide.author}`
        : slide.series
          ? `${slide.series} · @${slide.author}`
          : `@${slide.author}`;
    count.textContent = `${current + 1} / ${getSlides().length}`;
  };

  /** 滚动锁：html overflow 方案天然保留滚动位置（原生弹层不做滚动锁） */
  const syncScrollLock = () => {
    document.documentElement.style.overflow = root.open ? 'hidden' : '';
  };

  const openLightbox = (index: number) => {
    const total = getSlides().length;
    if (total === 0 || root.open) {
      return;
    }
    current = index >= 0 && index < total ? index : 0;
    renderSlide();
    lastFocus = document.activeElement as HTMLElement | null;
    root.showModal();
    syncScrollLock();
    root.querySelector<HTMLElement>('.gl-close')?.focus();
  };

  const closeLightbox = () => {
    if (root.open) {
      root.close();
    }
  };

  // 原生关闭（Esc→cancel、关闭按钮、背景点按）统一走 close 事件收尾：
  // 滚动锁解除、计数复位、焦点归还
  root.addEventListener('close', () => {
    current = -1;
    document.documentElement.style.overflow = '';
    lastFocus?.focus();
    lastFocus = null;
  });

  const step = (delta: number) => {
    if (!root.open) {
      return;
    }
    const total = getSlides().length;
    if (total === 0) {
      return;
    }
    current = (current + delta + total) % total;
    renderSlide();
  };

  root.querySelector('.gl-close')?.addEventListener('click', closeLightbox);
  root.querySelector('.gl-prev')?.addEventListener('click', () => step(-1));
  root.querySelector('.gl-next')?.addEventListener('click', () => step(1));
  // 点背景关闭（::backdrop 与弹层本体的点击都以 dialog 元素为目标；
  // 点在图片/按钮上不关）
  root.addEventListener('click', e => {
    if (e.target === root) {
      closeLightbox();
    }
  });

  // 键盘：←→ 翻页（Esc 关闭由原生 cancel→close 处理；Tab 焦点圈禁
  // 由 showModal 自带，引擎不再手工圈禁）
  document.addEventListener('keydown', e => {
    if (!root.open) {
      return;
    }
    if (e.key === 'ArrowRight') {
      step(1);
    } else if (e.key === 'ArrowLeft') {
      step(-1);
    }
  });

  // 触屏左右轻滑切换
  let touchX = 0;
  let touchY = 0;
  root.addEventListener(
    'touchstart',
    e => {
      const t = e.touches[0];
      if (t) {
        touchX = t.clientX;
        touchY = t.clientY;
      }
    },
    { passive: true },
  );
  root.addEventListener(
    'touchend',
    e => {
      const t = e.changedTouches[0];
      if (!t) {
        return;
      }
      const dx = t.clientX - touchX;
      const dy = t.clientY - touchY;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        step(dx < 0 ? 1 : -1);
      }
    },
    { passive: true },
  );

  // 加载失败：可理解的错误态，灯箱仍可关闭/切换
  img?.addEventListener('error', () => {
    if (current < 0 || !capText || !count) {
      return;
    }
    img.classList.add('gl-img--error');
    capText.textContent = '图片加载失败——请检查网络后重试，仍可切换其他作品或关闭查看器。';
    count.textContent = `${current + 1} / ${getSlides().length}`;
  });

  // 「在档案馆查看 →」：门厅灯箱成为通往档案馆的走廊
  if (archiveHref && cap) {
    const link = document.createElement('a');
    link.className = 'gl-cap-link';
    link.href = archiveHref;
    link.textContent = '在档案馆查看 →';
    cap.appendChild(link);
  }

  return { open: openLightbox, close: closeLightbox };
}

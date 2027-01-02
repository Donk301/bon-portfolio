/* One portfolio catalogue: home, direct case pages, and previous/next links. */
(() => {
  'use strict';
  const works = [
  {
    "title": "APP设计",
    "meta": "给千万长辈做减法，比做加法难十倍",
    "href": "./work-app-design.html",
    "cover": "./assets/hongsong-xuetang/shiguang-park-cover-1920.png",
    "id": "hongsong-xuetang",
    "slug": "work-app-design",
    "aliases": []
  },
  {
    "title": "运营自动化Agent",
    "meta": "C4D 与多尺寸自动排版，准点下班的秘密武器",
    "href": "./work-operation-agent.html",
    "cover": "./assets/covers/cover-05-hongsong-ad-agent.png",
    "id": "hongsong-ad-design",
    "slug": "work-operation-agent",
    "aliases": []
  },
  {
    "title": "设计系统搭建AI",
    "meta": "把组件库喂给 AI，让规范自己跑起来",
    "href": "./work-ai-design-system.html",
    "cover": "./assets/covers/cover-01-design-skill.png",
    "id": "hongsong-ai-design-system",
    "slug": "work-ai-design-system",
    "aliases": []
  },
  {
    "title": "运营活动视觉",
    "meta": "兴趣课程 · 节日活动 · 全渠道运营物料",
    "href": "./work-operation-visual.html",
    "cover": "./assets/hongsong-campaign/main-kv-16x9.jpg",
    "id": "hongsong-campaigns",
    "slug": "work-operation-visual",
    "aliases": [
      "hongsong-campaign"
    ]
  },
  {
    "title": "品牌视觉",
    "meta": "品牌识别 · 三维标志延展 · 品牌传播",
    "href": "./work-brand-visual.html",
    "cover": "./assets/covers/cover-03-brand-cinema.png",
    "id": "hongsong-brand",
    "slug": "work-brand-visual",
    "aliases": []
  },
  {
    "title": "3A视觉",
    "meta": "暗黑奇幻 3A，认真过一把游戏美术瘾",
    "href": "./work-3a-visual.html",
    "cover": "./assets/covers/cover-04-blade-of-blood.png",
    "id": "blade-of-blood",
    "slug": "work-3a-visual",
    "aliases": []
  }
];
  const home = './#works';
  const resolve = id => works.find(work => work.id === id || work.slug === id || work.aliases.includes(id));
  function redirectLegacy(id) {
    const work = resolve(id);
    if (!work) return false;
    const target = new URL(work.href, location.href);
    const params = new URLSearchParams(location.search);
    params.delete('legacy');
    params.delete('from');
    target.search = params.toString();
    if (!location.hash.startsWith('#work/')) target.hash = location.hash;
    location.replace(target.href);
    return true;
  }
  function mountFooter(footer, id, scrollTarget = window) {
    if (!footer || footer.dataset.mounted === id) return;
    footer.dataset.mounted = id;
    const work = resolve(id), i = works.indexOf(work);
    const previous = i > 0 ? works[i - 1] : null;
    const next = i >= 0 && i < works.length - 1 ? works[i + 1] : null;
    const link = (item, direction) => {
      const a = document.createElement('a');
      a.className = 'work-footer-link work-footer-' + direction;
      a.href = item ? item.href : home;
      const label = document.createElement('span');
      label.textContent = item ? item.title : '作品集';
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = direction === 'prev' ? '←' : '→';
      a.setAttribute('aria-label', (item ? (direction === 'prev' ? '上一个作品：' : '下一个作品：') + item.title : '返回作品集'));
      if (direction === 'prev') a.append(arrow, label); else a.append(label, arrow);
      return a;
    };
    const top = document.createElement('button');
    top.className = 'work-footer-top';
    top.type = 'button';
    top.textContent = '返回顶部 ↑';
    top.addEventListener('click', () => scrollTarget?.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
    const center = document.createElement('div');
    center.className = 'work-footer-center';
    const homeLink = document.createElement('a');
    homeLink.className = 'work-footer-link work-footer-home';
    homeLink.href = home;
    homeLink.textContent = '作品集';
    homeLink.setAttribute('aria-label', '返回作品集');
    center.append(homeLink, top);
    const empty = () => document.createElement('span');
    footer.replaceChildren(previous ? link(previous, 'prev') : empty(), center, next ? link(next, 'next') : empty());
  }
  window.BON_SITE = { works, home, resolve, redirectLegacy, mountFooter };
  document.addEventListener('DOMContentLoaded', () => {
    const id = document.body.dataset.workId;
    if (id) mountFooter(document.querySelector('[data-work-footer]'), id);
    if (document.body.dataset.renderProject) {
      const blur = document.querySelector('.gradual-blur-overlay');
      if (blur) {
        const update = () => blur.classList.toggle('is-visible', window.scrollY > 80);
        window.addEventListener('scroll', update, { passive: true });
        update();
      }
    }
  });
})();

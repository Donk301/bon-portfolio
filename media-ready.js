// Native lazy loading remains the fallback. Warm nearby work without blocking navigation.
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const limited = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '');
  const seen = new WeakSet();
  const warm = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      warm.unobserve(target);
      if (target instanceof HTMLImageElement) target.loading = 'eager';
      else if (!limited && !motion.matches && target.paused && !target.readyState)
        target.preload = 'metadata';
    }
  }, { rootMargin: limited ? '180px 0px' : Math.min(1600, innerHeight * 1.5) + 'px 0px' });

  function ready(img) {
    if (!img.naturalWidth || img.dataset.shown) return;
    img.dataset.shown = '1';
    if (!motion.matches && img.hasAttribute('data-preview') && img.animate) {
      img.animate([{filter:'blur(4px)', opacity:.75}, {filter:'blur(0)', opacity:1}],
        {duration:280, easing:'ease-out'});
    }
    if (img.hasAttribute('data-preview')) img.style.backgroundImage = '';
  }
  function retry(img) {
    if (img.dataset.retried || !img.src) return;
    img.dataset.retried = '1';
    const src = img.src;
    setTimeout(() => {
      if (!img.isConnected || img.naturalWidth || img.src !== src) return;
      if (img.srcset) img.removeAttribute('srcset'); // original image
      else img.src = src;
    }, 650);
  }
  function watch(node) {
    if (seen.has(node)) return;
    seen.add(node);
    if (node instanceof HTMLImageElement) {
      node.addEventListener('load', () => ready(node));
      node.addEventListener('error', () => retry(node));
      if (node.complete && node.src) {
        if (node.naturalWidth) { ready(node); return; }
        retry(node);
      }
    }
    if (warm) warm.observe(node);
  }
  const selector = 'img[data-fast],video[preload="none"]';
  function scan(root) {
    if (root.matches?.(selector)) watch(root);
    root.querySelectorAll(selector).forEach(watch);
  }
  scan(document);
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) if (node.nodeType === 1) scan(node);
      for (const node of record.removedNodes) if (node.nodeType === 1 && warm) {
        warm.unobserve(node);
        node.querySelectorAll(selector).forEach(el => warm.unobserve(el));
      }
    }
  }).observe(document.body, {childList:true, subtree:true});
})();

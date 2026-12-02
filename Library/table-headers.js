// A horizontal scroll container also becomes the containing scrollport for a sticky header.
// Offset the native sticky header when the page scrolls that container above the viewport.
(() => {
  const tables = 'table:has(> thead), [data-name="Table"]:has(> [data-name="Header"])';
  const frames = 'iframe.analytics-report-content, iframe#merchant-screen';
  let outerViewport;
  let pending = false;
  const previousFrames = new WeakMap();

  function scrollport(element) {
    for (let parent = element.parentElement; parent && parent !== document.documentElement; parent = parent.parentElement) {
      if (parent === document.scrollingElement) break;
      if (parent === document.body && getComputedStyle(document.documentElement).overflowY === 'visible') break;
      if (/^(auto|scroll|hidden|overlay)$/.test(getComputedStyle(parent).overflowY)) return parent;
    }
    return null;
  }

  function update() {
    pending = false;
    const viewportTop = outerViewport?.top ?? 0;
    const viewportHeight = outerViewport?.height ?? document.documentElement.clientHeight;
    for (const table of document.querySelectorAll(tables)) {
      const head = table.tHead || table.querySelector(':scope > [data-name="Header"]');
      const rect = table.getBoundingClientRect();
      if (!rect.width || (rect.height <= viewportHeight && !table.matches('.entity-table'))) {
        if (head.hasAttribute('data-viewport-sticky')) {
          head.removeAttribute('data-viewport-sticky');
          head.style.removeProperty('--table-sticky-top');
        }
        continue;
      }
      const port = scrollport(head);
      const portTop = port ? port.getBoundingClientRect().top + port.clientTop : 0;
      const inset = Math.max(0, viewportTop - portTop) + 'px';
      if (!head.hasAttribute('data-viewport-sticky')) head.setAttribute('data-viewport-sticky', '');
      if (head.style.getPropertyValue('--table-sticky-top') !== inset) head.style.setProperty('--table-sticky-top', inset);
    }

    for (const frame of document.querySelectorAll(frames)) {
      const rect = frame.getBoundingClientRect();
      if (!rect.height || !frame.contentWindow) continue;
      const top = Math.max(0, viewportTop - rect.top);
      const height = Math.min(viewportHeight, rect.height);
      const previous = previousFrames.get(frame);
      if (previous?.top === top && previous.height === height) continue;
      previousFrames.set(frame, {top, height});
      frame.contentWindow.postMessage({type:'table-viewport', top, height}, '*');
    }
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('message', event => {
    if (parent === window || event.source !== parent || event.data?.type !== 'table-viewport') return;
    const {top, height} = event.data;
    if (!Number.isFinite(top) || !Number.isFinite(height) || height <= 0) return;
    outerViewport = {top, height};
    schedule();
  });
  document.addEventListener('load', event => {
    if (event.target.matches?.(frames)) {
      previousFrames.delete(event.target);
      schedule();
    }
  }, true);
  document.addEventListener('scroll', schedule, {capture:true, passive:true});
  window.addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(document.documentElement);
  new MutationObserver(schedule).observe(document.body, {childList:true, subtree:true});
  schedule();
})();

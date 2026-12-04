// The static prototype simulates a shared job using one start time per workspace.
const workspacePreparation = (() => {
  // The walkthrough stages its own transitions while swapping child documents.
  if(document.currentScript.hasAttribute('data-entry-transition') && window.name!=='mavam-onboarding-walkthrough'){
    const motion=document.createElement('style');
    motion.textContent='@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}::view-transition-group(root){animation-duration:220ms}}';
    document.head.append(motion);
  }
  const tracker = new URL('preparing-promo.html', document.currentScript.src);
  const duration = 60000;
  const recordKey = slug => 'mavam.preparing.' + slug;
  const contextKey = 'mavam.preparing.context';
  function read(slug) {
    const value = Number(localStorage.getItem(recordKey(slug)));
    return Number.isFinite(value) && value > 0 ? value : 0;
  }
  function queue(org, newlyCreated = false) {
    const key = recordKey(org.slug);
    if (newlyCreated || localStorage.getItem(key) === null) localStorage.setItem(key, 'pending');
  }
  function begin(org, started = Date.now()) {
    const existing = read(org.slug);
    if (existing) return existing;
    localStorage.setItem(recordKey(org.slug), String(started));
    return started;
  }
  function onVisible(callback) {
    if (window.name==='mavam-onboarding-walkthrough' && window.frameElement?.closest('[data-pending]')) {
      window.addEventListener('walkthrough-visible',callback,{once:true});
    } else callback();
  }
  function navigatePage(target, replace = true) {
    const url = new URL(target,location.href);
    if (window.frameElement && window.name === 'mavam-onboarding-walkthrough' &&
        parent.navigateWalkthroughPage?.(window,url.href)) return;
    if (replace) location.replace(url);
    else location.assign(url);
  }
  function guard(org, next, surface = 'portal', entry = 'onboarding') {
    if (!org?.slug) return false;
    const started = read(org.slug);
    const pending = localStorage.getItem(recordKey(org.slug)) === 'pending';
    if (!pending && (!started || Date.now() - started >= duration)) return false;
    const url = new URL(tracker);
    url.search = new URLSearchParams({workspace:org.slug, business:org.name, role:org.role || 'Owner', next, surface, entry});
    if (started) url.searchParams.set('started', started);
    sessionStorage.setItem(contextKey, JSON.stringify(org));
    navigatePage(url);
    return true;
  }
  function openMerchant(org, entry, requestedRoute) {
    const stored = JSON.parse(localStorage.getItem('portal.setup.' + org.slug) || 'null');
    const hasConnections = stored?.state?.engineState?.connections?.some(row => row.status === 'connected');
    // Rina's established business is the populated merchant demo. New businesses own their stores.
    const merchantPreview = !stored?.state?.engineState?.connections?.length && (org.merchantPreview || org.slug === 'rinas-glow' && !org.id);
    const route = requestedRoute || (merchantPreview || hasConnections ? 'overview' : 'settings/getting-started');
    const next = '#/' + route;
    sessionStorage.setItem('mavam.setup.chooser', entry);
    sessionStorage.setItem('mavam.setup.workspace', JSON.stringify({
      id:org.slug, name:org.name, role:org.role, merchantPreview
    }));
    if (!guard(org,next,'portal',entry)) {
      navigatePage('../index.html?' + new URLSearchParams({workspace:org.slug}) + next);
    }
  }
  function guardPortal() {
    if (parent !== window) return false;
    const params = new URLSearchParams(location.hash.split('?')[1]);
    const known = JSON.parse(sessionStorage.getItem(contextKey) || 'null');
    const scope = new URLSearchParams(location.search).get('workspace');
    const org = params.has('workspace')
      ? {slug:params.get('workspace'),name:params.get('business') || 'Your organization',role:params.get('role')}
      : (scope === known?.slug ? known : null);
    const redirected = guard(org, location.hash || '#/ai/chat');
    if (redirected) document.documentElement.style.visibility = 'hidden';
    return redirected;
  }
  function clear() { sessionStorage.removeItem(contextKey); }
  function focusOnArrival() {
    if (!sessionStorage.getItem('mavam.preparing.focus')) return;
    sessionStorage.removeItem('mavam.preparing.focus');
    const main = document.querySelector('main');
    if (main) { main.tabIndex = -1; main.focus({preventScroll:true}); }
  }
  return {duration, read, queue, begin, onVisible, navigatePage, guard, openMerchant, guardPortal, clear, focusOnArrival};
})();

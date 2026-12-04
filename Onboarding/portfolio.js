// Present the library's live lender book in the onboarding walkthrough.
window.mountLenderPortfolio = async function mountLenderPortfolio({
  React, createRoot, Portfolio, Detail, TooltipProvider, Router, router, useBook,
  persona, watchlist, accessLog
}) {
  function loadLibraryScript(name) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      if (name === 'colors') script.dataset.paletteRoot = ':root[data-portfolio][data-console]';
      script.onload = resolve;
      script.onerror = reject;
      script.src = '../' + name + '.js' + (name === 'colors' ? '?v=portfolio-palette' : '');
      document.head.append(script);
    });
  }

  await loadLibraryScript('colors');
  await loadLibraryScript('theme-palette');
  applyLibraryPalette('light', 'lender');
  await loadLibraryScript('button-variants');
  await Promise.all([persona, watchlist, accessLog].map(store => store.persist.rehydrate()));
  persona.getState().setActingPersona('fi-sari');
  document.title = 'MSME portfolio · Mavam';
  const el = React.createElement;

  function openRoute(route) {
    const url = new URL(route, location.href);
    if (url.pathname === '/' || url.pathname.startsWith('/msme/')) {
      location.hash = url.pathname === '/' ? '' : url.pathname;
    }
  }

  router.push = openRoute;
  // Library story links are inert in the catalogue. Activate the actual detail view here.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link && /^\/(?:msme\/[^/]+|)$/.test(link.getAttribute('href'))) {
      event.preventDefault();
      openRoute(link.getAttribute('href'));
    }
  }, true);

  function Screen() {
    const [route, setRoute] = React.useState(location.hash.slice(1));
    const book = useBook();
    const merchant = book.find(row => '/msme/' + row.id === route);
    React.useEffect(() => {
      const onRouteChange = () => {
        setRoute(location.hash.slice(1));
        window.scrollTo(0, 0);
      };
      window.addEventListener('hashchange', onRouteChange);
      return () => window.removeEventListener('hashchange', onRouteChange);
    }, []);
    return el(Router, {pathname: route || '/', search: location.search},
      el('main', {id: 'main'}, el('div', {id: 'screen', className: merchant ? 'portfolio-detail' : 'portfolio-page'},
        merchant ? el(Detail, {msme: merchant}) : el(Portfolio))));
  }

  createRoot(document.getElementById('gx-root')).render(el(TooltipProvider, {delayDuration: 0}, el(Screen)));
};

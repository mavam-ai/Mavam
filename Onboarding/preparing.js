(() => {
  const labels = [
    'Register the workspace', 'Choose where its data is hosted', 'Prepare its encryption key',
    'Ask each module to set it up', 'Wait for every module to confirm', 'Confirm the workspace is ready'
  ];
  const promo = typeof preparationArtwork !== 'undefined' ? preparationArtwork : null;
  const firstErrors = {
    unbound: 'This sign-in is not bound to one organization with a workspace. Choose your organization again.',
    refused: 'Your sign-in was refused while checking your workspace. Sign in again.',
    offline: 'The platform did not answer. Try again in a moment.',
    unreadable: "Your workspace's status could not be read."
  };
  const el = id => document.getElementById(id);
  const url = new URL(location.href);
  // Local files can update the fragment but some browsers forbid rewriting the query.
  if (url.protocol === 'file:' && url.hash.startsWith('#tracker=')) {
    url.search = decodeURIComponent(url.hash.slice(9));
  }
  function rememberUrl() {
    if (url.protocol === 'file:') {
      history.replaceState(null, '', '#tracker=' + encodeURIComponent(url.search));
    } else {
      history.replaceState(null, '', url);
    }
  }
  const params = url.searchParams;
  const demo = !params.has('workspace') || params.get('preview') === '1';
  if (!params.has('workspace')) {
    params.set('workspace','preview-' + crypto.randomUUID());
    params.set('business',"Rina's Glow Skincare");
    params.set('preview','1');
  }
  const org = {slug:params.get('workspace'),name:params.get('business') || 'Your organization',role:params.get('role') || 'Owner'};
  const entry = params.get('entry') === 'login' ? 'login' : 'onboarding';
  const requested = params.get('next');
  const onboard = params.get('surface') === 'onboarding' && /^#[\w/-]+$/.test(requested || '');
  const destination = new URL(onboard ? 'index.html' : '../index.html', location.href);
  destination.hash = onboard || /^#\/[\w/-]+(?:\?.*)?$/.test(requested || '') ? requested
    : '/settings/getting-started?' + new URLSearchParams({workspace:org.slug,business:org.name,role:org.role});
  if (!onboard) destination.searchParams.set('workspace',org.slug);
  let started, interval, haveResponse = false, lastStep = -1, refreshFailures = 0;
  const mode = () => params.get('state');
  const title = el('title');
  const rows = labels.map((label,index) => {
    const row = document.createElement('li');
    row.style.setProperty('--step-index', index);
    row.innerHTML = '<span class="mark" aria-hidden="true"></span><span></span><span class="step-word"></span>';
    row.children[1].textContent = label;
    el('steps').append(row);
    return row;
  });
  function dismissFault() {
    params.delete('state');
    rememberUrl();
  }
  function leave(action) {
    workspacePreparation.clear();
    if (entry === 'login') workspacePreparation.navigatePage('../Login%20scenario/index.html?preparation-action=' + action);
    else workspacePreparation.navigatePage('index.html#' + (action === 'signout' ? 'end-session' : demo ? 'demo/preparation-choose' : 'choose'));
  }
  function actions(items) {
    el('actions').replaceChildren(...items.map(([text,fn]) => {
      const button = document.createElement('button');
      button.textContent = text;
      button.onclick = fn;
      return button;
    }));
  }
  function error(heading, detail, items, keepSteps = false) {
    clearInterval(interval);
    title.textContent = heading;
    el('intro').textContent = detail;
    el('tracker').hidden = !keepSteps;
    actions(items);
    title.focus();
  }
  function retry() {
    dismissFault();
    actions([]);
    check();
  }
  function readStatus() {
    if (!navigator.onLine || Object.hasOwn(firstErrors, mode())) throw new Error(mode() || 'offline');
    const elapsed = Math.max(0, Date.now() - started);
    const fraction = Math.min(1, elapsed / workspacePreparation.duration);
    const index = Math.min(labels.length-1, Math.floor(fraction * labels.length));
    if (mode() === 'refresh' && haveResponse && refreshFailures++ < 2) throw new Error('offline');
    const stopped = mode() === 'stopped' && index >= 2;
    return {fraction,index,stopped,remaining:Math.ceil((1-fraction)*60)};
  }
  function refresh() {
    let status;
    try { status = readStatus(); }
    catch (err) {
      if (haveResponse) {
        el('warning').textContent = 'The latest progress could not be read. Trying again.';
        return;
      }
      error("Your workspace's status could not be read",firstErrors[err.message] || firstErrors.unreadable,
        [['Try again',retry],['Choose another organization',()=>leave('choose')],['Sign out',()=>leave('signout')]]);
      return;
    }
    const {fraction,index,remaining,stopped} = status;
    if (fraction === 1 && !stopped) {
      clearInterval(interval);
      workspacePreparation.clear();
      if (!onboard) {
        const previous = JSON.parse(sessionStorage.getItem('mavam.setup.workspace') || 'null');
        if (previous?.id !== org.slug) {
          sessionStorage.setItem('mavam.setup.workspace',JSON.stringify({id:org.slug,name:org.name,role:org.role}));
        }
      }
      sessionStorage.setItem('mavam.preparing.focus','1');
      workspacePreparation.navigatePage(destination);
      return;
    }
    const step = stopped ? 2 : index;
    let assembleFirst = false;
    if (!haveResponse) {
      if (promo) {
        const visitKey = 'mavam.preparing.seen.' + org.slug;
        const firstVisit = sessionStorage.getItem(visitKey) !== String(started);
        if (firstVisit) {
          sessionStorage.setItem(visitKey, String(started));
          document.body.classList.add('prep-entering');
          assembleFirst = step === 0 && workspacePreparation.duration / labels.length - (Date.now() - started) > 2600;
        }
      }
      title.textContent = 'Preparing your workspace';
      const lead = org.name + ' opens as soon as its workspace is ready. You can leave this page;';
      const ending = 'the preparation continues without it.';
      if (promo) {
        el('intro').replaceChildren(lead, document.createElement('br'), ending);
      } else {
        el('intro').textContent = lead + ' ' + ending;
      }
      el('tracker').hidden = false;
    }
    haveResponse = true;
    el('warning').textContent = '';
    const stepLabel = mode() === 'unknown' && step === 0 ? 'Another preparation step' : labels[step];
    if (lastStep !== step) {
      el('step').textContent = 'Step ' + (step+1) + ' of ' + labels.length + ': ' + stepLabel;
      if (promo) promo.show(step, assembleFirst);
      lastStep = step;
    }
    el('meter').value = stopped ? 100 * step / labels.length : Math.round(fraction * 100);
    el('eta').textContent = stopped ? '' : remaining <= 5 ? 'A few seconds left' : remaining >= 60 ? 'About 1 minute left' : 'About ' + remaining + ' seconds left';
    rows.forEach((row,i) => {
      const word = i === step && stopped ? 'stopped' : i < step ? (mode() === 'skipped' && i === 1 ? 'not needed' : 'done') : i === step ? 'in progress' : 'not started';
      row.dataset.status = word;
      if (i === step && !stopped) row.setAttribute('aria-current','step');
      else row.removeAttribute('aria-current');
      row.children[0].textContent = word === 'stopped' ? '!' : '';
      row.children[1].textContent = promo ? promo.label(i) : i === step ? stepLabel : labels[i];
      if (promo) row.setAttribute('aria-label', labels[i] + ', ' + word);
      row.children[2].textContent = word;
    });
    if (stopped) error('Your workspace could not be prepared','The platform stopped before your workspace was ready. Check again, or choose another organization.',
      [['Check again',retry],['Choose another organization',()=>leave('choose')]],true);
  }
  function check() {
    clearInterval(interval);
    if (!promo) title.textContent = 'Checking your workspace…';
    el('intro').textContent = '';
    el('tracker').hidden = true;
    haveResponse = false;
    try {
      const seed = Number(params.get('started'));
      started = workspacePreparation.begin(org,seed > 0 && seed <= Date.now() ? seed : Date.now());
      params.set('started',String(started));
      rememberUrl();
      const alternate = el('variant');
      if (alternate) {
        const target = new URL(alternate.getAttribute('href'), location.href);
        target.search = params.toString();
        alternate.href = target.href;
      }
      if (mode() === 'load') throw new Error('load');
    } catch {
      error('This page could not finish loading.','Reload to try again.',[['Reload',()=>{dismissFault();location.reload()}]]);
      return;
    }
    interval = setInterval(refresh,2000);
    refresh();
  }
  window.addEventListener('pageshow', event => { if (event.persisted) check(); });
  window.addEventListener('pagehide', () => clearInterval(interval));
  workspacePreparation.onVisible(()=>{
    check();
    document.body.classList.remove('prep-initializing');
  });
})();

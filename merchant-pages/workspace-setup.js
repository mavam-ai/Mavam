// This checklist lives in the merchant shell. Its buttons open the Team and Integrations dialogs.
const workspaceSetup = (() => {
  const host = document.getElementById('workspace-setup');
  const ring = createWorkspaceRing();
  const steps = [
    {id:'google', logo:'google-ads', title:'Connect Google Ads', description:'See campaign spend and performance.'},
    {id:'meta', logo:'meta-ads', title:'Connect Meta Ads', description:'Track Facebook and Instagram campaigns.'},
    {id:'invite', glyph:'nav-i-users', title:'Invite your team', description:'Give colleagues access to their modules.'},
    {id:'overview', glyph:'nav-i-layout-dashboard', title:'Start managing your campaigns', description:'Review campaign performance in Overview.'}
  ];
  const preview = {id:'workspace-preview', name:'Your workspace'};
  const sessionKey = 'mavam.setup.workspace';
  const url = new URL(location.href);
  const requested = url.searchParams.get('workspace');
  const saved = JSON.parse(sessionStorage.getItem(sessionKey) || 'null');
  let business = requested && saved?.id === requested ? saved : preview;
  let scoped = Boolean(requested && business.id === requested);
  if (requested && !scoped) location.replace('Login%20scenario/index.html?preparation-action=choose');

  function setupLink(path) {
    const target = new URL(location.href);
    target.searchParams.set('workspace',business.id);
    target.hash = '/' + path;
    return target.href;
  }
  let pending = '';
  const root = document.documentElement;
  let arrivalTimer;
  let arrivalLoad;
  const main = host.closest('main');
  function finishArrival() {
    clearTimeout(arrivalTimer);
    if(arrivalLoad)window.removeEventListener('load',arrivalLoad);
    arrivalLoad=null;
    main.removeAttribute('aria-busy');
    delete root.dataset.setupArrival;
    delete root.dataset.appArrival;
    host.inert = false;
    host.removeAttribute('aria-busy');
  }
  function startArrival(isSetup) {
    root.toggleAttribute('data-app-arrival',!isSetup);
    root.dataset.setupArrival = 'loading';
    main.setAttribute('aria-busy','true');
    host.inert = true;
    host.setAttribute('aria-busy','true');
    const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function reveal() {
      if (document.readyState!=='complete') {
        arrivalLoad=reveal;
        window.addEventListener('load',reveal,{once:true});
        return;
      }
      main.removeAttribute('aria-busy');
      host.inert = false;
      host.removeAttribute('aria-busy');
      root.dataset.setupArrival = 'revealing';
      if(isSetup){
        draw(true);
        host.dispatchEvent(new Event('workspace-revealed'));
      }
      if(reduced)finishArrival();
      else arrivalTimer = setTimeout(finishArrival, 240);
    }
    if(reduced)reveal();
    else arrivalTimer = setTimeout(reveal, 950);
  }
  function progress() {
    return JSON.parse(localStorage.getItem('mavam.setup.progress.' + business.id) || '{}');
  }
  function saveProgress(changes) {
    localStorage.setItem('mavam.setup.progress.' + business.id, JSON.stringify({...progress(), ...changes}));
  }
  function resetSteps() {
    const storeKey = 'portal.setup.' + business.id;
    const snapshot = JSON.parse(localStorage.getItem(storeKey) || 'null');
    const engine = snapshot?.state?.engineState;
    if (engine) {
      engine.connections = engine.connections.filter(row => row.providerId !== 'google' && row.providerId !== 'meta');
      localStorage.setItem(storeKey, JSON.stringify(snapshot));
    }
    const invitesAtReset = engine?.audit?.filter(event => event.tool === 'team.invite').length || 0;
    localStorage.setItem('mavam.setup.progress.' + business.id, JSON.stringify({invitesAtReset}));
  }
  function draw(welcome = false) {
    const done = progress();
    const count = steps.filter(step => done[step.id]).length;
    const canAct = id => id === 'overview' || !business.role || business.role === 'Owner' || (id !== 'invite' && business.role === 'Ads manager');
    const next = steps.find(step => !done[step.id] && canAct(step.id));
    const rows = steps.map(step => {
      const invite = step.id === 'invite';
      const overview = step.id === 'overview';
      let control;
      const variant = next === step ? 'Primary' : 'Secondary';
      const attrs = 'class="nova-demo setup-action" data-size="36" data-variant="' + variant + '"';
      if (overview) {
        control = '<a ' + attrs + ' href="#/overview" data-setup-overview>Go to Overview</a>';
      } else {
        const label = invite ? (done.invite ? 'Invite more' : 'Invite') : (done[step.id] ? 'Manage' : 'Connect');
        const actionAttrs = attrs + ' aria-label="' + label + ' · ' + step.title.replace('Connect ', '') + '"';
        control = !canAct(step.id) ? '<small>'+ (invite ? 'Owner access required' : 'Ads manager access required') + '</small>' : !invite && done[step.id]
          ? '<a ' + actionAttrs + ' href="' + setupLink('integrations/' + step.id) + '">Manage</a>'
          : '<button type="button" ' + actionAttrs + ' data-setup-action="' + step.id + '">' + label + '</button>';
      }
      const complete = Boolean(done[step.id]);
      const marker = '<span class="setup-step-marker" data-complete="' + complete + '" role="img" aria-label="' +
        (complete ? 'Completed' : 'Not completed') + '"></span>';
      const icon = step.glyph ? '<svg class="nav-glyph" aria-hidden="true"><use href="#' + step.glyph + '"></use></svg>'
        : '<img alt="" src="Onboarding/assets/' + step.logo + '.svg">';
      return '<li class="setup-step">' + marker + '<span class="setup-avatar">' + icon + '</span><div class="setup-step-copy"><div class="setup-row-title"><h3>' + step.title + '</h3></div><p>' + step.description + '</p></div>' + control + '</li>';
    }).join('');
    host.innerHTML = parentBreadcrumb('Settings','#/settings') +
      '<header class="setup-header"><h1 id="setup-title">Complete these steps to get your workspace running</h1>' +
      '<p class="setup-caption">Want to look around first? <a href="index.html#/overview" data-explore-demo>Explore demo data <span aria-hidden="true">›</span></a></p></header>' +
      '<div class="setup-layout"><section class="setup-summary"><div class="setup-summary-copy"><h2>Workspace progress</h2><p class="setup-tally" aria-live="polite"><strong>' + count + '</strong> of ' + steps.length + ' complete</p>' +
      '<progress class="setup-progress" aria-label="Workspace progress" value="' + count + '" max="' + steps.length + '"></progress></div></section>' +
      '<section class="setup-list"><header><h2>Setup checklist</h2></header><ul class="setup-steps">' + rows +
      '</ul><footer class="setup-more"><p class="setup-caption">Connect more platforms in <a href="#/integrations">Integrations <span aria-hidden="true">›</span></a></p></footer></section></div>' +
      '<div class="setup-resets" role="group" aria-label="Demo controls">' +
      '<button type="button" class="nova-demo setup-reset" data-size="28" data-variant="Secondary" data-reset-creation>Reset creating new organization</button>' +
      '<button type="button" class="nova-demo setup-reset" data-size="28" data-variant="Secondary" data-reset-setup>Reset these steps</button></div>';
    ring.update(host.querySelector('.setup-summary'),business.id,count,steps.length,{useCloseUp:true,welcome});
  }
  host.addEventListener('click', event => {
    if (event.target.closest('[data-reset-creation]')) {
      location.assign('Login%20scenario/index.html?journey=create-organization');
      return;
    }
    if (event.target.closest('[data-reset-setup]')) {
      resetSteps();
      location.reload();
      return;
    }
    if (event.target.closest('[data-setup-overview]')) saveProgress({overview:true});
  });
  window.addEventListener('message',event=>{
    const message=event.data;
    if(message?.type!=='workspace-setup-status'||message.workspace!==business.id)return;
    const frames=[document.querySelector('#directory-connect-host iframe'),document.querySelector('#merchant-screen')];
    if(!frames.some(frame=>frame&&frame.contentWindow===event.source))return;
    saveProgress(message.progress);
    if(!host.hidden && !document.getElementById('directory-connect-host')?.open)draw();
  });
  document.addEventListener('close',event=>{
    if(event.target.id==='directory-connect-host' && !host.hidden)draw();
  },true);
  return {
    get visible() { return !host.hidden; },
    get active() { return scoped; },
    get id() { return business.id; },
    setupLink,
    get storeKey() {
      return this.member?.key || (scoped && !business.merchantPreview ? 'portal.setup.' + business.id : 'portal.merchant.preview.v1');
    },
    get invited() { return Boolean(business.invitation); },
    get member() { return business.invitation && workspaceInvitations.find(business.invitation); },
    set pending(id) { pending=id; },
    route(isSetup, params) {
      const entering = isSetup && host.hidden;
      host.hidden = !isSetup;
      if (root.dataset.setupArrival && root.dataset.setupArrival!=='pending' && isSetup===root.hasAttribute('data-app-arrival')) finishArrival();
      if (isSetup) {
        if (params.get('workspace')) {
          business = {id:params.get('workspace'),name:params.get('business') || 'Your workspace',role:params.get('role')||'Owner'};
          scoped = true;
          sessionStorage.setItem(sessionKey,JSON.stringify(business));
          const link = setupLink('settings/getting-started');
          if (location.protocol === 'file:' && requested !== business.id) {
            location.replace(link);
            return;
          }
          history.replaceState(history.state,'',link);
        }
        if (window.frameElement?.hasAttribute('data-reset-checklist')) {
          resetSteps();
          window.frameElement.removeAttribute('data-reset-checklist');
        }
        draw(entering && !root.dataset.setupArrival);
        const group=document.getElementById('section-settings');
        if(group?.getAttribute('aria-expanded')==='false')group.click();
      }
      if (root.dataset.setupArrival === 'pending') workspacePreparation.onVisible(()=>{
        if(root.dataset.setupArrival==='pending')startArrival(!host.hidden);
      });
      const switcher=document.getElementById('setup-business-switch');
      const chooser=sessionStorage.getItem('mavam.setup.chooser');
      if(this.active && chooser){
        switcher.href=chooser==='login'?'Login%20scenario/index.html?preparation-action=choose':'Onboarding/index.html#choose';
        switcher.setAttribute('aria-label','Switch business');
      }else{
        switcher.removeAttribute('href');
        switcher.removeAttribute('aria-label');
      }
      const org=document.querySelector('.identity .org-copy');
      const mark=document.querySelector('.identity .org-mark');
      if(mark)mark.textContent=this.active?business.name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase():'RG';
      if(org?.firstChild?.nodeType===Node.TEXT_NODE)org.firstChild.nodeValue=this.active?business.name:"Rina's Glow Skincare";
    },
    finish(success) {
      if (!pending || !success) return;
      saveProgress({[pending]:true});
      draw();
    },
    restoreFocus() {
      if(pending)host.querySelector('[data-setup-action="'+pending+'"], a[href$="#/integrations/'+pending+'"]')?.focus({preventScroll:true});
      pending='';
    }
  };
})();

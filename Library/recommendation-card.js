// Ads hero recommendation. The original row stories remain available separately.
const recommendationStates = [
  {id:'open', label:'Open', note:'Owner can approve or dismiss the proposal.'},
  {id:'cap', label:'Budget cap exceeded', note:'Approve is blocked; Dismiss remains available.'},
  {id:'viewer', label:'View only', note:'Both actions are disabled. The reason stays visible.'},
  {id:'locked', label:'Organization scheduled for deletion', note:'A write lock blocks both decisions, including for an Owner.'},
  {id:'approving', label:'Approving', note:'The approval is being saved. Duplicate decisions are blocked.'},
  {id:'dismissing', label:'Dismissing', note:'The dismissal is being saved. Duplicate decisions are blocked.'},
  {id:'approved', label:'Approved', note:'A status replaces the action buttons.'},
  {id:'dismissed', label:'Dismissed', note:'A status replaces the action buttons; the budget warning is removed.'},
  {id:'error', label:'Decision failed', note:'The proposal is retained. Retry saves the last attempted decision.'},
  {id:'loading', label:'Loading recommendation', note:'A non-interactive placeholder keeps the card footprint.'}
];
const recommendationInteractions = [
  ['default','Default'], ['approve-hover','Approve · Hover'], ['approve-active','Approve · Pressed'],
  ['approve-focus','Approve · Keyboard focus'], ['dismiss-hover','Dismiss · Hover'],
  ['dismiss-active','Dismiss · Pressed'], ['dismiss-focus','Dismiss · Keyboard focus']
];
function recommendationModel(state){
  const busy=state==='approving'||state==='dismissing';
  const decided=state==='approved'||state==='dismissed';
  const reason=state==='viewer'?'You have view-only access. Ask an Owner or Ads editor to make this decision.':
    state==='locked'?'This organization is scheduled for deletion. Decisions are unavailable.':
    state==='cap'?'This change would exceed the monthly budget cap. Ask an Owner to update the cap before approving.':'';
  return {busy,decided,reason,approveDisabled:busy||decided||!!reason,
    dismissDisabled:busy||decided||state==='viewer'||state==='locked'};
}
function recommendationCardMarkup(state,interaction='default',key='live'){
  const model=recommendationModel(state),loading=state==='loading';
  const icon='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const spinner='<span class="rc-spinner" aria-hidden="true"></span>';
  let footer;
  if(model.decided)footer='<p class="rc-result" role="status">'+(state==='approved'?icon:'')+'<span>'+html(state==='approved'?'Approved':'Dismissed')+'</span></p>';
  else footer='<div class="rc-actions"><button type="button" class="rc-action rc-approve" data-rc-action="approve"'+(model.approveDisabled?' disabled':'')+(model.reason?' aria-describedby="rc-reason-'+key+'"':'')+'>'+
    (state==='approving'?spinner:icon)+(state==='approving'?'Approving…':'Approve')+'</button>'+
    '<button type="button" class="rc-action rc-dismiss" data-rc-action="dismiss"'+(model.dismissDisabled?' disabled':'')+(model.reason?' aria-describedby="rc-reason-'+key+'"':'')+'>'+
    (state==='dismissing'?spinner:'')+(state==='dismissing'?'Dismissing…':'Dismiss')+'</button></div>';
  if(loading)return '<article class="recommendation-demo rc-loading" aria-label="Loading recommendation" aria-busy="true"><div aria-hidden="true"><div class="rc-skeleton rc-skeleton-title"></div><div class="rc-skeleton rc-skeleton-title"></div><div class="rc-skeleton rc-skeleton-tag"></div><div class="rc-skeleton rc-skeleton-copy"></div><div class="rc-skeleton rc-skeleton-copy"></div><div class="rc-skeleton rc-skeleton-copy"></div></div><p class="rc-loading-label" role="status">Loading recommendation…</p></article>';
  return '<article class="recommendation-demo" data-rc-state="'+state+'" data-rc-interaction="'+interaction+'" aria-labelledby="rc-title-'+key+'"'+(model.busy?' aria-busy="true"':'')+'>'+
    '<div class="rc-body"><header class="rc-header"><h3 id="rc-title-'+key+'">Shift $15/day from TikTok to Meta</h3><span class="rc-channel">'+
    '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m6 1 1.2 3.8L11 6 7.2 7.2 6 11 4.8 7.2 1 6l3.8-1.2Z" fill="currentColor"/></svg>Cross-channel</span></header>'+
    '<dl class="rc-evidence"><div><dt>Evidence</dt><dd>TikTok CAC is 2.1× Meta for the same products (TikTok $7.75 vs Meta $3.68, as each platform reports it).</dd></div>'+
    '<div><dt>Expected impact</dt><dd>~+22 customers/month at blended CAC ≤ $4.10</dd></div></dl>'+
    (model.reason?'<p class="rc-reason" id="rc-reason-'+key+'">'+html(model.reason)+'</p>':'')+
    (state==='error'?'<div class="rc-error" role="alert"><p>Couldn’t save your decision. Nothing changed.</p><button type="button" data-rc-action="retry">Try again</button></div>':'')+
    '</div>'+footer+'</article>';
}
function showRecommendationPage(){
  toc.replaceChildren();
  main.classList.add('control-page');
  let state='open',interaction='default',pendingAction='approve',revision=0;
  main.innerHTML='<h1>Recommendation card</h1><p class="rc-intro">The dark proposal from Ads, with its evidence, expected impact and decision states.</p>'+
    '<section><h2>Interactive preview</h2><form class="component-controls rc-controls"><label>State <select name="State">'+recommendationStates.map(s=>'<option value="'+s.id+'">'+html(s.label)+'</option>').join('')+'</select></label>'+
    '<label>Button interaction <select name="Interaction">'+recommendationInteractions.map(([id,label])=>'<option value="'+id+'">'+html(label)+'</option>').join('')+'</select></label>'+
    '<label class="kit-switch-label"><input name="Fail" type="checkbox"> Simulate a save failure</label><button type="button" data-rc-reset>Reset demo</button></form>'+
    '<div class="component-stage rc-stage"><div class="rc-live"></div><p class="rc-preview-note" role="status"></p></div></section>'+
    '<section><h2>All lifecycle states</h2><div class="rc-state-grid">'+recommendationStates.map(s=>'<figure><figcaption><strong>'+html(s.label)+'</strong><span>'+html(s.note)+'</span></figcaption>'+recommendationCardMarkup(s.id,'default','state-'+s.id)+'</figure>').join('')+'</div></section>'+
    '<section><h2>Button interaction states</h2><p>These states belong to the actions. The card itself is not a button.</p><div class="rc-state-grid">'+recommendationInteractions.map(([id,label])=>'<figure><figcaption><strong>'+html(label)+'</strong></figcaption>'+recommendationCardMarkup('open',id,'interaction-'+id)+'</figure>').join('')+'</div></section>'+
    '<section><h2>Ads page availability</h2><p>These notices replace the card; they are not statuses of an individual recommendation.</p><div class="rc-availability">'+[
      ['Recommendations off','Recommendations are turned off for this workspace.'],
      ['No recommendations','No recommendations need your decision.'],
      ['Figures withheld','Recommendations based on this ad data are unavailable in this view.'],
      ['Provider unavailable','Connect an ad provider and complete its first sync before showing a proposal.']
    ].map(([title,body])=>'<article><h3>'+title+'</h3><p>'+body+'</p></article>').join('')+'</div></section>'+
    '<section><h2>Specification</h2>'+specFields([
      ['Source','Ads — Task 2.html · Shift $15/day from TikTok to Meta. The figures are the same sample data as the Ads prototype.'],
      ['Layout','380 px maximum width, 20 px insets, 18 px corners. The original dark surface and Cross-channel tag remain dark in both library palettes.'],
      ['Typography','Onest. Title 26/28 px Regular, −1 px tracking; section labels 14/20 px Medium; evidence and impact 12/16 px Regular.'],
      ['Colours','Original Ads card gradient; current library primary, focus and spacing tokens. Supporting text stays readable on the dark surface.'],
      ['Decision states','Open, budget blocked, read-only, organization locked, approving, dismissing, approved, dismissed, save error and loading.'],
      ['Interaction states','Default, hover, pressed, keyboard focus and disabled. The real buttons also respond to pointer and keyboard input.'],
      ['Availability','Page-level off, empty, withheld and unavailable notices are shown separately from recommendation statuses.'],
      ['Demo behaviour','The interactive card simulates saving locally on this page. The gallery shows fixed specimens. No ad account is changed.'],
      ['Accessibility','Native buttons, persistent reasons for disabled actions, busy and status announcements, explicit labels and reduced-motion support.']
    ])+'<p><a href="../index.html#/ads" target="_blank" rel="noopener">Open original Ads example ↗</a> · <a href="assets/component-stories.html#c-recommendation-card" target="_blank" rel="noopener">Original card and row stories ↗</a></p></section>';
  const form=main.querySelector('.rc-controls'),live=main.querySelector('.rc-live'),note=main.querySelector('.rc-preview-note');
  const stateControl=form.elements.State,interactionControl=form.elements.Interaction;
  function draw(){
    live.innerHTML=recommendationCardMarkup(state,interaction);
    stateControl.value=state;
    interactionControl.disabled=state!=='open';
    note.textContent=recommendationStates.find(s=>s.id===state).note;
  }
  form.onsubmit=event=>event.preventDefault();
  stateControl.onchange=()=>{revision++;state=stateControl.value;draw()};
  interactionControl.onchange=()=>{interaction=interactionControl.value;draw()};
  form.querySelector('[data-rc-reset]').onclick=()=>{revision++;state='open';interaction='default';interactionControl.value='default';form.elements.Fail.checked=false;draw()};
  live.onclick=event=>{
    const button=event.target.closest('[data-rc-action]');
    if(!button||button.disabled)return;
    const action=button.dataset.rcAction==='retry'?pendingAction:button.dataset.rcAction;
    const model=recommendationModel(state);
    if(model.busy||model.decided||state==='loading'||(action==='approve'?model.approveDisabled:model.dismissDisabled))return;
    pendingAction=action;
    const thisRevision=++revision,fail=form.elements.Fail.checked;
    state=action==='approve'?'approving':'dismissing';draw();
    window.setTimeout(()=>{
      if(revision!==thisRevision||!live.isConnected)return;
      state=fail?'error':action==='approve'?'approved':'dismissed';draw();
    },750);
  };
  // Gallery controls are real focusable buttons but cannot change the static specimens.
  const gallery=main.querySelectorAll('.rc-state-grid');
  gallery.forEach(grid=>grid.addEventListener('click',event=>{
    if(event.target.closest('[data-rc-action]'))note.textContent='This is a fixed specimen. Use Interactive preview to try a decision.';
  }));
  draw();
}

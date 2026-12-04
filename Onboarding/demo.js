// Public checkpoints in the onboarding journeys. Each one opens a live screen in the prototype.
const scenarios={
  invite:['Invited person · New user',['signin','verify','profile','join','ads']],
  'invite-existing':['Invited person · Existing businesses',['signin','verify','businesses','ads']],
  new:['Without an invitation · Email',Object.keys(uninvitedEmailSteps)],
  'new-google':['Without an invitation · Google',['signin','google','pilot']],
  'new-business':['New business',['signin','verify','create','created','preparing','workspace','complete','overview']],
  one:['Returning to one business',['signin','verify','choose','overview']],
  many:['Switching businesses',['signin','verify','choose','workspace','switch','second']],
  limit:['At the business limit',['signin','verify','choose','blocked','decline']],
  google:['First business with Google',['signin','google','create','created','preparing','workspace','connect','overview']],
  lender:['Lender credit officer',['signin','verify','institution','portfolio']]
};
const labels={signin:'Sign in',verify:'Email code',profile:'Your name',join:'Join workspace',ads:'Ads',google:'Google sign-in',pilot:'Invitation required',choose:'Choose business',blocked:'Join message',decline:'Decline',businesses:'Your businesses',workspace:'Getting started',directory:'Integrations',switch:'Switch business',second:'Second business',create:'Create business',created:'Open organization',preparing:'Prepare workspace',connect:'Connect accounts',complete:'Complete checklist',overview:'Overview',institution:'Choose institution',portfolio:'Portfolio'};
const select=document.getElementById('scenario'),flow=document.getElementById('flow');
let screen=document.getElementById('screen'), pendingLayer;
let scenario,active;
for(const [id,[name]] of Object.entries(scenarios)){
  if(isJourneyVisible(id))select.add(new Option(name,id));
}
function mark(step){
  if(!scenarios[scenario][1].includes(step))return;
  active=step;
  if(screen.firstElementChild)screen.firstElementChild.title=scenarios[scenario][0]+' — '+labels[step];
  for(const a of flow.querySelectorAll('a')){
    if(a.dataset.step===step){
      a.setAttribute('aria-current','step');
      a.scrollIntoView({block:'nearest',inline:'nearest'});
    }else a.removeAttribute('aria-current');
  }
  history.replaceState(null,'','#'+scenario+'/'+step);
}
function sync(frame){
  if(pendingLayer || screen.firstElementChild!==frame)return;
  const doc=frame.contentDocument;
  if(!doc)return;
  const url=new URL(doc.URL),route=url.hash.slice(1).split('?')[0];
  let step;
  if(url.pathname.endsWith('/preparing-promo.html'))step='preparing';
  else if(decodeURIComponent(url.pathname).includes('/Login scenario/')){
    if(doc.querySelector('[data-bank]'))step='institution';
    if(doc.getElementById('add'))step=scenario==='invite-existing'?'businesses':scenario==='many' && doc.querySelector('[data-open][aria-current="true"]')?'switch':'choose';
    for(const [id,key] of [['identity','signin'],['code','verify'],['profile','profile'],['join','join'],['create','create'],['open','created']]){
      if(doc.getElementById(id)){step=key;break}
    }
  }else if(route.startsWith('/')){
    if(route==='/settings/getting-started'){
      const org=JSON.parse(sessionStorage.getItem('mavam.setup.workspace')||'{}');
      const connecting=doc.querySelector('#directory-connect-host[open] iframe[src*="view=directory-connect"]');
      const progress=doc.querySelector('#workspace-setup .setup-progress');
      if(scenario==='new-business')step=progress && progress.value===progress.max?'complete':'workspace';
      else step=connecting?'connect':scenario==='many'&&org.id?.endsWith('-1')?'second':'workspace';
    }else step=({'/overview':'overview','/integrations':'directory','/ads':'ads'})[route];
  }else{
    step=route;
    if(route==='choose' && scenario==='many' && doc.querySelector('[data-open][aria-current="true"]'))step='switch';

  }
  if(scenario==='limit'){
    if(doc.querySelector('#business-limit[open]'))step='blocked';
    else if(doc.querySelector('[data-invitation-declined]'))step='decline';
    else if(active==='decline' && url.searchParams.get('checkpoint')==='decline')step='decline';
  }
  if(step!==active)mark(step);
}
function openStep(id,step){
  if(id==='new-google'){id='new';if(step==='google')step='signin';}
  if(!Array.from(select.options).some(option=>option.value===id)){id='invite';step='signin';}
  if(id==='new' && step==='verify')step='pilot';
  if(id==='one' && ['workspace','directory'].includes(step))step='overview';
  if(id==='limit' && step==='invitations')step='choose';
  if(id==='new-business' && step==='connect')step='complete';
  if(id==='invite' && step==='campaigns')step='ads';
  const steps=scenarios[id][1];
  if(!steps.includes(step))step=steps[0];
  if(scenario!==id){
    scenario=id;select.value=id;
    flow.replaceChildren(...steps.map(key=>{
      const li=document.createElement('li'),a=document.createElement('a');
      a.textContent=id==='new'?uninvitedEmailSteps[key]:labels[key];a.href='#'+id+'/'+key;a.dataset.step=key;
      li.append(a);return li;
    }));
  }
  mark(step);
  let src;
  if(id==='new-business' && ['signin','verify','create','created'].includes(step)){
    src='../Login%20scenario/index.html?journey=create-organization&checkpoint='+step;
  }else if(id==='invite' || id==='invite-existing'){
    const journey=id==='invite-existing'?'invited-existing':'invited-person';
    src='../Login%20scenario/index.html?'+new URLSearchParams({journey,checkpoint:step});
  }else src='index.html?v=shared-signin#walk/'+id+'/'+step;
  presentPage(src);
}

// Keep the visible document in place while a checkpoint loads or redirects.
function presentPage(src){
  pendingLayer?.remove();
  const layer=document.createElement('div');
  layer.className='demo-screen';
  layer.dataset.pending='';
  layer.inert=true;
  pendingLayer=layer;
  screen.inert=true;
  const frame=document.createElement('iframe');
  frame.name='mavam-onboarding-walkthrough';
  if(scenario==='new-business' && ['workspace','preparing','created'].includes(active))frame.dataset.resetChecklist='';
  frame.title=scenarios[scenario][0]+' — '+labels[active];
  let observedDocument;
  function observeScreen(){
    const doc=frame.contentDocument;
    if(!doc || doc.URL==='about:blank' || !layer.isConnected)return;
    if(doc===observedDocument)return;
    observedDocument=doc;
    const win=frame.contentWindow;
    function report(){
      if(pendingLayer===layer){
        const view=doc.querySelector('#view,#app');
        if(view && !view.querySelector('h1, .app-shell, [role="alert"]'))return;
        const previous=screen;
        previous.removeAttribute('id');
        layer.id='screen';
        screen=layer;
        pendingLayer=null;
        delete layer.dataset.pending;
        layer.inert=false;
        win.dispatchEvent(new win.Event('walkthrough-visible'));
        const previousDoc=previous.firstElementChild?.contentDocument;
        const sameAuthLayout=previousDoc?.querySelector('#view h1,.auth-form h1') && doc.querySelector('#view h1,.auth-form h1');
        if(sameAuthLayout){
          const oldFilm=previousDoc.querySelector('.art video,.auth-art video');
          const newFilm=doc.querySelector('.art video,.auth-art video');
          if(oldFilm?.currentSrc && oldFilm.currentSrc===newFilm?.currentSrc && newFilm.readyState>=1){
            newFilm.currentTime=oldFilm.currentTime;
          }
        }
        if(previous.firstElementChild && !sameAuthLayout && !matchMedia('(prefers-reduced-motion:reduce)').matches){
          const fade=layer.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'});
          fade.finished.then(()=>previous.remove(),()=>previous.remove());
        }else previous.remove();
      }
      sync(frame);
    }
    win.addEventListener('hashchange',report);
    win.addEventListener('business-limit-change',report);
    const observer=new MutationObserver(report);
    const view=doc.querySelector('#view,#app');
    if(view)observer.observe(view,{childList:true,subtree:true});
    const checklist=doc.getElementById('workspace-setup');
    if(checklist)observer.observe(checklist,{childList:true});
    const dialog=doc.getElementById('directory-connect-host');
    if(dialog)observer.observe(dialog,{attributes:true,attributeFilter:['open']});
    win.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
    report();
  }
  frame.addEventListener('walkthrough-shell-ready',observeScreen);
  frame.addEventListener('load',observeScreen);
  frame.src=src;
  layer.append(frame);
  screen.parentElement.append(layer);
}
function navigateWalkthroughPage(source,url){
  if(pendingLayer?.firstElementChild?.contentWindow===source)return false;
  if(screen.firstElementChild?.contentWindow===source && !pendingLayer)presentPage(url);
  return true;
}
select.onchange=()=>openStep(select.value);
flow.onclick=e=>{
  const link=e.target.closest('a');
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();openStep(scenario,link.dataset.step);
};
function fromUrl(){openStep(...location.hash.slice(1).split('/'))}
window.addEventListener('hashchange',fromUrl);
fromUrl();

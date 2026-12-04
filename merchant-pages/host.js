// Connect the local module screens to both entry points of the merchant shell.
function merchantContext(){
  const actors={'Rina Santoso':'u-rina','Maya Lestari':'u-maya','Ana Wijaya':'u-ana','David Chen':'u-david'};
  return {theme:document.documentElement.dataset.theme,actor:workspaceSetup.member?.user.id || actors[document.querySelector('.acting-name')?.textContent]||'u-rina'};
}
function sendMerchantContext(){
  const frame=document.getElementById('merchant-screen');
  if(frame&&!frame.hidden)frame.contentWindow.postMessage({type:'merchant-context',...merchantContext()},'*');
}
function displayMerchantRoute(path,params){
  let frame=document.getElementById('merchant-screen');
  const page=merchantRoutes[path];
  const returningToConnectionData=frame.hidden && (path.startsWith('integrations/')||path==='settings/audit');
  frame.hidden=!page;
  if(!page)return false;
  const [name,group]=page;
  const query=new URLSearchParams(params);
  if(workspaceSetup.storeKey.startsWith('portal.setup.'))query.set('setupWorkspace',workspaceSetup.id);
  query.set('view',path);query.set('entry',frame.dataset.entry);
  if(frame.dataset.entry==='output' && location.pathname.endsWith('/'))query.set('entry','directory');
  if(location.search)query.set('entrySearch',location.search);
  for(const [k,v] of Object.entries(merchantContext()))query.set(k,v);
  const url=new URL('index.html',new URL(frame.dataset.base,location.href));url.search=query;
  if(path==='ai/recommendations' && frame.dataset.view===path){
    frame.dataset.module=params.get('module')||'';
    sendMerchantContext();
    sendRecommendationModule(frame);
  }else if(frame.src!==url.href||returningToConnectionData){
    const next=frame.cloneNode(false);
    next.dataset.view=path;
    next.dataset.module=params.get('module')||'';
    next.src=url.href;frame.replaceWith(next);frame=next;
  }
  frame.title=name;document.title=name+' · Rina’s Glow Skincare';
  const groupToggle=document.getElementById('section-'+group);
  if(groupToggle?.getAttribute('aria-expanded')==='false')groupToggle.click();
  return true;
}
function sendRecommendationModule(frame){
  if(frame.dataset.view==='ai/recommendations')
    frame.contentWindow.postMessage({type:'recommendation-module',module:frame.dataset.module},'*');
}
window.addEventListener('message',event=>{
  const frame=document.getElementById('merchant-screen');
  if(frame && event.source===frame.contentWindow && event.data?.type==='merchant-ready'){
    sendMerchantContext();
    sendRecommendationModule(frame);
  }
});
// A hover-only tooltip can be open while the shell still holds keyboard focus.
window.addEventListener('keydown',event=>{
  if(event.key==='Escape') document.querySelector('#merchant-screen:not([hidden])')?.contentWindow.postMessage({type:'merchant-dismiss-help'},'*');
});

// Mounted only in the Side inspector documentation's Campaigns viewport.
function mountCampaignInspector({listMatches,providerName,statusName,formatMetric}){
  const params=new URLSearchParams(location.search);
  const mode=params.get('mode')==='dark'?'dark':'light';
  document.documentElement.dataset.theme=mode;
  applyLibraryPalette(mode,'merchant');
  expandSidebar(params.get('state')==='Sidebar open' && !matchMedia('(max-width:700px)').matches,false);
  const css=document.createElement('link');
  css.rel='stylesheet';css.href='Library/side-inspector-preview.css';
  document.head.append(css);
  const dialog=document.createElement('dialog');
  dialog.className='campaign-inspector';dialog.setAttribute('aria-labelledby','inspected-campaign');
  dialog.innerHTML='<header><span>Campaign details</span><button type="button" class="nova-demo" data-variant="Ghost" data-size="24" data-icon-only aria-label="Close inspector" autofocus><img src="Library/assets/dialog-close.svg" alt=""></button></header>'+
    '<div class="inspector-record" aria-live="polite"><h2 id="inspected-campaign"></h2><span class="cl-status"></span><dl></dl></div>'+
    '<footer><span role="status"></span><button class="nova-demo" data-variant="Secondary" data-size="28" type="button">Previous</button><button class="nova-demo" data-variant="Secondary" data-size="28" type="button">Next</button></footer>';
  document.body.append(dialog);
  const [close,prev,next]=dialog.querySelectorAll('button');
  let rows=[],index=0,trigger;
  function draw(){
    const row=rows[index];
    dialog.querySelector('h2').textContent=row.name;
    const badge=dialog.querySelector('.cl-status');
    badge.className='cl-status '+row.status;badge.textContent=statusName(row.status);
    const details=dialog.querySelector('dl');details.replaceChildren();
    for(const [label,value] of [['Platform',providerName(row.provider)],['Objective',row.objective],['Spend',formatMetric(row,'spend')],['Impressions',formatMetric(row,'impressions')]]){
      const term=document.createElement('dt'),description=document.createElement('dd');
      term.textContent=label;description.textContent=value||'—';details.append(term,description);
    }
    dialog.querySelector('[role=status]').textContent=(index+1)+' of '+rows.length;
    prev.disabled=index===0;next.disabled=index===rows.length-1;
  }
  function open(button){
    if(!button)return;
    rows=listMatches();index=rows.findIndex(row=>String(row.id)===button.dataset.previewId);
    if(index<0)return;
    trigger=button;draw();dialog.showModal();
  }
  document.getElementById('cl-tbody').addEventListener('click',event=>{
    const button=event.target.closest('[data-preview-id]');if(button)open(button);
  });
  prev.onclick=()=>{index--;draw();if(prev.disabled)next.focus()};
  next.onclick=()=>{index++;draw();if(next.disabled)prev.focus()};
  close.onclick=()=>dialog.close();
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>trigger?.focus({preventScroll:true}));
  const initial=document.querySelector('[data-preview-id]');
  if(initial)open(initial);
}

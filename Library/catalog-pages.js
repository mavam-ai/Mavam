// The gallery has one block ID per component; versions share a component page.
const catalogPages = {};
const embeddedCoverage = {
  field:['form','Form'], 'info-tip':['kpi-tile','KPI Tile'],
  'date-range':['toolbar','Table and chart toolbar']
};
const compositeGroups = {'Connections and sharing':'connections','Activity and people':'activity'};
const compositePreviews = new Map(catalogRecords.filter(record => record[3] && compositeGroups[record[2]]).map(record => [record[0],compositeGroups[record[2]]]));
compositePreviews.set('confirm-dialog','confirm-dialog');
const compositeFrameSelector='iframe:is([src*="preview=connections&"],[src*="preview=activity&"],[src*="preview=confirm-dialog&"])';
const gallerySource = 'https://claude.ai/artifact/7X5yLCX7eFqq8uRwipppej';
for (const [id,name,,live,existing] of catalogRecords) {
  if (!live || existing) continue;
  catalogPages[id] = () => {
    toc.replaceChildren();
    main.classList.add('catalog-page');
    if(id==='column-picker'){
      main.innerHTML='<h1 hidden>Column picker</h1><iframe class="campaign-picker-preview" title="Campaigns column picker"></iframe>';
      const url=new URL('../index.html',location.href);
      url.search=new URLSearchParams({preview:'column-picker',mode:document.documentElement.dataset.palette});
      url.hash='/ads/campaigns';
      main.querySelector('iframe').src=url.href;
      return;
    }
    const covered=embeddedCoverage[id];
    const link=id==='popover'?'<p><a href="#organization-chooser">Organization chooser in Sign in</a></p>':covered?'<p>Also used in <a href="#'+covered[0]+'">'+html(covered[1])+'</a>.</p>':'';
    main.innerHTML = '<h1>'+html(name)+'</h1>'+link+(id==='icons'?statusBadgeIconGallery():'')+'<iframe class="story-frame" sandbox="allow-scripts allow-forms allow-downloads" title="'+html(name)+' examples and specification"></iframe><p><a href="#component-index">Component index</a> · <a href="'+gallerySource+'#c-'+id+'" target="_blank" rel="noopener">Original Storybook</a></p>';


  };
}
catalogPages['side-inspector']=()=>{
  toc.replaceChildren();
  main.classList.add('page-shell-page','catalog-page');
  const states=['Sidebar open','Collapsed rail','Phone'];
  main.innerHTML='<h1>Side inspector</h1>'+
    '<section><h2>Campaign preview</h2><label class="menu-viewport-control"><select data-doc-prepend="State" aria-label="State">'+states.map(value=>'<option>'+value+'</option>').join('')+'</select></label>'+
    '<div class="menu-preview"><iframe title="Campaign inspector in Page shell"></iframe></div></section>'+
    '<section aria-labelledby="inspector-shell"><h2 id="inspector-shell">Placement in Page shell</h2>'+
    specFields([
      ['Sidebar open · 262 px','Anchor the inspector to the right edge of the workspace. Overlay the table and preserve its column widths, filters and scroll position. Keep the left sidebar expanded.'],
      ['Collapsed rail · 64 px','Keep the rail collapsed when opening, browsing or closing the inspector. Return to the same row in the workspace.'],
      ['Phone · 390 px','At 700 px and below, the shell navigation opens as a drawer. Dismiss the navigation drawer before showing record details. At 390 px, show the record in a centered dialog with a visible close control.']
    ])+'<p><a href="#page-shell">View Page shell states</a></p></section>'+
    '<section><h2>Opening and closing a record</h2>'+specFields([
      ['Open','Use a separate preview control with an accessible name that includes the record name. On desktop, show a full-height panel up to 480 px wide. Move keyboard focus inside it.'],
      ['Browse','Previous and Next follow the filtered row order. Show the current position and disable the corresponding button at the first or last record.'],
      ['Close','Keep Tab and Shift+Tab inside the modal. Escape, Close or a click on the backdrop dismisses it. Return focus to the control that opened it.']
    ])+'</section>'+
    '<section><h2>Campaigns in the prototype</h2><p>Select a campaign name to open its filtered Ad sets. Select Details beneath the name to open the campaign page.</p>'+
    '<p><a href="../index.html#/ads/campaigns">Open Campaigns</a></p></section>';

  const select=main.querySelector('select'), preview=main.querySelector('.menu-preview');
  select.value=window.matchMedia('(max-width:700px)').matches?'Phone':states[0];
  function showInspector(){
    preview.classList.toggle('phone',select.value==='Phone');
    const params=new URLSearchParams({preview:'side-inspector',state:select.value,mode:document.documentElement.dataset.palette});
    preview.querySelector('iframe').src='../index.html?'+params+'#/ads/campaigns';
  }
  select.onchange=showInspector;
  showInspector();
};
function syncStoryRoute(id,version){
  const frame=main.querySelector('.story-frame');
  if(!frame)return;
  const suffix=/^(?:[2-9]|[1-9][0-9]+)$/.test(version)?'--'+version:'';
  const preview=compositePreviews.get(id)||(['popover','copy-button'].includes(id)?id:'');
  const source='assets/component-stories.html?'+(preview?'preview='+preview+'&':'')+'mode='+document.documentElement.dataset.palette+'#c-'+id+suffix;
  if(frame.getAttribute('src')!==source){
    // A fresh browsing context can open a file URL even when the embedded origin is opaque.
    const next=frame.cloneNode(false);next.src=source;frame.replaceWith(next);
  }
}
window.addEventListener('message',event=>{
  const frame=document.querySelector('.story-frame,.lender-action-frame,.lender-shell-frame,.invite-viewport iframe');
  if(!frame || event.source!==frame.contentWindow)return;
  if(event.data?.type==='ds-example-dialog' && ['#connect-flow','#confirm-dialog'].includes(location.hash)){
    setExampleDialogViewport(frame,event.data.open);
    return;
  }
  if(event.data?.type==='ds-popover-create' && location.hash==='#popover'){location.hash='entry-form-controls/organization';return}
  if(event.data?.type==='ds-story-route'){
    const match=/^([a-z0-9-]+?)(?:--([0-9]+))?$/.exec(event.data.route);
    const record=match && catalogRecords.find(([id])=>id===match[1]);
    if(record && (record[3]||record[4]))location.hash=(record[4]||record[0])+((!record[4]||record[0]==='page-shell')&&match[2]?'/'+match[2]:'');
    return;
  }
  if(event.data?.type==='ds-story-palette'){
    const root=document.documentElement,style=getComputedStyle(root);
    const shell=frame.matches('.lender-shell-frame');
    const mode=shell && ['dark','light'].includes(event.data.mode)?event.data.mode:root.dataset.palette;
    const colors=Object.fromEntries(tokens.map(([,path,,light])=>{
      const key=cssColorName(path);
      return [key,mode===root.dataset.palette?style.getPropertyValue(key).trim():mode==='dark'?(darkPalette[key]??light):light];
    }));
    if(event.data.console==='fi'){
      for(const [key,pair] of Object.entries(lenderAccent))colors[key]=pair[mode==='dark'?1:0];
    }
    const copyPreview=frame.getAttribute('src')?.includes('preview=copy-button&');
    const composite=frame.matches(compositeFrameSelector) || frame.matches('.lender-action-frame');
    if(composite || copyPreview || shell || frame.closest('.invite-viewport') || frame.getAttribute('src')?.includes('preview=popover&')){
      for(const token of ['--shadow-1','--shadow-2','--shadow-3','--shadow-4'])colors[token]=style.getPropertyValue(token).trim();
    }
    if(composite || copyPreview || frame.closest('.invite-viewport')){
      for(const token of ['--focus-stroke','--focus-halo'])colors[token]=style.getPropertyValue(token).trim();
    }
    colors['--font-inter']='Onest,sans-serif';
    frame.contentWindow.postMessage({type:'ds-story-colors',colors,buttonRules:composite?buttonStyleRules(buttonVariants):copyPreview?buttonStyleRules(buttonVariants.filter(([size])=>['24','32','36'].includes(size))):undefined},'*');
  }
  if(event.data?.type==='ds-story-height' && frame.matches('.story-frame:not(:popover-open)') && Number.isFinite(event.data.height)){
    frame.style.height=Math.max(160,Math.min(60000,event.data.height))+'px';
    if(frame.matches(compositeFrameSelector))syncCompositeViewport();
  }
});
catalogPages['component-index']=()=>{
  toc.replaceChildren();
  main.classList.add('catalog-page');
  main.innerHTML='<h1>Component index</h1><p>Coverage of the original Storybook by block. Select a component to open its specification and examples.</p><label>Find a component <input type="search" autocomplete="off"></label><div class="catalog-results"></div>';
  const input=main.querySelector('input'),results=main.querySelector('.catalog-results');
  function list(){
    const query=input.value.trim().toLowerCase();
    const rows=catalogRecords.filter(([id,name,group])=>[id,name,group].join(' ').toLowerCase().includes(query));
    results.innerHTML=rows.length?'<table class="tokens"><thead><tr><th>Component</th><th>Group</th><th>Library coverage</th></tr></thead><tbody>'+rows.map(([id,name,group,live,page])=>{
      const route=page||(live?id:null);
      return '<tr><td>'+(route?'<a href="#'+route+'">'+html(name)+'</a>':html(name))+'</td><td>'+html(group)+'</td><td>'+(page?(live?'Existing page':'Library only'):live?(embeddedCoverage[id]?'New page · previously shown in '+html(embeddedCoverage[id][1]):'Added from Storybook'):'No live story')+'</td></tr>';
    }).join('')+'</tbody></table>':'<p>No matching components.</p>';
  }
  input.oninput=list;list();
};

// Keep the live gallery at its original position behind a viewport-sized dialog.
function setExampleDialogViewport(frame,open){
  if(open && !frame.matches(':popover-open')){
    const rect=frame.getBoundingClientRect(),slot=document.createElement('div');
    slot.className='connect-flow-slot';
    slot.style.height=rect.height+'px';
    slot.style.marginTop=getComputedStyle(frame).marginTop;
    frame.before(slot);
    frame.popover='manual';
    frame.showPopover();
    const box=slot.getBoundingClientRect();
    frame.contentWindow.postMessage({type:'ds-example-layout',x:box.left,y:box.top,width:box.width},'*');
  }else if(!open && frame.matches(':popover-open')){
    frame.hidePopover();
    frame.removeAttribute('popover');
    frame.previousElementSibling?.closest('.connect-flow-slot')?.remove();
    frame.contentWindow.postMessage({type:'ds-example-layout',width:null},'*');
    syncCompositeViewport();
  }
}
// Anchor modal examples to the visible portion of the long documentation frame.
function syncCompositeViewport(){
  const frame=main.querySelector(compositeFrameSelector);
  if(!frame)return;
  const rect=frame.getBoundingClientRect();
  const top=Math.max(0,-rect.top),bottom=Math.min(rect.height,window.innerHeight-rect.top);
  if(bottom>top)frame.contentWindow.postMessage({type:'ds-connection-viewport',top,height:bottom-top},'*');
}
window.addEventListener('scroll',syncCompositeViewport,{capture:true,passive:true});
window.addEventListener('resize',syncCompositeViewport);

catalogPages['connect-card']=()=>{toc.replaceChildren();main.replaceChildren();syncConnectCard(location.hash.split('/')[1])};
function syncConnectCard(anchor){
  const views=[['','Ads'],['2','Integrations']];
  const active=views.some(([id])=>id===anchor)?anchor:'';
  const key=active+'-'+document.documentElement.dataset.palette;
  if(main.querySelector('[data-connect-view]')?.dataset.connectView===key)return;
  const nav='<nav class="card-versions people-editions" aria-label="Connect card examples" data-connect-view="'+key+'">'+
    views.map(([id,label])=>'<a href="#connect-card'+(id?'/'+id:'')+'"'+(id===active?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>';
  if(active==='2'){
    main.classList.remove('catalog-page');
    main.classList.add('control-page');
    main.innerHTML='<h1>Connect card</h1>'+nav+
      '<section><iframe class="action-list-preview" data-connect-preview title="Integrations · Provider cards"></iframe></section>'+
      '<section><h2>Specification</h2>'+specFields([
        ['Connected','Show the provider, the last sync and the imported data summary when available. List any open incident above Manage.'],
        ['Available','Connect opens the provider’s consent and account selection. After the first sync, the card shows Connected and offers Manage.'],
        ['Coming soon','Show the provider name, description or category, and a neutral status badge. This state has no action.'],
        ['Layout','Use a 40 px provider avatar or initials, a status badge in the upper right and a 28 px action at the bottom. Cards use the card background and shadow level 4.']
      ])+'<p><a href="../index.html#/integrations" target="_blank" rel="noopener">Open Integrations ↗</a></p></section>';
    main.querySelector('iframe').src='../index.html?preview=integration-cards&mode='+document.documentElement.dataset.palette+'#/integrations';
    return;
  }
  const portal='../index.html';
  main.classList.remove('catalog-page');
  main.classList.add('control-page');
  main.innerHTML='<h1>Connect card</h1>'+nav+'<section><iframe class="action-list-preview" data-connect-preview title="Ads · Connect more platforms" sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe></section>'+
    '<section><h2>Specification</h2>'+specFields([
      ['Section header','Connect more platforms introduces the available providers. All integrations opens the integrations directory.'],
      ['Provider card','Each outlined card contains the provider logo, name, a short description and a secondary Connect button.'],
      ['Layout','GrabAds, Hibob and Stripe appear side by side. At a content width of 600 px or less, the cards stack and the directory link moves below the description.']
    ])+'<p><a href="'+portal+'#/ads?section=connect-platforms" target="_blank" rel="noopener">Open this section in Ads ↗</a></p></section>';
  main.querySelector('iframe').src=portal+'?preview=connect-card&mode='+document.documentElement.dataset.palette+'#/ads';
}
window.addEventListener('message',event=>{
  const frame=main.querySelector('[data-connect-preview]');
  if(frame && event.source===frame.contentWindow && event.data?.type==='connect-card-height' && Number.isFinite(event.data.height) && event.data.height>0)frame.style.height=Math.ceil(event.data.height)+'px';
});

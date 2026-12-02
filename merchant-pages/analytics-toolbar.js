// Keep reporting controls in the Ads shell so saved links, toolbar components and navigation are shared.
function normalizeAnalyticsFunnel(params){
  if(params.get('view')!=='funnel'&&params.get('by')!=='funnel')return false;
  params.set('by','overview');
  params.set('view','pivot');
  return true;
}

function renderReferenceAnalytics(params,{host,head,field,useFields,savedViewControls,cleanup,campaignRows,campaignWeeks}){
  if(normalizeAnalyticsFunnel(params))history.replaceState(history.state,'','#/ads/metrics?'+params);
  const requestedLevel=params.get('level');
  const level=['blended','provider','account','campaign'].includes(requestedLevel)?requestedLevel:params.has('by')?'blended':'campaign';
  const dimensions={blended:['overview','time','provider','account','campaign'],provider:['overview','time','account','campaign'],
    account:['overview','time','campaign'],campaign:['overview','time']};
  const labels={blended:'Blended',provider:'Provider',account:'Account',campaign:'Campaign',time:'Time',overview:'Overview',adset:'Ad set',ad:'Ad'};
  const available=dimensions[level]||dimensions.campaign;
  const requested=params.get('by')==='week'?'time':params.get('by');
  const by=available.includes(requested)?requested:requested==='status'?'overview':'time';
  const requestedView=params.get('view');
  const view=requestedView==='trend'&&by!=='overview'?'trend':'pivot';
  const levels=Object.keys(dimensions);
  const reportHref=changes=>{
    const query=new URLSearchParams(params);
    for(const [key,value] of Object.entries(changes)){
      if(value==null)query.delete(key);else query.set(key,value);
    }
    return '#/ads/metrics?'+query;
  };
  const levelChanges=key=>key===level?{}:{level:key,entity:null,by:dimensions[key].includes(by)?by:'time'};
  const modeChanges=key=>key===view?{}:{level,view:key,by:by==='overview'?'time':by};
  const levelLinks=levels.map(key=>'<a data-level="'+key+'"'+(level===key?' aria-current="page"':'')+'>'+labels[key]+'</a>').join('');
  const modeLinks=[['pivot','Table','M3 4h18v16H3z M3 10h18 M9 4v16'],['trend','Trend line','m3 17 6-7 4 4 8-10']].map(([key,label,path])=>
    '<a data-mode="'+key+'"'+(key===view?' aria-current="page"':'')+'><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+label+'</a>').join('');
  const breakdowns=available.map(k=>[k,labels[k]]);
  host.innerHTML=head('Analytics','Compare any slice of your ad spend: pick a level, a breakdown and the measures, then read it as a table or a line.','')+
    '<div class="cl-tabs analytics-levels"><nav aria-label="Analytics levels">'+levelLinks+'</nav><small><img alt="" src="'+assets.rangeInfo+'">12-week window · Mar 9 – May 31, 2026</small></div>'+
    '<div class="report-tools analytics-main-controls">'+field('report-by','Break down by',breakdowns,by)+
    (by==='overview'?'':'<nav class="kit-segments pill" aria-label="Report format">'+modeLinks+'</nav>')+
    (level==='blended'?'':field('report-entity',labels[level],[],''))+
    '<div id="report-saved" class="report-tools-inline"></div></div>'+
    '<section id="analytics-report-panel" class="'+(by==='overview'&&view==='pivot'?'analytics-overview':'')+'" aria-label="'+labels[level]+' report"><iframe class="analytics-report-content" title="Analytics report"></iframe></section>';
  const find=id=>host.querySelector('#'+id);
  const frame=host.querySelector('.analytics-report-content');
  function refreshLinks(){
    host.querySelectorAll('[data-level]').forEach(a=>a.href=reportHref(levelChanges(a.dataset.level)));
    host.querySelectorAll('[data-mode]').forEach(a=>a.href=reportHref(modeChanges(a.dataset.mode)));
  }
  refreshLinks();
  useFields(host.querySelector('.analytics-main-controls'));
  const sync=savedViewControls(()=>[labels[level],find('report-entity')?.selectedOptions[0]?.text,labels[by]].filter(Boolean).join(' · '),params);
  find('report-by').onchange=e=>{
    const next=e.target.value;
    location.hash=reportHref({level,by:next,view:next==='overview'?'pivot':view});
  };
  const entity=find('report-entity');
  if(entity)entity.onchange=e=>location.hash=reportHref({level,entity:e.target.value});
  const shellFrame=document.querySelector('#merchant-screen');
  const url=new URL('index.html',new URL(shellFrame.dataset.base,location.href));
  const report=new URLSearchParams(params);report.set('level',level);report.set('by',by);report.set('view',view);
  url.search=new URLSearchParams({view:'ads/metrics',entry:shellFrame.dataset.entry,report:report.toString(),...merchantContext()});
  const campaigns=level==='campaign'?campaignRows:null;
  const selectedCampaign=campaigns?.find(row=>row.id===(params.get('entity')||campaigns[0]?.id));
  if(selectedCampaign){
    const {id,name,templateId,spend,customers,impressions,clicks,value}=selectedCampaign;
    url.searchParams.set('campaignRow',JSON.stringify({id,name,templateId,spend,customers,impressions,clicks,value,weeks:campaignWeeks(selectedCampaign)}));
  }
  function sendFunnelCenter(){
    const center=document.documentElement.clientWidth/2-frame.getBoundingClientRect().left;
    frame.contentWindow.postMessage({type:'analytics-funnel-center',center},'*');
  }
  if(by==='overview'){
    window.addEventListener('resize',sendFunnelCenter);
    cleanup.push(()=>window.removeEventListener('resize',sendFunnelCenter));
  }
  function receive(event){
    if(event.source!==frame.contentWindow)return;
    const msg=event.data;
    if(msg?.type==='analytics-funnel-layout')sendFunnelCenter();
    if(msg?.type==='analytics-custom-weeks'){
      portalCharts.openReportWeeks(msg.initial,range=>{
        if(frame.isConnected)frame.contentWindow.postMessage({type:'analytics-custom-weeks-result',range},'*');
      });
    }
    if(msg?.type==='analytics-height'&&Number.isFinite(msg.height))frame.style.height=msg.height+'px';
    if(msg?.type==='analytics-entities'&&entity){
      let id=params.get('entity');
      if(level==='account'&&['google','meta','tiktok'].includes(id))id='acct-'+id+'-ads';
      const available=new Set(msg.choices.map(([value])=>value));
      const choices=campaigns?campaigns.filter(row=>available.has(row.templateId)).map(row=>[row.id,row.name]):msg.choices;
      entity.replaceChildren(...choices.map(([value,label])=>new Option(label,value)));
      if(id){
        if(!choices.some(([value])=>value===id))entity.add(new Option('Unavailable selection',id));
        entity.value=id;
      }
      portalCharts.enhanceSelect(entity)();
    }
    if(msg?.type==='analytics-controls'){
      for(const [key,value] of Object.entries(msg.changes)){
        if(!['columns','range','interval','compare','metric','metricA','metricB','pair'].includes(key))continue;
        if(value)params.set(key,value);else params.delete(key);
      }
      history.replaceState(history.state,'','#/ads/metrics?'+params);refreshLinks();sync();
    }
  }
  window.addEventListener('message',receive);cleanup.push(()=>window.removeEventListener('message',receive));
  const themeObserver=new MutationObserver(()=>frame.contentWindow.postMessage({type:'merchant-context',...merchantContext()},'*'));
  themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});cleanup.push(()=>themeObserver.disconnect());
  cleanup.push(()=>{const dialog=document.getElementById('weeks-dialog');if(dialog.open)dialog.close()});
  frame.src=url.href;
}

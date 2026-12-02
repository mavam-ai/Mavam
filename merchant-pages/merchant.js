const parameters=new URLSearchParams(location.search);
const current=parameters.get('view')||'sales';
const entries={source:'../index.html',directory:'../',output:'../index.html'};
const entry=new URL(entries[parameters.get('entry')] || entries.output,location.href);
entry.search=parameters.get('entrySearch')||'';
function portalHref(target){
  const site='https://merchant-static.mav.am';
  const url=new URL(target,site+'/org/rinas-glow/'+current);
  if(url.origin!==site)return url.href;
  let path=url.pathname.replace(/^\/org\/[^/]+/,'').replace(/^\/|\/$/g,'');
  path=({'':'overview',chat:'ai/chat','ads/adsets':'ads/ad-sets','ads/ads':'ads/creatives'}[path]??path);
  if(Object.hasOwn(merchantRoutes,path)||['ai/chat','overview','settings','integrations'].includes(path)||path.startsWith('ads/')||path==='ads')
    return entry.href+'#/'+path+url.search+url.hash;
  return site+'/org/rinas-glow/'+path+url.search+url.hash;
}
const weekDate=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
const tableCharts=createPortalChartRenderer({
  period:(start,end)=>weekDate.format(start)+' – '+weekDate.format(end),
  format:(formatter,value)=>formatter(value)
});
const merchantPage={
  route:'/'+current,href:portalHref,
  useRecommendationModule(){
    return this.React.useSyncExternalStore(subscribeRecommendationModule,()=>parameters.get('module'));
  },
  button(variant,size,classes){
    const variants={default:'Primary',secondary:'Secondary',outline:'Secondary',ghost:'Ghost',destructive:'Destructive',link:'Link'};
    const icon=size.startsWith('icon');
    return {className:['nova-demo',classes].filter(Boolean).join(' '),'data-variant':variants[variant]||'Secondary','data-size':size==='28'?28:size==='xs'||size==='icon-xs'?24:size==='lg'||size==='default'?36:32,'data-icon-only':icon?'':undefined};
  },
  router:{push:href=>window.top.location.assign(portalHref(href)),replace:href=>window.top.location.replace(portalHref(href)),back:()=>history.back(),forward:()=>history.forward()},
  TableTrend({series,label,origin,formatValue,className}){
    const React=merchantPage.React;
    const ref=React.useRef(null);
    const id=React.useId();
    React.useLayoutEffect(()=>{
      if(!series.length) return;
      const host=ref.current;
      const day=86400000;
      const first=Date.parse(origin+'T00:00:00Z');
      const groups=series.map(({week})=>{
        const start=first+(week-1)*7*day;
        return {start,end:start+6*day};
      });
      const line={key:formatValue,color:'var(--viz-series-1)',values:series.map(point=>point.value)};
      const paint=()=>tableCharts.draw(host,groups,[line],{mini:true,unfilled:true});
      paint();
      const disconnect=tableCharts.connectGraph(host);
      const observer=new ResizeObserver(paint);
      observer.observe(host);
      return ()=>{observer.disconnect();disconnect();};
    },[series,origin,formatValue]);
    return React.createElement('div',{ref,id:'trend-'+id,className:['table-trend h-9 w-36',className].filter(Boolean).join(' '),
      role:'group',tabIndex:series.length?0:undefined,'aria-label':label+'. Use the arrow keys to explore.'});
  },
  KpiTile({testId,label,metricId,value,valueTestId,sub,link,eyebrow,badge,children}){
    const el=merchantPage.React.createElement;
    const number=el('div',{className:'kpi-number','data-testid':valueTestId,title:typeof value==='string'?value:undefined},value);
    const caption=el('div',{className:'kpi-caption','data-testid':sub&&valueTestId?valueTestId+'-sub':undefined,title:typeof sub==='string'?sub:undefined},sub);
    const detail=link
      ? el('a',{...link,className:'kpi-detail-link',href:portalHref(link.href),target:'_top','data-testid':testId},number,caption)
      : el(merchantPage.React.Fragment,null,number,caption);
    return el('article',{className:'kpi-demo'+(children?'':' compact'),'data-testid':link?undefined:testId},
      eyebrow,el('div',{className:'kpi-head'},el('span',{title:label},label),
        metricId&&el(merchantPage.MetricHelp,{metricId}),badge),detail,children);
  },
  KpiSummary({testIdPrefix,metrics,basis,reconciliation,isEmpty,emptyNote}){
    const el=merchantPage.React.createElement;
    const id=testIdPrefix+'-summary';
    return el('section',{'aria-label':'Summary totals','data-testid':id,className:'ledger-summary'},
      el('div',{className:'ledger-tiles'},metrics.map(metric=>
        el(merchantPage.KpiTile,{key:metric.id,...metric,valueTestId:id+'-'+metric.id}))),
      (basis || reconciliation) && el('p',{className:'ledger-basis'},
        basis&&el('span',{'data-testid':id+'-basis'},basis),
        reconciliation&&' ',
        reconciliation&&el('span',{'data-testid':id+'-reconciliation'},reconciliation)),
      isEmpty&&el('p',{'data-testid':id+'-empty'},emptyNote));
  },
  DisputeCases({cases,overview,unseen,live,formatNumber,formatUsd,Badge,actionFor,refundNote}){
    const el=merchantPage.React.createElement;
    const tile=(label,value,sub,props={})=>el(merchantPage.KpiTile,{label,value,sub,...props});
    function caseRow(item){
      const {id,outcome,outcomeLabel,decided,resolvedLabel,decisionLabel}=item;
      const tone=decided?(outcome==='won'?'success':'destructive'):'warning';
      return el('li',{key:id,className:'dispute-case','data-testid':'dispute-row-'+id},
        el('div',{className:'dispute-identity'},
          el('h3',null,item.reason),
          el('p',null,item.gatewayLabel,' · Payment ',item.settlementId),
          el('p',null,'Opened ',item.openedLabel)),
        el('div',{className:'dispute-outcome'},
          el(Badge,{variant:'secondary','data-tone':tone,'data-testid':decided?undefined:'dispute-pending-'+id},outcomeLabel),
          decided?(resolvedLabel&&el('small',null,'Decided ',resolvedLabel)):el('small',null,decisionLabel.charAt(0).toUpperCase()+decisionLabel.slice(1))),
        el('span',{className:'dispute-amount'},formatUsd(item.amount,2)),
        el('div',{className:'dispute-action'},actionFor(item)));
    }
    return el('section',{'aria-label':'Dispute overview','data-testid':'payments-disputes',className:'dispute-overview'},
      el('div',{className:'dispute-metrics'},
        tile('To acknowledge',formatNumber(unseen),'Awaiting team review',{valueTestId:'payments-dispute-chip'}),
        tile('Total disputes',formatNumber(overview.disputeCount),live?'Current reporting period':'Last 12 weeks'),
        tile('Dispute rate',formatNumber(overview.disputeRatePct,1)+'%','Share of payments disputed',{metricId:'dispute-rate'})),
      el('section',{className:'dispute-register','aria-labelledby':'dispute-cases-title'},
        el('div',{className:'dispute-register-header'},
          el('h2',{id:'dispute-cases-title'},'Chargeback cases')),
        cases.length?el('ul',{className:'dispute-cases'},cases.map(caseRow)):
          el('p',{className:'dispute-empty'},'No disputes have been raised against your payments.')),
      el('p',{className:'dispute-note','data-testid':'payments-refund-note'},refundNote));
  },
  dialogCloseButton(Button){
    const el=merchantPage.React.createElement;
    return el(Button,{type:'button',variant:'ghost',size:'icon-xs',className:'merchant-dialog-close','aria-label':'Close'},
      el('svg',{'aria-hidden':true,viewBox:'0 0 16 16'},el('use',{href:'#glyph-dialog-close'})));
  },
  TeamRoleMatrix({roles,children}){
    const el=merchantPage.React.createElement;
    return el('div',{className:'team-role-matrix'},
      el('div',{className:'team-role-columns','aria-hidden':true},
        ['Module',...roles].map(label=>el('span',{key:label},label))),
      children);
  },
  TeamModuleCell({row,role,moduleCount,Badge}){
    const el=merchantPage.React.createElement;
    const modules=row.roleChips.filter(chip=>chip.role===role);
    if(modules.length && modules.length===moduleCount){
      return el(merchantPage.TableCell,{'data-module-role':role},
        el(Badge,{variant:'secondary'},'All modules'));
    }
    return el(merchantPage.TableCell,{'data-module-role':role},
      modules.length?el('span',{className:'flex max-w-72 flex-wrap gap-1'},
        modules.map(chip=>el(Badge,{key:chip.module,variant:'outline',
          'data-testid':'role-chip-'+row.user.id+'-'+chip.module},chip.moduleLabel))):'—');
  },
  TeamEditButton({member,reason,onClick}){
    const el=merchantPage.React.createElement;
    const label='Edit roles for '+member.name;
    const button=el('button',{type:'button',className:'nova-demo','data-variant':'Secondary','data-size':'28',
      'data-icon-only':'','aria-label':label,title:reason||label,'data-testid':'edit-roles-'+member.id,disabled:!!reason,onClick},
      el('svg',{'aria-hidden':true,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.5,strokeLinecap:'round',strokeLinejoin:'round'},
        el('path',{d:'m15 5 4 4M4 20l4.5-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L4 20Z'})));
    return reason?el('span',{tabIndex:0,title:reason,'aria-label':label+'. '+reason},button):button;
  },
  OrdersReconciliation({text}){
    const el=merchantPage.React.createElement;
    const id='orders-reconciliation-detail';
    return el(merchantPage.React.Fragment,null,
      el('button',{type:'button',popoverTarget:id,'data-testid':'orders-reconciliation-toggle'},
        "Why don't these totals match the Sales KPIs?"),
      el('span',{id,popover:'auto',role:'note','aria-label':'Order totals and Sales KPIs'},text));
  },
  ComparisonDetailCell({children,...props}){
    const el=merchantPage.React.createElement;
    return el(merchantPage.TableCell,props,el('div',{className:'comparison-detail-value'},children));
  },
  AuditTimestamp({label,iso}){
    const el=merchantPage.React.createElement;
    const parts=/^(.*), (\d{2}:\d{2} UTC)$/.exec(label);
    return el('time',{dateTime:iso},parts?parts[1]:label,
      parts&&el('small',null,parts[2]));
  },
  RecommendationTabs({tabs,currentModule}){
    const {createElement:el,useRef,useLayoutEffect}=merchantPage.React;
    const strip=useRef(null);
    useLayoutEffect(()=>{
      const nav=strip.current;
      const active=nav.querySelector('[aria-current="page"]');
      if(active)nav.scrollLeft=active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;
    },[currentModule]);
    return el('nav',{ref:strip,className:'recommendation-tabs','aria-label':'Recommendations by module','data-testid':'ai-reco-filters'},
      tabs.map(({id,label,count})=>el('a',{
        key:id,target:'_top',href:portalHref('/ai/recommendations'+(id==='all'?'':'?module='+encodeURIComponent(id))),
        'aria-current':currentModule===id?'page':undefined,
        'aria-label':label+', '+count+' open recommendation'+(count===1?'':'s'),
        'data-testid':'ai-reco-filter-'+id
      },label,el('span',{className:'tabular-nums'},count))));
  },
  ChartLegend({series}){
    const el=merchantPage.React.createElement;
    return el('ul',{className:'trend-legend','aria-label':'Chart legend'},
      series.map(({key,label,color})=>el('li',{className:'trend-key',key},
        el('i',{className:'trend-swatch','aria-hidden':true,style:{'--series':color}}),label)));
  },
  AlertBanner({tone, title, text, action, testId}){
    const el=merchantPage.React.createElement;
    return el('div',{className:'ds-alert','data-tone':tone,'data-testid':testId},
      el('div',{className:'alert-copy'},
        el('span',{className:'alert-icon','aria-hidden':true}),
        el('div',{className:'alert-text'},title&&el('strong',null,title),el('p',null,text))),
      merchantPage.React.cloneElement(action,{className:'nova-demo','data-variant':'Link','data-size':'28'}));
  },
  ToolbarSearch({value,onChange,placeholder,ariaLabel,testId}){
    const {createElement:el,useRef}=merchantPage.React,field=useRef(null);
    return el('span',{className:'search-pill'},el('input',{ref:field,type:'search',value,placeholder,'aria-label':ariaLabel,'data-testid':testId,onChange:event=>onChange(event.target.value)}),
      value&&el('button',{type:'button','aria-label':'Clear search',onClick:()=>{onChange('');field.current.focus()}},el('img',{alt:'',src:'../Library/assets/dialog-close.svg'})));
  },
  ToolbarSelect({label,testId,value,options,onChange,includeAll=true,allLabel='All',pager=false,disabled=false,dialogValue}){
    const el=merchantPage.React.createElement;
    const {DropdownMenu,DropdownMenuTrigger,DropdownMenuContent,DropdownMenuLabel,DropdownMenuRadioGroup,DropdownMenuRadioItem}=merchantPage.dropdown;
    const openingDialog=merchantPage.React.useRef(false);
    const choices=includeAll?[{value:'all',label:allLabel},...options]:options;
    const selected=choices.find(option=>option.value===value);
    return el(DropdownMenu,null,
      el(DropdownMenuTrigger,{asChild:true,disabled},el('button',{type:'button',className:pager?'pager-select':'toolbar-select','data-testid':testId,'aria-label':label+', '+(selected?.label??'')},
        !pager&&el('span',{className:'toolbar-caption'},label+':'),el('span',null,selected?.label),
        el(merchantPage.ChevronDown,{'aria-hidden':true,className:'toolbar-chevron'}))),
      el(DropdownMenuContent,{className:dialogValue?'toolbar-options range-options':'toolbar-options',align:pager?'end':'start',collisionPadding:6,
        onCloseAutoFocus:event=>{if(openingDialog.current){event.preventDefault();openingDialog.current=false}}},
        el(DropdownMenuLabel,null,label),
        el(DropdownMenuRadioGroup,{value,onValueChange:next=>{openingDialog.current=next===dialogValue;onChange(next)}},choices.map(option=>
          el(DropdownMenuRadioItem,{key:option.value,value:option.value},option.label)))));
  },
  start(load,modules){
    const analytics=current==='ads/metrics',directoryConnect=current==='directory-connect';
    if(analytics && !window.initializeAnalytics){
      const css=document.createElement('link');css.rel='stylesheet';css.href='analytics.css';document.head.append(css);
      const loadScript=src=>new Promise((resolve,reject)=>{
        const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script);
      });
      loadScript('analytics-frame.js').then(()=>loadScript('analytics.bundle.js')).then(()=>this.start(load,modules))
        .catch(error=>{console.error(error);document.getElementById('screen').textContent='The analytics report could not be loaded. Reload to try again.'});
      return;
    }
    this.React=load(71645);
    this.TableCell=load(6130).TableCell;
    this.MetricHelp=load(31822).InfoTip;
    this.dropdown=load(60444);
    this.ChevronDown=load(16327).ChevronDown;
    const [name,group,parentName,parentPath]=directoryConnect?['Connect integration',current]:analytics?['Analytics',current]:merchantRoutes[current];
    document.title=name+' · Rina’s Glow Skincare';
    if(group!==current){
      document.body.classList.add('nested-page');
      const crumb=document.getElementById('page-breadcrumb');
      crumb.innerHTML=parentBreadcrumb(parentName||merchantRoutes[group][0],portalHref('/'+(parentPath||group)));
      crumb.querySelector('a').target='_top';
    }
    const store=load(19368).usePortalStore;
    // Reproduce the seven recorded actions in the supplied Audit log on the first visit.
    const storageKey='portal.merchant.preview.v1';
    this.startWithInvite=current==='team'&&parameters.get('specimen')==='invite-dialog';
    this.startWithRoleMatrix=current==='team'&&parameters.get('specimen')==='edit-roles';
    const membersSample=current==='team'&&parameters.get('specimen')==='members-roles';
    const standaloneSample=this.startWithInvite||this.startWithRoleMatrix||membersSample||(directoryConnect&&parameters.get('specimen')==='connect-card');
    const firstVisit=!standaloneSample&&localStorage.getItem(storageKey)===null;
    store.persist.setOptions(standaloneSample?{storage:{getItem:()=>null,setItem(){},removeItem(){}}}:{name:storageKey});
    store.persist.rehydrate();
    if(firstVisit){
      const {dispatch}=store.getState(),actorId='u-rina';
      dispatch({type:'CONNECT_PROVIDER',providerId:'tiktok',actorId});
      dispatch({type:'APPROVE_RECO',recoId:'reco-cross-channel-shift',actorId});
      for(const alertId of ['al-glow-serum-stock','al-meta-token','al-night-cream-stock','al-google-cap','al-key-person'])dispatch({type:'ACKNOWLEDGE_ALERT',actorId,alertId});
    }
    function setActor(id){if(['u-rina','u-maya','u-ana','u-david'].includes(id)&&store.getState().actingUserId!==id)store.getState().setActingUser(id)}
    setActor(parameters.get('actor'));
    const theme=mode=>{applyLibraryPalette(mode,'merchant');document.documentElement.classList.toggle('dark',mode==='dark')};
    theme(parameters.get('theme')||'light');
    window.addEventListener('message',event=>{
      if(event.source!==parent)return;
      if(event.data?.type==='merchant-context'){theme(event.data.theme);setActor(event.data.actor)}
      if(current==='ai/recommendations' && event.data?.type==='recommendation-module'){
        const module=event.data.module||null;
        if(module!==parameters.get('module')){
          if(module)parameters.set('module',module);else parameters.delete('module');
          window.dispatchEvent(new Event('recommendation-module-change'));
        }
      }
      if(event.data?.type==='merchant-dismiss-help')hideHelpTooltip();
    });
    const mount=document.getElementById('screen'),React=load(71645);
    if(analytics)initializeAnalytics(load);
    if(directoryConnect){
      document.documentElement.classList.add('directory-connect');
      const component=createConnectDialog(load);
      load(46480).createRoot(mount).render(React.createElement(component,{providerId:parameters.get('provider'),onClose:()=>parent.postMessage({type:'directory-connect-close',connected:load(29643).isConnected(store.getState().engineState,parameters.get('provider'))},'*')}));
      return;
    }
    const component=current.startsWith('integrations/')?createConnectionPage(load,current.split('/')[1]):load(analytics?12305:modules[this.route]).default;
    load(46480).createRoot(mount).render(React.createElement(component,{params:{}}));
    if(parent!==window)parent.postMessage({type:'merchant-ready'},'*');
  }
};
function subscribeRecommendationModule(listener){
  window.addEventListener('recommendation-module-change',listener);
  return ()=>window.removeEventListener('recommendation-module-change',listener);
}

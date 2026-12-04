// The directory and each detail page read the same provider adapter.
function createConnectionPage(load,id){
  const React=merchantPage.React, el=React.createElement;
  const {usePortalStore}=load(19368), {getSeedAdapter}=load(82392);
  const {isConnected,CONSENT_COPY}=load(29643);
  const {can}=load(94360), {Guarded}=load(52815), {useActingUser}=load(87895);
  const {formatUsd,relativeToClock,relativeFromClock}=load(59286);
  const {ProviderLogo}=load(88938), {Badge}=load(23490), {Button}=load(35893);
  const {TriangleAlert}=load(66787);
  const {Table,TableHeader,TableBody,TableHead,TableRow,TableCell}=load(6130);
  const {Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription,DialogFooter}=load(39779);
  const ConnectDialog=createConnectDialog(load);
  const titleCase=value=>value.charAt(0).toUpperCase()+value.slice(1);
  function badge(text,tone){
    return el(Badge,{variant:'secondary','data-tone':tone},text);
  }
  function control(text,onClick,variant='secondary',disabled=false){
    return el(Button,{type:'button',variant,size:'sm',disabled,onClick},text);
  }
  function link(text,href,{external=false,variant='link'}={}){
    return el(Button,{asChild:true,variant,size:'sm'},el('a',{
      href,target:external?'_blank':'_top',rel:external?'noopener noreferrer':undefined
    },text,el(merchantPage.ChevronDown,{className:'connection-right','aria-hidden':true})));
  }
  function block(title,description,content){
    return el('section',{className:'connection-block'},el('header',null,
      el('div',null,el('h2',null,title),description&&el('p',null,description))),content);
  }
  function detailList(title,description,rows,{note,help}={}){
    return el('section',{className:'recommendation-group connection-detail-list'},
      el('div',{className:'connection-detail-heading'},el('h2',null,title),
        help&&el('button',{type:'button',className:'help-trigger','aria-label':'About Google Ads access','data-help':help}),
        description&&el('p',null,description),note&&el('p',null,note)),
      rows.length>0&&el('ul',{className:'recommendation-list','aria-label':title},rows));
  }
  const refreshIcon=el('svg',{width:16,height:16,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.5,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
    el('path',{d:'M3 12a9 9 0 0 1 15-6.7L21 8m0-5v5h-5M21 12a9 9 0 0 1-15 6.7L3 16m0 5v-5h5'}));
  const previews={
    campaigns:{module:'Ads',path:'/ads/campaigns',columns:['Campaign','Status','Spend (12 wk)','Customers (12 wk)'],numeric:[2,3],
      records:e=>e.campaigns,cells:c=>[c.name,badge(titleCase(c.status),c.status==='active'?'success':undefined),
        formatUsd(c.weekly.reduce((sum,w)=>sum+w.spend,0),2),c.weekly.reduce((sum,w)=>sum+w.customers,0)]},
    commerce:{module:'Sales',path:'/sales/orders',columns:['Order','Date','Channel','Items','Total'],numeric:[3,4],
      records:e=>e.orders,cells:o=>[o.id,o.date,o.channel.replaceAll('_',' '),o.items.reduce((sum,item)=>sum+item.qty,0),formatUsd(o.total,2)+(o.refunded?' (refunded)':'')]},
    payments:{module:'Payments',path:'/payments/transactions',columns:['Payment','Date','Method','Gross','Fee'],numeric:[3,4],
      records:e=>[...e.settlements].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id)),
      cells:p=>[p.id,p.date,load(52515).METHOD_LABELS[p.method],formatUsd(p.grossCents/100,2)+(p.refunded?' (refunded)':''),formatUsd(p.feeCents/100,2)]},
    contracts:{module:'Contracts',path:'/contracts',columns:['Counterparty','Type','Status','Value','Renewal'],numeric:[3],
      records:e=>e.contracts,cells:c=>[c.counterparty,c.title,titleCase(c.status),load(97191).formatContractValue(c.value,c.currency),c.renewalDate||'—']},
    employees:{module:'HR',path:'/hr/team',columns:['Name','Function','Type','Start date'],numeric:[],
      records:e=>e.employees,cells:e=>[e.name,e.function??e.titleLabel??'—',e.type.toUpperCase(),e.startDate]}
  };
  function Preview({entities,name}){
    const spec=previews[entities.kind],rows=spec.records(entities),sample=rows.slice(0,5);
    const cellProps=i=>({key:spec.columns[i],className:spec.numeric.includes(i)?'connection-number':undefined});
    return el('section',{className:'connection-preview'},
      el('header',null,el('h2',null,'Preview data'),
        link('View in '+spec.module,portalHref(spec.path)),
        el('p',null,rows.length?'First '+sample.length+' of '+rows.length+' normalized records from '+name+'.':'No normalized records from this provider.')),
      rows.length>0&&el(Table,{'aria-label':name+' data preview'},el(TableHeader,null,el(TableRow,null,spec.columns.map((label,i)=>el(TableHead,cellProps(i),label)))),
          el(TableBody,null,sample.map(row=>el(TableRow,{key:row.id},spec.cells(row).map((value,i)=>el(TableCell,cellProps(i),value)))))));
  }
  function Connection(){
    const state=usePortalStore(s=>s.engineState),actor=useActingUser(),dispatch=usePortalStore(s=>s.dispatch);
    const adapter=getSeedAdapter(state,id),meta=adapter.meta,sync=adapter.syncState(),connected=isConnected(state,id);
    const allow=can(actor,'integrations','act');
    const [step,setStep]=React.useState(''),[notice,setNotice]=React.useState('');
    function act(type,extra={}){
      if(allow)dispatch({type,actorId:actor.id,providerId:id,...extra});
    }
    const connection=state.connections.find(item=>item.providerId===id);
    const entities=adapter.entities();
    const ads=entities.kind==='campaigns';
    let accounts=[];
    if(connected){
      if(connection?.selectedAccounts)accounts=connection.selectedAccounts;
      else if(connection?.accountId){
        const match=adapter.connect().accounts.find(item=>item.id===connection.accountId);
        accounts=[match||{id:connection.accountId}];
      }else if(ads){
        accounts=state.metrics.accounts.filter(item=>item.providerId===id)
          .map(item=>({name:item.name,id:item.externalId||item.id}));
      }
    }
    const scopes=meta.scopes.map(scope=>el('li',{key:scope},el('code',null,scope)));
    const accountRows=accounts.map(account=>{
      const details=[account.currency,account.zone].filter(Boolean).join(' · ');
      return el('li',{key:account.id},
        el('div',{className:'connection-account-heading'},
          account.name&&el('strong',null,account.name),
          account.id&&el('span',{className:'connection-account-id'},account.id)),
        details&&el('small',null,details));
    });
    return el('div',{className:'provider-connection'},
      el('header',{className:'connection-title'},
        el('div',null,el(ProviderLogo,{logoKey:meta.logoKey,name:meta.name,surface:'card'}),el('h1',null,meta.name),badge(connected?'Connected':'Not connected',connected?'success':undefined)),
        el('div',{className:'connection-actions'},meta.apiDocsUrl&&link('API docs',meta.apiDocsUrl,{external:true,variant:'secondary'}),
          connected?control('Disconnect',()=>{setNotice('');setStep('disconnect')},'destructive',!allow):
          control('Connect '+meta.name,()=>{setNotice('');setStep('connect')},'default',!allow)),
        el('p',null,meta.docsBlurb)),
      !allow&&el('p',null,'Your role has read-only access to this connection.'),
      el('section',{className:'connection-sync-tiles','aria-label':'Sync'},
          el(merchantPage.KpiTile,{label:'Last sync',value:connected?relativeToClock(state.clock,sync.lastSync):'—',
            action:el(Button,{type:'button',variant:'secondary',size:'xs',disabled:!connected||!allow,onClick:()=>{
              act('SYNC_NOW');setNotice(meta.name+' synced.');
            }},refreshIcon,'Sync now')}),
          el(merchantPage.KpiTile,{label:'Next sync',value:connected?relativeFromClock(state.clock,sync.nextSync):'Off',
            sub:connected?'Scripted schedule — one sync every 6 hours.':undefined}),
          el(merchantPage.KpiTile,{label:'Freshness',value:connected?titleCase(sync.freshness):'No data'})),
      el('div',{className:'connection-details-grid'},
        detailList(connected?'Granted scopes':'Requested scopes',CONSENT_COPY,scopes,
          id==='google'?{help:meta.scopeNote}:{note:meta.scopeNote}),
        (ads||accounts.length>0)&&detailList('Connected accounts',
          accounts.length?(ads?'These accounts feed the Ads module.':''):(connected?'No account details available.':'No accounts connected.'),
          accountRows)),
      connected&&sync.incidents.length>0&&block('Incidents','Open connector incidents also appear on Overview and in Risk.',
        el('div',{className:'connection-surface'},sync.incidents.map(i=>el('div',{className:'connection-incident',key:i.id},
          el('div',null,
            el('div',{className:'connection-incident-heading'},
              i.status==='open'&&i.severity==='warning'
                ?el(Badge,{variant:'secondary','data-tone':'warning'},el(TriangleAlert,{'aria-hidden':true,size:12}),'Warning')
                :badge(i.status==='resolved'?'Resolved':titleCase(i.severity),i.status==='resolved'?'success':undefined),
              i.status==='open'&&el('small',null,'Open')),
            el('p',null,i.summary)),
          i.status==='open'&&i.action&&control(i.action,()=>act('RESOLVE_INCIDENT',{incidentId:i.id}),'secondary',!allow))))),
      connected&&el(Preview,{entities,name:meta.name}),
      el('div',{role:'status',className:'connection-feedback'},notice),
      step==='connect'&&el(ConnectDialog,{providerId:id,onClose:()=>setStep('')}),
      el(Dialog,{open:step==='disconnect',onOpenChange:open=>{if(!open)setStep('')}},
        el(DialogContent,null,el(DialogHeader,null,el(DialogTitle,null,'Disconnect '+meta.name+'?'),el(DialogDescription,null,'The portal stops reading from '+meta.name+'. Imported figures and the stored credential are removed from this business. Audit history is retained.'+(id==='google'?' If another business uses the same Google login, its grant remains active.':''))),
          el(DialogFooter,null,control('Cancel',()=>setStep('')),control('Disconnect',()=>{act('DISCONNECT_PROVIDER');setStep('');setNotice(meta.name+' disconnected.')},'destructive',!allow)))));
  }
  return function ConnectionPage(){return el(Guarded,{module:'integrations'},el(Connection))};
}

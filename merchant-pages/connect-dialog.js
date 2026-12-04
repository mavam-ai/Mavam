// The directory and the Google Ads detail screen use the same provider adapter and dialog.
function createConnectDialog(load){
  const React=merchantPage.React,el=React.createElement;
  const {Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription,DialogFooter}=load(39779);
  const {Button}=load(35893),{ProviderLogo}=load(88938),{usePortalStore}=load(19368);
  const {getSeedAdapter}=load(82392),{isConnected,initialsFor}=load(29643);
  const {useActingUser}=load(87895),{can}=load(94360);
  const {TooltipProvider,Tooltip,TooltipTrigger,TooltipContent}=load(8402);
  function StatusCheck(){
    return el('img',{className:'connect-check',src:'../Library/assets/status-active.svg',alt:''});
  }
  function ConnectedMark(){
    return el('div',{className:'connect-mark','aria-hidden':true},
      el('span',{className:'connect-medallion'},
        el('svg',{className:'connect-success-check',viewBox:'0 0 24 24',fill:'none'},
          el('circle',{cx:12,cy:12,r:12,fill:'currentColor'}),
          el('path',{d:'m6.7 12.3 3.5 3.5 7.1-7.4',stroke:'var(--card)',strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}))),
      el('svg',{className:'connect-sparks',viewBox:'0 0 108 76',fill:'currentColor'},
        el('path',{d:'m94 9 1.5 4.5L100 15l-4.5 1.5L94 21l-1.5-4.5L88 15l4.5-1.5ZM10 47l1.2 3.8L15 52l-3.8 1.2L10 57l-1.2-3.8L5 52l3.8-1.2Z'}),
        el('circle',{cx:94,cy:56,r:2}),el('circle',{cx:14,cy:18,r:1.5})));
  }
  function ConnectionHelp({notes}){
    const [open,setOpen]=React.useState(false);
    return el(TooltipProvider,{delayDuration:200},el(Tooltip,{open,onOpenChange:setOpen},
      el(TooltipTrigger,{asChild:true},el('button',{type:'button',className:'connect-help help-trigger',
        onClick:event=>{event.preventDefault();setOpen(true)}},el('span',{className:'connect-help-label'},'Data & access'))),
      el(TooltipContent,{className:'connect-help-copy',side:'top',align:'start',sideOffset:6,collisionPadding:8},
        el('div',{className:'connect-help-paragraphs'},notes.map(note=>el('p',{key:note},note))))));
  }
  return function ConnectDialog({providerId,onClose}){
    const actor=useActingUser(),allow=can(actor,'integrations','act');
    const state=usePortalStore(s=>s.engineState);
    const adapter=React.useMemo(()=>getSeedAdapter(state,providerId),[state,providerId]);
    const flow=React.useMemo(()=>adapter.connect(),[adapter]);
    const [step,setStep]=React.useState('consent'),[account,setAccount]=React.useState(flow.accounts[0]?.id||'');
    const pilot=providerId==='google'||providerId==='meta';
    const business=JSON.parse(sessionStorage.getItem('mavam.setup.workspace')||'null');
    const businessName=parameters.get('setupWorkspace')===business?.id?business.name:flow.accounts[0]?.name;
    const options=React.useMemo(
      ()=>pilot ? pilotAdAccounts(adapter.meta.name,businessName) : [],
      [pilot,adapter.meta.name,businessName]
    );
    const [selectedIds,setSelectedIds]=React.useState([]);
    const selectedOptions=React.useMemo(()=>options.filter(option=>!option.disabled&&selectedIds.includes(option.id)),[options,selectedIds]);
    const [progress,setProgress]=React.useState(0);
    const body=React.useRef(null);
    React.useEffect(()=>{
      if(step!=='consent')body.current?.focus({preventScroll:true});
    },[step]);
    React.useEffect(()=>{
      if(step!=='progress'||!allow)return;
      const timer=setTimeout(()=>{
        if(progress+1<flow.steps.length){setProgress(progress+1);return}
        usePortalStore.getState().dispatch({type:'CONNECT_PROVIDER',actorId:actor.id,providerId,accountId:pilot?selectedOptions[0].id:account,...(pilot?{selectedAccounts:selectedOptions}:{})});
        setStep(isConnected(usePortalStore.getState().engineState,providerId)?'done':'failed');
      },flow.steps[progress].durationMs);
      return ()=>clearTimeout(timer);
    },[step,progress,flow,allow,actor.id,providerId,account,pilot,selectedOptions]);
    const button=(text,onClick,primary=false,disabled=false)=>el(Button,{type:'button',size:'sm',variant:primary?'default':'secondary',onClick,disabled},text);
    const name=adapter.meta.name;
    const notes=pilot?['Data from the selected ad accounts is visible to members with Ads access in this business. Connecting does not share it with a lender.', providerId==='google'?'Google requests full Ads access and may show an unverified-app warning. Mavam only reads. Disconnecting removes imported figures and the stored credential.':'Meta requires ads_read and App Review. This demo simulates an enabled connection. Disconnecting removes imported figures and the stored credential.']:[adapter.meta.docsBlurb,adapter.meta.scopeNote||flow.consentCopy].filter(Boolean);
    const accountName=flow.accounts.find(option=>option.id===account)?.name;
    const stepDescription={consent:pilot?'Read access. Changes require your approval in-app.':flow.consentCopy,account:pilot?'Choose the ad accounts to connect to this workspace.':flow.accountLabel,progress:'Preparing your connection.',done:pilot?selectedOptions.map(o=>o.name).join(', '):accountName,failed:'Connection interrupted.'};
    return el(Dialog,{open:true,onOpenChange:open=>{if(!open)onClose()}},
      el(DialogContent,{className:'provider-connect-dialog',closeButton:merchantPage.dialogCloseButton(Button),onOpenAutoFocus:event=>{event.preventDefault();body.current?.focus()}},
        el(DialogHeader,null,el(ProviderLogo,{logoKey:adapter.meta.logoKey,name,surface:'card'}),
          el('div',null,el(DialogTitle,null,step==='done'?name:'Connect '+name),el(DialogDescription,null,stepDescription[step]))),
        el('div',{className:'connect-step',tabIndex:-1,ref:body},
          !allow?el('p',{role:'status'},'Your role has read-only access to integrations.'):
          step==='consent'?el('section',{className:'connect-permissions'},
            el('h3',null,flow.scopes.length?'Requested permissions':'Connection method'),
            !flow.scopes.length&&el('p',null,providerId==='grab'?'Simulated partner integration':providerId==='xendit'?'Read-only API key':flow.accountLabel),
            providerId==='google'&&el('p',{className:'connect-access-detail'},'Google requests full access. This workspace only reads your data.'),
            flow.scopes.length>0&&el('ul',{className:'connect-scopes','aria-label':'Requested scopes'},
              flow.scopes.map(scope=>el('li',{key:scope},el(StatusCheck),el('code',null,scope))))):
          step==='account'&&pilot?el('fieldset',null,el('legend',null,'Choose ad accounts'),
            el('div',{className:'connect-account-list connect-account-choices'},options.map(option=>el('label',{className:'connect-account',key:option.id},
              el('input',{type:'checkbox',className:'ds-check',value:option.id,disabled:option.disabled,checked:selectedIds.includes(option.id),
                onChange:event=>{
                  const checked=event.target.checked;
                  setSelectedIds(ids=>checked?[...ids,option.id]:ids.filter(id=>id!==option.id));
                }}),
              el('span',{className:'connect-account-copy'},el('strong',null,option.name),
                el('small',null,[option.id,option.currency,option.zone].join(' · ')),
                option.disabled&&el('small',null,'Unavailable')))))):
          step==='account'?el('fieldset',null,el('legend',{className:'sr-only'},flow.accountLabel),
            el('div',{className:'connect-account-list'},flow.accounts.map(option=>el('label',{className:'connect-account',key:option.id},
              el('span',{className:'connect-account-avatar','aria-hidden':true},initialsFor(option.name)),
              el('span',{className:'connect-account-copy'},el('strong',null,option.name),el('small',null,option.detail)),
              el('input',{className:'ds-radio',name:'provider-account',type:'radio',value:option.id,checked:account===option.id,onChange:()=>setAccount(option.id)}))))):
          step==='progress'?el('ol',{className:'connect-progress','aria-live':'polite'},flow.steps.map((item,i)=>el('li',{key:item.id,'data-phase':i<progress?'complete':i===progress?'current':'pending','aria-current':i===progress?'step':undefined},
            i<progress?el(StatusCheck):el('span',{'aria-hidden':true}),item.label))):
          step==='done'?el('div',{className:'connect-success',role:'status'},el(ConnectedMark),el('strong',null,'Connected'),el('p',null,flow.firstSyncSummary)):
          el('p',{role:'alert'},'Could not connect '+name+'. Close this dialog and try again.')),
        (!allow||step!=='progress')&&el(DialogFooter,null,
          notes.length>0&&el(ConnectionHelp,{key:step,notes}),
          !allow||step==='failed'?button('Close',onClose):step==='done'?button('Done',onClose,true):
          step==='consent'?el(React.Fragment,null,button('Cancel',onClose),button('Continue',()=>setStep('account'),true)):
          pilot?el(React.Fragment,null,button('Cancel',onClose),button(selectedOptions.length===1?'Connect account':'Connect accounts',()=>setStep('progress'),true,!selectedOptions.length)):
          el(React.Fragment,null,button('Back',()=>setStep('consent')),button('Allow read access',()=>setStep('progress'),true,!account)))));
  };
}

// The directory and the Google Ads detail screen use the same provider adapter and dialog.
function createConnectDialog(load){
  const React=merchantPage.React,el=React.createElement;
  const {Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription,DialogFooter}=load(39779);
  const {Button}=load(35893),{ProviderLogo}=load(88938),{usePortalStore}=load(19368);
  const {getSeedAdapter}=load(82392),{isConnected,initialsFor}=load(29643);
  const {useActingUser}=load(87895),{can}=load(94360),{Check}=load(89664);
  const {TooltipProvider,Tooltip,TooltipTrigger,TooltipContent}=load(8402);
  function DemoNote({note}){
    const [open,setOpen]=React.useState(false);
    return el(TooltipProvider,{disableHoverableContent:true},el(Tooltip,{open,onOpenChange:setOpen},
      el(TooltipTrigger,{asChild:true},el('button',{type:'button',className:'connect-demo-note',onClick:event=>{event.preventDefault();setOpen(true)},'aria-label':'About this demo'},
        'demo',el('span',{className:'help-trigger','aria-hidden':true}))),
      el(TooltipContent,{side:'top',align:'start',sideOffset:6,collisionPadding:8},note)));
  }
  return function ConnectDialog({providerId,onClose}){
    const actor=useActingUser(),allow=can(actor,'integrations','act');
    const state=usePortalStore(s=>s.engineState);
    const adapter=React.useMemo(()=>getSeedAdapter(state,providerId),[state,providerId]);
    const flow=React.useMemo(()=>adapter.connect(),[adapter]);
    const [step,setStep]=React.useState('consent'),[account,setAccount]=React.useState(flow.accounts[0]?.id||'');
    const [progress,setProgress]=React.useState(0);
    const body=React.useRef(null);
    React.useEffect(()=>{
      if(step!=='consent')body.current?.focus({preventScroll:true});
    },[step]);
    React.useEffect(()=>{
      if(step!=='progress'||!allow)return;
      const timer=setTimeout(()=>{
        if(progress+1<flow.steps.length){setProgress(progress+1);return}
        usePortalStore.getState().dispatch({type:'CONNECT_PROVIDER',actorId:actor.id,providerId,accountId:account});
        setStep(isConnected(usePortalStore.getState().engineState,providerId)?'done':'failed');
      },flow.steps[progress].durationMs);
      return ()=>clearTimeout(timer);
    },[step,progress,flow,allow,actor.id,providerId,account]);
    const button=(text,onClick,primary=false,disabled=false)=>el(Button,{type:'button',size:'sm',variant:primary?'default':'secondary',onClick,disabled},text);
    const name=adapter.meta.name;
    const demoNote=providerId==='grab'?adapter.meta.scopeNote:null;
    return el(Dialog,{open:true,onOpenChange:open=>{if(!open)onClose()}},
      el(DialogContent,{className:'provider-connect-dialog',closeButton:merchantPage.dialogCloseButton(Button),onOpenAutoFocus:event=>{event.preventDefault();body.current?.focus()}},
        el(DialogHeader,null,el(ProviderLogo,{logoKey:adapter.meta.logoKey,name,surface:'card'}),
          el('div',null,el(DialogTitle,null,'Connect '+name),el(DialogDescription,null,adapter.meta.docsBlurb))),
        el('div',{className:'connect-step',tabIndex:-1,ref:body},
          !allow?el('p',{role:'status'},'Your role has read-only access to integrations.'):
          step==='consent'?el(React.Fragment,null,flow.scopes.length>0&&el('ul',{className:'connect-scopes'},flow.scopes.map(scope=>el('li',{key:scope},el(Check,{'aria-hidden':true}),el('code',null,scope)))),
            el('p',null,flow.consentCopy),!demoNote&&adapter.meta.scopeNote&&el('p',{className:'connect-note'},adapter.meta.scopeNote)):
          step==='account'?el('fieldset',null,el('legend',null,flow.accountLabel),
            el('div',{className:'connect-account-list'},flow.accounts.map(option=>el('label',{className:'connect-account',key:option.id},
              el('span',{className:'connect-account-avatar','aria-hidden':true},initialsFor(option.name)),
              el('span',{className:'connect-account-copy'},el('strong',null,option.name),el('small',null,option.detail)),
              el('input',{className:'ds-radio',name:'provider-account',type:'radio',value:option.id,checked:account===option.id,onChange:()=>setAccount(option.id)}))))):
          step==='progress'?el('ol',{className:'connect-progress','aria-live':'polite'},flow.steps.map((item,i)=>el('li',{key:item.id,'data-phase':i<progress?'complete':i===progress?'current':'pending','aria-current':i===progress?'step':undefined},
            i<progress?el(Check,{'aria-hidden':true}):el('span',{'aria-hidden':true}),item.label))):
          step==='done'?el('div',{className:'connect-success',role:'status'},el(Check,{'aria-hidden':true}),el('strong',null,name+' connected'),el('p',null,flow.firstSyncSummary)):
          el('p',{role:'alert'},'Could not connect '+name+'. Close this dialog and try again.')),
        (!allow||step!=='progress')&&el(DialogFooter,null,
          step==='consent'&&allow&&demoNote&&el(DemoNote,{note:demoNote}),
          !allow||step==='failed'?button('Close',onClose):step==='done'?button('Done',onClose,true):
          step==='consent'?el(React.Fragment,null,button('Cancel',onClose),button('Continue',()=>setStep('account'),true)):
          el(React.Fragment,null,button('Back',()=>setStep('consent')),button('Allow read access',()=>setStep('progress'),true,!account)))));
  };
}

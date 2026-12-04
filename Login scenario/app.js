// Browser-local prototype. No credentials, email or organization data leave the page.
const $ = id => document.getElementById(id);
const view = $('view'), dialog = $('dialog');
const icons = Object.fromEntries([...document.querySelectorAll('[data-icon]')].map(el => [el.dataset.icon, el.src]));
const h = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (name, busy = false) => '<img alt="" class="icon' + (busy ? ' busy' : '') + '" src="' + icons[name] + '">';
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const uid = () => [...crypto.getRandomValues(new Uint32Array(3))].join('-');
const MIN = 60000;
const previewParams = new URLSearchParams(location.search);
const entryPreview = parent !== window && previewParams.has('entry-example');
const sharedSignIn=previewParams.get('journey')==='shared-signin';
const newBusinessDemo = window.name==='mavam-onboarding-walkthrough' && parent!==window &&
  previewParams.get('journey')==='create-organization' && previewParams.has('checkpoint');
const storageKey = sharedSignIn ? 'mavam.shared-signin' : entryPreview ? 'mavam.library.login.v2' : window.name==='mavam-onboarding-walkthrough' ? 'mavam.walkthrough.login' : 'mavam.login.v2';
const rememberKey = entryPreview ? 'mavam.library.remembered' : 'ai4msme.remembered';
function read(store, key, fallback) {
  try { return JSON.parse(window[store].getItem(key)) ?? fallback; } catch { return fallback; }
}
function write(store, key, value) {
  try { window[store].setItem(key, JSON.stringify(value)); } catch { /* Private mode keeps this visit in memory. */ }
}
const blankDraft = () => ({name:'',slug:'',manual:false,id:uid()});
function fresh(){
  let remembered='';
  try {remembered=localStorage.getItem(rememberKey)||'';}catch{}
  return {page:'login',identity:remembered,remember:Boolean(remembered),challenge:null,until:0,draft:null,selected:null,profile:'sample',fault:'',sends:[]};
}
let state = {...fresh(), ...read('sessionStorage',storageKey,{})};
function save(){write('sessionStorage',storageKey,state);}
function setRemember(){
  try {if(state.remember)localStorage.setItem(rememberKey,state.identity);else localStorage.removeItem(rememberKey);}catch{}
}
const owner = () => state.identity.trim().toLowerCase();
const accountKey = () => state.profile + ':' + owner();
const sample = {name:'Rina’s Glow Skincare',slug:'rinas-glow',role:'Owner'};
const second = {name:'Santoso Studio',slug:'santoso-studio',role:'Member'};
const systemSlugs = new Set(['admin','api','support','login','logout','settings','new','org','www','help']);
let records = [], database;
function db(){
  if(!database) database=new Promise((resolve,reject)=>{
    const req=indexedDB.open(entryPreview?'mavam-library-organizations-v2':'mavam-demo-organizations-v2',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('organizations',{keyPath:'slug'});
    req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();database=null;};resolve(db);};
    req.onerror=()=>reject(req.error);
  }).catch(error=>{database=null;throw error;});
  return database;
}
async function allRecords(){
  const database=await db();
  return new Promise((resolve,reject)=>{const req=database.transaction('organizations').objectStore('organizations').getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
}
async function insertOrganization(org){
  const database=await db();
  return new Promise((resolve,reject)=>{
    const tx=database.transaction('organizations','readwrite'), table=tx.objectStore('organizations');
    const req=table.get(org.slug);
    req.onsuccess=()=>{const existing=req.result;if(!existing)table.add(org);else if(existing.id!==org.id || existing.account!==org.account)tx.abort();};
    tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error || new DOMException('Address taken','ConstraintError'));
  });
}
function businesses(){
  const invitations=entryPreview?[]:workspaceInvitations.forEmail(owner());
  const fixtures=state.profile==='empty'||(invitations.length&&owner()!=='rina@rinasglow.id')?[]:state.profile==='multi'?[sample,second]:[sample];
  const owned=records.filter(row=>row.account===accountKey() || (!entryPreview && row.account?.endsWith(':'+owner())));
  const members=invitations.filter(row=>workspaceInvitations.status(row)==='active').map(inviteeBusiness);
  return [...new Map([...members,...fixtures,...owned].map(org=>[org.slug,org])).values()];
}
function taken(slug){
  return [sample.slug,second.slug].includes(slug)||records.some(o=>o.slug===slug && (o.id!==state.draft?.id||o.account!==accountKey()));
}
let progressLabels = ['Email','Verify','Workspace'];
let revision=0,timer=0,busy=false;
const secured=new Set(['choose','create','success','workspace','invitation']);
function navigate(page){
  if(history.state?.mavamPage!==page){
    try{history.pushState({...history.state,mavamPage:page},'');}catch{}
  }
  state.page=page;save();render();
}
window.addEventListener('popstate',event=>{
  const target=event.state?.mavamPage;
  if(!target)return;
  if(busy){history.pushState({...history.state,mavamPage:state.page},'');return;}
  if(secured.has(target)){
    state.page=state.until>Date.now()?(target==='create' && !state.draft?'choose':target):'login';
  }else if(state.until>Date.now()){state.page='choose';}
  else{state.page=target==='verify'&&state.challenge?'verify':'login';}
  save();render();
});
function expire(){
  state.until=0;state.challenge=null;state.selected=null;state.page='expired';save();render();
}
function mount(title,intro,body,step,alert=false){
  const changed=view.querySelector('h1')?.textContent!==title;
  delete view.dataset.invitationDeclined;
  view.inert=false;
  view.removeAttribute('aria-busy');
  document.title=title+' · Mavam';
  $('steps').replaceChildren(...progressLabels.map((label,index)=>{
    const item=document.createElement('li');
    item.textContent=label;
    if(index===step)item.setAttribute('aria-current','step');
    return item;
  }));
  view.innerHTML='<h1 tabindex="-1">'+h(title)+'</h1><p id="screenIntro" class="intro'+(alert?' error':'')+'"'+(alert?' role="alert"':'')+'>'+intro+'</p>'+body;
  if(changed)animateAuthEntrance(view);
  view.querySelector('h1').focus({preventScroll:true});
}
function modal(title,html){
  $('dialogBody').innerHTML='<h2 id="dialogTitle">'+h(title)+'</h2>'+html;
  if(!dialog.open)dialog.showModal();
}
function closeModal(){if(dialog.open)dialog.close();}
function render(){
  revision++;clearInterval(timer);busy=false;closeModal();
  if(secured.has(state.page)&&Date.now()>=state.until){expire();return;}
  switch(state.page){
    case 'verify': if(state.challenge){verify();break;} navigate('login');break;
    case 'invitation-mail': invitationMail();break;
    case 'invitation': loadDirectory(invitationReview);break;
    case 'choose': choose();break;
    case 'create': prepareCreate();break;
    case 'success': case 'workspace': if(state.selected)result();else navigate('choose');break;
    case 'expired': mount('Session expired','Sign in again to continue. Your business draft is saved for this account.','<button id="again" class="primary">Sign in again</button>',0,true);$('again').onclick=()=>navigate('login');break;
    default: login();
  }
}
function fault(name){if(state.fault!==name)return false;state.fault='';save();return true;}
function signOut(){
  sessionStorage.removeItem('mavam.setup.workspace');workspacePreparation.clear();
  const id=state.remember?state.identity:'',remember=state.remember;
  state={...fresh(),identity:id,remember};navigate('login');
}
function completeAuth(){
  state.challenge=null;state.until=Date.now()+30*MIN;
  if(state.draft && state.draft.account!==accountKey())state.draft=null;
  if(state.createAfterSignIn){
    state.createAfterSignIn=false;
    navigate('create');return;
  }
  if(!entryPreview && (state.invitation || workspaceInvitations.forEmail(owner()).length)){
    state.firstBusiness=false;
    if(!state.invitation && owner()!=='rina@rinasglow.id')state.profile='empty';
    navigate(state.invitation?'invitation':'choose');return;
  }
  navigate(state.draft?.account===accountKey()?'create':'choose');
}
function newCode(){
  const previous=state.challenge?.code;
  let code;
  do {code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);}while(code===previous);
  state.challenge={code,issued:Date.now(),attempts:0,wrong:false};
  state.sends.push(Date.now());save();
}
function sendLimit(){
  state.sends=state.sends.filter(time=>time>Date.now()-10*MIN);
  return state.sends.length>=5?Math.ceil((state.sends[0]+10*MIN-Date.now())/1000):0;
}
function login(onEntry=null){
  const invitedBusiness=state.invitation && workspaceInvitations.find(state.invitation)?.name;
  mount('Welcome back',invitedBusiness?'Sign in to review your invitation to <strong>'+h(invitedBusiness)+'</strong>.':'Sign in to your Mavam workspace',`
  <form id="login" novalidate><label for="identity">Email or username</label><div class="field">${icon('email')}<input id="identity" value="${h(state.identity)}" autocomplete="username" autocapitalize="none" spellcheck="false" aria-describedby="loginMsg" placeholder="example@email.com"></div>
  <p id="loginMsg" class="msg error" role="alert"></p><div class="stack"><button class="primary" id="send">Continue</button><button class="secondary" type="button" id="passkey">${icon('passkey')}Sign in with Passkey</button></div>
  <label class="check"><input type="checkbox" id="remember" ${state.remember?'checked':''}>Remember me</label></form>`,0);
  const input=$('identity'),msg=$('loginMsg');
  const identityError=()=>{
    const id=input.value.trim();
    if(!id)return 'Enter your email address or username.';
    if(id.length>254)return 'Use 254 characters or fewer.';
    if(id.includes('@'))return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(id)?'':'Enter a complete email address, such as name@example.com.';
    return /^[\p{L}\p{N}_.-]+$/u.test(id)?'':'Use a username without spaces, or enter an email address.';
  };
  function capture(){state.identity=input.value.trim();state.remember=$('remember').checked;save();}
  input.oninput=()=>{input.removeAttribute('aria-invalid');msg.textContent='';capture();};
  $('remember').onchange=capture;
  $('login').onsubmit=async event=>{
    event.preventDefault();if(busy)return;capture();
    const error=identityError();if(error){msg.textContent=error;input.setAttribute('aria-invalid','true');input.focus();return;}
    if(onEntry){setRemember();return onEntry('continue');}
    if(sendLimit()){msg.textContent='Too many code requests. Try again in '+Math.ceil(sendLimit()/60)+' min.';return;}
    const rev=revision;busy=true;input.readOnly=true;$('send').disabled=true;$('passkey').disabled=true;$('send').textContent='Sending code...';await delay(400);
    if(rev!==revision)return;
    if(state.fault==='offline'){fault('offline');busy=false;input.readOnly=false;$('send').disabled=false;$('passkey').disabled=false;$('send').textContent='Try again';msg.textContent='You are offline. Reconnect and try again. In this demo the next attempt restores the connection.';return;}
    if(fault('send')||fault('unavailable')){busy=false;input.readOnly=false;$('send').disabled=false;$('passkey').disabled=false;$('send').textContent='Try again';msg.textContent='We could not send a code. Check the account details or try again.';return;}
    setRemember();newCode();navigate('verify');
  };
  $('passkey').onclick=()=>{
    capture();if(input.value.trim()&&identityError()){msg.textContent=identityError();input.focus();return;}
    const outcomes={keyMissing:'No matching passkey was found on this device.',keyUnsupported:'This browser does not support passkeys.',keyCancelled:'The passkey request was cancelled.',keyTimeout:'The passkey request timed out.'};
    if(outcomes[state.fault]){msg.textContent=outcomes[state.fault]+' Try again or continue with an email code.';state.fault='';save();return;}
    modal('Sign in with Passkey','<p>This preview simulates your device prompt for <strong>'+h(state.identity||'demo@mavam.example')+'</strong>.</p><div class="dialog-actions"><button id="keyOk" class="primary">Use demo passkey</button><button id="keyCancel" class="secondary">Cancel</button></div>');
    $('keyOk').onclick=()=>{if(!state.identity)state.identity='demo@mavam.example';setRemember();if(onEntry)return onEntry('passkey');completeAuth();};
    $('keyCancel').onclick=()=>{closeModal();msg.textContent='Passkey sign-in cancelled. Try again or use an email code.';};
  };
}
function codeState(){
  if(Date.now()>=state.challenge.issued+10*MIN)return 'expired';
  if(state.challenge.attempts>=5)return 'locked';
  return state.challenge.wrong?'wrong':'ready';
}
function verify(){
  const c=state.challenge,mode=codeState(),id=h(state.identity);
  const copy={
    expired:['Code expired','Your code for <strong>'+id+'</strong> has expired. Request a new code to continue.'],
    locked:['Request a new code','Too many incorrect attempts. Get a new code to continue.'],
    wrong:['Check your code','Incorrect code for <strong>'+id+'</strong>. Try again or request a new code.'],
    ready:['Check your email','Enter the 6-digit code for <strong>'+id+'</strong>. It expires in 10 minutes.']
  }[mode];
  const blocked=['expired','locked'].includes(mode);
  mount(copy[0],copy[1],`<form id="verify" novalidate><label for="code">Code</label><div class="otp"><div class="digits" aria-hidden="true">${'<span></span>'.repeat(6)}</div><input id="code" inputmode="numeric" autocomplete="one-time-code" aria-describedby="screenIntro codeMsg demoCode" aria-label="6-digit code" ${blocked?'disabled':''}></div><p class="msg error" id="codeMsg" role="alert"></p><div class="stack"><button id="check" class="primary" disabled>Continue</button><button type="button" id="resend" class="secondary"></button></div></form><button class="quiet return" id="change">Change account</button><p id="demoCode" class="preview-hint">${blocked?'Demo - Email delivery is simulated.':'Demo code <b>'+c.code+'</b> - No email is sent.'}</p>`,1,mode!=='ready');
  const input=$('code'),slots=[...view.querySelectorAll('.digits span')];
  if(mode==='wrong' && c.lastAttempt){
    input.value=c.lastAttempt;
    input.setAttribute('aria-invalid','true');
  }
  function paint(){
    slots.forEach((slot,i)=>{slot.textContent=input.value[i]||'';slot.classList.toggle('current',i===Math.min(input.selectionStart??input.value.length,5));});
    $('check').disabled=busy||blocked||input.value.length!==6||(c.wrong && input.value===c.lastAttempt);
  }
  input.oninput=()=>{input.value=input.value.replace(/[^0-9]/g,'').slice(0,6);input.removeAttribute('aria-invalid');$('codeMsg').textContent='';paint();};
  input.onkeyup=input.onclick=paint;
  function tick(){
    if(codeState()==='expired' && mode!=='expired'){render();return;}
    const wait=Math.max(sendLimit(),blocked?0:Math.ceil((c.issued+30000-Date.now())/1000),0);
    $('resend').disabled=busy||wait>0;
    $('resend').innerHTML=icon('resend')+(wait?'Resend code in '+wait+' s':blocked?'Send a new code':'Resend code');
  }
  paint();tick();timer=setInterval(tick,500);
  $('resend').onclick=async()=>{
    if(busy||$('resend').disabled)return;
    const rev=revision;busy=true;paint();tick();await delay(350);
    if(rev!==revision)return;
    busy=false;
    if(fault('resend')){$('codeMsg').textContent='The new code could not be sent. Try again.';paint();tick();return;}
    newCode();render();$('code').focus();
  };
  $('change').onclick=()=>{state.challenge=null;navigate('login');};
  $('verify').onsubmit=async event=>{
    event.preventDefault();if($('check').disabled)return;
    const rev=revision,value=input.value;busy=true;input.readOnly=true;paint();tick();$('check').textContent='Verifying...';await delay(350);
    if(rev!==revision)return;
    if(codeState()==='expired'){render();return;}
    if(fault('verify')){busy=false;input.readOnly=false;paint();tick();$('check').textContent='Try again';$('codeMsg').textContent='Verification is temporarily unavailable. Try again with the same code.';return;}
    if(value!==c.code){c.attempts++;c.wrong=true;c.lastAttempt=value;save();render();if(!$('code').disabled){$('code').focus();$('code').select();}return;}
    completeAuth();
  };
}
async function loadDirectory(next){
  const rev=revision;
  view.inert=true;
  view.setAttribute('aria-busy','true');
  const loading=setTimeout(()=>{
    if(rev===revision)mount('Your businesses','Loading businesses...','',2);
  },240);
  try {
    if(fault('directory'))throw new Error('Simulated unavailable directory');
    records=await allRecords();
    if(rev===revision)next();
  }catch{
    if(rev!==revision)return;
    mount('Businesses unavailable','We could not read the demo directory. Allow browser storage, then try again.','<button class="primary" id="retry">Try again</button><button class="quiet return" id="exit">Sign out</button>',2,true);
    $('retry').onclick=render;$('exit').onclick=signOut;
  }finally{clearTimeout(loading);}
}
function chooserRow(name,subtitle,attributes){
  const initials=name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('');
  return '<button class="business" '+attributes+'><span class="avatar" aria-hidden="true">'+h(initials)+'</span>'+
    '<span class="grow"><strong>'+h(name)+'</strong><small>'+h(subtitle)+'</small></span>'+
    icon('open')+'</button>';
}
function mountBusinessChooser(list,invites,hasDraft,current=''){
  mount(invites.length?'Your businesses':list.length?'Choose a business':'Create your first business',invites.length?'Review your pending invitations or open a business.':list.length?'Pick the business you want to open, or create a new one.':'Your account has no businesses yet. Create one to open your workspace.',
    invites.map(row=>workspaceInvitations.card(row,h)).join('')+
    (list.length>5?'<div class="business-scroll">':'')+
    list.map((org,i)=>chooserRow(org.name,'/org/'+org.slug,'data-business="'+i+'" data-open="'+h(org.slug)+'"'+(org.slug===current?' aria-current="true"':''))).join('')+
    (list.length>5?'</div>':'')+
    '<div class="stack compact"><button id="add" class="'+(list.length?'secondary':'primary')+'">'+icon('plus')+(hasDraft?'Continue business draft':'Add new business')+'</button></div><p id="accessMsg" class="msg error" role="alert"></p><button id="exit" class="quiet return">Sign out</button>',2);
}
function onboardingChooser(){
  const inDemo=window.name==='mavam-onboarding-walkthrough' && parent!==window;
  const key=inDemo?'mavam.walkthrough.onboarding':'mavam.task3.v1';
  const directory=read('sessionStorage',key+'.chooser',null);
  const back=route=>workspacePreparation.navigatePage('../Onboarding/index.html#'+route,false);
  const membership=read('sessionStorage',key,null);
  if(!membership?.verified)return back('signin');
  if(previewParams.get('directory')==='institution'){
    if(membership.journey!=='lender')return back('choose');
    const institutions=lenderInstitutions(membership);
    mount('Choose an institution','Choose the institution whose portfolio you want to open.',
      institutions.map(name=>chooserRow(name,'Credit officer','data-bank="'+h(name)+'"')).join('')+
      '<p class="preview-hint">Lender memberships are simulated.</p>',2);
    view.querySelectorAll('[data-bank]').forEach(button=>{
      button.onclick=()=>{
        membership.institution=button.dataset.bank;
        write('sessionStorage',key,membership);
        back('portfolio');
      };
    });
    return;
  }
  if(!directory)return back('choose');
  const {list,invite,current,blocked,hasDraft}=directory;
  mountBusinessChooser(list,invite?[invite]:[],hasDraft,current);
  if(directory.declined)view.dataset.invitationDeclined='';
  view.querySelectorAll('[data-open]').forEach(button=>{
    button.onclick=()=>back('org/'+encodeURIComponent(button.dataset.open));
  });
  const invitation=view.querySelector('[data-invitation]');
  if(invitation){
    const decline=async ()=>{
      if(invitation.inert)return;
      invitation.inert=true;
      directory.invite=null;
      directory.declined=true;
      membership.invite=null;
      write('sessionStorage',key,membership);
      write('sessionStorage',key+'.chooser',directory);
      view.dataset.invitationDeclined='';
      view.querySelector('h1').focus({preventScroll:true});
      window.dispatchEvent(new Event('business-limit-change'));
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const collapse=invitation.animate([
          {height:invitation.offsetHeight+'px',opacity:1},
          {height:'0px',paddingBlock:'0px',marginBottom:'0px',opacity:0}
        ],{duration:320,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
        await collapse.finished;
      }
      invitation.remove();
      $('screenIntro').textContent='Pick the business you want to open.';
      const toast=document.createElement('div');
      toast.className='invitation-toast';
      toast.setAttribute('role','status');
      document.body.append(toast);
      toast.textContent='Invitation declined';
      setTimeout(()=>toast.remove(),3000);
    };
    const answer=action=>{
      write('sessionStorage',key+'.invite-action',{slug:invite.slug,email:invite.email,expires:invite.expires,action});
      back('invitations');
    };
    const join=invitation.querySelector('[data-answer=join]');
    join.onclick=()=>{
      if(list.length>=membership.limit)return workspaceInvitations.showLimit(membership.limit,decline);
      answer('join');
    };
    invitation.querySelector('[data-answer=decline]').onclick=list.length>=membership.limit?decline:()=>confirmInvitationDecline(invite,()=>answer('decline'));
    if(inDemo && membership.journey==='limit'){
      const checkpoint=previewParams.get('checkpoint');
      if(checkpoint==='blocked' && list.length>=membership.limit){join.focus({preventScroll:true});join.click();}
      if(checkpoint==='decline')workspacePreparation.onVisible(async ()=>{
        await Promise.allSettled(view.getAnimations().map(animation=>animation.finished));
        if(invitation.isConnected)decline();
      });
    }
  }
  if(blocked){
    $('add').setAttribute('aria-disabled','true');
    if(list.length<membership.limit){$('accessMsg').className='hint';$('accessMsg').textContent=blocked;}
  }else $('add').onclick=()=>back('create');
  $('exit').onclick=()=>{
    modal('Sign out?','<p>End the current demo session on this device.</p><div class="dialog-actions"><button id="confirmExit" class="primary">Sign out</button><button id="cancel" class="secondary">Cancel</button></div>');
    $('confirmExit').onclick=()=>back('end-session');
    $('cancel').onclick=closeModal;
  };
}
function choose(){loadDirectory(()=>{
  const list=businesses();
  const invites=entryPreview?[]:workspaceInvitations.forEmail(owner()).filter(row=>workspaceInvitations.status(row)==='pending');
  if(state.firstBusiness&&!invites.length&&!list.length){
    state.firstBusiness=false;
    save();
    return navigate('create');
  }
  mountBusinessChooser(list,invites,Boolean(state.draft));
  view.querySelectorAll('[data-invitation]').forEach(card=>{
    const row=invites.find(inv=>inv.token===card.dataset.invitation);
    card.querySelector('[data-answer=join]').onclick=()=>{
      state.invitation=row.token;save();
      const name=read('localStorage','mavam.profile.'+owner(),'');
      if(!name&&!businesses().length)return navigate('invitation');
      joinInvitation(row,name);
    };
    card.querySelector('[data-answer=decline]').onclick=()=>declineInvitation(row);
  });
  view.querySelectorAll('[data-business]').forEach(button=>button.onclick=()=>{
    if(fault('access')){$('accessMsg').textContent='Access to this business is unavailable. Choose another business or contact its owner.';button.disabled=true;return;}
    state.selected=list[Number(button.dataset.business)];navigate('workspace');
  });
  $('add').onclick=()=>navigate('create');$('exit').onclick=signOut;
});}
function prepareCreate(){
  if(!state.draft || state.draft.account!==accountKey())state.draft={...blankDraft(),account:accountKey()};
  save();loadDirectory(()=>{
    const committed=records.find(org=>org.id===state.draft.id && org.account===accountKey());
    if(committed){state.selected=committed;state.draft=null;enterCreatedBusiness();}
    else createForm();
  });
}
function defaultSlug(name){
  return name.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,63).replace(/^-|-$/g,'');
}
function slugIssue(slug){
  if(!slug)return 'Enter a web address.';
  if(slug.length>63)return 'Use 63 characters or fewer.';
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return 'Use a–z, 0–9 and single hyphens.';
  if(systemSlugs.has(slug))return 'This address is reserved.';
  if(taken(slug))return 'This web address is already taken.';
  return '';
}
function suggest(slug){
  for(let i=2;;i++){const suffix='-'+i,base=slug.slice(0,63-suffix.length).replace(/-$/,'');if(!slugIssue(base+suffix))return base+suffix;}
}
function createForm(failed=false, conflictingAddress=false){
  const d=state.draft;
  mount('Create business','Give your business a name and web address. You will become its Owner.',`
    <form id="create" novalidate><label for="name">Business name</label><div class="field"><input id="name" value="${h(d.name)}" autocomplete="organization" aria-describedby="nameHint"></div><p id="nameHint" class="field-help" role="status">You can change the name later.</p>
    <label class="fieldrow" for="slug">Web address</label><div class="field"><span class="prefix">/org/</span><input id="slug" value="${h(d.slug)}" autocapitalize="none" spellcheck="false" aria-describedby="addressMsg warning"></div>
    <div class="address-help"><p id="addressMsg" class="field-help" role="status">Choose a unique address for your business.</p><button type="button" id="suggest" hidden>Use suggestion</button></div>
    <p class="note" id="warning">${icon('notice')}Your web address is permanent. It appears in the links you share and cannot be changed later.</p>
    <p class="msg error" id="createMsg" role="alert">${failed?'Nothing was created. Your details are saved here. Check your connection and try again.':''}</p>
    <div class="stack"><button class="primary" id="save">${failed?'Try again':'Create business'}</button><button class="secondary" type="button" id="back">${icon('back')}Back to your businesses</button></div></form>`,2);
  const name=$('name'),slug=$('slug'),addressMsg=$('addressMsg'),suggestion=$('suggest'),submit=$('save');
  const nameHelp=$('nameHint');
  const nameHint=nameHelp.textContent, addressHint=addressMsg.textContent;
  function feedback(input,helper,text,status=''){
    helper.textContent=text;
    helper.className=('field-help '+status).trim();
    if(status==='error')input.setAttribute('aria-invalid','true');
    else input.removeAttribute('aria-invalid');
  }
  function showAddressResult(issue, conflict=false){
    feedback(slug,addressMsg,issue||'This address is available.',issue?'error':'ok');
    if(conflict||taken(d.slug)||systemSlugs.has(d.slug)){
      const alternative=suggest(d.slug);
      suggestion.hidden=false;
      suggestion.title='Use /org/'+alternative;
      suggestion.onclick=()=>{slug.value=alternative;slug.dispatchEvent(new Event('input'));slug.focus();};
    }else suggestion.hidden=true;
  }
  function edit(fromName){
    const previousSlug=d.slug;
    d.name=name.value;
    if(fromName){
      feedback(name,nameHelp,nameHint);
      if(!d.manual)slug.value=defaultSlug(d.name);
    }else d.manual=true;
    d.slug=slug.value;
    if(d.slug!==previousSlug){
      feedback(slug,addressMsg,addressHint);
      suggestion.hidden=true;
    }
    save();$('createMsg').textContent='';submit.textContent='Create business';
  }
  name.oninput=()=>edit(true);
  slug.oninput=()=>edit(false);
  $('back').onclick=()=>{if(!d.name&&!d.slug)state.draft=null;navigate('choose');};
  if(conflictingAddress){showAddressResult('This web address is already taken.',true);slug.focus();}
  $('create').onsubmit=async event=>{
    event.preventDefault();if(busy)return;
    if(Date.now()>=state.until){expire();return;}
    const rev=revision;
    const wasReadOnly=name.readOnly;
    busy=true;submit.disabled=true;name.readOnly=true;slug.readOnly=true;$('back').disabled=true;suggestion.hidden=true;
    try{
      records=await allRecords();
    }catch{
      if(revision!==rev)return;
      busy=false;submit.disabled=false;name.readOnly=wasReadOnly;slug.readOnly=wasReadOnly;$('back').disabled=false;
      $('createMsg').textContent='We could not check this address. Please try again.';
      return;
    }
    if(revision!==rev)return;
    const nameIssue=!d.name.trim()?'Enter the business name.':d.name.trim().length>100?'Use 100 characters or fewer.':'';
    const addressIssue=slugIssue(d.slug);
    feedback(name,nameHelp,nameIssue||nameHint,nameIssue?'error':'');
    showAddressResult(addressIssue);
    if(nameIssue||addressIssue){
      busy=false;name.readOnly=wasReadOnly;slug.readOnly=wasReadOnly;submit.disabled=false;$('back').disabled=false;
      (nameIssue?name:slug).focus();return;
    }
    view.querySelector('h1').textContent='Creating business';
    view.querySelector('.intro').textContent='We are setting up '+d.name.trim()+'. Please keep this page open.';
    submit.innerHTML=icon('spinner',true)+'Creating business...';
    const org={name:d.name.trim(),slug:d.slug,account:accountKey(),id:d.id,role:'Owner'};
    await delay(650);if(rev!==revision)return;
    if(Date.now()>=state.until){expire();return;}
    try{
      if(fault('create'))throw new Error('Simulated interruption');
      if(fault('race')){await insertOrganization({...org,name:'Another business',account:'reserved',id:uid()});}
      await insertOrganization(org);
      if(rev!==revision)return;
      if(fault('responseLost')){
        busy=false;createForm(true);
        $('name').readOnly=true;$('slug').readOnly=true;
        $('createMsg').textContent='The confirmation timed out. Try again to check whether the business was created.';
        return;
      }
      state.selected=org;state.draft=null;enterCreatedBusiness(true);
    }catch(error){
      if(rev!==revision)return;
      busy=false;
      if(error.name==='ConstraintError')createForm(false,true);
      else createForm(true);
    }
  };
}
function enterCreatedBusiness(newlyCreated=false){
  if(entryPreview)return navigate('success');
  save();
  if(newBusinessDemo)write('sessionStorage',newBusinessDemoKey,state.selected);
  workspacePreparation.queue(state.selected,newlyCreated);
  navigate('success');
}
function openBusiness(org){
  sessionStorage.setItem('mavam.setup.chooser','login');
  workspacePreparation.clear();
  if(org.invitation){
    const row=workspaceInvitations.find(org.invitation);
    if(workspaceInvitations.status(row)!=='active'||row.user.email.toLowerCase()!==owner())return navigate('choose');
    sessionStorage.setItem('mavam.setup.workspace',JSON.stringify({id:row.slug,name:row.name,role:'Member',invitation:row.token}));
    const next='#/'+workspaceInvitations.destination(row);
    if(!workspacePreparation.guard(org,next,'portal','login'))workspacePreparation.navigatePage('../index.html?'+new URLSearchParams({workspace:row.slug})+next);
    return;
  }
  workspacePreparation.openMerchant(org,'login');
}
function result(){
  const org=state.selected,created=state.page==='success';
  if(!entryPreview && !created)return openBusiness(org);
  mount(created?'You’re all set':org.name,created?h(org.name)+' is ready. You are its Owner. Your other businesses are unchanged.':'Your demo workspace is open.',
    '<div class="details"><strong>'+h(org.name)+'</strong><small>/org/'+h(org.slug)+'</small><small>'+h(org.role)+'</small></div><div class="stack">'+(created?'<button id="open" class="primary">Open organization</button>':'')+
    '<button class="secondary" id="list">'+icon('back')+'Back to your businesses</button></div>'+(created?'':'<button id="exit" class="quiet return">Sign out</button>'),2);
  if(created)$('open').onclick=()=>navigate('workspace');else $('exit').onclick=signOut;
  $('list').onclick=()=>navigate('choose');
}
const cases={
  'Email & passkey':[['login','Start at sign-in'],['send','Email delivery failed'],['offline','Offline, then reconnect'],['unavailable','Unknown or unavailable account'],['rate','Too many code requests'],['key','Passkey success or cancel'],['keyMissing','No registered passkey'],['keyUnsupported','Passkey unsupported'],['keyTimeout','Passkey timeout'],['keyCancelled','Passkey cancelled']],
  'Verification':[['code','New verification code'],['wrong','Incorrect code'],['expired','Expired code'],['locked','Too many incorrect attempts'],['resend','Resend failed'],['verify','Verification service unavailable']],
  'Invitations':[['invite','Invited person · New user'],['invite-existing','Invited person · Existing businesses']],
  'Businesses':[['single','One business'],['empty','No businesses yet'],['multi','Multiple businesses'],['directory','Business list failed'],['access','Business access revoked']],
  'Business creation':[['blank','Empty form'],['ready','Available web address'],['taken','Address already taken'],['reserved','Reserved address'],['invalid','Invalid web address'],['race','Address claimed during creation'],['create','Creation failed, then retry'],['responseLost','Confirmation timed out after creation'],['session','Session expired with a draft']]
};
function openScenarioPreview(){
  if(busy)return;
  modal('Demo scenarios','<p>Explore a sample account or jump to an edge case. Code delivery and passkeys are simulated. New businesses are saved in this browser.</p><label for="case">Starting state</label><select id="case">'+Object.entries(cases).map(([g,opts])=>'<optgroup label="'+g+'">'+opts.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('')+'</optgroup>').join('')+'</select><div class="dialog-actions"><button id="run" class="primary">Open scenario</button><button id="cancel" class="secondary">Cancel</button></div>');
  $('cancel').onclick=closeModal;$('run').onclick=()=>launch($('case').value);
}
async function launch(id){
  closeModal();
  if(id==='invite'||id==='invite-existing'){location.assign('index.html?journey='+(id==='invite'?'invited-person':'invited-existing'));return;}
  const group=Object.keys(cases).find(g=>cases[g].some(item=>item[0]===id));
  const demoAccount='rina@rinasglow.id';
  state={...fresh(),identity:demoAccount,remember:false,profile:'sample',until:0};
  if(group==='Email & passkey'){
    if(id==='login')state.identity='';
    else if(id==='rate')state.sends=Array(5).fill(Date.now());
    else state.fault=id;
    navigate('login');return;
  }
  if(group==='Verification'){
    newCode();
    if(id==='expired')state.challenge.issued-=11*MIN;
    if(id==='locked')state.challenge.attempts=5;
    if(id==='wrong'){state.challenge.wrong=true;state.challenge.attempts=1;}
    if(id==='resend'){state.challenge.issued-=31000;state.fault=id;}
    if(id==='verify')state.fault=id;
    navigate('verify');return;
  }
  state.until=Date.now()+30*MIN;
  if(group==='Businesses'){
    if(['empty','multi'].includes(id)){state.profile=id;if(id==='empty')state.identity='new-'+uid().slice(0,8)+'@mavam.example';}
    if(['directory','access'].includes(id))state.fault=id;
    navigate('choose');return;
  }
  const draft={...blankDraft(),account:accountKey()};
  if(id!=='blank'){
    draft.name='Santoso Day Spa';draft.slug=defaultSlug(draft.name);
    // Choose an unused example on repeated previews while keeping real user drafts intact.
    try{records=await allRecords();}catch{records=[];}
    if(records.some(org=>org.slug===draft.slug))draft.slug=suggest(draft.slug);
  }
  if(id==='taken'){draft.slug=sample.slug;draft.manual=true;}
  if(id==='reserved'){draft.slug='admin';draft.manual=true;}
  if(id==='invalid'){draft.slug='Santoso--Spa';draft.manual=true;}
  if(['race','create','responseLost'].includes(id))state.fault=id;
  state.draft=draft;
  if(id==='session'){expire();return;}
  navigate('create');
}
const film = $('film');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function updateVideoPlayback() {
  film.autoplay = !reducedMotion.matches;
  if (reducedMotion.matches) film.pause();
  else film.play().catch(() => {}); // Keep the poster when autoplay is unavailable.
}
reducedMotion.addEventListener('change', updateVideoPlayback);
updateVideoPlayback();
try{history.replaceState({...history.state,mavamPage:state.page},'');}catch{}
setInterval(()=>{if(previewParams.get('journey')!=='onboarding-chooser'&&secured.has(state.page)&&Date.now()>=state.until)expire();},1000);
// Drive library examples through the same field and buttons used during sign-in.
function showCodePreview(example) {
  const input = $('code');
  if (!input || !example) return;
  if (example === 'resend') { $('resend').click(); return; }
  if (example === 'resend-ready') {
    state.challenge.issued -= 30000;
    render();
    return;
  }
  if (example === 'focus') { input.focus(); return; }
  const code = state.challenge.code;
  const values = {partial:code.slice(0, 3), filled:code, verify:code, wrong:'000000'};
  if (!Object.hasOwn(values, example)) return;
  input.value = values[example];
  input.dispatchEvent(new Event('input', {bubbles:true}));
  if (example === 'partial') input.focus();
  if (example === 'wrong' || example === 'verify') $('check').click();
}
if(sharedSignIn){
  const key=parent!==window && window.name==='mavam-onboarding-walkthrough'?'mavam.walkthrough.onboarding':'mavam.task3.v1';
  const journey=read('sessionStorage',key,null);
  if(!journey){workspacePreparation.navigatePage('../Onboarding/index.html#guide');}
  else{
    state=fresh();
    state.identity=journey.email || state.identity;
    if(journey.journey==='new')progressLabels=Object.values(uninvitedEmailSteps);
    login(method=>{
      write('sessionStorage',key+'.entry',{journey:journey.journey,identity:state.identity,method});
      workspacePreparation.navigatePage('../Onboarding/index.html#resume-signin');
    });
    $('loginMsg').textContent=sessionStorage.getItem(key+'.entry-notice')||'';
  }
} else if(previewParams.get('journey')==='onboarding-chooser'){
  onboardingChooser();
} else if (entryPreview) {
  const requested=previewParams.get('entry-example');
  const scenario=Object.values(cases).some(items=>items.some(([id])=>id===requested))?requested:'login';
  if(previewParams.get('layout')==='form') {
    document.documentElement.classList.add('entry-controls-preview');
    film.pause();
  }
  launch(scenario).then(()=>{
    showCodePreview(previewParams.get('code-preview'));
    if(previewParams.get('dialog')==='passkey')$('passkey')?.click();
    if(previewParams.get('dialog')==='scenarios')openScenarioPreview();
  });
} else if(['invited-person','invited-existing'].includes(previewParams.get('journey')) && !history.state?.inviteDemoStarted) {
  startInvitedPerson(previewParams.get('checkpoint') || 'signin',previewParams.get('journey')==='invited-existing');
} else {
  if(previewParams.get('journey')==='verified-entry' && !history.state?.verifiedEntryConsumed){
    const handoff=read('sessionStorage','mavam.onboarding.verified-entry',null);
    sessionStorage.removeItem('mavam.onboarding.verified-entry');
    state=fresh();
    if(handoff && Date.now()-handoff.time<MIN){
      state.identity=handoff.email;
      state.profile='empty';
      state.until=Date.now()+30*MIN;
      state.invitation=handoff.token;
      state.page=handoff.token?'invitation':'choose';
    }
    save();
    history.replaceState({mavamPage:state.page,verifiedEntryConsumed:true},'',location.protocol==='file:'?location.href:location.pathname);
  }
  const incoming=previewParams.get('invitation');
  if(incoming && (!history.state?.inviteConsumed || state.invitation!==incoming)){
    const row=workspaceInvitations.find(incoming);
    if(!state.until || state.until<=Date.now()){
      state={...fresh(),profile:'empty',identity:row?.user.email||''};
    }
    state.invitation=incoming;state.firstBusiness=false;state.page='invitation-mail';save();
    history.replaceState({mavamPage:state.page,inviteConsumed:true},'',location.protocol==='file:'?location.href:location.pathname);
  }
  const recovery=previewParams.get('preparation-action');
  const firstBusiness=previewParams.get('journey')==='first-business' && !history.state?.entryConsumed;
  const createOrganization=previewParams.get('journey')==='create-organization' && !history.state?.entryConsumed;
  if(recovery||firstBusiness||createOrganization){
    if(location.protocol==='file:' || newBusinessDemo){
      history.replaceState({...history.state,entryConsumed:true},'');
    } else history.replaceState(null,'',location.pathname);
  }
  if(firstBusiness||createOrganization){
    state={...fresh(),identity:'pilot.owner@example.com',profile:'empty',firstBusiness,createAfterSignIn:createOrganization};
    if(newBusinessDemo){
      const step=previewParams.get('checkpoint');
      if(step==='verify'){newCode();state.page='verify';}
      if(step==='create'||step==='created'){
        state.until=Date.now()+30*MIN;
        state.createAfterSignIn=false;
        state.page=step==='create'?'create':'success';
        if(step==='created'){
          state.selected=read('sessionStorage',newBusinessDemoKey,newBusinessExample);
          workspacePreparation.queue(state.selected,true);
        }
      }
    }
    save();
  }
  if(recovery==='signout')signOut();
  else if(recovery==='choose')navigate(state.until>Date.now()?'choose':'login');
  else render();
}

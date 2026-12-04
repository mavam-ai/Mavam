/* Mavam onboarding prototype. Interactions and demo data stay in this browser. */
const app=document.getElementById('app');
const modal=document.getElementById('modal');
const modalContent=document.getElementById('modal-content');
const $=(selector,root=document)=>root.querySelector(selector);
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const icon=(name,size=17)=>{
  const paths={
    building:'<path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01M15 13v.01M15 16v.01M15 19v.01"/>',
    overview:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="11" width="7" height="10" rx="1.5"/><rect x="3" y="14" width="8" height="7" rx="1.5"/>',
    ads:'<path d="M4 17.5 15.5 6M7 7h.01M17 17h.01M5.5 4.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM18.5 15a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM13 5l6 14"/>',
    plug:'<path d="M12 22v-5M9 8V2M15 8V2M5 8h14v4a7 7 0 0 1-14 0V8Z"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chevron:'<path d="m9 18 6-6-6-6"/>',
    down:'<path d="m7 10 5 5 5-5"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    arrow:'<path d="M7 17 17 7M7 7h10v10"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    x:'<path d="m18 6-12 12M6 6l12 12"/>',
    refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.55-2.6L20 12M4 12l2.85 5.6A7 7 0 0 0 18.4 15"/>',
    lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
    alert:'<path d="M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4M12 17h.01"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    spark:'<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3ZM19 14l1.1 2.9L23 18l-2.9 1.1L19 22l-1-2.9L15 18l3-1.1L19 14Z"/>',
    back:'<path d="m15 18-6-6 6-6"/>',
  };
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths.spark}</svg>`;
};
function authSteps(active){
  const labels = page==='pilot' && state.journey==='new' ? Object.values(uninvitedEmailSteps) : ['Email','Verify','Workspace'];
  return `<div class="steps" aria-label="Sign-in progress">${labels.map((label,index)=>`<span ${index===active?'aria-current="step"':''}><b></b>${label}</span>`).join('')}</div>`;}
function authShell(title,content,step=0){
  document.title=title+' · Mavam';
  const existing=app.querySelector('.auth-main');
  if(existing){
    existing.querySelector('.steps').outerHTML=authSteps(step);
    const form=existing.querySelector('.auth-form');
    const changed=form.querySelector('h1')?.textContent!==title;
    form.innerHTML=content;
    if(changed)animateAuthEntrance(form);
    return;
  }
  app.innerHTML=`<section class="auth entry-layout"><aside class="auth-art art" aria-label="About Mavam"><video muted autoplay loop playsinline poster="../Login%20scenario/assets/login-poster.jpg" src="../Login%20scenario/assets/login.mp4" aria-hidden="true"></video><img class="brand" src="../Login%20scenario/assets/mavam.svg" width="163" height="29" alt="Mavam"><div class="auth-copy artcopy"><h2>Your business,<br><em>in perspective</em></h2><p>Bring your financial data together and prepare<br> for your next business loan.</p></div></aside><section class="auth-main">${authSteps(step)}<div class="auth-form">${content}</div></section></section>`;
  animateAuthEntrance(app.querySelector('.auth-form'));
}
function showModal(title,body,actions=''){
  modalContent.innerHTML=`<div class="modal-head"><h2 id="modal-title">${title}</h2><button class="modal-close" data-do="close" aria-label="Close">${icon('x')}</button></div><div class="modal-body">${body}</div>${actions?`<div class="modal-foot">${actions}</div>`:''}`;
  modal.showModal();
}
const walkthrough = window.name === 'mavam-onboarding-walkthrough' && parent !== window;
const sessionKey=walkthrough?'mavam.walkthrough.onboarding':'mavam.task3.v1';
const seedBusiness={name:"Rina's Glow Skincare",slug:'rinas-glow',role:'Owner'};
const secondBusiness={name:'Santoso Studio',slug:'santoso-studio',role:'Ads manager'};
const defaultEmail='rina@rinasglow.id';
function fresh(journey='one'){
  return {journey,email:defaultEmail,verified:false,businesses:[{...seedBusiness}],limit:3,current:'',last:'',invite:null,code:'',attempts:0,sends:0,issued:0,draft:{name:'',slug:'',manual:false},links:{},schedules:{},provider:'Google Ads',filter:'All categories',term:'',pending:'',accounts:[],logs:{},role:'Owner',fault:'',holdUntil:0};
}
let state;
try{state=JSON.parse(sessionStorage.getItem(sessionKey))||fresh()}catch{state=fresh()}
let previewLimit=false;
let page='', timer=0, notice='', authError='', returnPage='';
const store=()=>{try{sessionStorage.setItem(sessionKey,JSON.stringify(state))}catch{}};
const asset='../Login%20scenario/assets/';
const biz=()=>state.businesses.find(b=>b.slug===state.current);
const action=(id,label,variant='')=>`<button type="button" class="btn ${variant}" data-do="${id}">${label}</button>`;
const link=(id,label)=>`<a class="text-button" href="#${id}">${label}</a>`;
const group=(...buttons)=>'<div class="form-actions">'+buttons.join('')+'</div>';
const help=text=>'<p class="field-help">'+text+'</p>';
const note=text=>'<div class="surface-note">'+text+'</div>';
const tag=(text,style='')=>`<span class="tag ${style}">${esc(text)}</span>`;
function go(to,message=''){
  notice=message;authError='';if(modal.open)modal.close();
  if(location.hash.slice(1)===to)render();else location.hash=to;
  store();
}
function begin(id, checkpoint){
  if(pausedGoogleJourneys.has(id))return begin(id==='new-google'?'new':'email-create');
  state=fresh(id);notice='';authError='';
  if(['many','limit','long'].includes(id))state.businesses.push({...secondBusiness});
  if(id==='limit'){state.invite={name:'Market Lab',slug:'market-lab',role:'Ads viewer',email:defaultEmail,expires:Date.now()+14*86400000};state.profileDone=true}
  if(id==='limit')state.businesses.push({name:'North Market',slug:'north-market',role:'Ads viewer'});
  if(id==='long'){state.limit=20;for(let i=3;i<=20;i++)state.businesses.push({name:'Studio '+i,slug:'studio-'+i,role:'Ads viewer'})}
  if(['new','new-google','google'].includes(id)){state.email=id==='google'?'pilot.owner@example.com':'';state.accountEmail=state.email;state.businesses=[]}
  if(id==='new-business' && !walkthrough)return location.replace('demo.html#new-business/signin');
  if(id==='email-create'){workspacePreparation.navigatePage('../Login%20scenario/index.html?journey=first-business');return}
  if(id==='preparation-choose'){state.verified=true;return go('choose')}
  if(id==='prep-list'){store();location.replace('preparing-list.html');return}
  if(id==='prep-promo'||id==='prep-tracker'){store();location.replace('preparing-promo.html');return}
  if(id.startsWith('prep-')){store();location.replace('preparing-promo.html?state='+encodeURIComponent(id.slice(5)));return}
  if(id==='getting-started'){state.verified=true;state.current=state.last=seedBusiness.slug;return go('settings/getting-started')}
  if(id==='invite'||id==='invite-existing'){
    workspacePreparation.navigatePage('../Login%20scenario/index.html?journey='+(id==='invite'?'invited-person':'invited-existing'));return;
  }
  if(id.startsWith('issue-')&&issues[id.slice(6)]){state.verified=true;state.current=seedBusiness.slug;state.provider=id==='issue-expiring'?'Meta Ads':'Google Ads';Object.assign(connector(),{linked:true,ids:[0],last:Date.now()-86400000,fault:id.slice(6)});return go('ads')}
  if(['directory','meta','google-ads','viewer','no-access','expired-token','access-lost','sync-failed','meta-review'].includes(id)){
    state.verified=true;state.current=seedBusiness.slug;state.provider=id==='meta'||id==='meta-review'?'Meta Ads':'Google Ads';
    if(id==='viewer')state.businesses[0].role='Ads viewer';
    if(id==='no-access')state.businesses[0].role='No Ads access';
    if(['expired-token','access-lost','sync-failed','viewer'].includes(id)){
      const record=connector();Object.assign(record,{linked:true,ids:[0],last:Date.now()-86400000,fault:id==='viewer'?'':id});
    }
    if(id==='no-access'||['expired-token','access-lost','sync-failed'].includes(id))return go('ads');
    return go(id==='viewer'?'system':'integrations');
  }
  if(id==='lender-one'){state.journey='lender';state.lenderSingle=true}
  if(id==='human')state.requireHuman=true;
  if(state.journey==='lender')state.email='officer@sejahtera.example';
  if(walkthrough && checkpoint) return openCheckpoint(id,checkpoint);
  if(['expired','send-limit','human'].includes(id)){issueCode();return go(id)}
  if(['lender-denied','lender-unavailable'].includes(id)){state.journey='lender';state.institution='Bank Sejahtera';state.verified=true;state.lenderIssue=id;return go('portfolio')}
  if(id==='deep'){state.destination='rinas-glow';return go('signin')}
  return go('signin');
}
// Start the existing screens with the same prerequisites a previous step would supply.
function openCheckpoint(id, step){
  if(id==='new' && step==='verify')step='pilot';
  if(id==='one' && ['workspace','directory'].includes(step))step='overview';
  if(id==='new-business' && step==='connect')step='complete';
  const demoBusiness=id==='new-business'
    ? JSON.parse(sessionStorage.getItem(newBusinessDemoKey)) || newBusinessExample
    : {...seedBusiness,slug:'walkthrough-'+id};
  state.businesses=state.businesses.map((org,i)=>({...org,merchantPreview:id==='one' && i===0,slug:i?'walkthrough-'+id+'-'+i:demoBusiness.slug}));
  if(id==='lender')state.email='officer@sejahtera.example';
  else if(['new','new-google'].includes(id))state.email='newcomer@example.com';
  else if(id==='google')state.accountEmail=state.email='pilot.owner@example.com';
  else state.accountEmail=state.email='owner@walkthrough.example';
  if(state.invite)state.invite.email=state.email;
  sessionStorage.removeItem('mavam.setup.workspace');
  state.verified=!['signin','verify','google','pilot'].includes(step);
  if(step==='verify')issueCode();
  if(step==='portfolio')state.institution='Bank Sejahtera';
  if(id==='google' && ['created','preparing','workspace','connect','overview'].includes(step)){
    demoBusiness.name='Santoso Day Spa';
    state.businesses=[demoBusiness];
  }
  if(id==='new-business')state.businesses=[demoBusiness];
  if(['created','preparing','workspace','switch','second','directory','connect','complete','overview'].includes(step)){
    state.current=state.last=step==='second'?state.businesses[1].slug:demoBusiness.slug;
    if(step==='switch')return go('choose');
    if(step==='created'||step==='preparing')workspacePreparation.queue(biz(),true);
    if(step==='preparing'||step==='workspace'||step==='second')return gettingStartedForPreview(step);
    if(['directory','connect','complete','overview'].includes(step)){
      store();
      const org=step==='complete'?{...biz(),slug:'demo:completed-checklist'}:biz();
      if(step==='complete'){
        // This checkpoint has its own sample data and can be replayed from any workspace.
        localStorage.removeItem('portal.setup.'+org.slug);
        localStorage.setItem('mavam.setup.progress.'+org.slug,JSON.stringify({google:true,meta:true,invite:true,overview:true}));
      }
      if(id==='one')return workspacePreparation.openMerchant(org,'onboarding','overview');
      sessionStorage.setItem('mavam.setup.workspace',JSON.stringify({id:org.slug,name:org.name,role:org.role}));
      sessionStorage.setItem('mavam.setup.chooser','onboarding');
      const route=step==='directory'?'integrations':step==='overview'?'overview':'settings/getting-started';
      const query=new URLSearchParams({workspace:org.slug});
      if(step==='connect')query.set('walkthrough-connect','google');
      return workspacePreparation.navigatePage('../index.html?'+query+'#/'+route);
    }
  }
  if(id==='limit' && ['blocked','decline'].includes(step))return chooser(step);
  if(id==='limit' && step==='invitations')return go('choose');
  return go(step);
}
function gettingStartedForPreview(step){
  if(step==='preparing')return gettingStarted();
  const org=biz();
  store();
  sessionStorage.setItem('mavam.setup.chooser','onboarding');
  sessionStorage.removeItem('mavam.setup.workspace');
  workspacePreparation.navigatePage('../index.html#/settings/getting-started?'+new URLSearchParams({workspace:org.slug,business:org.name,role:org.role}));
}
function render(){
  clearInterval(timer);if(modal.open)modal.close();if(teamInviteHost.open)teamInviteHost.close();
  page=location.hash.slice(1)||'signin';
  if(page==='overview'){
    if(state.verified && biz() && state.journey!=='lender')return chooseBusiness(biz().slug);
    return go(state.verified?(state.journey==='lender'?'institution':'choose'):'signin');
  }
  if(page==='resume-signin')return resumeSignIn();
  if(page==='end-session')return signout();
  if(page==='workspace-setup'){
    if(state.verified&&biz()&&state.journey!=='lender')return go('settings/getting-started');
    return begin('getting-started');
  }
  if(walkthrough && page.startsWith('walk/')){
    const [,id,step]=page.split('/');
    if(journeys.some(([key])=>key===id))return begin(id,step);
    return go('guide');
  }
  if(page.startsWith('demo/')){begin(page.slice(5));return}
  if(page.startsWith('org/')){
    const [,slug]=page.split('/');state.destination=slug;
    if(!state.verified)return go('signin');
    return openDeep();
  }
  if(page==='vendor'){
    const valid=state.pending===state.provider && Date.now()-state.pendingAt<600000;
    state.pending='';
    if(valid)state.pickerFor=state.provider;
    else state.returnMessage='This connection request expired. Start again from Integrations.';
    page=valid?'picker':'problem';history.replaceState(null,'','#'+page);
  }
  if(!screens[page]){go('guide');return}
  const publicPages=['guide','signin','human','verify','expired','send-limit','google','signed-out','profile','pilot','invitation-mail','no-access'];
  if(!publicPages.includes(page)&&!state.verified)return go('signin');
  if (biz() && !publicPages.includes(page) && !['choose','create','invitations','institution','portfolio','created','preparing','settings/getting-started'].includes(page) && workspacePreparation.guard(biz(),'#'+page,'onboarding')) return;
  if(['consent','picker','sync'].includes(page)&&!manager())return denied('Ads manager access is required for this action.');
  if(page==='sync'&&(!state.syncAt||!state.accounts.length))return go('integrations');
  if(page==='picker'&&state.pickerFor!==state.provider){state.returnMessage=outcomeCopy['Invalid return link'];return go('problem')}
  if(!authPages.includes(page))document.title=(titles[page]||'Onboarding')+' · Mavam';
  screens[page]();store();window.scrollTo(0,0);
  const focusTarget=page==='choose'?app.querySelector('[data-open]'):app.querySelector('h1');if(focusTarget){if(focusTarget.tagName==='H1')focusTarget.tabIndex=-1;focusTarget.focus({preventScroll:true})}
}
function openDeep(){
  const org=state.businesses.find(o=>o.slug===state.destination);state.destination='';
  if(!org)return go('no-access');
  return chooseBusiness(org.slug);
}
const authPages=['signin','human','verify','expired','send-limit','google','signed-out','pilot','profile','choose','institution','invitation-mail'];
function auth(title,intro,html,step=0){
  authShell(title,`<h1>${esc(title)}</h1><p class="intro">${intro}</p>${html}`,step);
}
function feedback(){return '<p class="auth-alert" id="form-error" role="alert">'+esc(authError||notice)+'</p>'}
function alertForm(message,id){
  const el=document.getElementById('form-error');if(el)el.textContent=message;
  const input=document.getElementById(id);if(input){input.setAttribute('aria-invalid','true');input.focus()}
}
const submit=(text)=>`<button class="btn primary" type="submit">${text}</button>`;
function signIn(){
 store();
 sessionStorage.setItem(sessionKey+'.entry-notice',notice);
 workspacePreparation.navigatePage('../Login%20scenario/index.html?journey=shared-signin');
}
function resumeSignIn(){
 const handoff=JSON.parse(sessionStorage.getItem(sessionKey+'.entry')||'null');
 sessionStorage.removeItem(sessionKey+'.entry');
 if(!handoff || handoff.journey!==state.journey || !handoff.identity)return go('signin');
 const email=handoff.identity.trim();
 if(state.email!==email){state.sends=0;state.attempts=0;}
 state.email=email;
 if(['google','new-google'].includes(state.journey) && handoff.method==='continue')return go('google');
 if(['new','new-google'].includes(state.journey)){
   const hasAccess=workspaceInvitations.forEmail(email).some(row=>['pending','active'].includes(workspaceInvitations.status(row)));
   if(!hasAccess){state.code='';state.verified=false;return go('pilot');}
 }
 if(state.requireHuman)return go('human');
 if(handoff.method==='passkey')return finishVerifiedEntry();
 return sendCode();
}
modal.addEventListener('close',()=>{if(!modal.open)modalContent.replaceChildren()});
function issueCode(){
  state.sends++;state.attempts=0;state.issued=Date.now();const last=state.code;do{state.code=String(100000+Math.floor(Math.random()*900000))}while(state.code===last);store();
}
function sendCode(){
  if(state.sends>=5){state.holdUntil=Date.now()+60000;return go('send-limit')}
  issueCode();go('verify');
}
function finishVerifiedEntry(){
  const email=state.email.trim().toLowerCase();
  const lender=state.journey==='lender';
  const invitations=lender?[]:workspaceInvitations.forEmail(email);
  if(invitations.length){
   const token=invitations.length===1?invitations[0].token:null;
   sessionStorage.setItem('mavam.onboarding.verified-entry',JSON.stringify({email,token,time:Date.now()}));
   state.code='';state.verified=false;store();
   return workspacePreparation.navigatePage('../Login%20scenario/index.html?journey=verified-entry');
  }
  const expected=state.journey==='invite' && state.invite ? state.invite.email :
    state.accountEmail || (lender?'officer@sejahtera.example':defaultEmail);
  if(state.journey==='new'||email!==expected.trim().toLowerCase()){
   state.code='';state.verified=false;
   if(lender)return go('no-access','This email has no lender access.');
   return go('pilot');
  }
  return verified();
}
function verified(){
  state.verified=true;state.accountEmail=state.email;state.code='';
  if(state.journey==='lender'){if(state.lenderSingle){state.institution='Bank Sejahtera';return go('portfolio')}return go('institution')}
  if(state.destination)return openDeep();
  if(state.journey==='invite'&&state.invite&&state.email.toLowerCase()===state.invite.email.toLowerCase())return go(state.profileDone?'invitations':'profile');
  go(state.businesses.length?'choose':'create');
}
function verification(){
  if(!state.code)return go('signin');
  if(state.attempts>=5||Date.now()-state.issued>=600000)return go('expired');
  auth('Check your email',`If this address can sign in, a six-digit code is on its way to <strong>${esc(state.email)}</strong>. It expires in 10 minutes.`,`<form id="code-form"><label class="field-label" for="code">Code</label><div class="code-wrap"><div class="code-slots" aria-hidden="true">${'<span></span>'.repeat(6)}</div><input id="code" autocomplete="one-time-code" inputmode="numeric" maxlength="6" aria-describedby="code-hint"></div>${feedback()}<div class="stack">${submit('Continue')}${action('resend','Resend code')}</div></form><p id="code-hint" class="field-help">Demo code: <strong>${esc(state.code)}</strong></p>${link('signin','Wrong address? Change it')}`,1);
  const tick=()=>{if(Date.now()-state.issued>=600000)return go('expired');const b=$('[data-do=resend]');if(!b)return;const wait=Math.max(0,Math.ceil((state.issued+30000-Date.now())/1000));b.disabled=wait>0;b.textContent=wait?'Resend code in '+wait+' s':'Resend code'};
  const codeField=$('#code'),continueButton=$('#code-form button[type=submit]');
  codeField.addEventListener('paste',event=>{
    const pasted=event.clipboardData.getData('text').trim().replace(/[\s-]/g,'');
    if(!/^\d{6}$/.test(pasted))return;
    event.preventDefault();codeField.value=pasted;codeField.dispatchEvent(new Event('input',{bubbles:true}));
  });
  const markCaret=()=>{const slots=document.querySelectorAll('.code-slots span');slots.forEach((slot,i)=>slot.classList.toggle('current',i===Math.min(codeField.selectionStart??codeField.value.length,5)));continueButton.disabled=codeField.value.length!==6};
  for(const event of ['input','click','keyup','focus'])codeField.addEventListener(event,markCaret);
  markCaret();tick();timer=setInterval(tick,500);
}
function authState(kind){
 const content={
 human:['Confirm you are a person','Complete the demo check to request a code.','<form id="human-form"><label class="check"><input type="checkbox" required> I am a person</label>'+submit('Send code')+'</form>'],
 expired:['Code expired','That code is no longer valid. Request a new code.',action('new-code','Request a new code','primary')],
 'send-limit':['Try again later','We cannot send a code right now. Try again in a few minutes.',action('restart','Try again')+feedback()],
 google:['Continue with Google','The next screen belongs to Google. Preview the return to Mavam without signing in to a real account.',group(action('google-ok','Continue demo','primary'),action('google-cancel','Cancel'))],
 pilot:['Invitation required','Ask a colleague who manages your business to invite your work email.',link('signin','Back to sign in')],
 profile:['Your name','Add the name your teammates will see.','<form id="profile-form"><label class="field-label" for="first">First name</label><div class="field"><input id="first" autocomplete="given-name" required></div><label class="field-label spaced" for="last">Last name</label><div class="field"><input id="last" autocomplete="family-name" required></div><div class="stack">'+submit('Continue')+'</div></form>'],
 'signed-out':['You have signed out','Your demo session is closed.',link('signin','Sign in again')],
 }[kind];
 auth(content[0],content[1],content[2]+(['human','expired','send-limit'].includes(kind)?link('signin','Wrong address? Change it'):''),kind==='google'?0:1);
}
function bizRows(){
 return state.businesses.slice().sort((a,b)=>Number(b.slug===state.last)-Number(a.slug===state.last)).map(b=>`<button class="org-row" data-open="${esc(b.slug)}" ${b.slug===state.current?'aria-current="true"':''}><span class="avatar">${esc(b.name.split(' ').slice(0,2).map(w=>w[0]).join(''))}</span><span class="grow"><strong>${esc(b.name)}</strong><small>/org/${esc(b.slug)}</small></span>${b.slug===state.current?icon('check'):b.slug===state.last?tag('Last used'):icon('chevron')}</button>`).join('');
}
function creationBlock(){
 if(state.businesses.length>=state.limit)return workspaceInvitations.limitMessage(state.limit);
 if(state.businesses.length&&!state.businesses.some(b=>b.role==='Owner'))return 'Only a business Owner can create another business in this pilot.';
 return '';
}
function businessList(){
 const capped=Boolean(creationBlock());
 return `<div class="org-list">${bizRows()}</div><div class="stack"><button class="btn" data-do="create" aria-disabled="${capped}">${icon('plus')}Create a business</button></div>${capped && state.businesses.length<state.limit?help(creationBlock()):''}`;
}
function chooser(checkpoint=''){
 const list=state.businesses.slice().sort((a,b)=>Number(b.slug===state.last)-Number(a.slug===state.last));
 sessionStorage.setItem(sessionKey+'.chooser',JSON.stringify({
   list,current:state.current,hasDraft:Boolean(state.draft.name),blocked:creationBlock(),
   invite:state.invite?.email.toLowerCase()===state.email.toLowerCase()?state.invite:null
 }));
 store();
 workspacePreparation.navigatePage('../Login%20scenario/index.html?journey=onboarding-chooser'+(checkpoint?'&checkpoint='+checkpoint:''));
}
function lenderSwitcher(){
 const institutions=lenderInstitutions(state);
 const options=institutions.map(name=>`<option${name===state.institution?' selected':''}>${esc(name)}</option>`).join('');
 const select=institutions.length>1
   ? `${icon('down',14)}<select id="lender-institution" aria-label="Switch institution">${options}</select>` : '';
 return `<div class="lender-switch"><img src="../Library/assets/lender-mark.svg" width="32" height="32" alt=""><span><strong>${esc(state.institution)}</strong><small>FI Console</small></span>${select}</div>`;
}
function shell(title,description,body,customHeader){
 document.title=title+' · Mavam';
 const org=biz();const lender=page==='portfolio';
 const enteringPortfolio=lender && !app.querySelector('.lender-shell') && !matchMedia('(prefers-reduced-motion:reduce)').matches;
 const nav=lender?[['portfolio','overview','Portfolio']]:[['ads','ads','Ads'],['settings/getting-started','check','Getting started'],['integrations','plug','Integrations'],['team','users','Team'],['invitations','mail','Invitations']];
 const identity=lender
   ? lenderSwitcher()
   : `<img class="portal-mark" src="${asset}mavam.svg" alt="Mavam">${action('switch',esc(org?.name||'Choose a business')+' '+icon('down',14),'business-switch')}`;
 const menuToggle=`<button class="icon-btn mobile-toggle" data-do="menu" aria-label="Toggle menu">☰</button>`;
 const topline=lender?menuToggle:`<div class="topline">${menuToggle}<span class="crumb">${esc(org?.name||'Mavam')} / ${page==='settings/getting-started'?'Settings / ':''}${esc(title)}</span><a class="text-button" href="#guide">Scenario guide</a></div>`;
 app.innerHTML=`<div class="app-shell ${lender?'lender-shell':''}"><aside class="sidebar" id="side"><div class="side-head">${identity}</div><nav class="nav-list" aria-label="Portal">${nav.map(([route,i,label])=>`${route==='settings/getting-started'?'<span class="setup-nav-group">Settings</span>':''}<a class="nav-item ${page===route?'active':''}" href="#${route}">${icon(i)}${label}</a>`).join('')}</nav><div class="nav-bottom">${action('scenarios','Demo scenarios','quiet')}${action('signout','Sign out','quiet')}</div></aside><div class="content"><div class="content-inner${lender?' merchant-heading-scope':''}">${topline}${customHeader??`<header class="page-title"><div><h1>${esc(title)}</h1><p>${description}</p></div></header>`}${notice?note(esc(notice)):''}${body}</div></div></div>`;
 if(enteringPortfolio){
   const shell=app.firstElementChild;
   const content=shell.querySelector('.content');
   const panel=shell.querySelector('.content-inner');
   shell.dataset.arrival='pending';
   panel.inert=true;
   content.setAttribute('aria-busy','true');
   content.insertAdjacentHTML('beforeend','<div class="portal-arrival-placeholder" aria-hidden="true"><i></i><i></i><div class="arrival-metrics"><i></i><i></i><i></i></div><div class="arrival-table"></div></div>');
   const frame=panel.querySelector('.portfolio-frame');
   const ready=frame && (frame.contentDocument?.URL==='about:blank' || frame.contentDocument?.readyState!=='complete')
     ? new Promise(resolve=>frame.addEventListener('load',resolve,{once:true})) : Promise.resolve();
   workspacePreparation.onVisible(async ()=>{
     shell.dataset.arrival='loading';
     await Promise.all([ready,new Promise(resolve=>setTimeout(resolve,760))]);
     panel.inert=false;
     content.removeAttribute('aria-busy');
     shell.dataset.arrival='revealing';
     setTimeout(()=>{delete shell.dataset.arrival;content.querySelector('.portal-arrival-placeholder')?.remove()},240);
   });
 }
}
function gettingStarted(){
 const org=biz();
 if(!org||state.journey==='lender')return go(state.journey==='lender'?'portfolio':'choose');
 store();
 sessionStorage.setItem('mavam.setup.chooser','onboarding');
 const query=new URLSearchParams({workspace:org.slug,business:org.name,role:org.role});
 const next='#/settings/getting-started?'+query;
 if(!workspacePreparation.guard(org,next))workspacePreparation.navigatePage('../index.html'+next);
}
const slugify=name=>name.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40).replace(/^-|-$/g,'');
function slugIssue(slug){
 if(!/^(?=.{3,40}$)[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return 'Use 3 to 40 lowercase letters, numbers and single hyphens.';
 if(['api','admin','settings','support','www','org','login','help',seedBusiness.slug,...state.businesses.map(b=>b.slug)].includes(slug))return 'This address is unavailable.';
 return '';
}
function createBusiness(){
 auth('Create your business','Choose a name and permanent web address. You will be the Owner.',`<form id="create-form"><label class="field-label" for="name">Business name</label><div class="field"><input id="name" required maxlength="64" value="${esc(state.draft.name)}"></div><label class="field-label spaced" for="slug">Web address</label><div class="field"><span>/org/</span><input id="slug" maxlength="40" required value="${esc(state.draft.slug)}"></div><p id="availability" class="field-help" aria-live="polite"></p>${feedback()}<div class="stack">${submit('Create business')}${action('choose','Back to businesses')}</div></form>${state.invite?link('invitations','Review invitations'):''}`,2);
}
function createdBusiness(){
 const org = biz();
 if (!org) return go('choose');
 const details = `<div class="created-details"><strong>${esc(org.name)}</strong><span>/org/${esc(org.slug)}</span><span>${esc(org.role)}</span></div>`;
 auth('You’re all set', esc(org.name) + ' is ready. You are its Owner. Your other businesses are unchanged.',
   details + `<div class="stack">${action('open-created','Open organization','primary')}${action('choose',icon('back')+'Back to your businesses')}</div>`,2);
}
function preparing(){
 if(biz())workspacePreparation.begin(biz());
 gettingStarted();
}
function invitations(){
 const inv=state.invite?.email.toLowerCase()===state.email.toLowerCase()?state.invite:null;
 const key=sessionKey+'.invite-action';
 const pending=JSON.parse(sessionStorage.getItem(key)||'null');
 sessionStorage.removeItem(key);
 if(pending && inv && pending.slug===inv.slug && pending.email===inv.email && pending.expires===inv.expires){
   if(pending.action==='join' && state.businesses.length<state.limit)return acceptance();
   if(pending.action==='join')previewLimit=true;
   if(pending.action==='decline'){state.invite=null;return go('choose');}
 }
 shell('Invitations','Review the access offered to your signed-in address.',inv?workspaceInvitations.card(inv,esc)+help('Your role: '+esc(inv.role)):note('No invitations waiting.'));
 if(inv){
   app.querySelector('[data-answer=join]').onclick=acceptance;
   app.querySelector('[data-answer=decline]').onclick=()=>handleAction('decline');
 }
 app.querySelector('.content-inner').insertAdjacentHTML('beforeend',group(action('later','Not now')));
 if(previewLimit){previewLimit=false;workspaceInvitations.showLimit(state.limit,()=>handleAction('confirm-decline'));}
}
function team(){
 if(biz()?.role!=='Owner')return denied('Only the Owner or an authorized Admin can invite a teammate.');
 const org=biz();
 const key='portal.setup.'+org.slug;
 workspaceInvitations.upgradePending(key, org, org.pendingInvites);
 const rows=workspaceInvitations.entries().filter(row=>row.key===key);
 const members=rows.map(row=>{
   const status=workspaceInvitations.status(row);
   return `<div class="member-row"><span class="grow">${esc(row.user.email)}</span> ${tag(status==='pending'?'Invite pending':status==='active'?'Active':'Expired')} ${status==='pending'?`<button class="btn" data-preview-invite="${esc(row.token)}">Preview as recipient</button>`:''}</div>`;
 }).join('');
 shell('Team','Manage membership and module access.',`<section class="panel panel-pad"><div class="team-head"><h2>Users</h2>${action('invite','Invite team members','brand-primary')}</div><div class="member-row"><span class="avatar">RS</span><span class="grow"><strong>Rina Santoso</strong><small>${esc(defaultEmail)}</small></span>${tag('Owner','amber')}</div>${members}</section>`);
 for(const button of app.querySelectorAll('[data-preview-invite]'))button.onclick=()=>{
   location.assign('../Login%20scenario/index.html?invitation='+encodeURIComponent(button.dataset.previewInvite));
 };

}
function denied(reason='This business cannot be opened with this account.'){
 shell('No access',reason,group(action('choose','Choose a business'),action('signout','Sign out')));
}
function institution(){
 store();
 workspacePreparation.navigatePage('../Login%20scenario/index.html?journey=onboarding-chooser&directory=institution');
}
// A shared credit file, drawn with the same cube assembly as workspace preparation.
customElements.define('credit-file-art', class extends HTMLElement {
 connectedCallback(){
   const canvas=document.createElement('canvas');
   this.replaceChildren(canvas);
   const file='M25 12 H58 L74 28 V81 H25 Z M57 13 V29 H73 M37 44 H62 M37 56 H62 M37 68 H51';
   this.art=createCubeArtwork(canvas,[file],{hue:249,saturation:54,entranceDelay:0});
   this.art.show(0,true);
 }
 disconnectedCallback(){this.art.destroy();}
});
function portfolio(){
 if(state.institution==='Bank Sejahtera'&&state.lenderIssue==='lender-denied')return shell('No lender access','This account has no lender permission at '+esc(state.institution)+'. An administrator of the lender can grant it.',group(action('signout','Sign out')));
 if(state.institution==='Bank Sejahtera'&&state.lenderIssue==='lender-unavailable')return shell('Portfolio unavailable','The lender book could not be read.',group(action('retry-book','Try again'),action('signout','Sign out')));
 if(state.institution!=='Bank Sejahtera')return shell('MSME portfolio',esc(state.institution)+' · Credit officer',
   '<section class="portfolio-empty panel panel-pad"><credit-file-art aria-hidden="true"></credit-file-art><h2>No merchants yet</h2><p>Merchants will appear here when they share their credit file with your institution.</p></section>');
 shell('MSME portfolio','', '<iframe class="portfolio-frame" title="MSME portfolio" src="../Library/assets/component-stories.html?preview=lender-portfolio&amp;v=portfolio-status"></iframe>','');
}
function profileForm(){authState('profile')}
function inviteDialog(){
 if(!biz()||biz().role!=='Owner')return;
 const host=document.getElementById('team-invite-host');
 const frame=document.createElement('iframe');
 frame.title='Invite team members';
 frame.src='../merchant-pages/index.html?'+new URLSearchParams({view:'team',setupDialog:'invite',setupWorkspace:biz().slug,actor:'u-rina',source:'onboarding-team'});
 host.replaceChildren(frame);
 host.showModal();
 frame.focus();
}
const teamInviteHost=document.getElementById('team-invite-host');
teamInviteHost.addEventListener('close',()=>{
 teamInviteHost.replaceChildren();
 if(page==='team'){team();app.querySelector('[data-do=invite]')?.focus();}
});
window.addEventListener('message',event=>{
 if(!teamInviteHost.open||event.source!==teamInviteHost.firstElementChild?.contentWindow||page!=='team')return;
 const org=biz();
 if(event.data?.type==='onboarding-invite-ready')event.source.postMessage({type:'read-onboarding-invites'},location.protocol==='file:'?'*':location.origin);
 if(event.data?.type==='onboarding-invites'&&event.data.workspace===org?.slug){
   const previous=org.pendingInvites||[state.invite].filter(inv=>inv?.slug===org.slug);
   org.pendingInvites=event.data.pending.map(({email,roles})=>{
     const existing=previous.find(inv=>inv.email.toLowerCase()===email.toLowerCase());
     return {...existing,email,roles,name:org.name,slug:org.slug,mode:existing?.mode||'email',expires:existing?.expires||Date.now()+14*86400000,
       role:roles.ads==='manager'?'Ads manager':roles.ads==='viewer'?'Ads viewer':'No Ads access'};
   });
   if(org.pendingInvites.length)org.teamInvited=true;
   store();
 }
 if(event.data?.type==='directory-connect-close')teamInviteHost.close();
});
function recipient(){
 const inv=state.invite;if(!inv)return;
 state.businesses=[];state.accountEmail=inv.email;state.email=inv.email;state.current='';state.last='';state.verified=false;state.sends=0;state.code='';state.profileDone=false;go(inv.mode==='email'?'invitation-mail':'signin');
}
function acceptance(){
 const inv=state.invite;
 if(!inv||state.email.toLowerCase()!==inv.email.toLowerCase()||Date.now()>inv.expires)return go('invitations','This invitation cannot be accepted with this account.');
 if(state.businesses.length>=state.limit)return workspaceInvitations.showLimit(state.limit,()=>handleAction('confirm-decline'));
 if(!state.businesses.some(b=>b.slug===inv.slug))state.businesses.push({name:inv.name,slug:inv.slug,role:inv.role});
 state.current=state.last=inv.slug;state.invite=null;return gettingStarted();
}
function signout(){
 workspacePreparation.clear();
 state.verified=false;state.current='';state.pending='';state.destination='';state.code='';state.sends=0;state.attempts=0;go('signed-out');
}
function switcher(){
 if(!state.verified)return go('signin');
 showModal('Switch business',businessList(),action('close','Close'));
}
function beginConnection(){
 if(!manager())return denied();
 state.accounts=[];go('consent');
}
function confirmAccess(){
 if(!manager())return denied();
 state.pickerFor=state.provider;go('picker');
}
function chooseBusiness(slug){
 const selected=state.businesses.find(x=>x.slug===slug);if(!selected)return go('no-access');
 state.current=state.last=slug;state.term='';state.filter='All categories';store();
 return workspacePreparation.openMerchant(selected,'onboarding');
}
function showScenarios(){
 showModal('Demo scenarios',`<label class="field-label" for="scenario">Start a journey or inspect a state</label><select id="scenario">${scenarioGroups.map(([name,items])=>`<optgroup label="${esc(name)}">${items.map(([id,t])=>`<option value="${id}">${esc(t)}</option>`).join('')}</optgroup>`).join('')}</select>`,group(link('guide','Full scenario guide'),action('run-scenario','Open scenario','brand-primary')));
}
function handleAction(key){
 switch(key){
 case 'scenarios':return showScenarios();
 case 'run-scenario':return begin($('#scenario').value);
 case 'close':return modal.close();
 case 'menu':return $('#side').classList.toggle('mobile-open');
 case 'choose':return go('choose');
 case 'switch':return switcher();
 case 'create':if(!creationBlock())return go('create');return;
 case 'google':return go('google');
 case 'google-cancel':return go('signin',state.journey==='new-google'?'Google sign-in was cancelled. Try again.':'Google sign-in was cancelled. Try again, or sign in with your email.');
 case 'google-ok':if(!state.email&&state.journey!=='google')return go('pilot');if(['new','new-google'].includes(state.journey))return go('pilot');if(state.journey==='google'){state.email='pilot.owner@example.com';state.accountEmail=state.email;state.verified=true;return go('create')}return verified();
 case 'restart':if(Date.now()<state.holdUntil)return alertForm('Please wait a few minutes before starting again.');state.sends=0;return go('signin');
 case 'resend':if(Date.now()-state.issued<30000)return;return sendCode();
 case 'new-code':return sendCode();
 case 'invite':return inviteDialog();
 case 'preview-manual':state.invite.mode='manual';return recipient();
 case 'recipient':state.invite.mode='email';return recipient();
 case 'accept':return acceptance();
 case 'decline':return showModal('Decline invitation?',`<p>You will not be added to ${esc(state.invite.name)}. A new invitation will be needed to join later.</p>`,group(action('close','Cancel'),action('confirm-decline','Decline')));
 case 'confirm-decline':state.invite=null;return go('invitations','Invitation declined.');
 case 'later':return go(state.businesses.length?'choose':'create');
 case 'signout':return showModal('Sign out?', '<p>End the current demo session on this device.</p>',group(action('close','Cancel'),action('confirm-signout','Sign out','brand-primary')));
 case 'confirm-signout':return signout();
 case 'retry-book':state.lenderIssue='';return go('portfolio');
 case 'reset-search':state.term='';state.filter='All categories';return render();
 case 'open-created':return gettingStarted();
 case 'connect':return beginConnection();
 case 'authorize':return confirmAccess();
 case 'manual-sync':return runManual();
 case 'disconnect':if(manager())showModal('Disconnect '+esc(state.provider)+'?',`<p>Remove the stored credential and imported figures for this business. Audit records are retained. Campaigns at the provider stay intact.</p>${state.provider==='Google Ads'?note('If another business uses the same Google login, its Google grant stays active until the last business disconnects.'):''}`,group(action('close','Cancel'),action('confirm-disconnect','Disconnect','danger')));return;
 case 'confirm-disconnect':if(manager()){const r=connector();Object.assign(r,{linked:false,ids:[],last:0,fault:'',manualAt:0});go('integrations','Connection removed. Imported figures were cleared from this business.')}return;
 }
}
document.addEventListener('click',e=>{
 if($('#side.mobile-open')&&!e.target.closest('#side')&&!e.target.closest('dialog')){$('#side').classList.remove('mobile-open');return}
 const el=e.target.closest('[data-do],[data-modal],[data-catalog],[data-open]');if(!el)return;
 if(el.hasAttribute('data-modal'))return showScenarios();
 if(el.hasAttribute('data-do'))return handleAction(el.dataset.do);
 if(el.dataset.open)return chooseBusiness(el.dataset.open);
 if(el.dataset.catalog){
  state.provider=el.dataset.catalog;
  if(connector().linked)return go('system');
  if(pilotNames.includes(state.provider)&&manager()&&!(state.provider==='Meta Ads'&&state.journey==='meta-review'))return beginConnection();
  let text=previewNames.includes(state.provider)?'This adapter is simulated in the existing portal.':pilotNames.includes(state.provider)?'Connecting requires Ads manager access and an enabled platform.':'This system is listed for a future connection. No request is sent.';
  showModal(esc(state.provider),'<p>'+text+'</p>',action('close','Close'));
 }
});
app.addEventListener('change', e=>{
 if(e.target.id!=='lender-institution')return;
 const name=e.target.value;
 if(name===state.institution||!lenderInstitutions(state).includes(name))return;
 const mobileMenuOpen=!!$('#side.mobile-open');
 state.institution=name;
 go('portfolio');
 $(mobileMenuOpen?'[data-do="menu"]':'#lender-institution')?.focus({preventScroll:true});
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='search'){state.term=t.value;drawDirectory()}
 if(t.id==='code'){$('#form-error').textContent='';t.removeAttribute('aria-invalid');t.value=t.value.replace(/\D/g,'').slice(0,6);document.querySelectorAll('.code-slots span').forEach((slot,i)=>slot.textContent=t.value[i]||'')}
 if(t.id==='name'||t.id==='slug'){
  if(t.id==='name'){state.draft.name=t.value;if(!state.draft.manual)$('#slug').value=state.draft.slug=slugify(t.value)}
  else {state.draft.slug=t.value;state.draft.manual=!!t.value}
  $('#availability').textContent=state.draft.slug?(slugIssue(state.draft.slug)||'Available.'):'';
  store();
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='category'){state.filter=e.target.value;drawDirectory()}
 if(e.target.id==='schedule')$('#off-note').hidden=e.target.value!=='Off';
});
document.addEventListener('submit',e=>{
 e.preventDefault();const data=new FormData(e.target);
 switch(e.target.id){
 case 'human-form':return sendCode();
 case 'code-form':{
  if(state.attempts>=5||Date.now()-state.issued>=600000)return go('expired');
  if($('#code').value.length!==6)return alertForm('Enter all six digits.','code');
  if($('#code').value!==state.code){
   state.attempts++;store();
   if(state.attempts>=5)return go('expired');
   return alertForm('That code is not right. Check the newest email and try again.','code');
  }
  return finishVerifiedEntry();
 }
 case 'create-form':{
  const name=$('#name').value.trim(),slug=$('#slug').value.trim();
  if(creationBlock())return go('choose',creationBlock());
  if(!name||name.length>64||/https?:|www\.|@|[\u0000-\u001f\u200b-\u200f]/i.test(name))return alertForm('Enter a business name without links or hidden characters.','name');
  const issue=slugIssue(slug);if(issue)return alertForm(issue,'slug');
  state.businesses.push({name,slug,role:'Owner'});state.current=state.last=slug;workspacePreparation.queue(biz(),true);state.draft={name:'',slug:'',manual:false};return go('created');
 }
 case 'profile-form':state.profileDone=true;if(state.invite?.mode==='manual')return acceptance();return go('invitations');
 case 'accounts-form':{
  if (!manager()) return denied();
  const ids = data.getAll('account');
  state.accounts = accountsFor().flatMap((account,index)=>!account.disabled && ids.includes(String(index))?[index]:[]);
  if (!state.accounts.length) return;
  state.pickerFor = '';
  state.syncAt = Date.now();
  return go('sync');
 }
 case 'schedule-form':if(manager()){const r=connector();r.schedule=$('#schedule').value;r.hour=Number($('#hour').value);go('system','Schedule saved.')}return;
 }
});
const titles={guide:'Scenario guide',consent:'Connect a system',picker:'Choose ad accounts',sync:'First sync',problem:'Connection incomplete'};
const screens={
 signin:signIn,human:()=>authState('human'),verify:verification,expired:()=>authState('expired'),'send-limit':()=>authState('send-limit'),google:()=>authState('google'),pilot:()=>authState('pilot'),profile:profileForm,'signed-out':()=>authState('signed-out'),
 'invitation-mail':()=>auth('Invitation to join '+(state.invite?.name||'a business'),'Demo email for '+esc(state.email)+'.',help('Sign in with the invited address to review your access. This invitation expires in 14 days.')+link('signin','Review invitation'),0),
 choose:chooser,create:createBusiness,created:createdBusiness,preparing,team,invitations,institution,'settings/getting-started':gettingStarted,
 portfolio,
 'no-access':()=>denied(),integrations:directory,consent,picker,problem,sync:syncScreen,system,ads,guide:guidePage
};
window.addEventListener('hashchange',render);
window.addEventListener('pageshow',()=>{if(page==='team')team();});
window.addEventListener('storage',event=>{if(page==='team'&&event.key==='portal.setup.'+biz()?.slug&&!teamInviteHost.open)team();});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
if (!location.hash) {
  workspacePreparation.navigatePage('../Login%20scenario/index.html?journey=first-business');
} else {
  render();
}
window.addEventListener('load',()=>workspacePreparation.focusOnArrival());

// The invitee uses the same sign-in, verification and workspace directory as the owner.
async function seedInviteeBusinesses(email,workspace){
  const existing=await allRecords();
  for(const [shortName,name] of [['north','North Market'],['studio','Santoso Studio']]){
    const id=workspace+'-'+shortName,account='empty:'+email;
    if(existing.some(org=>org.id===id && org.account===account))continue;
    const base=shortName+'-'+workspace;
    let slug=base;
    for(let suffix=2;existing.some(org=>org.slug===slug);suffix++)slug=base+'-'+suffix;
    await insertOrganization({id,account,slug,name,role:'Owner'});
  }
}
function startInvitedPerson(checkpoint='signin',hasBusinesses=false) {
  if(checkpoint==='campaigns')checkpoint='ads';
  const presenting=parent!==window && window.name==='mavam-onboarding-walkthrough';
  const persona=hasBusinesses?'invited-existing':'invited-person';
  const slug=presenting?'walkthrough-'+persona:persona+'-demo';
  const frame=document.createElement('iframe');
  frame.hidden=true;
  // Use the regular Team store so acceptance and module access follow the real demo flow.
  frame.src='../merchant-pages/index.html?view=team&setupWorkspace='+slug+'&scenario=invited-person';
  frame.onload=async()=>{
    frame.remove();
    const row=workspaceInvitations.entries().find(item=>item.slug===slug && item.user.id==='u-invited-person');
    if(workspaceInvitations.status(row)!=='pending'){
      mount('Invitation unavailable','The demo invitation could not be loaded.',
        '<button class="primary" id="retry">Try again</button>',0,true);
      $('retry').onclick=()=>startInvitedPerson(checkpoint,hasBusinesses);return;
    }
    state={...fresh(),profile:'empty',identity:row.user.email,remember:false,invitation:hasBusinesses?null:row.token};
    if(hasBusinesses){
      try{await seedInviteeBusinesses(row.user.email,slug);}
      catch{
        mount('Businesses unavailable','Your business directory could not be opened.','<button class="primary" id="retry">Try again</button>',2,true);
        $('retry').onclick=()=>startInvitedPerson(checkpoint,hasBusinesses);return;
      }
    }
    const profileKey='mavam.profile.'+owner();
    const name=hasBusinesses?'Maya Lestari':'Alex Morgan';
    if(hasBusinesses)write('localStorage',profileKey,name);
    if(presenting) {
      if(!hasBusinesses){
        if(['join','ads'].includes(checkpoint))write('localStorage',profileKey,name);
        else localStorage.removeItem(profileKey);
      }
      if(checkpoint==='verify'){newCode();state.page='verify';}
      if(['profile','join','businesses','ads'].includes(checkpoint)){state.until=Date.now()+30*MIN;state.page=hasBusinesses?'choose':'invitation';}
      if(checkpoint==='ads'){
        workspaceInvitations.answer(row.token,owner(),name,true);
        state.selected=inviteeBusiness(row);state.invitation=null;state.page='workspace';
      }
    }
    save();
    history.replaceState({mavamPage:state.page,inviteDemoStarted:true},'',location.protocol==='file:'?location.href:location.pathname);
    render();
  };
  document.body.append(frame);
}
function invitationMail() {
  const row = workspaceInvitations.find(state.invitation);
  if (!row) return invitationUnavailable();
  mount('Invitation to join '+row.name,'Demo email for <strong>'+h(row.user.email)+'</strong>.',
    '<div class="details"><strong>'+h(row.name)+'</strong><small>Sign in with the invited email to review your access.</small><small>Expires '+invitationDate(row)+'</small></div><button class="primary" id="review">Review invitation</button>',0);
  $('review').onclick=()=>navigate(state.until>Date.now()?'invitation':'login');
}
function invitationDate(row) {
  return new Date(row.expires).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})+' UTC';
}
function invitationUnavailable(message='This invitation was withdrawn or is no longer available. Ask your teammate for a new invitation.') {
  mount('Invitation unavailable',message,'<button class="secondary" id="return">Continue</button>',2,true);
  $('return').onclick=leaveInvitation;
}
function leaveInvitation() {
  state.invitation=null;
  navigate(state.until>Date.now()?'choose':'login');
}
function inviteeProfile() {
  mount('Your name','Add the name your teammates will see.',
    '<form id="profile"><label for="first">First name</label><div class="field"><input id="first" required maxlength="80" autocomplete="given-name"></div><label class="fieldrow" for="last">Last name</label><div class="field"><input id="last" required maxlength="80" autocomplete="family-name"></div><div class="stack"><button class="primary">Continue</button></div></form>',2);
  $('profile').onsubmit=event=>{
    event.preventDefault();
    for (const id of ['first','last']) if (!$(id).value.trim()) { $(id).focus(); return; }
    write('localStorage','mavam.profile.'+owner(),$('first').value.trim()+' '+$('last').value.trim());
    render();
  };
}
function inviteeBusiness(row) {
  return {name:row.name,slug:row.slug,role:'Member',invitation:row.token};
}
function invitationReview() {
  const row=workspaceInvitations.find(state.invitation);
  if (!row) return invitationUnavailable();
  if (row.user.email.toLowerCase()!==owner()) {
    mount('Switch account','This invitation belongs to a different email address.',
      '<button class="primary" id="switch">Switch account</button><button class="quiet return" id="later">Back to your businesses</button>',2);
    $('switch').onclick=()=>{state.identity=row.user.email;state.until=0;state.challenge=null;navigate('login');};
    $('later').onclick=leaveInvitation;return;
  }
  const status=workspaceInvitations.status(row);
  if(status==='expired')return invitationUnavailable('This invitation expired. Ask your teammate to send a new one.');
  if(status!=='active'&&status!=='pending')return invitationUnavailable();
  const name=read('localStorage','mavam.profile.'+owner(),'');
  if(status==='pending'&&!name&&!workspaceInvitations.forEmail(owner()).some(item=>item.user.status==='active')&&!businesses().length)return inviteeProfile();
  const access=Object.entries(workspaceInvitations.labels).filter(([key])=>['viewer','manager'].includes(row.user.roles[key])).map(([key,label])=>
    '<small>'+label+' · '+(row.user.roles[key]==='manager'?'Manager':'Viewer')+'</small>').join('');
  const joined=status==='active';
  mount(joined?'You belong to '+row.name:'Join '+row.name,
    joined?'Your membership is active.':'Review the access offered to <strong>'+h(row.user.email)+'</strong>.',
    '<div class="details"><strong>Your access</strong><small>AI · Available to all members</small>'+access+(joined?'':'<small>Expires '+invitationDate(row)+'</small>')+'</div><div class="stack"><button class="primary" id="join">'+(joined?'Open workspace':'Join workspace')+'</button><button class="secondary" id="later">Not now</button></div>'+(joined?'':'<button class="quiet return" id="decline">Decline invitation</button>'),2);
  $('join').onclick=()=>joinInvitation(row,name);
  $('later').onclick=leaveInvitation;
  if(!joined)$('decline').onclick=()=>declineInvitation(row);
}
function joinInvitation(row,name){
  if(workspaceInvitations.status(row)==='pending' && businesses().length>=3)return workspaceInvitations.showLimit(3,()=>applyInvitationDecline(row));
  loadDirectory(()=>{
    const current=workspaceInvitations.find(row.token);
    if(!current||current.user.email.toLowerCase()!==owner())return invitationReview();
    if(workspaceInvitations.status(current)!=='active'){
      if(businesses().length>=3){render();return workspaceInvitations.showLimit(3,()=>applyInvitationDecline(row));}
      if(!workspaceInvitations.answer(row.token,owner(),name,true))return invitationReview();
    }
    state.selected=inviteeBusiness(current);state.invitation=null;navigate('workspace');
  });
}
function confirmInvitationDecline(row,confirm){
  modal('Decline invitation?','<p>You will need another invitation to join '+h(row.name)+'.</p><div class="dialog-actions"><button class="primary" id="confirm">Decline invitation</button><button class="secondary" id="cancel">Cancel</button></div>');
  $('cancel').onclick=closeModal;
  $('confirm').onclick=()=>{closeModal();confirm();};
}
function declineInvitation(row){
  confirmInvitationDecline(row,()=>applyInvitationDecline(row));
}
function applyInvitationDecline(row){
  if(workspaceInvitations.answer(row.token,owner(),'',false))leaveInvitation();
  else render();
}

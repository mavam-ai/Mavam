// Invitations and memberships use the same browser-local Team & roles records.
const workspaceInvitations = (() => {
  const defaultStore = 'portal.merchant.preview.v1';
  const prefix = 'portal.setup.';
  const labels = {ads:'Ads', sales:'Sales', payments:'Payments', hr:'HR', risk:'Risk', contracts:'Contracts'};
  const identity = email => email.trim().toLowerCase();
  function upgradePending(key, org, previous=[]) {
    const record=JSON.parse(localStorage.getItem(key));
    const users=record?.state?.engineState?.users || [];
    let changed=false;
    for(const user of users){
      if(user.status!=='pending'||user.invitation)continue;
      const entry=previous?.find(item=>identity(item.email)===identity(user.email));
      user.invitation={token:crypto.randomUUID(),slug:org.slug,name:org.name,expires:entry?.expires||Date.now()+14*86400000};
      changed=true;
    }
    if(changed)localStorage.setItem(key,JSON.stringify(record));
  }
  function entries() {
    const rows = [];
    for (const key of Object.keys(localStorage)) {
      if (key !== defaultStore && !key.startsWith(prefix)) continue;
      const record = JSON.parse(localStorage.getItem(key));
      for (const user of record?.state?.engineState?.users || []) {
        if (user.invitation) rows.push({...user.invitation, key, user});
      }
    }
    return rows;
  }
  const find = token => entries().find(row => row.token === token);
  const forEmail = email => entries().filter(row => identity(row.user.email) === identity(email));
  function status(row) {
    if (!row) return 'unavailable';
    if (row.user.status === 'active') return 'active';
    return row.expires <= Date.now() ? 'expired' : row.user.status;
  }
  function answer(token, email, name, accept) {
    const row = find(token);
    if (status(row) !== 'pending' || identity(row.user.email) !== identity(email)) return false;
    const record = JSON.parse(localStorage.getItem(row.key));
    const engine = record.state.engineState;
    if (accept) {
      const user = engine.users.find(item => item.invitation?.token === token);
      user.status = 'active';
      user.name = name || user.email;
    } else {
      engine.users = engine.users.filter(item => item.invitation?.token !== token);
    }
    localStorage.setItem(row.key, JSON.stringify(record));
    return true;
  }
  function card(row, escape){
    const initials=row.name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('');
    const date=new Date(row.expires).toLocaleDateString('en-GB',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'UTC'});
    return '<article class="invite-org" data-invitation="'+escape(row.token ?? row.slug)+'">'+
      '<span class="invite-avatar" aria-hidden="true">'+escape(initials)+'</span>'+
      '<div class="invite-copy"><strong>'+escape(row.name)+'</strong><small>Invited by '+escape(row.invitedBy || 'Rina Santoso')+'<br>expires '+date+'</small></div>'+
      '<div class="invite-actions"><button type="button" data-answer="join">Join</button><button type="button" data-answer="decline">Decline</button></div></article>';
  }
  function limitMessage(limit){
    return 'You have reached your limit of '+limit+' businesses. Contact the Mavam team if you need a higher limit.';
  }
  function showLimit(limit,onDecline){
    if(document.getElementById('business-limit'))return;
    const dialog=document.createElement('dialog');
    dialog.id='business-limit';
    dialog.setAttribute('aria-labelledby','business-limit-title');
    dialog.setAttribute('aria-describedby','business-limit-message');
    dialog.innerHTML='<h2 id="business-limit-title" tabindex="-1" autofocus>Business limit reached</h2>'+
      '<button class="limit-close" type="button" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>'+
      '<p id="business-limit-message"></p><div class="limit-support">'+
      '<a class="support-email" href="mailto:support@mav.am">support@mav.am</a>'+
      '<button type="button" class="support-copy" aria-label="Copy email address" title="Copy email address">'+
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg></button>'+
      '<span role="status"></span></div>'+
      '<div class="limit-actions"><button type="button">Decline invitation</button><a href="mailto:support@mav.am">Contact</a></div>';
    dialog.querySelector('#business-limit-message').textContent=limitMessage(limit);
    dialog.querySelector('.limit-close').onclick=()=>dialog.close();
    dialog.querySelector('.limit-actions button').onclick=()=>{dialog.close();onDecline();};
    let copiedTimer;
    dialog.querySelector('.support-copy').onclick=async ()=>{
      const link=dialog.querySelector('.support-email');
      const status=dialog.querySelector('[role=status]');
      try {
        await navigator.clipboard.writeText(link.textContent);
        if(!dialog.open)return;
        clearTimeout(copiedTimer);
        status.textContent='Copied';
        copiedTimer=setTimeout(()=>{status.textContent='';},2000);
      } catch {
        if(!dialog.open)return;
        clearTimeout(copiedTimer);
        const selection=window.getSelection();
        const range=document.createRange();
        range.selectNodeContents(link);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent='Copy the selected address';
      }
    };
    dialog.addEventListener('close',()=>{
      clearTimeout(copiedTimer);
      dialog.remove();
      window.dispatchEvent(new Event('business-limit-change'));
    },{once:true});
    document.body.append(dialog);
    dialog.showModal();
    window.dispatchEvent(new Event('business-limit-change'));
  }
  function destination(row) {
    const module = ['ads','sales','payments','hr','contracts','risk'].find(key => ['manager','viewer'].includes(row.user.roles[key]));
    return module === 'risk' ? 'member/risk' : module || 'ai/chat';
  }
  return {upgradePending, entries, find, forEmail, status, answer, destination, card, limitMessage, showLimit, labels};
})();

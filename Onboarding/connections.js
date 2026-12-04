const directoryGroups={
    Ads:['Google Ads','Meta Ads','TikTok Ads','GrabAds','Shopee Ads','LINE Ads','Pinterest Ads','Microsoft Advertising','YouTube Ads'],
    'Sales & marketplaces':['Shopify','WooCommerce','Gojek (GoBiz)','Shopee','Lazada','Tokopedia','TikTok Shop','Amazon','eBay','Bukalapak','Blibli','BigCommerce'],
    Payments:['Stripe','Xendit','Midtrans','PayPal','Adyen','DOKU','HitPay','2C2P','Omise','PayMongo','Razorpay','Airwallex'],
    'HR & payroll':['BambooHR','HiBob','Gusto','Deel','Mekari Talenta','Workday','Employment Hero'],
    'Contracts & e-signature':['DocuSign','Dropbox Sign','Adobe Acrobat Sign','Privy'],
    'Point of sale':['Moka','Square','Lightspeed','Pawoon'],
    'Logistics & delivery':['JNE','J&T Express','SiCepat','Ninja Van','DHL','FedEx','Shipper','EasyParcel'],
    Accounting:['Xero','QuickBooks','Mekari Jurnal','Accurate Online','Zoho Books'],
    Banking:['Bank Central Asia','Bank Mandiri','DBS','OCBC'],
    'Marketing & messaging':['Mailchimp','Klaviyo','WhatsApp Business','Brevo','HubSpot','Omnisend','LINE Official Account']
  };
const pilotNames=['Google Ads','Meta Ads'];
const previewNames=['Shopify','Stripe','Xendit','BambooHR','DocuSign','TikTok Ads','GrabAds','WooCommerce','Gojek (GoBiz)','HiBob'];
const issues={
 'expired-token':['Connection expired','The platform no longer accepts the credential. Reconnect to resume updates.','Reconnect'],
 'access-lost':['Access lost','The login no longer has access to the selected ad account. Restore access with the provider, then reconnect.','Reconnect'],
 'sync-failed':['Sync failed','The last run failed. Previously imported figures are still available.','Retry sync'],
 'missing':['Missing credential','The provider did not return a long-lived credential.','Reconnect'],
 'timeout':['Authorization expired','The consent was not exchanged in time. Start a new connection.','Reconnect'],
 'two-step':['Two-step verification required','Enable two-step verification in your Google account. The existing connection can then be used again.','Retry sync'],
 'suspended':['Account not enabled','Resolve the account restriction with the provider before retrying.','Retry sync'],
 'test':['Production access unavailable','This connector only has test access. Production data cannot be fetched.',''],
 'quota':['Daily quota reached','The next scheduled run will retry after the quota resets.',''],
 'rate':['Provider rate limit','The provider requested a pause. The next scheduled run will retry.',''],
 'unavailable':['Provider unavailable','The provider did not respond. The next scheduled run will retry.',''],
 'expiring':['Reconnect in 7 days','Meta access is approaching expiry. Reconnect with Meta to continue scheduled updates.','Reconnect']
};
function connector(){
 const slug=biz()?.slug||'demo';
 const records=state.links[slug]??={};
 return records[state.provider]??={name:state.provider,linked:false,ids:[],last:0,schedule:'Daily',hour:5,runs:[],fault:''};
}
function manager(){return ['Owner','Ads manager'].includes(biz()?.role)}
function canSeeAds(){return manager()||biz()?.role==='Ads viewer'}
function providerAvatar(name){
 if(pilotNames.includes(name))return '<span class="provider-logo glyph"><img width="24" height="24" alt="" src="assets/'+(name==='Google Ads'?'google-ads':'meta-ads')+'.svg"></span>';
 return '<span class="provider-logo glyph">'+esc(name.slice(0,1))+'</span>';
}
function directory(){
 if(!canSeeAds())return denied('You need Ads access to view these connections.');
 const groups=Object.keys(directoryGroups);
 shell('Integrations','Choose a system to bring read-only data into your business.',`<div class="directory-tools"><label class="search-box">${icon('search')}<input id="search" type="search" aria-label="Search systems" placeholder="Search" value="${esc(state.term)}"></label><select id="category" aria-label="Category">${['All categories',...groups].map(g=>`<option ${g===state.filter?'selected':''}>${esc(g)}</option>`).join('')}</select></div>${help('Prototype • Google Ads and Meta Ads preview the pilot flow. No system connects live here.')}<div id="catalog"></div>`);
 drawDirectory();
}
function drawDirectory(){
 const mount=$('#catalog');if(!mount)return;
 mount.innerHTML=Object.entries(directoryGroups).filter(([g])=>state.filter==='All categories'||g===state.filter).map(([g,names])=>{
 const matches=names.filter(n=>n.toLowerCase().includes(state.term.toLowerCase()));
 if(!matches.length)return '';
 return `<section class="catalog-group"><h2>${esc(g)}</h2><div class="integration-grid">${matches.map(n=>{
 const record=state.links[biz()?.slug]?.[n],pilot=pilotNames.includes(n),preview=previewNames.includes(n),review=n==='Meta Ads'&&state.journey==='meta-review';
 const text=record?.linked?'Connected':review?'Awaiting review':pilot?'Pilot preview':preview?'Demo adapter':'Coming soon';
 const available=pilot&&!review;
 return `<article class="integration-card">${providerAvatar(n)}<div class="meta"><h3>${esc(n)}</h3>${tag(text,record?.linked?'green':available?'blue':'')}<div class="card-bottom"><button class="btn small" data-catalog="${esc(n)}">${record?.linked?'Manage':available&&manager()?'Connect':'Details'}</button></div></div></article>`;
 }).join('')}</div></section>`;
 }).join('')||note('No matching systems. '+action('reset-search','Reset filters','quiet'));
}
const readLine='Read access. Changes require your approval in-app.';
function accountsFor(){ return pilotAdAccounts(state.provider,biz()?.name || seedBusiness.name); }
function consent(){
 if(!manager())return denied();
 const google=state.provider==='Google Ads';
 shell('Connect '+state.provider,'Review the permissions for this connection.',`<section class="panel panel-pad connect-detail"><div class="detail-heading">${providerAvatar(state.provider)}<h2>${esc(state.provider)}</h2></div><p>${readLine}</p><p>Read campaign structure, delivery, spend and conversion reports for the ad accounts you select. Figures are stored with this business and visible to members with Ads access. Connecting does not share data with a lender.</p>${note(google?'Google displays full Ads access because it has no read-only scope. Mavam only reads. An unverified-app warning may appear until review is complete.':'Meta requests ads_read. The pilot connection becomes available after Meta App Review and platform enablement.')}<p class="field-help">Disconnecting removes imported figures and the stored credential. Audit history is retained.</p>${group(action('authorize','Continue','brand-primary'),link('integrations','Cancel'))}</section>`);
}
function picker(){
 const rows=accountsFor().map((account,index)=>
   `<label class="account-option"><input type="checkbox" class="ds-check" name="account" value="${index}" ${account.disabled?'disabled':''}><span><strong>${esc(account.name)}</strong><small>${esc([account.id,account.currency,account.zone].join(' · '))}</small>${account.disabled?'<small>Unavailable</small>':''}</span></label>`
 ).join('');
 shell('Choose ad accounts','Select the accounts to connect to '+esc(biz()?.name)+'.',
   `<form class="connect-detail" id="accounts-form"><div class="account-list">${rows}</div>${group('<button class="btn primary" type="submit" disabled>Connect accounts</button>',link('integrations','Cancel'))}</form>`);
 const form=$('#accounts-form'),button=form.querySelector('button[type=submit]');
 form.onchange=()=>{
   const count=form.querySelectorAll('input:checked:enabled').length;
   button.disabled=!count;button.textContent=count===1?'Connect account':'Connect accounts';
 };
}

function problem(){shell('Connection incomplete',esc(state.returnMessage),group(action('connect','Start again','brand-primary'),link('integrations','Back to Integrations')))}
function syncScreen(){
 const record=connector();
 shell('First sync','Reading the first reports from '+esc(state.provider)+'.',`<section class="panel panel-pad connect-detail"><h2>Importing account history</h2><progress aria-label="First sync"></progress>${help('Simulated import. No figures are requested from the provider.')}</section>`);
 const done=()=>{if(page!=='sync')return;Object.assign(record,{linked:true,ids:state.accounts,last:Date.now(),fault:''});state.syncAt=0;record.runs.unshift({at:record.last,trigger:'First sync',count:state.accounts.length});go('system','First sync complete. Your selected accounts are connected in this demo.')};
 timer=setTimeout(done,Math.max(0,state.syncAt+1400-Date.now()));
}
function issueBlock(record){
 const [title,body,cta]=issues[record.fault]||[];
 if(!title)return '';
 return `<section class="surface-note"><h3>${esc(title)}</h3><p>${esc(body)}</p>${cta&&manager()?action(cta==='Reconnect'?'connect':'manual-sync',cta):''}</section>`;
}
function system(){
 if(!canSeeAds())return denied();
 const r=connector(),google=state.provider==='Google Ads';
 if(!r.linked)return shell(state.provider,'Connection details',note('No account connected.'+group(manager()?action('connect','Connect','brand-primary'):'',link('integrations','Integrations'))));
 const rows=r.runs.map(run=>`<tr><td>${new Date(run.at).toLocaleString('en-GB')}</td><td>${esc(run.trigger)}</td><td>${run.count} accounts</td><td>Completed</td></tr>`).join('');
 shell(state.provider, 'Ads platform · Read-only connection',`${issueBlock(r)}<section class="panel panel-pad"><div class="team-head"><div class="detail-heading">${providerAvatar(state.provider)}<h2>Connection details</h2></div>${tag(r.fault?'Needs attention':'Connected',r.fault?'amber':'green')}</div><p>${readLine}</p><p>Permission granted · <code>${google?'https://www.googleapis.com/auth/adwords':'ads_read'}</code></p>${r.ids.map(i=>{const a=accountsFor()[i];return note(esc(a.name)+' · '+a.id+' · '+a.currency+' · '+a.zone)}).join('')}${group(link('ads','View in Ads'),manager()?action('disconnect','Disconnect'):'')}</section><section class="panel panel-pad subsection"><div class="team-head"><h2>Sync and schedule</h2>${manager()?action('manual-sync',icon('refresh')+' Sync now'):''}</div><p>Last successful sync · ${r.last?new Date(r.last).toLocaleString('en-GB'):'None yet'}</p>${manager()?`<form id="schedule-form"><label class="field-label" for="schedule">Schedule</label><select id="schedule">${['Every 6 hours','Every 12 hours','Daily','Weekly (Monday)','Off'].map(x=>`<option ${r.schedule===x?'selected':''}>${x}</option>`).join('')}</select><label class="field-label spaced" for="hour">Start hour · ${accountsFor()[r.ids[0]||0].zone}</label><input id="hour" type="number" min="0" max="23" required value="${r.hour}"><p id="off-note" class="field-help" ${r.schedule==='Off'?'':'hidden'}>Scheduled sync off. Google may revoke access after 90 days of inactivity.</p>${group(submit('Save schedule'))}</form>`:help('Schedule · '+esc(r.schedule))}<h3 class="spaced">Sync log</h3><div class="scroll-table"><table><thead><tr><th>Run time</th><th>Trigger</th><th>Fetched</th><th>Outcome</th></tr></thead><tbody>${rows||'<tr><td colspan="4">No recorded runs yet</td></tr>'}</tbody></table></div>${help('Demo log • 90-day retention in the pilot.')}</section>`);
}
function ads(){
 if(!canSeeAds())return denied('Your account has no Ads permission in this business.');
 const records=Object.values(state.links[biz().slug]||{}).filter(r=>r.linked);
 shell('Ads','Account coverage and imported data for this business.',records.length?records.map(r=>`<section class="panel panel-pad subsection"><h2>${esc(r.name)}</h2><p>Reported by ${esc(r.name)} · synced ${new Date(r.last).toLocaleString('en-GB')}</p>${r.fault?note('<strong>'+esc(issues[r.fault][0])+'</strong><p>'+esc(issues[r.fault][1])+'</p>'):tag('Connected','green')}<div class="form-actions"><button class="btn" data-catalog="${esc(r.name)}">View connection</button></div></section>`).join(''):note('No Ads data source is connected.'+group(link('integrations','View connections'))));
}
function runManual(){
 const r=connector();
 if(!manager()||!r.linked)return;
 if(r.manualAt&&Date.now()<r.manualAt+900000){go('system','Next manual sync available at '+new Date(r.manualAt+900000).toLocaleTimeString('en-GB')+'.');return}
 if(r.fault&&issues[r.fault]?.[2]!=='Retry sync'){go('system','Resolve the connection issue before starting another sync.');return}
 r.manualAt=r.last=Date.now();r.fault='';r.runs.unshift({at:r.last,trigger:'Manual · demo-user-01',count:r.ids.length});go('system','Demo sync complete.');
}

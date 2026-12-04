const journeys=[
 ['invite','Invited person · New user','Sign in → verify email → confirm name → join workspace → Ads','A pending invitation is ready for the prefilled email. Sign in to join as an Ads viewer.'],
 ['invite-existing','Invited person · Existing businesses','Sign in → verify email → your businesses → Ads','Review the invitation alongside your existing businesses. Join to open Ads, or decline to stay in your directory.'],
 ['new','Without an invitation · Email','Sign in → invitation required','Enter an email without workspace access to see how to request an invitation.'],
 ['new-google','Without an invitation · Google','Sign in → Google sign-in → invitation required','Return from Google with an account outside the pilot to see how to request access.'],
 ['new-business','New business','Sign in → verify email → create business → open organization → prepare workspace → Getting started → Complete checklist → Overview','Create a business as its Owner, complete the setup checklist, and open Overview.'],
 ['one','Returning to one business','Sign in → verify → choose a business → Overview','Open the configured business in Overview.'],
 ['many','Switching between businesses','Sign in → choose a business → Getting started → sidebar business switcher → second business','Each business has its own connections. Reopen the chooser to see the last-used business first.'],
 ['limit','At the membership limit','Sign in → email code → choose business → Join message → Decline','Join shows the business limit. Declining removes the invitation from the business list.'],
 ['google','Google sign-in for an eligible pilot user','Sign in with Google → demo return → create business → prepare workspace → Getting started → connect Google or Meta Ads','The pilot allow-list is a proposed eligibility rule. This scenario uses an eligible account.'],
 ['lender','A lender credit officer','Email sign-in → verify → choose an institution → portfolio','The lender uses a separate realm. No Google action is offered.']
];
const visibleJourneys=journeys.filter(([id])=>isJourneyVisible(id));
const scenarioGroups=[
 ['Journeys',visibleJourneys.map(([id,label])=>[id,label])],
 ['Workspace preparation',[['prep-tracker','Preparing your workspace'],['prep-list','Preparing your workspace · list view'],['prep-refresh','Progress update interrupted'],['prep-stopped','Preparation stopped'],['prep-unbound','Organization missing'],['prep-refused','Sign-in refused'],['prep-offline','First read unavailable'],['prep-unreadable','Unknown read error'],['prep-load','Page load failed'],['prep-skipped','Step not needed'],['prep-unknown','Unknown step']]],
 ['Sign-in and membership',[['email-create','Eligible email user · create a business'],['getting-started','Settings · Getting started'],['human','Human check'],['expired','Expired code'],['send-limit','Send limit'],['long','Long business list'],['deep','Business deep link'],['lender-one','One lender institution'],['lender-denied','No lender permission'],['lender-unavailable','Portfolio unavailable'],['no-access','No Ads permission']]],
 ['Connecting systems',[['directory','Connect an advertising platform']]]
];
const decisions=[
 ['Sign-in wording','Use “Welcome back” and “Send code”. The email demo shows Invitation required when the submitted address has no invitation or membership. No public email sign-up is offered.'],
 ['Uninvited Google account','Propose an invitation-only screen for unapproved accounts. Let eligible pilot users with no memberships proceed to business creation. Product approval is required.'],
 ['Invitation delivery','Preview the invitation from the receipt or Team, then use the standard sign-in screen. Email delivery is simulated.'],
 ['Chooser rule','Merchants choose after each fresh sign-in. Membership-checked deep links open the requested business. Lenders with one institution continue directly; several memberships require a choice.'],
 ['Terms and privacy','Reserve the first verified entry before business access for approved legal text if required. The owner and legal team must supply the terms, version and recording rules. This demo records no legal acceptance.'],
 ['Name step','Ask once after a new invitee verifies their address. Keep only first and last name. The identity service owns the production profile.'],
 ['Long membership list','Use the same scrollable list for the entry chooser and sidebar switcher, with the last used first and a focused current choice. Keep creation outside the scrolling list.'],
 ['Connection entry points','Integrations and Ads lead to the same connection details. Ads manager permission controls writes and Ads viewer permission controls visibility.'],
 ['Directory tracks','Show the existing 72 systems. Google Ads and Meta Ads have pilot previews; ten further adapters are demo-only. The remaining sixty have Coming soon details.'],
 ['Upcoming systems','Show availability information. No unsupported notification, queued request or delivery promise.'],
 ['Account selection','Choose one or more available ad accounts before the first sync.'],
 ['Consent before hand-off','Explain read scope, storage in this business, member access, lender sharing and deletion. Keep the consent sentence verbatim. Scope and retention copy require legal review.'],
 ['Meta before review','Use Awaiting review until App Review and platform enablement. The Meta journey explicitly simulates an enabled platform.'],
 ['Provider return','Return from the simulated authorization to confirm the account.'],
 ['Disconnect','Remove the credential and imported figures for that business. Retain audit history. A shared Google login retains its grant until the last business disconnects.'],
 ['Ads failures','Use the same reason on Ads and the connector. Expiry requires a vendor round-trip, lost access requires restoring provider permissions, and a transient sync failure allows retry.'],
 ['Sync controls','Managers can sync and change schedule; viewers can inspect status and runs. Manual sync has a 15-minute minimum. Off shows the Google 90-day inactivity warning.'],
 ['Meta expiry','Offer Reconnect seven days before expiry. Reauthorization uses the same provider hand-off and picker.'],
 ['Connector context','Show platform, category, granted permission, selected accounts, source, last successful sync and a direct link to the Ads module.']
];
const spec=[
 ['Start a scenario','Demo scenarios / guide','Reviewer','Journey or state','Loads isolated fixtures','Opening a scenario resets its demo session.'],
 ['Email sign-in','Send code','Merchant or lender','Work email','Human check if configured, otherwise code','Enter a valid email address. In the uninvited email journey, an address without access goes directly to Invitation required.'],
 ['Human check','Send code after checking','Any email user','Simulated confirmation','Allows code request','Unchecked confirmation blocks the request.'],
 ['Verify, resend or change address','Continue / Resend / Change','Code recipient','6 digits; 10 minutes; 5 attempts','Verify identity or issue a replacement after 30 seconds','Wrong digits, expiry or 5 sends. Only the newest code works.'],
 ['Google sign-in','Sign in with Google','Merchant','Provider return and pilot eligibility','Chooser, creation or invitation-required screen','Cancel returns to email. No provider credentials collected.'],
 ['Complete a profile','Continue after verification','New invitee','First and last name','Review the pending invitation','Both names required.'],
 ['Invite team members','Invite member on Team or Invite on Getting started','Authorized team administrator','One or more emails, Viewer / Manager / Set up, per-module grants','Send all valid invitations together. Pending members appear on Team. The checklist marks the invite step complete.','Invalid or repeated emails and existing members are identified before submission.'],
 ['Set module roles','Set up in an invitation row','Inviter','Manager, Viewer or no access per module','The row retains its grants when collapsed or another person is added.','Remove an unsent row or cancel the dialog to discard the draft.'],
 ['Preview invitation delivery','Preview as recipient in the invitation journey','Demo reviewer','Invited email and module permissions','Preview the email, verify the address and join the business.','An expired invitation or a different email prevents acceptance.'],
 ['Review an invitation','Open invitation / Invitations','Matching signed-in recipient','Invitation, role, 14-day expiry','Join, decline after confirmation, or leave pending','Wrong address, expired invitation or membership limit prevents acceptance.'],
 ['Select or switch business','Chooser / sidebar','Verified member','Membership slug','Opens the selected business; records last used','Unavailable membership shows generic no-access copy.'],
 ['Open a deep link','Open a business URL','Member','Permanent slug','Opens Overview for a configured business or Getting started for an empty business','Unknown slug and nonmember share the same message.'],
 ['Create a business','Create a business','Eligible verified pilot user below limit','Name 1–64; web address 3–40','Creates the Owner membership and starts workspace preparation','Missing, malformed, reserved and taken addresses refused; limit prevents creation.'],
 ['Track workspace preparation','Create a business or open its page while preparation is pending','Business member','Business, start time and requested destination','Six simulated steps finish in about one minute. Reloading resumes the same job. First entry opens Getting started. A deep link opens the requested page.','A refresh failure retains the last status. Initial read or load failure offers recovery. A stopped job offers Check again.'],
 ['Recover workspace preparation','Try again, Check again, Reload, choose another business or sign out','Business member','Last known progress and error','Retry refreshes the same job. Changing business or ending the session exits the tracker.','Missing business, refused sign-in and unavailable service have distinct messages.'],
 ['Explore sample data','Explore demo data on Getting started','Business member','Active business','Opens the sample overview. Settings returns to the business checklist.','Sample mode keeps the business setup progress intact.'],
 ['Choose institution','Lender sign-in','Credit officer','Institution memberships','One membership → portfolio; several → chooser','Portfolio can be empty. This is a sample lender realm.'],
 ['Complete the Getting started checklist','After business creation or Settings → Getting started','Business member; actions follow role permissions','Active business, ad connections and team invitations','Open a provider connection or the invite dialog and see progress per business','Unavailable actions show the required permission. Cancelling leaves progress unchanged.'],
 ['End session','Sign out → confirm','Signed-in person','Confirmation','Ends the current demo session','Cancel keeps the current screen.'],
 ['Browse directory','Integrations, search, category','Owner / Ads manager or viewer','Search text and category','Filter the 72 systems and inspect availability','Empty result offers Reset filters.'],
 ['Authorize connector','Connect → continue','Ads manager','Provider and current business','Review permissions, then confirm the business ad account.','Pending Meta review, unsupported provider or missing permission prevents connecting.'],
 ['Select accounts and import','Connect accounts','Ads manager','Selected ad accounts','First sync → connection details, provenance and Ads','Cancel returns to Integrations.'],
 ['Read status and log','Manage / View in Ads','Ads viewer or manager','Business and connector','See scopes, modules, accounts, last sync and runs','Connection issues also appear on Ads.'],
 ['Sync or retry','Sync now / Retry sync','Ads manager','Connected platform','Records the demo run and its trigger','Cooldown shows next allowed time. Expired credential needs reconnect.'],
 ['Configure schedule','Save schedule','Ads manager','Frequency, start hour 0–23','Save using earliest-selected account time zone','Off warns about 90 days of inactivity.'],
 ['Reconnect','Reconnect on connector','Ads manager','New vendor authorization and selected accounts','First sync clears the issue','Cancellation leaves the existing connection unchanged.'],
 ['Disconnect','Disconnect → confirm','Ads manager','Business, connector, confirmation','Clears imported figures and credential; keeps history','Shared Google grant may remain. Cancel keeps the connection.']
];
function guidePage(){
 const questions=[1,2,3,4,9,10,14];
 const decisionRef=i=>i<questions.length?'Onboarding '+questions[i]:'Connecting systems '+(i-questions.length+1);
 const flowSteps=path=>path.split(' → ').map((step,index)=>(index?'<span aria-hidden="true"> → </span>':'')+esc(step)).join('');
 const issueLinks=Object.entries(issues).map(([id,[label]])=>link('demo/issue-'+id,label)).join('');
 const rows=spec.map(c=>'<tr>'+c.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('');
 app.innerHTML=`<div class="guide"><header><img class="guide-mark" src="${asset}mavam.svg" alt="Mavam"><a class="text-button" href="demo.html">Open scenario walkthrough →</a></header><h1>Onboarding</h1><p class="intro">Choose a journey to walk through sign-in, business access and read-only connections.</p><h2>First business setup</h2><a class="org-row" href="../Login%20scenario/index.html?journey=first-business"><span class="grow"><strong>Start with email sign-in</strong><small>Email code → create business → Preparing your workspace → Getting started → connect Google Ads and Meta Ads → invite your team</small></span>${icon('chevron')}</a><h2>Journeys</h2><div class="journey-list">${visibleJourneys.map(([id,title,path,end])=>`<a href="#demo/${id}" class="org-row"><span class="grow"><strong>${esc(title)}</strong><small>${flowSteps(path)}</small><small>${esc(end)}</small></span>${icon('chevron')}</a>`).join('')}</div><h2>Connecting systems</h2><div class="form-actions">${link('demo/directory','Connect an advertising platform →')}</div><details><summary>Additional states</summary><div class="guide-links">${scenarioGroups.slice(1).flatMap(([,items])=>items).map(([id,t])=>link('demo/'+id,t)).join('')}${issueLinks}</div></details><details><summary>Design decisions</summary><p class="field-help">Use business for a merchant membership and institution for a lender membership. Workspace names its technical environment. Pilot eligibility, legal text and retention require owner approval.</p><dl>${decisions.map(([k,v],i)=>`<dt>${decisionRef(i)} · ${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></details><details><summary>Function specification</summary><div class="scroll-table"><table><thead><tr>${['Function','Trigger','Who','Inputs','Result','Errors and copy'].map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows}</tbody></table></div></details></div>`;
}

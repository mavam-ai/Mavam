// The edition order preserves the original gallery deep links.
const illustratedStateAppearance = ['Appearance','Use the 3D illustration with a muted periwinkle base and a pale ice-blue frosted face. Set the title in Heading 2 with foreground colour and leave 4 px before the supporting text.'];
const stateExamples = {
  'empty-state': {
    title:'Empty state',
    editions:[
      ['Audit log','Filtered campaigns','Transactions','Recycle bin','No advertising platform','Missing order'],
      ['Watchlist','Saved views','Filtered merchants'],
      ['Page not found']
    ],
    spec:[
      illustratedStateAppearance,
      ['Placement','Keep the toolbar and column headings when a list is empty. Use one message spanning the table. Its background stays constant on hover. A missing page can use a centered card.'],
      ['Action','Offer Reset filters when a search or filter returns no matches. An empty history explains when entries will appear. A missing page links to a valid destination.']
    ]
  },
  'loading-state': {
    title:'Loading state',
    editions:[['Module overview','Team','Sign-in check','Workspace check'],['Sign-in check','Portfolio'],['Organization chooser','Signing out','Demo settings']],
    spec:[
      ['Module content','Reserve the loaded layout with a title, metric tiles and table placeholder. The Team example needs only a heading and list.'],
      ['Entry checks','Use one short status line for a session, directory or workspace check. Expose one accessible status message. Hide placeholder shapes from assistive technology.'],
      ['Motion','Pulse placeholders while waiting. Use a static placeholder when reduced motion is enabled.']
    ]
  },
  'error-state': {
    title:'Error state',
    editions:[['Ads data','Refresh failed','Team','Workspace check','Sign-in failed'],['Sign-in failed']],
    spec:[
      illustratedStateAppearance,
      ['Read failure','Replace only the affected region. Name the data that could not load and offer Try again when the request can be repeated.'],
      ['Refresh failure','Keep the last successful rows visible. Place the refresh message and its action directly above them.'],
      ['Session failure','Offer a route back to sign-in when the session cannot be restored.']
    ]
  },
  'no-access-state': {
    title:'No-access state',
    editions:[['Locked module','Organization access'],['Lender access','Merchant access']],
    spec:[
      illustratedStateAppearance,
      ['Module permission','Name the locked module and the person who can grant access. Keep the module navigation available.'],
      ['Scope','A refusal replaces the protected content. For a merchant outside a lender’s portfolio, omit merchant details and offer a route back to the portfolio.']
    ]
  },
  'reconnect-state': {
    title:'Reconnect state',
    editions:[['Ads','Sales','Payments','HR','Contracts']],
    spec:[
      illustratedStateAppearance,
      ['Trigger','Show the card after the last provider for the module is disconnected. One active provider is sufficient to display module content.'],
      ['Recovery','Name the supported providers and open the connection flow. Contracts and Documents share the DocuSign connection.']
    ]
  }
};

const stateProviders={
  Ads:'Google Ads, Meta Ads, TikTok Ads or GrabAds', Sales:'Shopify, WooCommerce or Gojek (GoBiz)',
  Payments:'Stripe or Xendit', HR:'BambooHR or HiBob', Contracts:'DocuSign'
};
const recoveryArt={'error-state':'error','no-access-state':'lock','reconnect-state':'plug'};

function pageSkeleton(team, message) {
  const title = '<span class="skeleton-title"></span>';
  const heading = team ? title : '<div class="skeleton-heading">'+title+'<span class="skeleton-subtitle"></span></div>';
  const tiles = team ? '' : '<div class="skeleton-tiles">'+'<span></span>'.repeat(4)+'</div>';
  return '<div class="page-skeleton"><span class="sr-only" role="status">'+html(message)+'</span>'+
    '<div class="skeleton-blocks" aria-busy="true" aria-hidden="true">'+heading+tiles+'<span class="skeleton-panel"></span></div></div>';
}

function showSkeletonPage() {
  const variants = ['Module page','Team page','Phone · 390 px'];
  controlPage('Skeleton','<div class="kit-options">'+choice('Example',variants)+'</div><div class="skeleton-preview"></div>',[
    ['Module page','A title and supporting line precede four metric tiles and a full-width chart placeholder.'],
    ['Team page','A single title and a full-width panel stand in for the team list.'],
    ['Responsive layout','Tiles stack below 640 px, form two columns from 640 px and four from 1024 px of available width.'],
    ['Motion and accessibility','Blocks pulse together. With reduced motion they stay still. A screen reader hears one loading message.']
  ]);
  const picker = main.querySelector('select'), preview = main.querySelector('.skeleton-preview');
  function draw() {
    const team = picker.value === 'Team page';
    preview.classList.toggle('skeleton-phone',picker.value === 'Phone · 390 px');
    preview.innerHTML = pageSkeleton(team,team ? 'Loading team membership from the AI4MSME directory.' : 'Loading advertising data from the AI4MSME GraphQL API.');
  }
  picker.onchange = draw;
  draw();
}

function statePanel(icon,heading,message,control=''){
  return '<div class="state-content">'+(icon?'<span class="state-art" data-art="'+icon+'" aria-hidden="true"></span>':'')+
    '<div class="state-copy"><h2 class="card-title type-heading-2">'+heading+'</h2><p class="card-description type-small paragraph-small">'+message+'</p></div>'+control+'</div>';
}

function renderStatePage(){
  const [route,version]=location.hash.slice(1).split('/');
  const {title,editions,spec}=stateExamples[route];
  const index=Math.max(0,Math.min(editions.length-1,(Number(version)||1)-1));
  const options=editions[index]||editions[0];
  const labels=['Merchant portal','Lender console','Sign-in'];
  const nav=editions.length>1?'<nav class="card-versions" aria-label="Editions">'+editions.map((_,i)=>
    '<a href="#'+route+(i?'/'+(i+1):'')+'"'+(i===index?' aria-current="page"':'')+'>'+labels[i]+'</a>').join('')+'</nav>':'';
  const guidance=route==='loading-state'?spec:[...spec,['Primary action','When content cannot be displayed, use Button / Primary for the main action that helps the user continue.']];
  controlPage(title,(options.length>1?choice('Example',options):'')+'<div class="state-stage"></div>',guidance);
  const stage=main.querySelector('.state-stage'),picker=main.querySelector('.control-preview select');
  main.classList.add('states-doc');
  main.querySelector('.control-preview').insertAdjacentHTML('beforebegin',nav);
  main.insertAdjacentHTML('beforeend','<p><a href="assets/component-stories.html#c-'+route+(index?'--'+(index+1):'')+'">Original Storybook examples</a></p>');
  if(index===1){
    const mode=document.documentElement.dataset.palette==='dark'?1:0;
    for(const [token,colors] of Object.entries(lenderAccent))stage.style.setProperty(token,colors[mode]);
  }
  function action(text,href,variant='Primary'){
    const attrs='class="nova-demo" data-variant="'+variant+'" data-size="32"';
    return href?'<a '+attrs+' href="'+href+'">'+text+'</a>':'<button type="button" '+attrs+' data-recover>'+text+'</button>';
  }
  function card(heading,message,control=''){
    return '<article class="library-card centered state-card">'+statePanel(recoveryArt[route],heading,message,control)+'</article>';
  }
  function table(heading,body){
    return '<article class="library-card state-table"><h3 class="card-title type-heading-3">'+heading+'</h3><table class="ds-table"><thead><tr><th>Campaign</th><th>Status</th></tr></thead><tbody>'+body+'</tbody></table></article>';
  }
  const campaigns=()=>table('Campaigns',campaignTableData.slice(0,3).map(([,name,,status])=>'<tr><td>'+html(name)+'</td><td>'+html(status)+'</td></tr>').join(''));
  function loading(message,skeleton){
    if(!skeleton)return '<p class="state-line" role="status">'+message+'</p>';
    return pageSkeleton(skeleton==='Team',message);
  }
  function draw(){
    const example=picker?.value||options[0];
    let content;
    if(route==='empty-state'){
      const examples={
        'Audit log':['folder','Audit log','Changes to team roles and settings will appear here.'],
        'Filtered campaigns':['search','No matching campaigns','Try a different search or reset your filters.',action('Reset filters')],
        'Transactions':['receipt','No transactions yet','Transactions will appear here when a payment is recorded.'],
        'Recycle bin':['folder','Recycle bin','Deleted documents will appear here.'],
        'No advertising platform':['connection','No advertising platform connected','Connect an advertising account to see campaigns.',action('View connections','../index.html#/integrations')],
        'Missing order':['receipt','Order not found','This order is unavailable at this address.',action('Back to overview','../index.html#/overview')],
        'Watchlist':['search','Watchlist','No merchants are currently flagged.'],
        'Saved views':['folder','Saved views','Save a set of Explore filters to find it here again.'],
        'Filtered merchants':['search','No matching merchants','Reset the current filters to see your portfolio.',action('Reset filters')],
        'Page not found':['search','Page not found','Check the address or return to sign-in.',action('Go to sign-in',entrySource)]
      };
      const panel=statePanel(...examples[example]);
      if(example==='Filtered campaigns')content=table('Campaigns','<tr><td colspan="2" class="state-empty-row">'+panel+'</td></tr>');
      else if(example==='Transactions')content='<article class="library-card state-table"><h3 class="card-title type-heading-3">Transactions</h3><table class="ds-table"><thead><tr><th>Date</th><th>Amount</th></tr></thead><tbody><tr><td colspan="2" class="state-empty-row">'+panel+'</td></tr></tbody></table></article>';
      else content='<article class="library-card centered state-card">'+panel+'</article>';
    }else if(route==='loading-state'){
      const waits={'Sign-in check':'Checking your sign-in…','Workspace check':'Checking your workspace…',Portfolio:'Loading your portfolio…','Organization chooser':'Loading your organizations…','Signing out':'Signing out…','Demo settings':'Loading settings…'};
      content=loading(waits[example]||'Loading '+(example==='Team'?'team members':'Ads overview')+'…',waits[example]?null:example);
    }else if(route==='error-state'){
      if(example==='Refresh failed')content='<article class="library-card state-notice">'+statePanel('refresh','Refresh failed','Showing the last loaded campaigns.',action('Try again',null,'Secondary'))+'</article>'+campaigns();
      else if(example==='Sign-in failed')content=card('Sign-in failed','Your session could not be verified. Sign in again to continue.',action('Go to sign-in',entrySource));
      else if(example==='Team')content=card('Team members could not be loaded','Member details are temporarily unavailable.');
      else content=card(example==='Ads data'?'Campaigns could not be loaded':'Workspace check failed','The service did not respond. Try the request again.',action('Try again'));
    }else if(route==='no-access-state'){
      const cases={'Locked module':['Ads is locked','Ask your workspace owner to grant you access to Ads.'], 'Organization access':['Organization access required','Choose a business you have access to.',action('Choose a business','#organization-chooser')], 'Lender access':['Lender access required','Ask your institution administrator for access, or sign in with another account.',action('Go to sign-in',entrySource)], 'Merchant access':['Merchant outside your portfolio','Your institution does not have access to this merchant.',action('Back to portfolio','#page-shell/2')]};
      content=card(...cases[example]);
    }else content=card(example+' is disconnected','Reconnect '+stateProviders[example]+' to view '+example+' data.',action('Reconnect in Integrations','../index.html#/integrations'));
    stage.innerHTML=content;
    const recover=stage.querySelector('[data-recover]');
    if(recover)recover.onclick=()=>{
      if(route==='empty-state'){
        stage.innerHTML=example==='Filtered campaigns'?campaigns():'<article class="library-card"><h3 class="card-title">Portfolio</h3><p>Filters cleared.</p>'+action('View portfolio','#page-shell/2','Secondary')+'</article>';
      }else{
        stage.innerHTML=loading('Retrying…');
        const pending=stage.firstElementChild;
        setTimeout(()=>{if(pending.isConnected)finish()},550);
        return;
      }
      finish(false);
    };
    function finish(retried=true){
      if(retried)stage.innerHTML=example==='Workspace check'?'<p role="status">Workspace is ready.</p>':campaigns();
      stage.insertAdjacentHTML('beforeend',action('Replay example',null,'Secondary'));
      const replay=stage.querySelector('[data-recover]');replay.focus({preventScroll:true});
      replay.onclick=()=>{draw();stage.querySelector('[data-recover]')?.focus({preventScroll:true})};
    }
  }
  if(picker)picker.onchange=draw;
  draw();
}

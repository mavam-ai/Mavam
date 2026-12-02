function showAlertBannerPage() {
  const editions = ['Merchant portal', 'Lender console', 'Sign-in pages'];
  const index = ({2: 1, 3: 2})[location.hash.split('/')[1]] || 0;
  const portal = '../index.html#/';
  const tabs = editions.map((label, i) =>
    '<a href="#alert-banner' + (i ? '/' + (i + 1) : '') + '"' +
    (i === index ? ' aria-current="page"' : '') + '>' + label + '</a>').join('');
  const section = (title, body) => '<section><h2>' + title + '</h2>' + body + '</section>';
  const actionStyle = 'class="nova-demo" data-variant="Link" data-size="28"';
  const link = (href, label) => '<a ' + actionStyle + ' href="' + href + '">' + label + '</a>';
  function banner({tone='neutral', icon=true, title='', text='', action=''}) {
    const symbol = icon ? '<span class="alert-icon" aria-hidden="true"></span>' : '';
    return '<div class="ds-alert" data-tone="' + tone + '"><div class="alert-copy">' + symbol +
      '<div class="alert-text">' + (title ? '<strong>' + html(title) + '</strong>' : '') +
      '<p>' + html(text) + '</p></div></div>' + action + '</div>';
  }

  const states = ['Owner can restore','Restoring','Restored','Restore failed','Non-owner','No deletion date','Deletion in progress'];
  const variants = ['With action','Default','With icon','Destructive'];
  function inventory(variant) {
    return banner({tone: variant === 'Destructive' ? 'error' : variant === 'With action' ? 'warning' : 'neutral',
      icon: variant !== 'Default', title:'Restock Glow Serum 30ml before ads scale-up',
      text:'Projected stock-out in 9 days at current CAC-driven velocity — 54 units on hand, selling 42/week.',
      action:variant === 'With action' ? link(portal+'sales/products','View inventory') : ''});
  }
  function organization(state) {
    const readOnly = "Until then it's read-only: nothing in it can be changed.";
    let text = 'Batik Nusantara will be deleted after Oct 28, 2026. ' + readOnly;
    if (state === 'Restored') return banner({tone:'success',text:'Restored. Updating your sign-in…'});
    if (state === 'Deletion in progress') return banner({tone:'error',text:'Batik Nusantara is being deleted. Nothing in it can be changed, and it can no longer be restored.'});
    if (state === 'No deletion date') text = 'Batik Nusantara is scheduled for deletion. ' + readOnly;
    if (state === 'Non-owner' || state === 'No deletion date') return banner({tone:'warning',text:text+' Only the Owner can restore it.'});
    const failed = state === 'Restore failed', busy = state === 'Restoring';
    return banner({tone:failed?'error':'warning',text,
      title:failed?'Something went wrong before the request was sent. Nothing was changed.':'',
      action:'<button type="button" data-restore '+actionStyle+''+(busy?' disabled':'')+'>'+(busy?'Restoring…':'Restore organization')+'</button>'});
  }

  let content;
  if (index === 0) {
    content = section('Overview', banner({tone:'warning',text:'8 connected · 2 need attention — Meta Ads access token expires, Shopify webhook lag',action:link(portal+'integrations','Fix the problem')})) +
      section('Neutral',banner({tone:'neutral',title:'Reading the counts',text:'Zero means the platform measured the item and credited no purchase. A dash means no measurement was reported.'})) +
      section('Inventory',choice('Variant',variants)+'<div data-inventory>'+inventory('With action')+'</div>') +
      section('Organization deletion',choice('State',states)+'<div data-organization aria-live="polite" aria-atomic="true">'+organization(states[0])+'</div>') +
      section('Sample data',banner({tone:'info',title:'Sample data',text:"Parts of this page come from the portal’s sample scenario, not from your organization’s own systems.",action:link('https://merchant-static.mav.am/org/rinas-glow','Open the sample workspace')}));
  } else if (index === 1) {
    content = section('Portfolio',banner({tone:'warning',title:'Needs attention — weakest 3 of 5 in the red band',text:'Distro Keren · 2.7, Toko Mainan Ceria · 2.9, Galaxy Net Café · 3.1',action:link('assets/component-stories.html#c-alert-banner--2','View portfolio example')}));
  } else {
    content = section('Verification code',banner({tone:'info',text:'Demo: no email was sent. Any 6-digit code continues.'})) +
      section('Google sign-in',banner({tone:'error',text:'Google sign-in was cancelled. Try again, or sign in with your email.'}));
  }
  toc.replaceChildren();
  main.classList.add('control-page');
  main.innerHTML = '<h1>Alert and banner</h1><nav class="card-versions people-editions" aria-label="Alert examples">'+tabs+'</nav>'+content+
    section('Specification',specFields([
      ['Placement','Place a page-wide warning above the content it affects. Keep form feedback beside the sign-in step that caused it.'],
      ['Overview warning','Minimum height 44 px. Use an 8 px radius, 8 px vertical and 12 px horizontal padding, a 16 px warning icon and a 12 px gap.'],
      ['Status icon','Center the 16 px icon on the first 20 px line of the title or message. Keep this alignment when text wraps or an action moves below it.'],
      ['Neutral','Use for context such as how to read table values. Set the background to --secondary, the information icon to --muted-foreground and the text to --foreground.'],
      ['Content','Onest Regular 14/20 for the message. Use Medium for an optional title and the action. Allow the message to wrap.'],
      ['Color','Use --destructive for the title and message on a destructive background. The Overview warning uses a 10% amber fill and orange text adapted to the theme.'],
      ['Action','Use Button / Link for every action. Keep the background transparent in all states. Hover changes the text from --primary to --primary-strong. Use a link for navigation and a button for an in-place operation. On narrow screens the action moves below the message and aligns with its text.'],
      ['Feedback','Keep the banner in place while the issue applies. Announce restore progress and completion. Disable the restore action while the request is pending.']
    ]));
  if (index !== 0) return;
  const variant = main.querySelector('[aria-label="Variant"]');
  variant.addEventListener('change',()=>{main.querySelector('[data-inventory]').innerHTML=inventory(variant.value)});
  const state = main.querySelector('[aria-label="State"]');
  const preview = main.querySelector('[data-organization]');
  let restoreTimer;
  state.addEventListener('change',()=>{
    clearTimeout(restoreTimer);
    preview.innerHTML=organization(state.value);
  });
  function setState(value) {
    state.value=value;
    state.dispatchEvent(new Event('change',{bubbles:true}));
  }
  preview.addEventListener('click',event=>{
    if (!event.target.closest('[data-restore]')) return;
    setState('Restoring');
    restoreTimer=setTimeout(()=>{if(preview.isConnected)setState('Restored')},800);
  });
}

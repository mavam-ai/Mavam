// The preview loads the implemented portal so its menu and navigation stay in sync.
function showPageShell() {
  toc.replaceChildren();
  const portal = "../index.html";
  const lender=location.hash==='#page-shell/2';
  const sections = [
    ['Layout', [
      ['Expanded sidebar', '262 px wide. Put the organization at the top, scroll the module list independently, and keep the account and utility controls at the bottom.'],
      ['Compact rail', '64 px wide. Keep a short label below each module icon. Use the toggle at the top to expand or collapse the rail.'],
      ['Narrow viewport', 'At 700 px and below, expanding the menu overlays the workspace and makes it inert. Click the backdrop or press Escape to close and return focus to the toggle.'],
      ['Phone', 'At 390 px the Campaigns header is 44 px high. The menu opens a 262 px drawer over the page.']
    ]],
    ['Module navigation', [
      ['Expanded group', 'Select the module name to visit its landing page. Use the separate chevron to show or hide its child links without navigating.'],
      ['Compact group', 'Hover over a module to open its flyout. Move into the flyout to choose a child page. Clicking the module itself opens its landing page.'],
      ['Hover', 'In the compact rail, expanded sidebar and section flyouts, hovering an inactive item uses --accent, the page background. The active item keeps its background, typography and icon color on hover.'],
      ['Current page', 'The active destination has a tinted background and contrasting text. Opening another group to inspect its links does not change the current page.'],
      ['Flyout placement', 'The flyout opens beside its trigger with a 4 px gap and stays inside the viewport. Moving the pointer away closes a hover-opened flyout after 180 ms.']
    ]],
    ['Account and utilities', [
      ['Surfaces', 'The organization avatar uses --secondary. The sidebar toggle, account switcher, theme and notifications use --secondary on hover, matching the Ghost icon button.'],
      ['Acting as', 'Open the account switcher to see the available identities. The current identity is checked and receives focus. Selecting another updates the displayed name and initials. Disabled identities cannot be selected.'],
      ['Notifications', 'The bell opens recent notifications. Select an item to mark it as read, or use Mark all read. The unread count updates immediately.'],
      ['Theme', 'Choose Light, Dark or System. The checked option reflects the current preference. The portal remembers the theme and read notifications when browser storage is available.']
    ]],
    ['Keyboard', [
      ['Open', 'On a compact module, press Right or Down to open its flyout. On the account switcher, press Up or Down to open the list.'],
      ['Move', 'Inside a flyout or the account list, use Up and Down to move between available items. Home and End move to the first and last items.'],
      ['Dismiss', 'Escape closes the open popup and returns focus to its trigger. Left also closes a module flyout. Clicking outside dismisses the popup.']
    ]]
  ];
  const lenderStates=[
    ['Sidebar open','Portfolio is the active row in the 262 px sidebar. Early warning and Watchlist carry count pills.'],
    ['Collapsed rail','The 64 px rail stacks each section icon over a short label. Hover or focus a group to open its pages. Their count pills appear in the flyout.'],
    ['Every group open','Reports and Indicators are expanded. Use their chevrons to fold or reopen them. At-risk spotlight carries a count pill.'],
    ['Relationship manager','Acting as Andi Prasetyo. The same menu rows are available to both people. Early warning shows 11 findings for Andi and 20 for Sari Wibowo.'],
    ['Phone','At 390 px the menu button above the page content opens a 262 px drawer with every group expanded. Close at the bottom dismisses it.']
  ];
  const merchantStates=[
    ['Sidebar open','Campaigns is active in the open Ads group. The 262 px sidebar shows full page names.'],
    ['Collapsed rail','Each module has an icon and a short label in the 64 px rail. Hover over Ads to see its pages.'],
    ['Every group open','Each group shows its pages. Use a chevron to collapse just that group.'],
    ['Phone','At 390 px the Campaigns toolbar shows the menu toggle. Open it to display the 262 px drawer.']
  ];
  const states=lender?lenderStates:merchantStates;
  const lenderSections=[
    ['Layout',[
      ['Desktop','The 262 px sidebar folds to a 64 px rail. Page content starts at the top of the main column. The sidebar footer contains the account switcher and theme button.'],
      ['Phone','At 700 px and below, the sidebar becomes a drawer. Its 262 px width is capped at 85% of the viewport on very narrow screens.']
    ]],
    ['Navigation and identity',[
      ['Surfaces','The bank mark uses --secondary behind the lender-colored bars. The sidebar toggle, account switcher and theme button use --secondary on hover.'],
      ['Groups','Portfolio opens first. Reports and Indicators start folded. The group containing the current page opens automatically.'],
      ['Menu rows','A full row is 36 px high and a rail item is 54 px high. Inactive rows use the page background on hover. The active row keeps its lender accent.'],
      ['Sidebar footer','The expanded panel and phone drawer show the current user’s initials and name beside the theme button. The rail stacks the theme icon above the avatar. Choose an identity or Light, Dark or System from its menu.'],
      ['Accent','Use the shared portal sidebar styles with the lender primary for the active page, avatar and selection marks.'],
      ['Counts','Early warning, Watchlist and At-risk spotlight use the original portfolio counts. Acting as changes the scope of the data.'],
      ['Keyboard','Tab to a group in the rail to open its flyout. Escape dismisses it. On a phone, use Close or Escape to dismiss the drawer.']
    ]]
  ];
  const editions=['Merchant portal','Lender console'];
  main.innerHTML='<h1>Page shell</h1><nav class="page-shell-tabs" aria-label="Page shell editions">'+
    editions.map((name,i)=>'<a href="#page-shell'+(i?'/2':'')+'"'+(i===Number(lender)?' aria-current="page"':'')+'>'+name+'</a>').join('')+'</nav>'+
    '<section><h2>Interactive preview</h2><label class="menu-viewport-control"><select data-doc-prepend="State" aria-label="State">'+
    states.map(([label])=>'<option>'+label+'</option>').join('')+'</select></label><p data-shell-note></p><div class="menu-preview"></div></section>'+
    (lender?lenderSections:sections).map(([title,fields])=>'<section><h2>'+title+'</h2>'+specFields(fields)+'</section>').join('');
  const preview=main.querySelector('.menu-preview'),select=main.querySelector('select');
  function showState(){
    const [label,note]=states[select.selectedIndex];
    preview.classList.toggle('phone',label==='Phone');
    main.querySelector('[data-shell-note]').textContent=note;
    const frame=document.createElement('iframe');
    const params=new URLSearchParams({preview:'page-shell',state:label,mode:document.documentElement.dataset.palette});
    frame.title=(lender?'Lender console':'Merchant portal')+' · '+label;
    if(lender){
      frame.className='lender-shell-frame';
      frame.setAttribute('sandbox','allow-scripts allow-forms allow-downloads');
      frame.src='assets/component-stories.html?'+params+'#c-page-shell--2';
    }else{
      frame.src=portal+'?'+params+'#/ads/campaigns';
    }
    preview.replaceChildren(frame);
  }
  select.onchange=showState;
  showState();
}

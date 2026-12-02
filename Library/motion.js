// Recommended product timings. The preview and the reference read the same foundation tokens.
function showMotion() {
  const patterns = [
    {id:'drawer', name:'Side panel', enter:'panel', exit:'base', target:'Chat history', trigger:'Open panel', close:'Close panel', cue:'Slide from the edge that owns the panel. Keep the page beneath it stationary.', detail:'Today · Campaign review'},
    {id:'dialog', name:'Dialog', enter:'base', exit:'short', target:'Save view?', trigger:'Open dialog', close:'Close dialog', cue:'Fade in and rise 8 px. Fade the backdrop at the same time. Reverse on dismissal.', detail:'Save your current filters and columns.'},
    {id:'sidebar', name:'Sidebar / rail', enter:'panel', exit:'base', curve:'standard', target:'Workspace', trigger:'Expand sidebar', close:'Collapse sidebar', cue:'Keep the rail and icons anchored. Reveal labels as the sidebar widens. Use the standard curve in both directions.', detail:'Ads<br>Settings'},
    {id:'menu', name:'Dropdown / select', enter:'short', exit:'fast', target:'All platforms', trigger:'Open menu', close:'Close menu', cue:'Reveal the list 4 px from its final position, towards the trigger. Flip the origin when the list opens above.', detail:'Google Ads<br>Meta Ads<br>TikTok Ads'},
    {id:'tip', name:'Tooltip', enter:'fast', exit:'fast', target:'Spend across connected platforms', trigger:'Show tooltip', close:'Hide tooltip', cue:'Fade in place. Make help available on keyboard focus. Keep any pointer dwell delay separate from the fade duration.'},
    {id:'toast', name:'Toast', enter:'base', exit:'short', target:'View saved', trigger:'Show toast', close:'Dismiss toast', cue:'Rise 8 px from the notification area and fade. Announce success once and leave keyboard focus on the original control.'},
    {id:'screen', name:'Full-screen Plot', enter:'screen', exit:'base', target:'Spend over time', trigger:'Open Plot', close:'Close Plot', cue:'Fade and expand from the Plot trigger. Use a restrained scale change (0.975 to 1) and an 8 px rise.', detail:'Last 12 weeks'}
  ];
  const rootStyle=getComputedStyle(document.documentElement);
  const value=key=>rootStyle.getPropertyValue('--motion-'+key).trim();
  const timings=p=>value(p.enter)+' / '+value(p.exit);
  const curves=p=>p.curve?'Standard / Standard':'Enter / Exit';
  const table=(headers,rows)=>'<div class="motion-table-wrap"><table class="tokens"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const tokenRows=[
    ['instant','Reduced motion and immediate feedback'],['fast','Tooltips and menu exits'],['short','Menus and compact exits'],
    ['base','Dialogs, notifications and panel exits'],['panel','Drawers and sidebar expansion'],['screen','Full-screen transitions'],
    ['enter','Ease out as a new surface settles into place'],['exit','Ease in as a surface leaves'],['standard','Ease in and out when a visible element changes size or position']
  ].map(([key,usage])=>['<code>--motion-'+key+'</code>','<code>'+value(key)+'</code>',usage]);

  toc.replaceChildren();
  main.innerHTML='<h1>Motion</h1><p class="motion-intro">Recommended timings for the portal. Use movement to show where a surface came from and where focus will return.</p>'+
    '<section><h2>Interactive examples</h2><div class="motion-controls">'+choice('Component',patterns.map(p=>p.name))+
    '<button class="nova-demo" type="button" data-size="32" data-variant="Secondary" data-motion-toggle></button>'+
    toggleProperty('Preview reduced motion',false,'motion-reduce')+'</div>'+
    '<figure><div class="motion-scene" aria-hidden="true">'+
    '<div class="motion-canvas"><strong>Campaigns</strong><span class="motion-anchor"></span><div class="motion-lines"><i></i><i></i><i></i></div></div>'+
    '<div class="motion-scrim"></div><div class="motion-surface"></div></div><figcaption aria-live="polite"></figcaption></figure></section>'+
    '<section><h2>Component guidelines</h2>'+table(['Component','Enter / exit','Easing','Behaviour'],patterns.map(p=>[p.name,timings(p),curves(p),p.cue]))+'</section>'+
    '<section><h2>Duration and easing tokens</h2>'+table(['Token','CSS value','Use'],tokenRows)+'</section>'+
    '<section><h2>Interaction and accessibility</h2>'+specFields([
      ['Interruption','Accept the next click immediately. Reverse from the current position when a user closes a panel mid-transition.'],
      ['Modal focus','Move focus inside on open, keep Tab inside the modal, allow Escape to dismiss and restore focus to the opener. A closing surface must stop accepting input.'],
      ['Reduced motion','Respect the system setting. Show the final state immediately, including the backdrop. Keep focus, selection and status messages available.'],
      ['Movement and layout','Prefer transform and opacity for floating surfaces. For a persistent sidebar, resize only the layout track that needs to change. Keep icons stable and allow labels to clip during the transition.'],
      ['Visibility','Keep a dismissing surface mounted through its exit transition. Account for a zero-duration exit when reduced motion is on.'],
      ['Routine updates','Apply focus rings and validation immediately. Keep table rows stable when sorting or refreshing. Keep toast reading time independent of its entrance and exit.']
    ])+'<p class="motion-sources"><a href="https://carbondesignsystem.com/elements/motion/overview/">IBM Carbon · Motion</a> · <a href="https://www.w3.org/WAI/WCAG22/Techniques/css/C39">W3C · Reduced motion</a></p></section>';
  const picker=main.querySelector('.motion-controls select'),toggle=main.querySelector('[data-motion-toggle]'),reduce=main.querySelector('#motion-reduce');
  const scene=main.querySelector('.motion-scene'),surface=scene.querySelector('.motion-surface'),caption=main.querySelector('figcaption');
  let open=false;
  function update(){
    const p=patterns[picker.selectedIndex];
    scene.dataset.open=String(open);
    scene.dataset.reduce=String(reduce.checked);
    toggle.textContent=open?p.close:p.trigger;
    caption.replaceChildren(document.createTextNode(p.name+' · '+(open?'Open':'Closed')+' · '));
    const time=document.createElement('span');
    time.className='motion-normal-time';time.textContent=timings(p)+' enter / exit';
    const instant=document.createElement('span');
    instant.className='motion-reduced-time';instant.textContent='Reduced motion · '+value('instant');
    caption.append(time,instant,document.createTextNode('. '+p.cue));
  }
  function selectPattern(){
    const p=patterns[picker.selectedIndex];
    scene.classList.add('motion-reset');
    scene.dataset.pattern=p.id;
    scene.style.setProperty('--enter-duration','var(--motion-'+p.enter+')');
    scene.style.setProperty('--exit-duration','var(--motion-'+p.exit+')');
    scene.style.setProperty('--enter-curve','var(--motion-'+(p.curve||'enter')+')');
    scene.style.setProperty('--exit-curve','var(--motion-'+(p.curve||'exit')+')');
    scene.querySelector('.motion-anchor').textContent=({menu:'Platform: All ▾',tip:'Spend ⓘ',screen:'Plot ↗',toast:'Save view',drawer:'History',dialog:'Save view',sidebar:'Workspace'})[p.id];
    surface.innerHTML='<strong>'+p.target+'</strong>'+(p.detail?'<span>'+p.detail+'</span>':'')+(p.id==='screen'?'<div class="motion-bars">'+[35,62,44,72,58,83,68,94].map(n=>'<i style="height:'+n+'%"></i>').join('')+'</div>':'');
    open=false;update();
    void scene.offsetWidth;
    scene.classList.remove('motion-reset');
  }
  picker.onchange=selectPattern;
  toggle.onclick=()=>{open=!open;update()};
  reduce.onchange=update;
  selectPattern();
}

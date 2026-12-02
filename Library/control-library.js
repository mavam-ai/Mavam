/* Interactive specimens share the portal palette, live select list and campaign data. */
function controlPage(title,preview,fields) {
  toc.replaceChildren();
  main.classList.add('control-page');
  main.innerHTML='<h1>'+title+'</h1><section class="control-preview">'+preview+'</section><section><h2>Specification</h2>'+
    specFields(fields)+'</section>';
}
function choice(label,values) {
  return '<label class="kit-choice"><select data-doc-prepend aria-label="'+label+'">'+values.map(v=>'<option>'+html(v)+'</option>').join('')+'</select></label>';
}
function segmentGroup(labels,label) {
  return '<div class="kit-segments" role="group" aria-label="'+label+'">'+labels.map((v,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+v+'</button>').join('')+'</div>';
}
function connectSegments(group,onPick) {
  const buttons=Array.from(group.children);
  function pick(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));onPick(i)}
  buttons.forEach((b,i)=>{
    b.onclick=()=>pick(i);
    b.onkeydown=e=>{
      const next={ArrowRight:(i+1)%buttons.length,ArrowLeft:(i+buttons.length-1)%buttons.length,Home:0,End:buttons.length-1}[e.key];
      if(next!==undefined){e.preventDefault();buttons[next].focus();pick(next)}
    };
  });
}

let activeActionMenu;
function openActionMenu(trigger,items) {
  if(activeActionMenu){const same=activeActionMenu.trigger===trigger;activeActionMenu.close();if(same)return}
  const menu=document.createElement('div');
  menu.className='nova-list kit-menu';menu.setAttribute('role','menu');menu.setAttribute('aria-label',trigger.textContent.trim());
  menu.innerHTML=items.map(item=>'<button type="button" role="menuitem" class="nova-option" tabindex="-1" '+(item.disabled?'disabled':'')+'>'+html(item.label)+'</button>').join('');
  (trigger.closest('dialog')||document.body).append(menu);
  function close(focus=false){
    menu.remove();trigger.setAttribute('aria-expanded','false');activeActionMenu=null;
    document.removeEventListener('pointerdown',outside,true);window.removeEventListener('resize',position);
    document.removeEventListener('scroll',position,true);window.removeEventListener('hashchange',onRoute);
    if(focus)trigger.focus();
  }
  const outside=e=>{if(!trigger.contains(e.target)&&!menu.contains(e.target))close()};
  const onRoute=()=>close();
  function position(){
    if(!trigger.isConnected){close();return}
    const r=trigger.getBoundingClientRect();
    const edge=tokenPixels('--spacing-6');
    const flipGap=tokenPixels('--spacing-5');
    const gap=tokenPixels('--spacing-2xs');
    menu.style.left=Math.max(edge,Math.min(r.left,innerWidth-menu.offsetWidth-edge))+'px';
    menu.style.top=(r.bottom+menu.offsetHeight+flipGap>innerHeight?Math.max(gap,r.top-menu.offsetHeight-gap):r.bottom+gap)+'px';
  }
  trigger.setAttribute('aria-expanded','true');activeActionMenu={trigger,close};
  position();document.addEventListener('pointerdown',outside,true);window.addEventListener('resize',position);document.addEventListener('scroll',position,true);window.addEventListener('hashchange',onRoute);
  Array.from(menu.children).forEach((b,i)=>b.onclick=()=>{close(true);items[i].run()});
  const enabled=Array.from(menu.querySelectorAll('button:enabled'));enabled[0]?.focus();
  menu.onkeydown=e=>{
    const i=enabled.indexOf(document.activeElement),n=enabled.length;
    const next={ArrowDown:(i+1)%n,ArrowUp:(i+n-1)%n,Home:0,End:n-1}[e.key];
    if(next!==undefined){e.preventDefault();enabled[next]?.focus()}
    else if(e.key==='Escape'){e.preventDefault();close(true)}
    else if(e.key==='Tab')close(true);
  };
}
function connectMenu(button,getItems) {
  button.onclick=()=>openActionMenu(button,getItems());
  button.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();openActionMenu(button,getItems())}};
}

const sharedFocusSpec=['Focus','Focus takes precedence over hover. Start the 1 px stroke (--ring) directly at the visible edge of the control (0 px gap), followed by a 2 px outer halo (--color-blue-200). For an invalid control use --destructive and --color-red-200. Neither state changes the control size.'];
const fieldErrorSpec=['Error message','Place the validation message 6 px below the bottom edge of the control.'];
const fieldHoverSpec=['Hover border','Use --input-strong, an alias of --neutral-500.'];
const groupLabelSpec=['Group label','Onest Regular (400), --muted-foreground.'];
const aboveFieldLabelSpec=['Label above the control','Onest Regular (400), --muted-foreground. Leave 6 px (--spacing-6) between the label and the control.'];
const disabledFieldSpec=['Disabled','Apply 50% opacity to the entire control, including its surface, border, text and icons. The label above the field stays at full opacity.'];

function fieldSizePicker(options=''){
  return '<div class="kit-options">'+choice('Size',['24 px','28 px','32 px','36 px'])+options+'</div>';
}
function bindFieldHeight(defaultHeight){
  const size=main.querySelector('select[aria-label="Size"]');
  size.value=defaultHeight+' px';
  function apply(){main.style.setProperty('--field-height','var(--size-'+parseInt(size.value,10)+')')}
  size.addEventListener('change',apply);apply();
}
function addFieldExamples(kind, field, errorMessage){
  const select=kind==='Select', combo=kind==='Combobox';
  const label=select?'Provider':combo?'Campaign':'Campaign name';
  const placeholder=select?'Choose a provider':field.placeholder;
  const sample=select?'Google Ads':campaignTableData[0][1];
  const states=['Empty','Placeholder','Filled','Hover','Focus','Error','Error focus','Disabled'];
  if(!select&&!combo)states.push('Read only');
  if(select||combo)states.push('Open');
  if(combo)states.push('No matches');
  const preview=main.querySelector('.control-preview');
  const options=preview.querySelector('.kit-options');
  options.insertAdjacentHTML('beforeend',((select||combo)?choice('State',['Default','Error','Disabled']):'')+(select?choice('Label position',['Above','Prepend']):'')+
    toggleProperty('Leading icon',false,'leading-icon-toggle'));
  const shell=document.createElement('span');shell.className='field-shell';
  field.before(shell);shell.append(field);
  if(select)field.dataset.prependLabel=label;
  if(select||combo){
    const message=document.createElement('small');
    message.id='field-validation';message.setAttribute('aria-live','polite');
    shell.after(message);
    field.setAttribute('aria-describedby',message.id);
    options.querySelector('select[aria-label=State]').onchange=e=>{
      field.disabled=e.target.value==='Disabled';
      const invalid=e.target.value==='Error';
      field.setAttribute('aria-invalid',String(invalid));
      message.textContent=invalid?errorMessage:'';
      if(select)field.dispatchEvent(new Event('change',{bubbles:true}));
    };
  }
  const gallery=document.createElement('section');
  gallery.className='field-gallery';gallery.innerHTML='<h2>States</h2><div class="field-grid"></div>';
  preview.after(gallery);
  const grid=gallery.querySelector('.field-grid');
  for(const state of states){
    const empty=state==='Empty',hint=state==='Placeholder';
    const value=empty?'':hint?placeholder:state==='No matches'?'Unmatched campaign':sample;
    const invalid=state.startsWith('Error');
    const disabled=state==='Disabled'?' disabled':'';
    const attrs=(invalid?' aria-invalid="true"':'')+disabled;
    const control=select?'<button type="button" class="nova-field-button"'+attrs+'><span class="field-prepend">'+label+':</span><span>'+html(value)+'</span></button>':
      '<input aria-label="'+label+'" value="'+html(hint?'':value)+'" placeholder="'+html(hint?placeholder:'')+'"'+attrs+(state==='Read only'?' readonly':'')+'>';
    const items=select?['All providers','Google Ads','Meta Ads','TikTok Ads']:campaignTableData.slice(0,3).map(row=>row[1]);
    const list=state==='Open'?'<div class="field-options-sample">'+items.map(item=>'<div class="nova-option">'+html(item)+(item===sample?uiGlyph('trend-check'):'')+'</div>').join('')+'</div>':
      state==='No matches'?'<div class="field-options-sample"><div class="nova-option">No matching campaigns</div></div>':'';
    grid.insertAdjacentHTML('beforeend','<article><h3>'+state+'</h3><div class="kit-field field-example" data-state="'+state+'" inert><span class="field-label">'+label+'</span><span class="field-shell">'+control+'</span>'+list+(invalid?'<small>'+errorMessage+'</small>':'')+'</div></article>');
  }
  options.querySelector('#leading-icon-toggle').onchange=e=>main.classList.toggle('field-with-icon',e.target.checked);
  if(select)options.querySelector('[aria-label="Label position"]').onchange=e=>main.classList.toggle('field-label-inside',e.target.value==='Prepend');
}

function fieldPage(multiline) {
  const title=multiline?'Textarea':'Input',label=multiline?'Campaign notes':'Campaign name';
  const field=multiline?'<textarea id="spec-field" placeholder="Add a note"></textarea>':'<input id="spec-field" placeholder="Enter a campaign name">';
  const statePicker=choice('State',multiline?['Default','Error','Disabled']:['Default','Error','Disabled','Read only']);
  const options=multiline?'<div class="kit-options">'+statePicker+'</div>':fieldSizePicker(statePicker);
  controlPage(title,options+'<div class="kit-field"><label for="spec-field">'+label+'</label>'+field+'<small id="field-message" aria-live="polite"></small></div>',[
    ['Anatomy',multiline?'Label above a multiline text area; optional resize handle at the bottom right.':'Label, value or placeholder, optional leading and trailing decorations. A joined field has left, middle and right positions.'],
    ['Dimensions',multiline?'320 × 76 px Figma specimen. Allow the field to grow vertically as notes get longer.':'Heights: 24, 28, 32 (default) and 36 px. Horizontal inset 10 px. The Figma specimen is 320 px wide.'],
    ['Surface','White --input-background fill, 8 px radius, 1 px input border, Onest 14 px. Use the destructive border and a linked error message for invalid input.'],
    ['States','Empty, placeholder, value, focus, error, error focus and disabled. Disabled fields skip keyboard focus.'],
    aboveFieldLabelSpec, sharedFocusSpec, disabledFieldSpec, fieldErrorSpec, fieldHoverSpec,
    ['Editing',multiline?'Enter inserts a line break. The value stays editable while validation feedback is visible.':'Typing edits the value. Keep the visible label when the placeholder disappears.']
  ]);
  const input=main.querySelector('#spec-field'),state=main.querySelector('select[aria-label=State]');
  function update(){
    input.readOnly=state.value==='Read only';input.disabled=state.value==='Disabled';input.setAttribute('aria-invalid',String(state.value==='Error'));
    input.setAttribute('aria-describedby','field-message');
    main.querySelector('#field-message').textContent=state.value==='Error'?'Enter a '+(multiline?'note.':'campaign name.'):'';

  }
  state.onchange=update;update();
  if(!multiline){bindFieldHeight(32);addFieldExamples('Input',input,'Enter a campaign name.')}
}
function searchField(label,placeholder=label){
  return '<div class="search-pill"><input type="search" aria-label="'+html(label)+'" placeholder="'+html(placeholder)+'" autocomplete="off">'+
    '<span class="search-glyph">'+uiGlyph('field-search')+'</span><button type="button" aria-label="Clear search" hidden>'+uiGlyph('dialog-close')+'</button></div>';
}
function bindSearchField(field){
  const input=field.querySelector('input'),clear=field.querySelector('button');
  input.addEventListener('input',()=>{clear.hidden=!input.value.length});
  clear.addEventListener('click',()=>{
    input.value='';
    input.focus();
    input.dispatchEvent(new Event('input',{bubbles:true}));
  });
  return input;
}
function searchInputPage(){
  controlPage('Search input',fieldSizePicker()+searchField('Search campaigns'),[
    ['Appearance','Always show the full input with a white input-background surface, fully rounded ends and a leading search icon.'],
    ['Height','24, 28, 32 (default) or 36 px. The search icon and clear icon are 16 px.'],
    fieldHoverSpec, sharedFocusSpec,
    ['Empty','Show the placeholder. The field stays expanded when focus moves away.'],
    ['With a query','Show the clear button whenever the value contains any characters. Removing the last character hides it.'],
    ['Clear','Click the trailing cross or focus it with Tab and press Enter or Space. Clearing restores the placeholder and returns focus to the search field.']
  ]);
  bindFieldHeight(32);
  bindSearchField(main.querySelector('.search-pill'));
}

function selectPage() {
  controlPage('Select',fieldSizePicker()+'<label class="kit-field provider-field"><span class="field-label">Provider</span><select aria-label="Provider"><option>All providers</option><option>Google Ads</option><option>Meta Ads</option><option>TikTok Ads</option></select></label>'+'<p class="kit-result" role="status"></p>',
    [['Trigger','White --input-background fill. Single choice. Trigger heights: 24, 28, 32 and 36 px (default). Place the label above the trigger or prepend it inside, before the value. An optional leading icon precedes the label or value. Keep the chevron at the trailing edge.'],
     aboveFieldLabelSpec, sharedFocusSpec, disabledFieldSpec, fieldErrorSpec, fieldHoverSpec,
     ['List','Show the selected option with a checkmark. Match or exceed the trigger width; flip the list above the trigger near the viewport edge.'],
     ['Keyboard','Open with Enter, Space or an arrow key. Up / Down, Home / End and type-ahead move between options. Enter commits; Escape dismisses and returns focus.'],
     ['Integration','The same list drives the library’s component properties, table page size and chart filters. Changes update the underlying form value.']]);
  bindFieldHeight(36);
  const select=main.querySelector('select[aria-label=Provider]');addFieldExamples('Select',select,'Choose a provider.');select.onchange=()=>main.querySelector('[role=status]').textContent='Provider: '+select.value;select.onchange();
}
function comboPage(){
  const names=[...new Set(campaignTableData.map(r=>r[1]))];
  controlPage('Combobox',fieldSizePicker()+'<div class="kit-field kit-combo"><label for="campaign-find">Campaign</label><input id="campaign-find" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="combo-options" autocomplete="off" placeholder="Find a campaign"><div id="combo-options" role="listbox" aria-label="Campaigns" hidden></div></div><p class="kit-result" role="status"></p>',[
    ['Dimensions','Trigger heights: 24, 28, 32 (default) and 36 px.'],
    ['Purpose','Choose one item from a long list of known values. Search narrows the list as the user types.'],
    ['Anatomy','Labeled text trigger with --input-background fill, an optional leading icon, filtered options, selected value and an empty-results message. The menu is bounded and scrolls independently.'],
    aboveFieldLabelSpec, sharedFocusSpec, disabledFieldSpec, fieldErrorSpec, fieldHoverSpec,
    ['Commit','Click an option or press Enter. Only a listed campaign can be committed. Escape or blur restores the last committed text.'],
    ['Keyboard','DOM focus stays in the input. Arrow keys move the active option, announced via aria-activedescendant. Tab closes the list.']
  ]);
  const input=main.querySelector('input'),list=main.querySelector('[role=listbox]'),result=main.querySelector('[role=status]');
  bindFieldHeight(32);
  addFieldExamples('Combobox',input,'Choose a campaign.');
  let committed='',matches=[],active=-1;
  function close(){list.hidden=true;input.value=committed;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
  function commit(i){if(!matches[i])return;committed=matches[i];close();result.textContent='Selected: '+committed}
  function mark(i){active=i;Array.from(list.children).forEach((el,j)=>el.classList.toggle('active',i===j));if(i>=0){input.setAttribute('aria-activedescendant','campaign-opt-'+i);list.children[i].scrollIntoView({block:'nearest'})}else input.removeAttribute('aria-activedescendant')}
  function filter(query){
    matches=names.filter(n=>n.toLowerCase().includes(query.toLowerCase()));list.hidden=false;input.setAttribute('aria-expanded','true');
    list.innerHTML=matches.map((n,i)=>'<div role="option" id="campaign-opt-'+i+'" aria-selected="'+(n===committed)+'">'+html(n)+'</div>').join('')||'<div>No matching campaigns</div>';
    mark(matches.length?0:-1);
  }
  input.onfocus=()=>{input.select();filter('')};input.onclick=()=>{if(list.hidden)filter('')};input.oninput=()=>filter(input.value);input.onblur=close;
  list.onmousedown=e=>e.preventDefault();list.onclick=e=>commit(Array.from(list.children).indexOf(e.target));
  input.onkeydown=e=>{if(e.key==='Escape'){close();return}if(e.key==='Enter'&&!list.hidden){e.preventDefault();commit(active)}if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();if(list.hidden)filter('');else if(matches.length)mark((active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length)}};
}
function switchPage(){
  controlPage('Switch','<div class="kit-options">'+choice('Size',['Default','Small'])+toggleProperty('Disabled',false,'switch-disabled')+'</div><label class="kit-switch-label"><input type="checkbox" class="kit-switch" role="switch" id="period-switch"> Compare to previous period</label><p class="kit-result" role="status"></p>',[
    ['Value','Binary setting applied immediately. Clicking the track or its label toggles the value; Space toggles a focused switch.'],
    ['Appearance','Default track 32 × 18 px. The thumb moves to the trailing edge on a primary-colored track when checked. Small uses a more compact track.'],
    ['Variants','Checked and unchecked; keyboard focus and disabled for both. Label groups can be inline or block, normal or medium weight. The rich container also supports secondary text and a reversed label position.'],
    ['Chart use','Compare to previous period requires enough preceding data. When unavailable, disable the switch and explain the range constraint.']
  ]);
  const input=main.querySelector('#period-switch');input.onchange=()=>main.querySelector('[role=status]').textContent=input.checked?'Previous period included':'Current period only';
  main.querySelector('select').onchange=e=>input.classList.toggle('small',e.target.value==='Small');main.querySelector('#switch-disabled').onchange=e=>input.disabled=e.target.checked;input.onchange();
}
function segmentsPage(){
  controlPage('Segmented tabs','<div class="kit-options">'+choice('Size',['32 px','24 px','28 px','40 px'])+choice('Shape',['Pill','Rounded'])+toggleProperty('Show icons',true,'tab-icons')+'</div>'+segmentGroup(['<svg class="kit-segment-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Overview','<svg class="kit-segment-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m3 17 6-6 4 4 8-9m-6 0h6v6"/></svg>Trend'],'Report view')+'<div class="kit-result" role="region" aria-live="polite"></div>',[
    ['Height','24 px, 28 px, 32 px (default) or 40 px. Each track has a 2 px inset.'],
    ['Shape','Pill (default) fully rounds the track and each segment. Rounded uses 8 px track and 6 px segment corners.'],
    ['Tab','Use Onest Regular (400) for both selected and unselected labels. Use a short label and an optional 12 × 12 px monochrome icon with a 1.25 px stroke that inherits the label color. The selected tab has a white background and a small shadow. Hovering an unselected tab changes its text and icon to foreground.'],
    ['Selection','One tab stays active. Click or use Left / Right, Home or End to switch the visible panel. Keep focus on the selected tab.']
  ]);
  const group=main.querySelector('.kit-segments'),panel=main.querySelector('[role=region]');group.setAttribute('role','tablist');panel.setAttribute('role','tabpanel');panel.id='segment-panel';
  const tabs=[...group.children];tabs.forEach((b,i)=>{b.setAttribute('role','tab');b.id='segment-'+i;b.setAttribute('aria-controls',panel.id)});
  function update(i){tabs.forEach((b,j)=>{b.removeAttribute('aria-pressed');b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1});panel.setAttribute('aria-labelledby',tabs[i].id);panel.textContent=i?'Weekly trend · March–May 2026':'Overview · 70 campaigns'}
  connectSegments(group,update);update(0);
  main.querySelector('select[aria-label=Size]').onchange=e=>group.style.setProperty('--segment-height','var(--size-'+parseInt(e.target.value,10)+')');
  const shape=main.querySelector('select[aria-label=Shape]');
  function applyShape(){group.classList.toggle('pill',shape.value==='Pill')}
  shape.onchange=applyShape;applyShape();
  main.querySelector('#tab-icons').onchange=e=>group.querySelectorAll('.kit-segment-icon').forEach(icon=>icon.toggleAttribute('hidden',!e.target.checked));
}
function dropdownPage(){
  controlPage('Dropdown menu','<button class="kit-button" aria-haspopup="menu" aria-expanded="false">Components ▾</button>',[
    ['Purpose','A menu exposes actions or destinations. The Components trigger in the library navigation uses this same menu.'],
    ['Surface','Popover surface with an 8 px radius, subtle border and shadow. Regular action rows are 36 px; the small Figma variant is 24 px. Optional leading decorations, secondary text and separators identify related actions.'],
    ['Item background','Hover and keyboard focus use the accent background token (--accent).'],
    ['Interaction','Enter, Space or Down opens the menu. Up / Down and Home / End move focus. Enter activates. Escape returns focus to the trigger; clicking outside dismisses. Disabled actions are skipped.']
  ]);
  connectMenu(main.querySelector('.kit-button'),()=>['chart','toolbar','select','dialog'].map(id=>({label:document.querySelector('aside a[href="#'+id+'"]').textContent,run:()=>location.hash=id})));
}
function dialogPage(){
  const types=['Desktop scrollable','Desktop','Mobile','Mobile full screen scrollable'];
  const headers=['Close only','Header','Icon button close'];
  const footers=['2 buttons right','2 buttons left','2 full-width buttons','2 buttons mobile'];
  const contents=['Editable slot','Campaign note','Campaign list'];
  controlPage('Dialog','<div class="kit-options">'+choice('Size',['Default','320 × 488 px'])+choice('Type',types)+choice('Header',headers)+choice('Footer',footers)+choice('Content',contents)+
    '<button type="button" class="kit-button" id="open-dialog">Open dialog</button></div>'+
    '<div class="dialog-stage"><dialog open class="nova-dialog" aria-label="Dialog preview">'+
    '<header class="dialog-head"><h2>Dialog title</h2><button type="button" class="nova-demo dialog-close" data-variant="Ghost" data-size="24" data-icon-only aria-label="Close dialog">'+uiGlyph('dialog-close')+'</button></header>'+
    '<div class="dialog-body" tabindex="-1"></div><footer class="dialog-actions"><button type="button" class="nova-demo dialog-cancel" data-variant="Secondary" data-size="36">Cancel</button><button type="button" class="nova-demo dialog-save" data-variant="Primary" data-size="36">Save</button></footer>'+
    '</dialog></div><p class="kit-result" role="status"></p>',[
    ['Desktop','The base frame is 390 × 480 px. In a 1440 × 800 viewport the example is centered at 640 × 480 px. The editable slot has 24 px padding and the 16 px close icon sits 16 px from the top and right.'],
    ['Desktop scrollable','Use a header, a scrollable content slot with 16 px padding, and a pinned action footer. The base frame is 390 × 480 px. The narrow titled example is 320 × 488 px.'],
    ['Mobile','Center the compact dialog with 24 px side margins. In the 390 px viewport it measures 342 × 288 px. The 240 px example slot has 24 px padding and a floating close icon.'],
    ['Mobile full screen scrollable','Fill the mobile viewport (390 × 844 px in Figma). Keep Close at the top and both actions at the bottom. The body scrolls independently. The reference uses two equal-width buttons in one row.'],
    ['Header','Header pairs a title in Onest Medium 16/20 px, tracking −0.5 px, with a 16 px close icon. Close only uses the icon at a 16 px inset (48 px high in context). Icon button close uses a 24 px ghost button. The standalone header frames are 52 px high.'],
    ['Close target','In every variant, center the 16 × 16 px icon inside a 24 × 24 px button. The full button accepts pointer and touch input and receives keyboard focus.'],
    ['Footer','Choose right aligned, left aligned, two equal-width buttons, or a vertical mobile stack. Use 16 px padding, 8 px gap and 36 px buttons with an 8 px radius. A row is 68 px high and a stack is 112 px. Cancel uses Secondary and precedes the Primary action. Secondary uses --accent-strong on hover and press at full opacity. Disabled opacity is 50%.'],
    ['Surface and backdrop','Use the white popover surface, 16 px corners and the shadow-4 elevation. The centered mobile example has a 1 px border. The full-screen context uses shadow-3. The backdrop uses #1C1D20 at 45% effective opacity.'],
    ['Content and keyboard','The dashed outline identifies the editable slot in the design kit. Replace it with product content. Open dialog locks interaction to the modal. Escape and Close dismiss it. In the note example Save commits the draft and Cancel discards it. Focus returns to Open dialog.']
  ]);
  const [size,type,header,footer,content]=main.querySelectorAll('.kit-options select');
  const dialog=main.querySelector('.nova-dialog'),body=dialog.querySelector('.dialog-body');
  const opener=main.querySelector('#open-dialog'),close=dialog.querySelector('.dialog-close');
  const result=main.querySelector('[role=status]');
  let saved='';
  function drawContent(){
    const selection=content.selectedIndex;
    if(selection===0)body.innerHTML='<div class="dialog-slot">Editable slot</div>';
    if(selection===1){
      body.innerHTML='<label class="kit-field">Campaign note<textarea aria-label="Campaign note" placeholder="Add a note"></textarea></label>';
      body.querySelector('textarea').value=saved;
    }
    if(selection===2)body.innerHTML='<ul class="dialog-campaigns">'+campaignTableData.slice(0,24).map(row=>'<li>'+html(row[1])+'</li>').join('')+'</ul>';
    body.scrollTop=0;
    const name=selection===0?'Dialog title':contents[selection];
    dialog.querySelector('h2').textContent=name;
    dialog.setAttribute('aria-label',name);
  }
  function configure(){
    const simple=type.selectedIndex===1||type.selectedIndex===2;
    size.closest('label').hidden=type.selectedIndex!==0;
    dialog.classList.toggle('dialog-narrow',type.selectedIndex===0&&size.selectedIndex===1);
    header.closest('label').hidden=simple;
    footer.closest('label').hidden=simple;
    dialog.dataset.type=['scroll','desktop','mobile','full'][type.selectedIndex];
    dialog.dataset.header=simple?'floating':['close','title','icon'][header.selectedIndex];
    dialog.dataset.footer=['right','left','equal','stack'][footer.selectedIndex];
    close.querySelector('use').setAttribute('href',dialog.dataset.header==='icon'?'#glyph-dialog-icon-close':'#glyph-dialog-close');
    if(!dialog.open)dialog.setAttribute('open','');
  }
  type.onchange=()=>{
    size.selectedIndex=0;header.selectedIndex=0;footer.selectedIndex=type.selectedIndex===3?2:0;
    for(const select of [size,header,footer])select.dispatchEvent(new Event('change'));
    configure();
  };
  size.onchange=()=>{header.selectedIndex=size.selectedIndex===1?1:0;header.dispatchEvent(new Event('change'))};
  header.onchange=footer.onchange=configure;
  content.onchange=()=>{configure();drawContent()};
  function dismiss(commit){
    if(commit){
      const field=body.querySelector('textarea');
      if(field)saved=field.value;
      result.textContent=field?(saved||'Note cleared'):'Saved';
    }
    if(dialog.matches(':modal'))dialog.close();
    else dialog.removeAttribute('open');
    drawContent();opener.focus({preventScroll:true});
  }
  opener.onclick=()=>{
    if(dialog.open)dialog.close();
    drawContent();dialog.showModal();
    (body.querySelector('textarea')||close).focus({preventScroll:true});
  };
  close.onclick=dialog.querySelector('.dialog-cancel').onclick=()=>dismiss(false);
  dialog.querySelector('.dialog-save').onclick=()=>dismiss(true);
  dialog.oncancel=e=>{e.preventDefault();dismiss(false)};
  dialog.addEventListener('close',()=>{if(!dialog.open&&dialog.isConnected)dialog.setAttribute('open','')});
  configure();drawContent();
}

const campaignToolbarExamples = [
  ['default','Default toolbar'], ['provider','Provider selected'], ['filters','Filter menu open'],
  ['values','Filter values'], ['search-values','Searchable filter values'], ['no-values','No matching filter values'],
  ['chips','Applied chips and Clear all'], ['search','Search expanded'], ['query','Search with value'],
  ['empty','No matching rows'], ['columns','Columns menu'], ['all','All columns checked'],
  ['mixed','Mixed selection'], ['none','Optional columns unchecked'], ['selection','Row actions'],
  ['account','Provider table toolbar'], ['account-filter','Provider status and objective'], ['account-columns','Provider columns']
];
const chartToolbarExamples = [
  ['default','Single metric'], ['open','Metric options'], ['side','Side by side'], ['indexed','Indexed comparison'],
  ['prior-off','Previous period available'], ['prior-on','Previous period enabled'],
  ['custom','Custom weeks'], ['chosen','Applied custom range'], ['invalid','Invalid week range']
];
function examplePicker(label,examples,id){
  return '<label class="kit-choice"><select data-doc-prepend id="'+id+'" aria-label="'+label+'">'+
    examples.map(([key,name])=>'<option value="'+key+'">'+name+'</option>').join('')+'</select></label>';
}
function chartPage(){
  controlPage('Chart card','<div class="chart-demo-options">'+segmentGroup(['Line','Column','Bar'],'Chart type')+
    '<button type="button" class="kit-button" id="expand-chart">Plot ↗</button></div><portal-plot></portal-plot>',[
    ['Structure','Place the title, description and filters on the page background. The chart card uses --shadow-4 and contains the graph, legend and window totals. The period and data coverage sit below the card.'],
    ['Chart types','Line connects weekly observations. Column groups vertical marks by period. Bar uses horizontal marks with dates down the left. Changing type preserves every filter.'],
    ['Comparisons','Choose a second metric to reveal Side by side and Indexed. A previous-period overlay requires an equally long preceding window.'],
    ['Inspect and expand','Hover, tap or focus the graph to see values. Use the arrow keys to move between periods. Plot opens the same view full screen and preserves the configuration on return.']
  ]);
  const plot=main.querySelector('portal-plot');
  connectSegments(main.querySelector('.kit-segments'),i=>plot.setType(['Line','Column','Bar'][i]));
  main.querySelector('#expand-chart').onclick=e=>plot.expand(e.currentTarget);
  const link=document.createElement('a');
  link.className='fig-reference';link.href='#toolbar';link.textContent='Table and chart toolbar →';
  main.querySelector('.chart-demo-options').append(link);
}
function toolbarPage(){
  toc.replaceChildren();
  main.classList.add('control-page');
  main.innerHTML='<h1>Table and chart toolbar</h1><section><h2>Table controls</h2>'+
    examplePicker('Table example',campaignToolbarExamples,'table-example')+
    '<iframe class="toolbar-table-demo" title="Interactive Campaigns, Ad sets and Ads toolbar"></iframe>'+
    specFields([
      ['Hover','Toolbar selects use --accent-strong for the hover background at full opacity.'],
      ['Provider and level','Switch between Campaigns, Ad sets and Ads. All, Google Ads, Meta Ads and TikTok filter the active level. The selected provider stays highlighted.'],
      ['Add filter','Add filter and Save view use --primary at 15% opacity on hover and while their popover is open. Choosing a filter value, saving a view or dismissing the popover ends the open state. Choose a field, then its value. Status and Objective use lists. Campaign and Ad set offer searchable values at the relevant levels, including a no-match state.'],
      ['Filter chips','Each applied filter has a removable chip. Clear all resets filters, search and provider together.'],
      ['Search','The icon expands into a focused field. Typing filters rows immediately. Clear removes the query. An empty field collapses on blur.'],
      ['Columns','The required name stays checked and locked. Optional columns can be checked individually or together. The master checkbox shows none, some or all. Reset to default restores the initial set.'],
      ['Provider table','The provider toolbar has separate Status and Objective selects. Clear all resets both selects and the search field. Columns and Download CSV apply to the campaign table.'],
      ['Actions','Download CSV exports matching rows with the visible columns. Select rows to show bulk actions and their selection count.']
    ])+'</section><section><h2>Chart controls</h2>'+examplePicker('Chart example',chartToolbarExamples,'chart-example')+
    '<portal-plot class="filters-only"></portal-plot>'+specFields([
      ['Hover','Hovering a closed filter changes its background to --accent-strong at full opacity.'],
      ['Metric and Compare with','Select a primary metric. Compare with offers None and the remaining metrics. Selecting a second metric reveals Compare as.'],
      ['Compare as','Side by side uses separate plots. Indexed aligns the series at 100 for the first interval. Removing the second metric hides this control.'],
      ['Interval','Weekly, Bi-weekly and 4 weeks aggregate observations inside the selected window.'],
      ['Range','Choose the full window, the last 8, 6, 4 or 2 weeks, or Custom weeks. Apply commits the start and end weeks. A reversed range shows an error. Cancel keeps the previous range.'],
      ['Previous period','Disabled when the preceding history is too short. For an eligible range, toggle between off and on to add or remove the earlier series.'],
      ['Interaction states','Hover a trigger or option, Tab to focus, and open a list with Enter or Arrow Down. Arrow keys navigate options, Enter selects and Escape closes. Selected options show a checkmark.']
    ])+'<a class="fig-reference" href="#chart">View chart card →</a></section>';
  const frame=main.querySelector('iframe'),tableExample=main.querySelector('#table-example');
  function showTable(){
    const state=tableExample.value;
    let level='campaigns';
    if(['search-values','no-values'].includes(state))level='ad-sets';
    if(state.startsWith('account'))level='google';
    const entry=level==='google'?'../index.html':'../index.html';
    frame.src=entry+'?preview=table-toolbar&state='+state+'#/ads/'+level;
  }
  tableExample.onchange=showTable;showTable();
  const chart=main.querySelector('portal-plot');
  main.querySelector('#chart-example').onchange=e=>chart.showExample(e.target.value);
}
function breadcrumbsPage(){
  const adsUrl='../index.html#/ads';
  const examples=[
    {name:'Campaigns list',route:'campaigns',title:'Campaigns',kind:'list'},
    {name:'Ad sets list',route:'ad-sets',title:'Campaigns',kind:'list'},
    {name:'Ads list',route:'creatives',title:'Campaigns',kind:'list'},
    {name:'Conversion funnel',route:'conversions/funnel',title:'Conversion funnel',kind:'list',parent:'Conversions',back:'/conversions'},
    {name:'Provider workspace',route:'google',title:'Google Ads workspace',kind:'provider'},
    {name:'Campaign detail',route:'campaign/cmp-google-a',title:'Campaign A — Search, Skincare ID',kind:'detail'},
    {name:'Account detail',route:'accounts/google',title:"Rina's Glow Skincare",kind:'detail'}
  ];
  toc.replaceChildren();
  main.classList.add('control-page');
  main.innerHTML='<h1>Breadcrumbs</h1><section class="control-preview">'+
    '<div class="kit-options">'+choice('Ads subpage',examples.map(item=>item.name))+'</div>'+
    '<header class="crumb-preview">'+parentBreadcrumb('Ads overview',adsUrl)+'<h2></h2></header>'+
    '<a class="fig-reference crumb-source" target="_blank" rel="noreferrer">Open this subpage in Ads ↗</a></section>'+
    '<section><h2>Specification</h2>'+specFields([
      ['Placement','Show one parent link above the page title. On the Campaigns, Ad sets and Ads lists, leave 24 px between the link and title. On campaign and account details, leave 12 px.'],
      ['List and workspace','Use “Ads overview” on the three list tabs and on provider workspaces. It opens the Ads overview. Returning from a provider opened on the overview also restores focus to its launch link.'],
      ['Detail','Use “Campaigns” on campaign and account details. The portal remembers the originating list route when the user follows a campaign or account link from a list. Direct visits return to Campaigns.'],
      ['Other subpages','Ads reports and Audience return to Ads overview. Funnel returns to Conversions. Integrations returns to Settings.'],
      ['Anatomy','Use the Ads chevron-left at 16 × 16 px, a 4 px gap and an Onest Regular label at 14 px with 20 px line height. Align the icon and label vertically. Both share one link target.'],
      ['Pointer and keyboard','The label and chevron use --muted-foreground by default. Hover anywhere on the link to apply --foreground to both. Tab shows the shared 1 px outer stroke and 2 px focus halo. Enter follows it.']
    ])+'</section>';
  const picker=main.querySelector('select'),preview=main.querySelector('.crumb-preview');
  function update(){
    const item=examples[picker.selectedIndex],detail=item.kind==='detail';
    preview.dataset.kind=item.kind;
    const link=preview.querySelector('a');
    link.href=adsUrl+(item.back || (detail?'/campaigns':''));
    link.querySelector('span').textContent=item.parent || (detail?'Campaigns':'Ads overview');
    preview.querySelector('h2').textContent=item.title;
    main.querySelector('.crumb-source').href=adsUrl+'/'+item.route;
  }
  picker.onchange=update;update();
}
const controlPages={form:formPage,'number-input':numberInputPage,'search-input':searchInputPage,radio:showRadioPage,breadcrumbs:breadcrumbsPage,chart:chartPage,toolbar:toolbarPage,'segmented-tabs':segmentsPage,switch:switchPage,input:()=>fieldPage(false),select:selectPage,combobox:comboPage,textarea:()=>fieldPage(true),dropdown:dropdownPage,dialog:dialogPage};

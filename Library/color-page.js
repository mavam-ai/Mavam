const colorSections = ['General', 'Accent merchant', 'Accent lender', 'Charts', 'Table', 'Badges'];

const currentColorRoles = {
  "--background": [
    "General",
    "Page canvas"
  ],
  "--foreground": [
    "General",
    "Heading and body text"
  ],
  "--primary": [
    "Accent merchant",
    "Primary action and default badge fill; link accent."
  ],
  "--primary-foreground": [
    "Accent merchant",
    "Text and icons on a primary fill."
  ],
  "--secondary": [
    "General",
    "Secondary button and chip fill"
  ],
  "--secondary-foreground": [
    "General",
    "Text on the secondary fill"
  ],
  "--accent": ["General", "Sidebar and dropdown item hover. Matches the page background."],
  "--accent-strong": ["General", "Stronger neutral hover for secondary actions, closed toolbar filters, link badges and pagination."],
  "--accent-foreground": [
    "General",
    "Text on the hover inset"
  ],
  "--muted": [
    "General",
    "The one gray panel: table header, row hover, insets, active nav row"
  ],
  "--muted-foreground": [
    "General",
    "Secondary text"
  ],
  "--destructive": [
    "General",
    "Danger text, only ever over a 10% tint of itself (20% in dark)"
  ],
  "--border": [
    "General",
    "Hairline borders"
  ],
  "--input-strong": ["General", "Hover border for checkboxes, radio buttons, inputs, textareas, comboboxes, search fields and select triggers."],
  "--input-background": ["General", "Surface of text inputs, textareas, select triggers and combobox fields."],
  "--input": [
    "General",
    "Form control border"
  ],
  "--card": [
    "General",
    "Card and panel surface"
  ],
  "--card-foreground": [
    "General",
    "Text on a card"
  ],
  "--popover": [
    "General",
    "Dialog, menu and popover surface"
  ],
  "--popover-foreground": [
    "General",
    "Text on a popover surface"
  ],
  "--ring": [
    "General",
    "Focus ring (blue, not the brand purple)"
  ],
  "--sidebar": [
    "General",
    "Navigation rail surface"
  ],
  "--sidebar-foreground": [
    "General",
    "Navigation text"
  ],
  "--sidebar-accent": [
    "General",
    "Active navigation row fill"
  ],
  "--sidebar-accent-foreground": [
    "Accent merchant",
    "Text of the active navigation item."
  ],
  "--sidebar-primary": [
    "Accent merchant",
    "Brand fill in the navigation rail."
  ],
  "--sidebar-primary-foreground": [
    "Accent merchant",
    "Text and icons on the sidebar brand fill."
  ],
  "--sidebar-border": [
    "General",
    "Navigation hairline"
  ],
  "--sidebar-ring": [
    "General",
    "Navigation focus ring"
  ],
  "--viz-bar-neutral": ["Charts", "Bar fill for Audience category counts and Conversions funnel step volumes."],
  "--viz-bar-track": ["Charts", "Full-width track behind bars in Audience and the Conversions funnel."],
  "--viz-series-1": [
    "Charts",
    "Headline and single-series marks."
  ],
  "--viz-series-2": [
    "Charts",
    "Series 2 in the fixed eight-color chart sequence."
  ],
  "--viz-series-3": [
    "Charts",
    "Series 3 in the fixed eight-color chart sequence."
  ],
  "--viz-series-4": [
    "Charts",
    "Series 4 in the fixed eight-color chart sequence."
  ],
  "--viz-series-5": [
    "Charts",
    "Series 5 in the fixed eight-color chart sequence."
  ],
  "--viz-series-6": [
    "Charts",
    "Series 6 in the fixed eight-color chart sequence."
  ],
  "--viz-series-7": [
    "Charts",
    "Series 7 in the fixed eight-color chart sequence."
  ],
  "--viz-series-8": [
    "Charts",
    "Series 8 in the fixed eight-color chart sequence."
  ],
  "--primary-strong": [
    "Accent merchant",
    "Accent text on tinted surfaces, including unread indicators."
  ]
};

function describeLibraryColor([collection, name, alias, value]) {
  const leaf = name.split('/').pop();
  const key = '--' + leaf.replaceAll(' ', '-').replace(/^--/, '');
  const reference = currentColorRoles[key];
  let group = 'General';
  let purpose;
  if (collection === 'Table') {
    group = 'Table';
    purpose = {'header':'Default header surface, including the pinned column.', 'row-hover':'Fill for a hovered data row.', 'row-selected':'Persistent fill for a checked row, including on hover.', 'header-hover':'Same surface as the default header. Hover or focus reveals the sort indicator.'}[leaf];
  } else if (name.startsWith('badge/')) {
    group = 'Badges';
    const tone = leaf.split('-')[0];
    const layer = leaf.includes('foreground') ? 'Text and icons' : 'Fill';
    const variant = leaf.includes('primary') ? 'solid' : 'tinted';
    purpose = layer + (tone === 'foreground' ? ' on solid badges.' : ' on ' + tone + ' badges (' + variant + (leaf.endsWith('strong') ? ', stronger emphasis' : '') + ').');
  } else if (reference) {
    group = reference[0];
    purpose = reference[1];
  } else if (name.startsWith('alpha/')) {
    const [, color, behavior] = name.split('/');
    purpose = behavior === 'outline-bg' ? 'Background for outline controls.' :
      color + ' overlay at the indicated opacity; ' + (behavior === 'switch' ? 'switches with the theme.' : 'keeps its base color across themes.');
  } else if (collection === 'shadows') {
    purpose = 'Shadow color for the ' + name.split('/')[0] + ' elevation level.';
  } else if (leaf === 'ring error') {
    purpose = 'Focus indicator for an invalid control.';
  } else {
    purpose = 'Base palette color for semantic aliases: ' + name.split('/').slice(1).join(' / ') + '.';
  }
  return {group, name:cssColorName(name), path:name, purpose, light:value, dark:darkPalette[cssColorName(name)] || value, source:'Figma · ' + collection,
    originalAlias:alias, alias:alias ? alias.split(' → ').map(cssColorName).join(' → ') : '',
    primitive:collection === 'raw tailwind colors' || name.startsWith('alpha/') || name.startsWith('theme/')};
}

function showColors() {
  toc.replaceChildren();
  const rows = tokens.map(describeLibraryColor);
  for(const [key,[light,dark]] of Object.entries(lenderAccent)){
    rows.push({name:key,path:'lender/'+key,group:'Accent lender',light,dark,purpose:currentColorRoles[key][1],originalAlias:'',alias:'',primitive:false});
  }
  // Shared roles also appear at their documented point of use.
  const tableRoles = {
    '--card':'Surface of table body rows.',
    '--accent-strong':'Background of a hovered or keyboard-focused typography row.',
    '--secondary-foreground':'Text in typography column headings and value cells.'
  };
  for (const row of rows.filter(row => Object.hasOwn(tableRoles,row.name))) {
    rows.push({...row,group:'Table',purpose:tableRoles[row.name]});
  }
  main.innerHTML = `<div class="colorpage"><h1>Colors</h1>
    <div class="color-sections" role="tablist" aria-label="Color sections"></div>
    <div class="palette-controls" role="group" aria-label="Palette settings">
      <label><select id="palette-mode" data-doc-prepend aria-label="Preview theme"><option value="light">Light</option><option value="dark">Dark</option></select></label>
      <label><select id="palette-brand" data-doc-prepend aria-label="Portal"><option value="merchant">Merchant</option><option value="lender">Lender</option></select></label>
      <input type="search" aria-label="Search this tab" placeholder="Search this tab">
      <label><select aria-label="Color collection"><option>Semantic tokens</option><option>All tokens</option></select></label>
      <span class="count" aria-live="polite"></span>
    </div>
    <div class="color-results" id="color-panel" role="tabpanel"></div></div>`;
  const nav = main.querySelector('[role=tablist]');
  const panel = main.querySelector('[role=tabpanel]');
  const search = main.querySelector('input');
  const select = main.querySelector('select[aria-label="Color collection"]');
  const mode=main.querySelector('#palette-mode'),brand=main.querySelector('#palette-brand');
  mode.value=document.documentElement.dataset.palette;brand.value=document.documentElement.dataset.brand;
  mode.onchange=brand.onchange=()=>{
    applyLibraryPalette(mode.value,brand.value);
    try{localStorage.setItem('library.palette',JSON.stringify({mode:mode.value,brand:brand.value}))}catch{}
  };
  const swatch=value=>'<td><button class="code color-value" title="Copy HEX" data-copy="'+html(value)+'"><span class="swatch" style="--sample:'+html(value)+'"></span>'+html(value)+'</button></td>';
  let active = 0;
  function render() {
    Array.from(nav.children).forEach((tab,i) => {
      tab.setAttribute('aria-selected',String(i === active));
      tab.tabIndex = i === active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby',nav.children[active].id);
    const group = colorSections[active];
    const query = search.value.trim().toLowerCase();
    const entries = rows.filter(row => row.group === group &&
      (!row.primitive || select.selectedIndex === 1 || query) &&
      [row.name,row.path,row.alias,row.originalAlias,row.light,row.dark,row.purpose].join(' ').toLowerCase().includes(query));
    main.querySelector('.count').textContent = entries.length + ' tokens';
    panel.innerHTML = entries.length ? '<div class="color-scroll"><table class="tokens"><thead><tr><th>Token</th><th>Purpose</th><th>Light</th><th>Dark</th><th>Light alias</th></tr></thead><tbody>'+
      entries.map(row => '<tr><th scope="row" class="type-mono">'+html(row.name)+'</th><td>'+html(row.purpose)+'</td>'+swatch(row.light)+swatch(row.dark)+'<td class="type-mono">'+ html(row.alias || '—')+'</td></tr>').join('')+'</tbody></table></div>' :
      '<p>No matching tokens.</p>';
  }
  function activate(i) {
    active = i;
    search.value = '';
    render();
  }
  colorSections.forEach((group,i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = 'color-tab-'+i;
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',panel.id);
    tab.textContent = group;
    tab.onclick = () => activate(i);
    tab.onkeydown = event => {
      const next = {ArrowLeft:(i+5)%6,ArrowRight:(i+1)%6,Home:0,End:colorSections.length-1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      activate(next);
      nav.children[next].focus();
    };
    nav.append(tab);
  });
  search.addEventListener('color-route',event => {
    const token = event.detail;
    if(token==='lender'){activate(colorSections.indexOf('Accent lender'));return}
    const row = rows.find(r => r.path === token || r.name === token);
    active = row ? colorSections.indexOf(row.group) : 0;
    search.value = token;
    render();
  });
  search.oninput = select.onchange = render;
  render();
}

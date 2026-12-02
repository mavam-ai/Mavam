function checkboxControl(label, state='default', checked=false, name='') {
  return '<input type="checkbox" class="ds-check" aria-label="'+html(label)+'" data-state="'+state+'"'+
    (name ? ' name="'+html(name)+'" value="'+html(label)+'"' : '')+
    (checked ? ' checked' : '')+(state === 'disabled' ? ' disabled' : '')+
    (state === 'error' ? ' aria-invalid="true"' : '')+'>';
}

function implementationExample(code) {
  return '<details class="component-spec"><summary>React implementation</summary><div class="snippet-tools"><button type="button" class="copy-example">Copy code</button></div><pre tabindex="0"><code>'+html(code)+'</code></pre><span role="status"></span></details>';
}

function bindExampleCopy() {
  main.querySelectorAll('.copy-example').forEach(button => {
    button.onclick = async () => {
      const panel = button.closest('details'), code = panel.querySelector('code');
      const feedback = panel.querySelector('[role=status]');
      try { await navigator.clipboard.writeText(code.textContent); feedback.textContent='Copied'; }
      catch {
        const range=document.createRange();range.selectNodeContents(code);
        const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
        feedback.textContent=document.execCommand('copy')?'Copied':'Code selected. Use the system Copy command.';
      }
    };
  });
}

function choiceGroupExamples(type, title, options) {
  const groups = ['Vertical','Horizontal'].map(orientation => {
    const direction = orientation.toLowerCase();
    const labels = options.map((option, index) => {
      const input = type === 'checkbox'
        ? checkboxControl(option, 'default', index === 0)
        : '<input class="ds-radio" type="radio" name="interval-'+direction+'" value="'+html(option)+'"'+(index === 0 ? ' checked' : '')+'>';
      return '<label>'+input+html(option)+'</label>';
    });
    return '<fieldset class="choice-group"><legend>'+html(title)+' · '+orientation+'</legend>'+
      '<div class="choice-options '+direction+'">'+labels.join('')+'</div></fieldset>';
  });
  return '<section><h2>Groups</h2><div class="control-preview choice-group-examples">'+groups.join('')+'</div></section>';
}

function showCheckboxPage() {
  toc.replaceChildren();
  const states=['default','hover','focus','error','disabled'];
  const example = `import { useState } from "react";
import { Checkbox } from "@mavam/design-system";

export function SelectAds({ orientation = "vertical" }) {
  const ads = ["Ad A", "Ad B"];
  const [selected, setSelected] = useState<string[]>([]);
  const all = selected.length === ads.length;
  return <fieldset>
    <legend>Ads</legend>
    <div className={orientation === "horizontal" ? "flex flex-wrap gap-x-[var(--spacing-md)] gap-y-[var(--spacing-xs)]" : "grid gap-[var(--spacing-xs)]"}>
      <label className="inline-flex w-fit items-center gap-[var(--spacing-xs)]"><Checkbox checked={all || (selected.length ? "indeterminate" : false)}
        onCheckedChange={on => setSelected(on === true ? ads : [])} /> Select all ads</label>
      {ads.map(ad => <label key={ad} className="inline-flex w-fit items-center gap-[var(--spacing-xs)]">
        <Checkbox checked={selected.includes(ad)} onCheckedChange={on =>
          setSelected(prev => on === true ? [...prev, ad] : prev.filter(id => id !== ad))} /> {ad}
      </label>)}
    </div>
  </fieldset>;
}`;
  const rows = ['Unchecked','Checked','Indeterminate'].map((value,i) =>
    '<tr><th scope="row">'+value+'</th>'+states.map(state =>
      '<td>'+ (i===2 && state==='error' ? '—' : checkboxControl(value+' · '+state,state,i===1))+'</td>').join('')+'</tr>').join('');
  main.innerHTML='<h1>Checkbox</h1><section><h2>States</h2><div class="ds-scroll"><table class="checkbox-states"><thead><tr><th>Value</th><th>Default</th><th>Hover</th><th>Focus</th><th>Error focus</th><th>Disabled</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>'+
    choiceGroupExamples('checkbox','Metrics',['Spend','Clicks','Impressions'])+
    '<section><h2>Specification</h2>'+specFields([
      groupLabelSpec,
      ['Groups','Stack options vertically or arrange them in a wrapping row. Each option toggles independently.'],
      ['Hover','Unchecked uses --input-strong for its border. Checked and Indeterminate use --primary-strong for the fill and keep their white check or minus.'],
      ['Geometry','16 × 16 px slot. The empty outline is 14 × 14 px, inset 1 px, with a 1.5 px input border and 4 px corners.'],
      ['Checked / mixed','Primary fill covers the 16 px slot. Center the 14 px check or minus glyph. Mixed means some items in the group are selected.'],
      ['Keyboard focus','Tab and Shift+Tab show the focus ring. Clicking the control or its label changes the selection without showing the ring.'],
      sharedFocusSpec,
      ['Disabled','50% opacity. Disabled controls skip keyboard focus and ignore activation.'],
      ['Interaction','Space toggles a focused checkbox. Give each control a visible label or accessible name. In a table, derive the header value from the selected row IDs.']
    ])+implementationExample(example)+'</section>';
  main.querySelectorAll('.checkbox-states tr:last-child td input').forEach(input => input.indeterminate=true);
  bindExampleCopy();
}

const adTableColumns = [
  {key:'name',label:'Campaign',width:'--table-campaign-width',min:'--table-campaign-width'},
  {key:'status',label:'Status',width:'--table-status-width',min:'--table-status-width'},
  {key:'impressions',label:'Impr.',width:'--table-impressions-width',min:'--table-status-width',number:true,help:'Number of times ads in this campaign were shown.'},
  {key:'cents',label:'Spend',width:'--table-spend-width',min:'--table-spend-min-width',number:true,help:'Total amount spent on this campaign in USD.'}
];

const tablePageSizes = [10,25,50,100];
const tablePaginationSpec = ['Paginator','Place First, Previous, page indicator, Next, Last and Rows per page below the table. Disabled navigation arrows keep their resting appearance on hover. Disable Rows per page at 50% opacity when the filtered row count is below the smallest offered page size. Changing page size returns to page one. Use 10, 25, 50 or 100 rows, initially 50. The 52 px footer keeps navigation on the left and the size selector on the right.'];

function mountTablePagination(pager, rowCount, pageSizes, previous, onChange) {
  const moves=[['first','First'],['prev','Previous'],['next','Next'],['last','Last']];
  const button=([name,label])=>'<button type="button" data-move="'+name+'" aria-label="'+label+' page">'+uiGlyph('page-'+name)+'</button>';
  pager.className='ds-pager';
  pager.setAttribute('aria-label','Table pagination');
  pager.innerHTML='<div class="ds-page-nav">'+moves.slice(0,2).map(button).join('')+
    '<span aria-live="polite"></span>'+moves.slice(2).map(button).join('')+'</div>'+
    '<label>Rows per page <select>'+pageSizes.map(n=>'<option>'+n+'</option>').join('')+'</select></label>';
  let size=pageSizes.includes(previous?.size)?previous.size:(pageSizes.includes(50)?50:pageSizes[0]);
  const lastPage=()=>Math.max(0,Math.ceil(rowCount/size)-1);
  let page=Math.min(previous?.page ?? 0,lastPage());
  const indicator=pager.querySelector('[aria-live]');
  const actions=pager.querySelectorAll('[data-move]');
  const select=pager.querySelector('select');
  select.value=String(size);
  select.disabled=rowCount<Math.min(...pageSizes);
  function render(){
    indicator.textContent='Page '+(page+1)+' of '+(lastPage()+1);
    for(const action of actions){
      action.disabled=['first','prev'].includes(action.dataset.move)?page===0:page===lastPage();
    }
  }
  function setPage(next){
    page=Math.max(0,Math.min(next,lastPage()));
    render();
    onChange?.();
  }
  actions.forEach(action=>action.onclick=()=>setPage(({first:0,prev:page-1,next:page+1,last:lastPage()})[action.dataset.move]));
  select.onchange=()=>{size=Number(select.value);setPage(0)};
  render();
  return {get page(){return page},get size(){return size},setPage};
}

function campaignExampleRows(){
  return campaignTableData.map(([id,name,type,status,impressions,cents,statusDetail])=>({id,name,type,status,impressions,cents,statusDetail}));
}

function showPaginationPage(){
  const examples='<h2>Full width</h2><nav></nav>'+
    '<h2>Fixed width</h2><ad-performance-table></ad-performance-table>';
  controlPage('Pagination',examples,[tablePaginationSpec,
    ['Fixed width','The table and its pagination footer share one centered layout container. The footer meets the table with square top corners. Both bottom corners use --radius-12 (12 px).'],
    ['Example',campaignTableData.length+' campaigns. Choose 10 rows per page to try the middle pages, or 100 to see the single-page state.']
  ]);
  mountTablePagination(main.querySelector('.control-preview nav'),campaignTableData.length,tablePageSizes);
  main.querySelector('ad-performance-table').configure(campaignExampleRows(),{width:'fixed'});
  main.insertAdjacentHTML('beforeend','<p><a href="#table">View pagination in Table</a></p>');
}

function mountAdTable(host, rows, options={}, previous) {
  const {frozen=true, handles=true, help=true, width='full', pageSizes=tablePageSizes}=options;
  const selected=new Set(previous?.selected);
  const style=getComputedStyle(host);
  const pixels=token=>parseFloat(style.getPropertyValue(token));
  const selectionWidth=pixels('--table-selection-width');
  const columns=adTableColumns.map(c=>({...c,width:pixels(c.width),min:pixels(c.min)}));
  const number=new Intl.NumberFormat('en-US'), money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
  let key=previous?.key ?? '', direction=previous?.direction ?? 0, visible=[];
  const headers=columns.map((col,i)=>'<th scope="col" class="'+(col.number?'number':'')+'"><div class="ds-head-inner">'+
    '<button type="button" class="sort-key" data-sort="'+col.key+'"><span>'+col.label+'</span>'+uiGlyph('table-sort')+'</button>'+
    (help&&col.help?helpTrigger('About '+col.label,col.help):'')+'</div>'+
    (handles&&i<columns.length-1?'<span class="ds-handle" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Resize '+col.label+'" aria-valuemin="'+col.min+'"></span>':'')+'</th>').join('');
  const actionButtons=['Download','Pause','Enable','Unselect'].map(label=>{
    const key=label.toLowerCase();
    return '<button type="button" data-bulk="'+key+'">'+(key==='unselect'?'':uiGlyph('bulk-'+key))+label+'</button>';
  }).join('');
  host.innerHTML='<div class="ds-frame '+(width==='fixed'?'ds-fixed':'')+'"><div class="ds-scroll" tabindex="0" role="region" aria-label="Campaigns table"><table class="ds-table" aria-label="Campaign performance"><colgroup>'+
    '<col style="width:var(--table-selection-width)">'+columns.map(()=>'<col>').join('')+'</colgroup><thead><tr><th class="check-col">'+checkboxControl('Select all campaigns on this page')+'</th>'+headers+'</tr></thead><tbody></tbody><tfoot><tr><td class="check-col"></td><th scope="row"><b>Total</b> · <span class="ds-total-count">'+rows.length+' campaigns</span></th><td></td><td class="number">'+number.format(rows.reduce((s,r)=>s+r.impressions,0))+'</td><td class="number">'+money.format(rows.reduce((s,r)=>s+r.cents,0)/100)+'</td></tr></tfoot></table></div>'+
    '<nav class="ds-pager"></nav><div class="ds-bulk-anchor"><div class="ds-bulk" role="group" aria-label="Selection actions" hidden><span role="status"></span><div>'+actionButtons+'</div></div></div></div><div class="ds-action-toast" hidden><span role="status"></span><button type="button" data-undo>Cancel</button><button type="button" aria-label="Close notification">Close</button></div>';
  const table=host.querySelector('table'), body=table.tBodies[0], all=table.querySelector('thead input');
  const widths=previous?.widths.slice() ?? columns.map(c=>c.width);
  const pagination=mountTablePagination(host.querySelector('.ds-pager'),rows.length,pageSizes,previous,draw);
  const scroller=host.querySelector('.ds-scroll');
  const previewOverflow=parseFloat(getComputedStyle(scroller).getPropertyValue('--table-preview-overflow')) || 0;
  function layout() {
    const viewport=scroller.clientWidth;
    const available=viewport+previewOverflow-selectionWidth;
    const extra=Math.max(0,available-widths.reduce((a,b)=>a+b,0));
    const sizes=widths.map((w,i)=>w+(i?extra/(columns.length-1):0));
    const tableWidth=selectionWidth+sizes.reduce((a,b)=>a+b,0);
    table.style.width=tableWidth+'px';
    sizes.forEach((pixels,i)=>{
      table.querySelectorAll('col')[i+1].style.width=pixels+'px';
      table.tHead.rows[0].cells[i+1].querySelector('.ds-handle')?.setAttribute('aria-valuenow',Math.round(pixels));
    });
    table.dataset.frozen=String(frozen && width==='full' && viewport>0 && scroller.scrollWidth>viewport);
  }
  function resize(i,delta) {
    const cells=Array.from(table.tHead.rows[0].cells,c=>c.getBoundingClientRect().width).slice(1);
    const right=cells.slice(i+1);
    const capacity=right.map((w,j)=>Math.max(0,w-columns[i+1+j].min));
    const change=Math.min(capacity.reduce((a,b)=>a+b,0),Math.max(columns[i].min-cells[i],delta));
    const weights=change>0?capacity:right,total=weights.reduce((a,b)=>a+b,0);
    cells[i]+=change;
    right.forEach((w,j)=>cells[i+1+j]=w-(total?change*weights[j]/total:0));
    widths.splice(0,widths.length,...cells);layout();
  }
  table.querySelectorAll('.ds-handle').forEach(handle=>{
    const i=handle.closest('th').cellIndex-1;
    handle.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();resize(i,e.key==='ArrowLeft'?-8:8);
    };
    handle.onpointerdown=e=>{
      if(e.button!==0)return;
      e.preventDefault();handle.focus();handle.setPointerCapture(e.pointerId);
      let last=e.clientX;
      handle.onpointermove=move=>{resize(i,move.clientX-last);last=move.clientX};
      handle.onlostpointercapture=()=>{handle.onpointermove=null};
    };
  });
  function sync(){
    const count=visible.filter(r=>selected.has(r.id)).length;
    all.disabled=!visible.length;all.checked=!!count&&count===visible.length;all.indeterminate=count>0&&!all.checked;
    for(const tr of body.rows){
      const checked=selected.has(tr.dataset.id);tr.dataset.selected=checked;tr.querySelector('input').checked=checked;
    }
    bulk.hidden=!selected.size;bulk.querySelector('span').textContent=selected.size+' selected';
  }
  function draw(){
    const sorted=rows.slice();
    if(direction)sorted.sort((a,b)=>direction*(typeof a[key]==='number'?a[key]-b[key]:a[key].localeCompare(b[key])));
    const {page,size}=pagination;
    visible=sorted.slice(page*size,(page+1)*size);
    body.innerHTML=visible.map(r=>'<tr data-id="'+html(r.id)+'"><td class="check-col">'+checkboxControl('Select '+r.name)+'</td><td><div>'+html(r.name)+'<small>'+html(r.type)+'</small></div></td>'+
      '<td><span class="badge '+(r.status==='Active'?'success':'neutral')+'">'+html(r.status)+'</span>'+(r.statusDetail?'<small>'+html(r.statusDetail)+'</small>':'')+'</td><td class="number">'+number.format(r.impressions)+'</td><td class="number">'+money.format(r.cents/100)+'</td></tr>').join('');
    for(const button of table.querySelectorAll('.sort-key')){
      const active=direction&&button.dataset.sort===key,th=button.closest('th');
      if(active)th.setAttribute('aria-sort',direction===1?'ascending':'descending');else th.removeAttribute('aria-sort');
      button.querySelector('use').setAttribute('href','#glyph-table-sort'+(active?(direction===1?'-up':'-down'):''));
    }
    sync();
  }
  table.querySelectorAll('.sort-key').forEach(button=>button.onclick=()=>{
    const next=button.dataset.sort;direction=key!==next||!direction?-1:direction===-1?1:0;
    key=next;pagination.setPage(0);
  });
  all.onchange=()=>{visible.forEach(r=>all.checked?selected.add(r.id):selected.delete(r.id));sync()};
  body.onchange=e=>{const id=e.target.closest('tr').dataset.id;e.target.checked?selected.add(id):selected.delete(id);sync()};
  const bulk=host.querySelector('.ds-bulk'),toast=host.querySelector('.ds-action-toast');
  let undo=previous?.undo, timer;
  function dismiss(){
    clearTimeout(timer);undo=null;toast.hidden=true;
  }
  function showNotification(){
    if(!undo || undo.until<=Date.now()){dismiss();return}
    clearTimeout(timer);
    toast.querySelector('span').textContent=undo.message;
    toast.hidden=false;timer=setTimeout(dismiss,undo.until-Date.now());
  }
  function exportSelection(chosen){
    const fields=[columns.map(c=>c.label),...chosen.map(r=>[r.name,r.status,number.format(r.impressions),money.format(r.cents/100)])];
    const csv=fields.map(line=>line.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='campaigns-12-weeks.csv';
    host.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  bulk.onclick=e=>{
    const action=e.target.closest('[data-bulk]')?.dataset.bulk;
    if(!action)return;
    const chosen=rows.filter(row=>selected.has(row.id));
    if(action==='download'){exportSelection(chosen);return}
    selected.clear();
    if(action==='unselect'){sync();all.focus({preventScroll:true});return}
    const target=action==='pause'?'Paused':'Active';
    const changed=chosen.filter(r=>r.status!==target||r.statusDetail).map(r=>({r,status:r.status,detail:r.statusDetail}));
    changed.forEach(({r})=>{r.status=target;r.statusDetail=''});
    draw();all.focus({preventScroll:true});
    if(changed.length){
      undo={changed,until:Date.now()+3000,message:changed.length+' campaign'+(changed.length===1?'':'s')+' '+(target==='Paused'?'paused':'enabled')};
      showNotification();
    }
  };
  toast.onclick=e=>{
    const button=e.target.closest('button');if(!button)return;
    if(button.hasAttribute('data-undo')&&undo){
      undo.changed.forEach(({r,status,detail})=>{r.status=status;r.statusDetail=detail});draw();
    }
    dismiss();all.focus({preventScroll:true});
  };
  showNotification();
  const observer=new ResizeObserver(layout);observer.observe(scroller);
  draw();layout();
  if(previous){scroller.scrollLeft=previous.scrollLeft;scroller.scrollTop=previous.scrollTop}
  return ()=>{observer.disconnect();clearTimeout(timer);return {page:pagination.page,size:pagination.size,key,direction,selected,widths,undo,scrollLeft:scroller.scrollLeft,scrollTop:scroller.scrollTop}};
}

class AdTablePreview extends HTMLElement {
  connectedCallback(){this.mount()}
  disconnectedCallback(){this.saved=this.cleanup?.();this.cleanup=null}
  mount(){const state=this.cleanup?.() ?? this.saved;if(this.config)this.cleanup=mountAdTable(this,this.config.rows,this.config.options,this.lastRows===this.config.rows?state:null);this.lastRows=this.config?.rows}
  configure(rows,options){this.config={rows,options};if(this.isConnected)this.mount()}
}
customElements.define('ad-performance-table',AdTablePreview);

function mountNotFoundExample(section, campaigns){
  const search=bindSearchField(section.querySelector('.search-pill'));
  const body=section.querySelector('tbody'), pager=section.querySelector('nav');
  const reset='<button type="button" class="nova-demo" data-variant="Primary" data-size="32" data-reset>Reset filters</button>';
  function filter(){
    const query=search.value.trim().toLowerCase();
    const matches=campaigns.filter(row=>row.name.toLowerCase().includes(query));
    const pagination=mountTablePagination(pager,matches.length,tablePageSizes,{page:0,size:Number(pager.querySelector('select')?.value)||10},draw);
    function draw(){
      const start=pagination.page*pagination.size;
      body.innerHTML=matches.length
        ? matches.slice(start,start+pagination.size).map(row=>'<tr><td>'+html(row.name)+'</td><td><span class="badge '+(row.status==='Active'?'success':'neutral')+'">'+html(row.status)+'</span></td></tr>').join('')
        : '<tr><td colspan="2" class="state-empty-row">'+statePanel(null,'No matching campaigns','Try a different search or reset your filters.',reset)+'</td></tr>';
    }
    draw();
  }
  body.onclick=event=>{
    if(event.target.closest('[data-reset]'))section.querySelector('.search-pill button').click();
  };
  search.addEventListener('input',filter);
  search.value='Winter clearance';
  search.dispatchEvent(new Event('input',{bubbles:true}));
}

function showTablePage(){
  toc.replaceChildren();
  const rows=campaignExampleRows();
  const empty=location.hash==='#table/empty';
  const heading='<h1>Table</h1><nav class="card-versions people-editions" aria-label="Table examples">'+
    '<a href="#table"'+(empty?'':' aria-current="page"')+'>Default</a>'+
    '<a href="#table/empty"'+(empty?' aria-current="page"':'')+'>Empty</a></nav>';
  if(empty){
    main.innerHTML=heading+
    '<section aria-labelledby="table-not-found"><h2 id="table-not-found">Empty search state</h2><div class="table-filter-example">'+
    searchField('Search campaigns','Search')+'<div class="ds-frame ds-fixed"><div class="ds-scroll"><table class="ds-table" aria-label="Filtered campaigns"><thead><tr><th scope="col">Campaign</th><th scope="col">Status</th></tr></thead><tbody></tbody></table></div><nav></nav></div></div></section>'+
    '<section class="table-documentation" aria-labelledby="table-empty-states"><h2 id="table-empty-states">Empty table states</h2>'+specFields([
    ['Placement','After the data loads, keep the table header and toolbar visible. Put the message in one cell spanning all visible columns. The empty row has no checkbox, row action or hover highlight.'],
    ['Empty','Use when the current account or workspace has no records before search or filters are applied. For example, “No transactions yet” with “Transactions will appear here when a payment is recorded.” Show a primary action only when the user can take a relevant next step.'],
    ['Not found','Use when records exist but the current search or filters match none. Keep the query and filter chips visible. Show “No matching campaigns”, the hint “Try a different search or reset your filters.” and a primary Reset filters button.'],
    ['Reset filters','Clear the search and user-applied table filters, then show page one of the results in the current scope. Keep the account, visible columns and sort order. Disable page navigation while there are no results.']
  ])+'<p>See the Transactions and Filtered campaigns examples in <a href="#empty-state">Empty state</a>.</p></section>';
    mountNotFoundExample(main.querySelector('.table-filter-example'),rows);
    return;
  }
  const example="\"use client\";\nimport { useState } from \"react\";\nimport { DataTable } from \"@mavam/design-system\";\nexport default function Example() {\n  const [rows, setRows] = useState([\n    { id: \"a\", name: \"Search\", clicks: 12 },\n    { id: \"b\", name: \"Brand\", clicks: 8 },\n  ]);\n  return (\n    <>\n      <DataTable\n        label=\"Campaigns\"\n        rows={rows}\n        getRowId={(r) => r.id}\n        resize\n        showTotals\n        columns={[\n          {\n            id: \"name\",\n            label: \"Name\",\n            render: (r) => r.name,\n            sortValue: (r) => r.name,\n          },\n          {\n            id: \"clicks\",\n            label: \"Clicks\",\n            numeric: true,\n            render: (r) => r.clicks,\n            sortValue: (r) => r.clicks,\n            total: (list) => list.reduce((sum, r) => sum + r.clicks, 0),\n          },\n        ]}\n        actions={[\n          {\n            label: \"Archive\",\n            run: (batch) => setRows(rows.filter((r) => !batch.includes(r))),\n          },\n        ]}\n      />\n    </>\n  );\n}\n";
  main.innerHTML=heading+
    '<section><h2>Campaigns</h2><form class="component-controls">'+
    '<label><select data-doc-prepend name="Width" aria-label="Width"><option>Full</option><option>Fixed</option></select></label>'+toggleProperty('Freeze first column',true)+toggleProperty('Resize handles',true)+toggleProperty('Header help',true)+
    '</form><ad-performance-table></ad-performance-table></section>'+
    '<section class="table-documentation"><h2>Component specification</h2>'+specFields([
    ['Body cells','Top-align body content, including checkboxes, badges and numbers beside a two-line label. Text aligns left; comparable numbers align right. Body text uses Onest Regular (400), 14/20 px. The first data column uses --foreground, and the remaining data columns use --secondary-foreground. A selection checkbox occupies its own gutter.'],
    ['Row links','Links may be blue at rest. Hovering a row turns its text links blue. Links stay free of underlines when the pointer moves directly over them.'],
    ['Numeric columns','Use Onest with tabular numerals (font-variant-numeric: tabular-nums) for every numeric column, including totals. Counts, amounts, percentages and ratios keep the same digit widths when values change.'],
    ['Insets','Use 8 px cell padding. Increase the first column’s left inset and the last column’s right inset to 16 px in the header, body and footer.'],
    ['Header','36 px high, Onest Medium 12/16 px. Default surface: --table-header (#F8F8FC). Hover and focus reveal the sort icon and darken the label. The background stays #F8F8FC.'],
    ['Resize handles','Optional 1 × 16 px divider at the right of each eligible header. Drag its 8 px hit area or focus it and use Left / Right for 8 px steps. Respect column minimum widths. The frozen identity column resizes from its full-height right divider. The selection column and last column have no handle. Width is redistributed across columns to the right.'],
    ['Frozen column','In Ads, only the full-width Campaigns table (Campaigns, Ad sets and Ads tabs) can pin the identity column. Scroll the Full example horizontally and toggle Freeze first column to compare the two states. Keep its header, body and total aligned with the same trailing divider. Fixed tables and tables that fit their viewport have no pinned column or frozen divider.'],
    ['Sorting','Click a column label or press Enter or Space. Cycle through descending, ascending and original order. Sort the full dataset before pagination and return to page one. Show the sort glyph on hover or focus, keep the active direction visible, and expose it with aria-sort.'],
    ['Header help','Optional 16 px question-mark button beside the label. Hover, focus or tap to read the column definition. Escape closes the tooltip. Help and resize are separate from the sort button.'],
    ['Selection','Select all affects the current page. A partially selected page shows a mixed checkbox. Selection follows row IDs through sorting and paging. Selected fill takes precedence over hover.'],
    ['Selection actions','Selecting the first row opens a floating action bar with the total selected count. Keep its bottom edge 44 px from the bottom edge of the visible table frame, including its pagination footer. It stays available across pages and sorting. Clearing the last checkbox or choosing Unselect dismisses it.'],
    ['Download','Export the selected campaigns across all pages as a UTF-8 CSV with the displayed data columns. Download keeps the selection active.'],
    ['Pause / Enable','Apply immediately to the selection. Pause sets Paused; Enable sets Active. Both clear status details and the selection. The notification counts only changed campaigns. If none changed, the bar closes silently.'],
    ['Cancel / Close','For three seconds after a change, Cancel restores the previous status and details of each affected campaign. Close or timeout keeps the change. The selection stays cleared. A later change replaces the previous undo action.'],
    tablePaginationSpec,
    ['Width','Full extends to both workspace edges, with only the navigation rail reserved. All four outer corners are square (0 px), including the paginator. Fixed follows the centered 1160 px layout container and its responsive side margins. Both modes scroll horizontally when content exceeds the viewport.'],
    ['Totals','The sticky 37 px total row sits above the pager. Use #F8F8FC, a top hairline, vertically centered values, and “Total · N campaigns”. Use --secondary-foreground for the campaign count. Sum the entire dataset. Paging, selecting rows and sorting do not change the totals.']
  ])+'</section><section class="table-documentation">'+implementationExample(example)+'</section>';
  const form=main.querySelector('form'),el=main.querySelector('ad-performance-table');
  let freezeFullTable=true;
  function configure(event){
    const width=form.elements.Width.value.toLowerCase(), freeze=form.elements['Freeze first column'];
    if(event?.target===freeze)freezeFullTable=freeze.checked;
    freeze.disabled=width==='fixed';
    freeze.checked=!freeze.disabled && freezeFullTable;
    el.configure(rows,{width,frozen:freeze.checked,handles:form.elements['Resize handles'].checked,help:form.elements['Header help'].checked});
  }
  form.onchange=configure;form.onsubmit=e=>e.preventDefault();configure();bindExampleCopy();
}

function showRadioPage(){
  toc.replaceChildren();
  main.classList.add('control-page');
  const states=['Default','Hover','Focus','Error focus','Disabled'];
  const rows=['Unchecked','Checked'].map((value,i)=>'<tr><th scope="row">'+value+'</th>'+
    states.map(state=>'<td><input type="radio" class="ds-radio" data-state="'+state+'" aria-label="'+value+' · '+state+'" '+
      (i?'checked ':'')+(state==='Disabled'?'disabled':'')+(state==='Error focus'?' aria-invalid="true"':'')+'></td>').join('')+'</tr>').join('');
  const example=`import { RadioGroup, RadioGroupItem } from "@mavam/design-system";
import { Label } from "@mavam/design-system";
import { useId } from "react";

export function ReportingInterval({ orientation = "vertical" }: { orientation?: "vertical" | "horizontal" }) {
  const id = useId();
  return <fieldset>
    <legend id={id}>Reporting interval</legend>
    <RadioGroup aria-labelledby={id} name={id} defaultValue="Weekly" orientation={orientation}
      className={orientation === "horizontal" ? "flex flex-wrap gap-x-[var(--spacing-md)] gap-y-[var(--spacing-xs)]" : "grid gap-[var(--spacing-xs)]"}>
      {["Weekly", "Bi-weekly", "4 weeks"].map((label, index) =>
        <div key={label} className="inline-flex w-fit items-center gap-[var(--spacing-xs)]">
          <RadioGroupItem id={id + index} value={label} />
          <Label htmlFor={id + index}>{label}</Label>
        </div>
      )}
    </RadioGroup>
  </fieldset>;
}`;
  main.innerHTML='<h1>Radio button</h1><section><h2>States</h2><div class="ds-scroll"><table class="checkbox-states"><thead><tr><th>Value</th>'+
    states.map(state=>'<th scope="col">'+state+'</th>').join('')+'</tr></thead><tbody inert>'+rows+'</tbody></table></div></section>'+
    choiceGroupExamples('radio','Reporting interval',['Weekly','Bi-weekly','4 weeks'])+
    '<section><h2>Specification</h2>'+specFields([
      ['Hover','Unchecked uses --input-strong for the border. Checked uses --primary-strong for the fill and retains the white center dot. Hovering the label produces the same state.'],
      ['Geometry','16 × 16 px circle with a 1 px input border. The selected radio uses the primary fill and a centered white dot 8 px in diameter.'],
      ['Keyboard focus','Tab and Shift+Tab show the focus ring. Clicking the control or its label changes the selection without showing the ring.'],
      sharedFocusSpec,
      ['Disabled','Unchecked opacity is 50%. Checked opacity is 30%. Disabled options skip keyboard focus and ignore activation.'],
      groupLabelSpec,
      ['Group','Stack options vertically or arrange them in a wrapping row. Each group has its own name and allows one selection. Figma includes inline and block labels in normal and medium weights.'],
      ['Interaction','Click the label or radio to select. Tab enters or leaves the group. Arrow keys move selection between enabled options. Space selects the focused option.']
    ])+implementationExample(example)+'</section>';
  bindExampleCopy();
}

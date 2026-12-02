'use strict';
const tokens=window.libraryColors;
const statuses=['success','destructive','warning','info','neutral'];
for(const status of statuses){
 document.documentElement.style.setProperty('--'+status+'-bg','var(--badge-'+status+'-background-secondary)');
 document.documentElement.style.setProperty('--'+status+'-text','var(--badge-'+status+'-foreground-secondary)');
}
for(const [name,token] of [['info-fill','info-background-primary'],['info-strong','info-background-primary-strong']]){
 document.documentElement.style.setProperty('--'+name,'var(--badge-'+token+')');
}
const main=document.querySelector('main'),toc=document.querySelector('#toc');
const cap=s=>s[0].toUpperCase()+s.slice(1), img=name=>uiGlyph(name,name.startsWith('imgArrow')?16:12), html=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const linkTokens={
 primary:'--badge-info-background-primary',
 secondary:'--badge-neutral-background-secondary',
 destructive:'--badge-destructive-background-secondary',
 ghost:'--alpha-white-switch-001',
 info:'--badge-info-background-secondary'
};
const statusBadgeGlyphs={
 success:['status-imgLeftIcon','status-imgLeftIcon1'],
 info:['status-imgLeftIcon8','status-imgLeftIcon5'],
 destructive:['status-destructive','status-imgLeftIcon2'],
 neutral:['status-imgLeftIcon9','status-imgLeftIcon4'],
 warning:['status-imgLeftIcon7','status-imgLeftIcon3']
};
function statusBadgeGlyph(tone,dot=false){
 return uiGlyph(statusBadgeGlyphs[tone][dot?1:0],12);
}
function statusBadgeIconGallery(){
 const rows=Object.keys(statusBadgeGlyphs).map(tone=>
  '<tr style="--status-icon-color:var(--'+tone+'-text)"><th scope="row">'+cap(tone)+'</th><td>'+statusBadgeGlyph(tone)+'</td><td>'+statusBadgeGlyph(tone,true)+'</td></tr>').join('');
 return '<section class="status-icon-gallery"><h2>Status badge icons</h2><table aria-label="Status badge icons"><thead><tr><th scope="col">Status</th><th scope="col">Icon · 12 px</th><th scope="col">Dot · 12 px</th></tr></thead><tbody>'+rows+'</tbody></table></section>';
}
function badge(kind,tone,label,style=''){
 const trend=kind==='trending',status=kind==='status',link=kind==='link';
 let icon='';
 if(trend)icon=img('imgArrow'+(tone==='success'?'Up':'Down')+(style==='soft'?'1':''));
 if(status && style!=='plain')icon=statusBadgeGlyph(tone,style==='bare');
 if(kind==='default')icon=img('badge-imgLeftIcon'+({primary:'',secondary:'1',destructive:'2',ghost:'3'}[tone]));
 const cls=['badge',tone,style,trend?'trend':'',link?'linkbadge':''].join(' ');
 const attributes=' data-tone="'+tone+'" data-presentation="'+style+'"';
 const body=icon+'<span>'+html(label)+'</span>';
 if(link)return '<a'+attributes+' class="'+cls+'" href="#color/'+encodeURIComponent(linkTokens[tone])+'" aria-label="'+html(label)+' — view color token">'+body+img('imgLucideChevronRight'+({primary:'',secondary:'1',destructive:'2',ghost:'1',info:'3'}[tone]))+'</a>';
 const direction=trend?'<span class="sr-only">'+(tone==='success'?'Increase':'Decrease')+' </span>':'';
 return '<span'+attributes+' class="'+cls+'">'+direction+body+'</span>';
}
const badgeSpecs = {
 default: [
  ['Element', 'span · informational label'],
  ['Variants', 'Primary (shadcn default), Secondary, Destructive, Ghost'],
  ['Layout', '20 px high · 6 px radius · 12/16 px text · optional leading icon'],
  ['Color tokens', [linkTokens.primary,linkTokens.secondary,linkTokens.destructive,'Ghost: no fill'].join(' · ')]
 ],
 link: [
  ['Element', 'a with href · opens the configured destination'],
  ['Variants', 'Primary, Secondary, Destructive, Ghost, Secondary blue'],
  ['Interaction', 'Hover, pressed and keyboard focus. Tab focuses the link; Enter follows it.'],
  ['Layout', '20 px high · 6 px radius · label followed by a decorative 12 px chevron'],
  ['Primary hover','Use --primary-strong for the background.'],
  ['Secondary hover','Secondary uses --accent-strong. Secondary blue uses the same blue fill at 15% by default and 25% on hover.'],
  ['Demo destinations', 'Each example opens its background token on the Color page.']
 ],
 status: [
  ['Element', 'span · informational status'],
  ['Tones', 'Success, Info, Destructive, Neutral, Warning'],
  ['Presentation', 'Tinted label, tinted label with leading icon, or dot and text on a transparent background'],
  ['Layout', '20 px high · filled labels: 12/16 px, 6 px radius · dot labels: 14/20 px'],
  ['Destructive icon', 'StatusDestructive from Figma, displayed at 12 × 12 px in the filled icon variant.'],
  ['Content', 'Use a label that names the status, such as Active, Paused or Error.']
 ],
 trending: [
  ['Element', 'span · informational metric change'],
  ['Direction', 'Up or down, conveyed by the arrow and accessible text'],
  ['Presentation', 'Primary uses a solid fill; Secondary uses a tinted fill.'],
  ['Layout', '16 px high · 10/16 px text · 16 px directional icon'],
  ['Content', 'Percentage change, for example 4.6%']
 ]
};
function specification(title, fields) {
 const entries=fields.map(([label,value])=>'<dt>'+html(label)+'</dt><dd>'+html(value)+'</dd>').join('');
 return '<details class="component-spec"><summary>Specification<span class="sr-only"> — '+html(title)+'</span></summary><dl>'+entries+'</dl></details>';
}
function showBadges(statusPage=false){
 main.classList.add('badge-page');toc.replaceChildren();
 const row=(id,title,body)=>'<section id="'+id+'"><h2>'+title+'</h2>'+body+specification(title,badgeSpecs[id])+'</section>';
 if(statusPage){
  const statusRows=[['success','Success','Active'],['info','Info','Label'],['destructive','Label','Error'],['neutral','Neutral','Paused'],['warning','Warning','Warning']];
  main.innerHTML='<h1>Status badge</h1>'+row('status','Variants','<div class="status-list">'+statusRows.map(([t,label,bare])=>'<div>'+badge('status',t,label,'plain')+badge('status',t,label,'icon')+badge('status',t,bare,'bare')+'</div>').join('')+'</div>');
 }else{
  const tones=['primary','secondary','destructive','ghost'];
  main.innerHTML='<h1>Badge</h1>'+
   row('default','Default','<div class="variant-row">'+tones.map(t=>badge('default',t,cap(t))).join('')+'</div>')+
   row('link','Link','<div class="variant-row">'+[...tones,'info'].map(t=>badge('link',t,t==='info'?'Secondary blue':cap(t))).join('')+'</div>')+
   row('trending','Trending','<div class="trend-list">'+['solidtrend','soft'].map((s,i)=>'<div><h3>'+(i?'Secondary':'Primary')+'</h3>'+['success','destructive'].map(t=>badge('trending',t,'4.6%',s)).join('')+'</div>').join('')+'</div>');
 }
 main.querySelectorAll('section').forEach(addReactExamples);
}
function reactExample(section, sample) {
 const tone=sample.dataset.tone, presentation=sample.dataset.presentation;
 const label=sample.querySelector('span:last-of-type').textContent;
 const link=section==='link';
 const variant={primary:'default',secondary:'secondary',destructive:'destructive',ghost:'ghost',info:'secondary-blue'}[tone];
 let name='Badge', icons='', markup;
 if(section==='status'){
  name='StatusBadge';
  const kind={bare:'dot',icon:'icon',plain:'label'}[presentation];
  markup='<StatusBadge tone="'+tone+'" presentation="'+kind+'">'+label+'</StatusBadge>';
 }else if(section==='trending'){
  name='TrendBadge';
  markup='<TrendBadge direction="'+(tone==='success'?'increase':'decrease')+'"'+(presentation==='solidtrend'?' strong':'')+'>'+label+'</TrendBadge>';
 }else if(link){
  icons='ChevronRight';
  markup='<Badge variant="'+variant+'" asChild><a href="'+sample.getAttribute('href')+'">'+label+' <ChevronRight aria-hidden /></a></Badge>';
 }else{
  icons='SquareDashed';
  markup='<Badge variant="'+variant+'"><SquareDashed aria-hidden /> '+label+'</Badge>';
 }
 return ['import { '+name+' } from "@mavam/design-system";',icons&&'import { '+icons+' } from "lucide-react";','import "@mavam/design-system/styles.css";','','export default function Example() {','  return '+markup+';','}'].filter(line=>line!==false).join('\n');
}
function addReactExamples(section) {
 const samples=[...section.querySelectorAll('.badge')];
 const panel=document.createElement('details');panel.className='component-spec react-examples';
 panel.innerHTML='<summary>React code<span class="sr-only"> — '+section.querySelector('h2').textContent+'</span></summary><div class="snippet-tools"><label><select data-doc-prepend aria-label="Example"></select></label><button type="button">Copy code</button></div><pre tabindex="0"><code></code></pre><span class="copy-result" role="status"></span>';
 section.append(panel);
 const select=panel.querySelector('select'),code=panel.querySelector('code'),feedback=panel.querySelector('.copy-result');
 samples.forEach((sample,i)=>{
  const style=sample.dataset.presentation,tone=cap(sample.dataset.tone);
  let name=sample.querySelector('span:last-of-type').textContent;
  if(section.id==='status')name=tone+' · '+({plain:'Label',icon:'With icon',bare:'Dot'}[style]);
  if(section.id==='trending')name=(style==='soft'?'Secondary':'Primary')+' · '+(tone==='Success'?'Up':'Down');
  select.add(new Option(name,String(i)));
 });
 const update=()=>{code.textContent=reactExample(section.id,samples[select.selectedIndex]);feedback.textContent=''};
 select.addEventListener('change',update);update();
 panel.querySelector('button').onclick=async()=>{
  try{await navigator.clipboard.writeText(code.textContent);feedback.textContent='Copied'}
  catch{const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
   feedback.textContent=document.execCommand('copy')?'Copied':'Code selected. Use the system Copy command.'}
 };
}

function showTypography(){
 const samples=[
  ['type-kpi','KPI'],['type-heading-1','heading 1'],['type-heading-2','heading 2'],['type-heading-3','heading 3'],
  ['type-regular','paragraph regular'],['type-regular medium','paragraph medium'],['type-regular semibold','paragraph bold'],
  ['type-small paragraph-small','paragraph small'],['type-small paragraph-small medium','paragraph small medium'],['type-small paragraph-small semibold','paragraph small bold'],
  ['type-mini semibold','paragraph mini bold'],['type-mini medium','paragraph mini medium'],['type-mini','paragraph mini'],
  ['type-mini caption','CAPTION'],['type-small numerals','234536'],['type-small table-cell','Table cell content'],['type-axis-label','Axis label'],['type-regular type-mono','Monospace regular'],['type-small type-mono','Monospace small'],['type-mini type-mono','Monospace mini']
 ];
 toc.replaceChildren();
 main.innerHTML='<header class="type-header"><h1>Typography</h1></header>'+
   '<div class="type-samples"><div class="type-scroll" tabindex="0" role="region" aria-label="Typography styles"><table class="type-table"><thead><tr><th>Style</th><th>font-family</th><th>font-weight</th><th>font-size</th><th>line-height</th><th>letter-spacing</th></tr></thead><tbody>'+
  samples.map(([style,text])=>'<tr><th scope="row"><button type="button" class="copy-style '+style+'" aria-label="Copy CSS for '+text+'">'+text+'</button></th></tr>').join('')+'</tbody></table></div></div>';
 const tip=document.createElement('div');
 tip.className='style-tooltip';tip.id='style-tooltip';tip.setAttribute('role','tooltip');
 tip.textContent='Click to copy';tip.hidden=true;main.append(tip);
 let pending,owner;
 function dismissTip(){
  clearTimeout(pending);tip.hidden=true;owner?.removeAttribute('aria-describedby');owner=null;
 }
 function scheduleTip(button,x,y){
  dismissTip();owner=button;
  pending=setTimeout(()=>{
   if(!tip.isConnected)return;
   tip.hidden=false;
   const inset=tokenPixels('--spacing-xs');
   const offset=tokenPixels('--spacing-sm');
   const clearance=tokenPixels('--spacing-md');
   tip.style.left=Math.max(inset,Math.min(x+offset,innerWidth-tip.offsetWidth-inset))+'px';
   tip.style.top=(y+tip.offsetHeight+clearance<innerHeight?y+offset:y-tip.offsetHeight-inset)+'px';
   button.setAttribute('aria-describedby',tip.id);
  },1000);
 }
 main.querySelector('.type-scroll').addEventListener('keydown',event=>{if(event.key==='Escape')dismissTip()});
 for(const row of main.querySelectorAll('.type-table tbody tr')){
  const button=row.querySelector('.copy-style');
  const style=getComputedStyle(button);
  const family=style.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g,'');
  for(const value of [family,style.fontWeight,style.fontSize,style.lineHeight,style.letterSpacing==='normal'?'0px':style.letterSpacing]){
   row.insertCell().textContent=value;
  }
  const properties=['font-family','font-weight','font-size','line-height','letter-spacing'];
  if(style.textTransform!=='none')properties.push('text-transform');
  if(style.fontVariantNumeric!=='normal')properties.push('font-variant-numeric');
  const css=properties.map(property=>{
   const value=style.getPropertyValue(property);
   return property+': '+(property==='letter-spacing' && value==='normal'?'0px':value)+';';
  }).join('\n');
  row.addEventListener('click',async()=>{
   dismissTip();
   let copied=false;
   try{await navigator.clipboard.writeText(css);copied=true}
   catch{
    const field=document.createElement('textarea');
    field.value=css;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();
    copied=document.execCommand('copy');field.remove();button.focus({preventScroll:true});
   }
   dismissTip();
   const notice=document.querySelector('#notice');
   notice.textContent=copied?'Copied · '+button.textContent:'Could not copy the style';
   clearTimeout(timer);timer=setTimeout(()=>notice.textContent='',1600);
  });
  row.addEventListener('pointerenter',event=>{
   if(event.pointerType!=='touch')scheduleTip(button,event.clientX,event.clientY);
  });
  row.addEventListener('pointerleave',dismissTip);
  button.addEventListener('focus',()=>{
   if(button.matches(':focus-visible')){
    const bounds=button.getBoundingClientRect();scheduleTip(button,bounds.left,bounds.bottom);
   }
  });
  button.addEventListener('blur',dismissTip);
 }
}
function foundationValueLabel(cssVariable) {
 const name=cssVariable.slice(4,-1);
 return getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace(/px$/, ' px');
}
function showBorderRadii(){
 const scale=[
  ['radius-none',0],['radius-sm',6],['radius-md',8],['radius-lg (radius)',8],
  ['radius-xl',14],['radius-2xl',16],['radius-3xl',18],['radius-4xl',24],['radius-full',999]
 ];
 const exceptions=[2,4,12,24].map(value=>['out-of-scale/'+value,value]);
 function radiusGroup(title,entries){
  const items=entries.map(([name,value])=>
   '<li><div class="radius-preview" aria-hidden="true" style="border-radius:'+radiusValue(value,name)+'"></div>'+
   '<div class="radius-name">'+name+'</div><div class="radius-value">'+foundationValueLabel(radiusValue(value,name))+'</div></li>'
  ).join('');
  return '<section><h2>'+title+'</h2><ul class="radius-scale">'+items+'</ul></section>';
 }
 toc.replaceChildren();
 main.innerHTML='<h1>Border radii</h1>'+radiusGroup('Radius scale',scale)+radiusGroup('Out of scale',exceptions);
}
function showSpacing(){
 const entries=[
  ["3xs",2],
  ["2xs",4],
  ["xs",8],
  ["sm",12],
  ["md",16],
  ["lg",20],
  ["xl",24],
  ["2xl",32],
  ["3xl",40],
  ["4xl",48],
  ["5xl",64],
  ["6xl",80],
  ["7xl",96],
  ["8xl",112],
  ["9xl",128],
  ["10xl",144],
  ["out-of-scale/0,75",3],
  ["out-of-scale/1,375",5.5],
  ["out-of-scale/1,5",6],
  ["out-of-scale/1,75",7],
  ["out-of-scale/1,875",7.5],
  ["out-of-scale/2,125",8.5],
  ["out-of-scale/2,25",9],
  ["out-of-scale/2,375",9.5],
  ["out-of-scale/2,5",10],
  ["out-of-scale/3,5",14],
  ["out-of-scale/3,875",15.5],
  ["out-of-scale/5",5],
 ];
 function group(title,items){
  const body=items.map(([name,value])=>'<tr><th scope="row">'+name+'</th><td>'+foundationValueLabel(spacingValue(value))+'</td><td><span class="space-measure" style="width:'+spacingValue(value)+'" aria-hidden="true"></span></td></tr>').join('');
  return '<section><h2>'+title+'</h2><table class="spacing-table" aria-label="'+title+'"><thead><tr><th>Token</th><th>Value</th><th>Preview</th></tr></thead><tbody>'+body+'</tbody></table></section>';
 }
 toc.replaceChildren();
 main.innerHTML='<h1>Spacing</h1>'+group('Spacing scale',entries.filter(([name])=>!name.includes('/')))+group('Out of scale',entries.filter(([name])=>name.includes('/')).sort((a,b)=>a[1]-b[1]));
}
function showLayout(){
 const frames=[
  {label:'390 · Mobile',width:390,rail:0,content:350,across:2,block:350,height:351},
  {label:'700 · Tablet',width:700,rail:72,content:580,across:2,block:588,height:351},
  {label:'1100 · Desktop',width:1100,rail:72,content:980,across:4,block:980,height:465},
  {label:'1280 · Desktop',width:1272,rail:64,content:1160,across:4,block:1160,height:465},
  {label:'1280+ · Centered',width:1763,rail:64,content:1160,across:4,block:1160,height:465},
  {label:'1280+ · Wide table',width:1763,rail:64,content:1160,across:4,block:1698,height:668}
 ];
 toc.replaceChildren();
 main.innerHTML='<h1>Layout</h1><section><h2>Page structure</h2><ol class="layout-rules">'+
  '<li><strong>Reserve space for navigation.</strong> At 390 px, use a 48 px top bar. The 700 and 1100 px examples use a 72 px left rail; the desktop examples labelled 1280 and above use 64 px.</li>'+
  '<li><strong>Place the grid inside the workspace.</strong> Use 12 columns with 16 px gutters. At 390 px, leave 20 px on both sides. At 700 and 1100 px, leave 24 px. On large desktops, center a 1160 px container: twelve 82 px columns and eleven 16 px gutters.</li>'+
  '<li><strong>Arrange the metric cards.</strong> In the 390 and 700 px examples, each card spans six columns. From the 1100 px example, each spans three. Use a 16 px gap between cards in both directions. The sample cards are 140 px tall with 16 px corners and the <code>--shadow-4</code> shadow.</li>'+
  '<li><strong>Place the next section 40 px below the last card.</strong> Align it to the content container. The 700 px example gives the lower panel 20 px side margins. For a wide table on a large desktop, extend only that section to the workspace edges and keep the cards centered.</li></ol></section>'+
  '<section><h2>Vertical spacing</h2><p>Measure from the top of the viewport at the initial scroll position to the top of the breadcrumb link or title line box.</p><ul class="layout-rules">'+
  '<li><strong>Nested page with a breadcrumb.</strong> Align the link 20 px from the top, as on Campaigns. At viewport widths of 420 px or less, align it at 64 px: the 44 px mobile navigation allowance plus 20 px. Count the navigation space once.</li>'+
  '<li><strong>Top-level page.</strong> Align the title 32 px from the top, as on Ads overview. When the workspace is 600 px wide or narrower, use 20 px. Measure workspace width after reserving space for the sidebar.</li>'+
  '<li><strong>Page header to first section.</strong> Leave 32 px (<code>--spacing-2xl</code>) from the bottom of the title line box to the first section. If the header includes a description, measure from its last line.</li>'+
  '<li><strong>Adjacent sections.</strong> Leave 40 px (<code>--spacing-3xl</code>) between the bottom of one section and the top of the next. The 16 px gap between rows of metric cards is internal to the first section.</li></ul></section>'+
  '<section><h2>Layout examples</h2><div class="layout-controls"><label><select data-doc-prepend="Frame" aria-label="Layout frame">'+frames.map((f,i)=>'<option value="'+i+'">'+f.label+'</option>').join('')+'</select></label>'+toggleProperty('Show grid',true)+'</div><figure class="layout-figure"><div class="layout-canvas"></div><figcaption aria-live="polite"></figcaption></figure></section>';
 const picker=main.querySelector('.layout-controls select'),grid=main.querySelector('.layout-controls input');
 picker.value='3';
 function draw(){
  const f=frames[Number(picker.value)],workspace=f.width-f.rail,x=f.rail+(workspace-f.content)/2;
  const gutter=16,col=(f.content-11*gutter)/12,card=(f.content-(f.across-1)*gutter)/f.across;
  const titleHeight=28,cardHeight=140;
  const headerGap=tokenPixels('--spacing-2xl'),sectionGap=tokenPixels('--spacing-3xl');
  const titleY=(f.rail?0:48)+(workspace<=600?20:32);
  const cardsY=titleY+titleHeight+headerGap;
  const rows=4/f.across;
  const cardsBottom=cardsY+rows*cardHeight+(rows-1)*gutter;
  const blockY=cardsBottom+sectionGap;
  const frameHeight=Math.max(917,blockY+f.height+24);
  const rect=(x,y,w,h,fill,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
  function dimension(top,gap){
    const lineX=x+8;
    const fontSize=Math.max(14,Math.round(f.width/80));
    return '<g class="layout-dimension" fill="var(--primary-strong)">'+
      '<path d="M'+(lineX-4)+' '+top+'h8m-4 0v'+gap+'m-4 0h8" fill="none" stroke="currentColor" style="color:var(--primary-strong)" vector-effect="non-scaling-stroke"/>'+
      '<text x="'+(lineX+10)+'" y="'+(top+gap/2)+'" dominant-baseline="central" font-size="'+fontSize+'">'+gap+' px</text></g>';
  }
  let art=rect(0,0,f.width,frameHeight,'var(--secondary)')+(f.rail?rect(0,0,f.rail,frameHeight,'var(--card)'):rect(0,0,f.width,48,'var(--card)'));
  for(let i=0;i<4;i++){
    const left=x+(i%f.across)*(card+gutter),top=cardsY+Math.floor(i/f.across)*(cardHeight+gutter);
    art+='<foreignObject x="'+left+'" y="'+top+'" width="'+card+'" height="'+cardHeight+'" overflow="visible"><div xmlns="http://www.w3.org/1999/xhtml" class="layout-metric-tile"></div></foreignObject>';
  }
  art+=rect(f.rail+(workspace-f.block)/2,blockY,f.block,f.height,'var(--card)',f.block>f.content?0:16);
  if(grid.checked)for(let i=0;i<12;i++)art+=rect(x+i*(col+gutter),f.rail?0:48,col,frameHeight-(f.rail?0:48),'color-mix(in srgb,var(--primary) 5%,transparent)');
  art+='<text x="'+x+'" y="'+(titleY+titleHeight/2)+'" dominant-baseline="central" font-size="26" fill="var(--foreground)">Page title</text>';
  art+=dimension(titleY+titleHeight,headerGap)+dimension(cardsBottom,sectionGap);
  main.querySelector('.layout-canvas').innerHTML='<svg role="img" aria-label="'+f.label+'. Page title, 32 px to the metric cards, then 40 px to the next section." viewBox="0 0 '+f.width+' '+frameHeight+'">'+art+'</svg>';
  main.querySelector('figcaption').textContent='Frame '+f.width+' × '+frameHeight+' px · Content '+f.content+' px · Cards '+card+' × 140 px · Lower section '+f.block+' px wide';
 }
 picker.onchange=grid.onchange=draw;draw();
}

function showLibraryHome() {
  toc.replaceChildren();
  main.innerHTML = `<header class="welcome-heading">
    <h1>MAVAM Design Library</h1>
    <p>Explore the foundations, components and interaction patterns used in the Merchant portal and Lender console.</p>
    <a class="nova-demo" data-variant="Secondary" data-size="32" href="../index.html">Open prototype <span class="chevron" aria-hidden="true"></span></a>
  </header>
  <section class="welcome-foundations" aria-labelledby="welcome-foundations-title">
    <h2 id="welcome-foundations-title">Foundations</h2><div class="welcome-foundation-links"></div>
  </section>
  <section aria-labelledby="welcome-components-title">
    <h2 id="welcome-components-title">Components</h2><div class="welcome-groups"></div>
  </section>`;
  const foundations = main.querySelector('.welcome-foundation-links');
  const groups = main.querySelector('.welcome-groups');
  let list = foundations;
  for (const item of document.querySelector('aside nav').children) {
    if (item.matches('small.component-group-title')) {
      const group = document.createElement('section');
      const title = document.createElement('h3');
      title.textContent = item.textContent;
      list = document.createElement('div');
      group.append(title, list);
      groups.append(group);
    } else if (item.matches('a[href^="#"]')) {
      const link = item.cloneNode(true);
      link.removeAttribute('aria-current');
      list.append(link);
    }
  }
}

const pages={home:showLibraryHome,"ads-page-states":showAdsPageStates,...catalogPages,...controlPages,skeleton:showSkeletonPage,"split-button":showSplitButtonPage,"alert-banner":showAlertBannerPage,"recommendation-card":showRecommendationPage,...Object.fromEntries(Object.keys(stateExamples).map(id=>[id,renderStatePage])),"sign-in-card":showEntryPage,"organization-chooser":showEntryPage,"entry-form-controls":showEntryPage,"code-input":showCodeInputPage,card:showCardPage,field:showFieldWrapper,"members-roles":showMembersRolesPage,"invite-dialog":showInviteDialogPage,slider:showSliderPage,pagination:showPaginationPage,checkbox:showCheckboxPage,table:showTablePage,"page-shell":showPageShell,tooltip:showTooltipPage,"info-tip":showInfoTipPage,button:showButtonPage,"kpi-tile":showKpiPage,levels:showLevels,motion:showMotion,layout:showLayout,badge:showBadges,'status-badge':()=>showBadges(true),color:showColors,typography:showTypography,'border-radii':showBorderRadii,spacing:showSpacing};
let current='',timer;function route(){
 if(/^#connect-card\/(states|3)$/.test(location.hash))history.replaceState(history.state,'','#connect-card');
 if(/^#column-picker\/[0-9]+$/.test(location.hash))history.replaceState(history.state,'','#column-picker');
 if(location.hash==='#badge/status')history.replaceState(history.state,'','#status-badge');if(location.hash==='#shadows')history.replaceState(history.state,'','#levels');if(location.hash==='#menu')history.replaceState(history.state,'','#page-shell');const [p,anchor]=location.hash.slice(1).split('/'),page=Object.hasOwn(pages,p)?p:(p?'badge':'home');if(current!==page || page==='table' || page==='alert-banner' || page==='members-roles' || page==='invite-dialog' || Object.hasOwn(stateExamples,page) || page==='field' || page==='page-shell' || page==='card' || page==='entry-form-controls' || page==='code-input'){hideHelpTooltip();current=page;main.className=page+'-page';pages[page]();document.title=main.querySelector('h1').textContent+' · Design system';}const navLinks=Array.from(document.querySelectorAll('aside a[href^="#"]'));const activeLink=navLinks.find(a=>a.hash===location.hash)||navLinks.find(a=>a.hash==='#'+page);navLinks.forEach(a=>a===activeLink?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(page==='color'){
 const field=main.querySelector('input[type=search]');let token='';
 if(anchor){try{token=decodeURIComponent(anchor)}catch{token=''}}
 field.dispatchEvent(new CustomEvent('color-route',{detail:token}));
 }
 if(page==='connect-card')syncConnectCard(anchor);
 else if(page==='action-list')syncActionList(anchor);
 else if(page==='tabs')syncTabsExample(anchor);
 else if(Object.hasOwn(catalogPages,page))syncStoryRoute(page,anchor);
 if((page==='table'||page==='side-inspector'||page==='invite-dialog'||page==='members-roles')&&matchMedia('(max-width:700px)').matches)main.scrollIntoView();else if(anchor&&page==='badge')document.getElementById(anchor)?.scrollIntoView();else window.scrollTo(0,0)}
main.addEventListener('click',async e=>{let b=e.target.closest('button');if(!b)return;
 if(b.dataset.copy){let msg='Copied '+b.dataset.copy;try{await navigator.clipboard.writeText(b.dataset.copy)}catch{let t=document.createElement('textarea');t.value=b.dataset.copy;document.body.append(t);t.select();if(!document.execCommand('copy'))msg='HEX: '+b.dataset.copy;t.remove();b.focus()}document.querySelector('#notice').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>document.querySelector('#notice').textContent='',1600)}});
window.addEventListener('hashchange',route);route();

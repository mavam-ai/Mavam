function specFields(fields){
 return '<dl class="component-fields">'+fields.map(([key,value])=>'<dt>'+html(key)+'</dt><dd>'+html(String(value))+'</dd>').join('')+'</dl>';
}
function selectProperty(name,values){
 return '<label><select data-doc-prepend name="'+name+'">'+values.map(v=>'<option>'+html(v)+'</option>').join('')+'</select></label>';
}
function toggleProperty(name,checked=false,id){
 return '<label class="kit-switch-label"><input type="checkbox" role="switch" class="kit-switch" name="'+html(name)+'"'+
   (id?' id="'+html(id)+'"':'')+(checked?' checked':'')+'> '+html(name)+'</label>';
}
function buttonVariant(height,variant,state){return buttonVariants.find(v=>v[0]===height&&v[1]===variant&&v[2]===state)}
function showButtonPage(){
 toc.replaceChildren();
 const variants=['Primary','Secondary','Outline','Ghost','Destructive','Link'];
 const states=['Default','Hover & Active','Focus','Disabled','Invalid'];
 main.innerHTML='<h1>Button</h1><section><h2>Variants and states</h2><form class="component-controls">'+
  selectProperty('Size',['32','36','28','24'])+selectProperty('State',states)+
  ['Left icon','Right icon','Spinner'].map(n=>toggleProperty(n)).join('')+
  '</form><div class="component-stage button-gallery">'+variants.map(name=>
   '<button type="button" class="nova-demo" data-variant="'+name+'"></button>').join('')+'</div></section>'+
  '<section><h2>Specification</h2><div class="component-controls">'+selectProperty('Variant',variants)+'</div><div class="button-readout"></div></section>'+
  '<section><h2>Component properties</h2>'+specFields([
  ['Size','24, 28, 32 and 36 px. The preview opens at 32 px.'],
  ['Variant',variants.join(', ')],['State',states.join(', ')+'. Hover and Active share one Figma variant.'],
  sharedFocusSpec,
  ['Primary fill','Hover and active use --primary-strong at full opacity.'],
  ['Secondary fill','Hover and active use --accent-strong at full opacity, including the label and icons.'],
  ['Link','Keep the label free of underlining in every state. Hover and active use --primary-strong.'],
  ['Destructive fill','Use --destructive at 15% opacity. Hover and active use 30%. Apply the tint to the background only.'],
  ['Icon slots','Left and right icons can be shown and swapped independently. Both slots use a dashed square by default.'],
  ['Spinner','Independent leading slot before the left icon. Both icon slots and the spinner are initially hidden.'],
  ['Label','Editable text layer. Width follows the label and visible slots.'],
  ['Semantics','Use a native button for an action. Disabled suppresses activation. Focus must remain visible during keyboard navigation.']
  ])+'</section>';
 const form=main.querySelector('form'),control=form.elements;
 const buttons=main.querySelectorAll('.button-gallery button'),specVariant=main.querySelector('select[name=Variant]');
 function refresh(){
  const state=control.State.value;
  const slots=[['Spinner','spinner'],['Left icon','square'],['Right icon','square']];
  const icon=([name,style])=>control[name].checked?'<i aria-hidden="true" class="nova-'+style+'"></i>':'';
  for(const b of buttons){
   b.disabled=state==='Disabled';
   b.innerHTML=icon(slots[0])+icon(slots[1])+html(b.dataset.variant)+icon(slots[2]);b.style.setProperty('--icon-size',control.Size.value==='24'?'var(--size-12)':'var(--size-16)');b.dataset.size=control.Size.value;
   delete b.dataset.preview;delete b.dataset.focusPreview;
   if(state!=='Default')b.dataset.preview=state==='Hover & Active'?'hover':state.toLowerCase();
   if(state==='Focus'||state==='Invalid')b.dataset.focusPreview=b.dataset.preview;
  }
  updateSpec();
 }
 function updateSpec(){
  const state=control.State.value,record=buttonVariant(control.Size.value,specVariant.value,state),s=buttonSizes[record[3]],p=buttonPaints[record[4]];
  const token=v=>v?[v[0],v[1]].filter(Boolean).join(' · '):'None';
  main.querySelector('.button-readout').innerHTML=specFields([
   ['Selected variant',[specVariant.value,control.Size.value,state].join(' / ')],
   ['Height / radius',s.height+' px / '+s.radius+' px'],['Padding · top, right, bottom, left',s.padding.join(' / ')+' px'],
   ['Slot gap / icon size',s.gap+' px / '+(control.Size.value==='24'?12:16)+' px'],
   ['Label','Onest '+s.weight+' · '+s.fontSize+' / '+s.lineHeight+' px'],
   ['Fill',token(p.background)],['Label color',token(p.foreground)],['Stroke',p.border?p.borderWidth+' px · '+token(p.border):'None'],
   ['State effects',Math.round(p.opacity*100)+'% opacity · '+(p.shadow.length?p.shadow.map(([x,y,r,spread,c])=>[x,y,r,spread].map(n=>n+'px').join(' ')+' rgba('+c.join(', ')+')').join(', '):'no shadow')]
  ]);
 }
 form.oninput=refresh;form.onsubmit=e=>e.preventDefault();specVariant.onchange=updateSpec;
 refresh();
}
const spendHelp='How much you spent on ads over the last complete calendar month across the ad platforms in your monthly plan, shown against your monthly budget cap. Spend outside the plan (like GrabAds) is tracked in the provider comparison instead, once that platform is connected.';
function showKpiPage(){
 toc.replaceChildren();
 main.innerHTML='<h1>KPI Tile</h1><section><h2>Preview</h2><form class="component-controls">'+
  [['Label','Spend'],['Value',kpiTrend.monthly('spend')],['Supporting text / basis','of $1,100 monthly cap']].map(([n,v])=>'<label>'+n+' <input name="'+n+'" value="'+v+'"></label>').join('')+
  toggleProperty('show plot',true)+toggleProperty('Show info tip',true)+toggleProperty('show trend badge',true)+'</form>'+
  '<div class="component-stage"><article class="kpi-demo"></article></div></section>'+
  '<section><h2>Specification</h2>'+specFields([
   ['show plot · on','249 × 190 px reference. Header, value, caption, sparkline and Plot link.'],
   ['show plot · off','249 × 126 px reference. Compact tile with header, value and caption.'],
   ['Container','White surface · radius-2xl (16 px) · --shadow-4. Top padding 16 px; header and value have 16 px horizontal insets.'],
   ['Spacing','The preview header starts 16 px from the top; the 24 px title line places the value at 56 px. 16 px between the major groups; 4 px between title and info icon; 2 px between value and caption.'],
   ['Label / Value / Supporting text','Three editable text properties. Defaults are Title, KPI and caption.'],
   ['Title','Spend preview: Onest Regular 16/24 px · muted foreground. Optional 16 px help trigger.'],
   ['Value','Onest Regular 36/40 px · −1 px tracking · foreground.'],
   ['Supporting text / basis','Onest Regular 12/16 px · muted foreground. Use for the period, unit or attribution basis.'],
   ['Change badge','Nested TrendBadge, 48 × 16 px in the reference. Default sample: down, 4.6%, destructive fill.'],
   ['Chart and action','The sparkline spans the tile width. Plot uses Button / Link at 24 px with a trailing 12 px icon. Hover uses --primary-strong. Activating Plot opens the full-screen chart.'],
   ['Properties','All three switches default to on. The show plot switch controls the sparkline and Plot link. Show info tip controls the help icon. The show trend badge switch controls the change badge in both tile sizes.']
  ])+'</section>';
 const form=main.querySelector('form'),c=form.elements,tile=main.querySelector('.kpi-demo');
 function draw(){
  hideHelpTooltip();
  kpiTrend.clearReadout();
  const plot=c['show plot'].checked;
  tile.classList.toggle('compact',!plot);
  tile.innerHTML='<div class="kpi-head"><span>'+html(c.Label.value)+'</span>'+(c['Show info tip'].checked?helpTrigger('About '+c.Label.value,spendHelp):'')+
   (c['show trend badge'].checked?'<span class="kpi-change">'+uiGlyph('kpi-imgArrowDown',16,'Decrease')+''+Math.abs(kpiTrend.change('spend')).toFixed(1)+'%</span>':'')+'</div>'+
   '<div class="kpi-number">'+html(c.Value.value)+'</div><div class="kpi-caption">'+html(c['Supporting text / basis'].value)+'</div>'+
   (plot?'<div id="kpi-mini-spend" class="mini-trend" tabindex="0" role="group" aria-label="Weekly ad spend. Use arrow keys to explore."></div>':'')+
   (plot?'<button class="nova-demo kpi-plot" data-size="24" type="button" data-variant="Link" aria-haspopup="dialog" aria-controls="trend-dialog">Plot<svg class="kpi-plot-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11 3C11.0294 3 11.058 3.00296 11.086 3.00781C11.0895 3.00843 11.0932 3.00858 11.0967 3.00928C11.1046 3.01083 11.1123 3.01321 11.1201 3.01514C11.1286 3.01723 11.1372 3.01895 11.1455 3.02148C11.1553 3.02446 11.1648 3.02819 11.1743 3.03174C11.1792 3.03355 11.1842 3.03514 11.189 3.03711C11.1968 3.04029 11.2044 3.04381 11.2119 3.04736C11.2343 3.05783 11.256 3.07003 11.2769 3.08398C11.3327 3.12118 11.3806 3.16912 11.4175 3.2251C11.4401 3.25931 11.4574 3.29585 11.4707 3.3335C11.4731 3.34018 11.476 3.3467 11.4781 3.35352C11.4811 3.36366 11.4834 3.37399 11.4859 3.38428C11.4947 3.42146 11.5 3.46011 11.5 3.5V6.5C11.5 6.77612 11.2761 6.99997 11 7C10.7239 7 10.5 6.77614 10.5 6.5V4.70703L7.10354 8.10352C6.90828 8.29877 6.59177 8.29876 6.39651 8.10352L4.25002 5.95703L1.35354 8.85352C1.15828 9.04877 0.841772 9.04876 0.646508 8.85352C0.451245 8.65825 0.451245 8.34175 0.646508 8.14648L3.89651 4.89648L3.93459 4.8623C4.13098 4.70215 4.42049 4.71343 4.60354 4.89648L6.75002 7.04297L9.79299 4H8.00002C7.72388 4 7.50002 3.77614 7.50002 3.5C7.50002 3.22386 7.72388 3 8.00002 3H11Z"/></svg></button>':'');
  const mini=tile.querySelector('.mini-trend');
  if(mini)kpiTrend.renderMini(mini,'spend');
 }
 form.oninput=draw;form.onsubmit=e=>e.preventDefault();draw();
 tile.onclick=e=>{
  const button=e.target.closest('.kpi-plot');
  if(button)kpiTrend.openPlot('spend',button);
 };
}

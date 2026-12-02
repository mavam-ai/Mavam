function uiGlyph(name, size=16, label='') {
  const semantics=label ? 'role="img" aria-label="'+label+'"' : 'aria-hidden="true"';
  return '<svg class="ui-glyph" '+semantics+' focusable="false" style="--glyph-size:var(--size-'+size+')"><use href="#glyph-'+name+'"></use></svg>';
}

(() => {
  const id = key => document.getElementById(key);
  const plot = id('trend-dialog'), weeksDialog = id('weeks-dialog');
  const primary = id('trend-metric'), secondary = id('trend-compare'), mode = id('trend-mode');
  const interval = id('trend-step'), range = id('trend-range'), previous = id('trend-prior');
  const from = id('week-from'), to = id('week-to');
  const graph = id('trend-graph');
  const palette = ['var(--viz-series-1)', 'var(--viz-series-2)', 'var(--viz-series-3)', 'var(--viz-series-4)'];
  const labels = {spend:'Spend', customers:'Customers', value:'Conversion value', impressions:'Impressions', clicks:'Clicks', cac:'CAC', roas:'ROAS', ctr:'CTR', cpc:'CPC', cpm:'CPM'};
  // Weekly additive measures: spend (USD), attributed purchases, conversion value (USD), impressions, clicks.
  const weeks = [
    [188,40,442,32100,684], [215,47,560,36900,771], [197,48,510,33100,758],
    [247,50,593,40700,834], [223,55,622,35800,819], [268,54,645,44200,945],
    [205,52,603,32800,766], [224,49,588,37800,812], [211,54,602,35100,797],
    [256,51,596,42500,879], [232,59,686,38200,905], [185,42,444,30700,693]
  ].map(([spend,customers,value,impressions,clicks]) => ({spend,customers,value,impressions,clicks}));
  const day = 86400000, first = Date.UTC(2026,2,9);
  const dates = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
  const date = (week,offset=0) => dates.format(first + (week*7 + offset)*day);
  const period = (a,b) => date(a)+' – '+date(b,6);
  function aggregate(start,end,weight=()=>1) {
    const total = {spend:0,customers:0,value:0,impressions:0,clicks:0};
    for(let i=start;i<=end;i++) for(const key of Object.keys(total)) total[key] += weeks[i][key]*weight(i);
    return {...total,cac:total.spend/total.customers,roas:total.value/total.spend,ctr:100*total.clicks/total.impressions,cpc:total.spend/total.clicks,cpm:1000*total.spend/total.impressions};
  }
  function format(key,value,compact=false) {
    if (key==='roas') return value.toFixed(2)+'×';
    if (key==='ctr') return value.toFixed(2)+'%';
    const money=['spend','value','cac','cpc','cpm'].includes(key);
    const decimals=money && (!['spend','value'].includes(key) || !Number.isInteger(value)) ? 2 : 0;
    return (money?'$':'')+value.toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals,notation:compact && value>=1000?'compact':'standard'});
  }
  function buckets(a,b,size) {
    const result=[];
    for(let i=a;i<=b;i+=size) {
      const last=Math.min(i+size-1,b);
      result.push({start:i,end:last,values:aggregate(i,last)});
    }
    return result;
  }
  const weekly=buckets(0,11,1);
  const may=aggregate(7,11,i=>i===7?3/7:1);
  const current=aggregate(8,11), priorFour=aggregate(4,7);
  // Cubic Hermite interpolation with harmonic-mean tangents preserves local extrema.
  function curve(points) {
    let path='M '+points[0].join(' ');
    const slopes=points.slice(1).map(([x,y],i)=>(y-points[i][1])/(x-points[i][0]));
    const tangent=i=>{
      if(i===0) return slopes[0];
      if(i===points.length-1) return slopes[i-1];
      const a=slopes[i-1], b=slopes[i];
      return a*b<=0 ? 0 : 2*a*b/(a+b);
    };
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1], [xx,yy]=points[i], d=(xx-x)/3;
      path+=' C '+[x+d,y+d*tangent(i-1),xx-d,yy-d*tangent(i),xx,yy].join(' ');
    }
    return path;
  }
  function axisMax(value) {
    const magnitude=10**Math.floor(Math.log10(value || 1));
    return Math.ceil(value/magnitude*2)/2*magnitude || 1;
  }
  const chartStates=new WeakMap();
  let activeHost=null, activeIndex=0;
  function clearReadout() {
    if (!activeHost) return;
    activeHost.querySelector('.focus-layer')?.replaceChildren();
    activeHost.removeAttribute('aria-describedby');
    activeHost=null;
    id('plot-readout').hidden=id('tile-readout').hidden=true;
  }
  const dot=(x,y,c,r='var(--chart-point-radius)')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="var(--card)" stroke-width="var(--stroke-1-5)"/>';
  const line=(x,y,xx,yy,c)=>'<line x1="'+x+'" y1="'+y+'" x2="'+xx+'" y2="'+yy+'" stroke="'+c+'"/>';
  const svgText=(x,y,s,align='start',color='')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" '+(color?'style="fill:'+color+'"':'')+'>'+s+'</text>';
  function inspectPoint(host,index) {
    const st=chartStates.get(host);
    if(!st?.lines.length) return;
    if(activeHost!==host) clearReadout();
    activeHost=host; activeIndex=index;
    const {mini,lines,groups,indexed,top,bottom}=st, x=lines[0].points[index][0];
    const box=id(mini?'tile-readout':'plot-readout');
    const tooltipRoot=host.closest('dialog') || document.body;
    if(box.parentElement!==tooltipRoot)tooltipRoot.append(box);
    const compact=host.hasAttribute('data-spend');
    box.classList.toggle('compact',compact);
    host.setAttribute('aria-describedby',box.id);
    const group=groups[index];
    host.querySelector('.focus-layer').innerHTML=(st.horizontal?line(st.left,lines[0].points[index][1],st.right,lines[0].points[index][1],'var(--chart-crosshair)'):line(x,top,x,bottom,'var(--chart-crosshair)'))+lines.map(s=>dot(...s.points[index],s.color)).join('');
    if(compact) box.innerHTML=period(group.start,group.end)+' · <b>'+format('spend',lines[0].values[index])+'</b>';
    else box.innerHTML='<strong>'+period(group.start,group.end)+'</strong><div class="tip-values">'+lines.map(s=>{
      const value=s.values[index];
      return '<div class="tip-row"><i class="trend-swatch" style="--series:'+s.color+'"></i>'+s.label+'<b>'+format(s.key,value)+(indexed?' · '+Math.round(value/s.values[0]*100):'')+'</b></div>';
    }).join('')+'</div>';
    const prior=lines.find(s=>s.prior);
    if(prior) box.innerHTML+='<div class="tip-date">Previous: '+period(prior.groups[index].start,prior.groups[index].end)+'</div>';
    box.hidden=false;
    const rect=host.getBoundingClientRect(), px=rect.left+x, py=rect.top+Math.min(...lines.map(s=>s.points[index][1]));
    const inset=tokenPixels('--spacing-xs');
    const offset=tokenPixels('--spacing-sm');
    const belowGap=tokenPixels('--spacing-14');
    const left=Math.min(Math.max(inset,px-box.offsetWidth/2),innerWidth-box.offsetWidth-inset);
    const y=py-box.offsetHeight-offset;
    box.style.left=left+'px';
    box.style.top=Math.min(innerHeight-box.offsetHeight-inset,Math.max(inset,y>=inset?y:py+belowGap))+'px';
  }
  function connectGraph(host) {
    function pick(e){
      const st=chartStates.get(host);
      if(!st) return;
      if(st.periodAt){inspectPoint(host,st.periodAt(e));return}
      const index=Math.round((e.clientX-host.getBoundingClientRect().left-st.left)/Math.max(1,st.right-st.left)*(st.groups.length-1));
      inspectPoint(host,Math.max(0,Math.min(st.groups.length-1,index)));
    }
    host.addEventListener('pointermove',pick);
    host.addEventListener('pointerdown',pick);
    host.addEventListener('pointerleave',()=>{if(activeHost===host) clearReadout();});
    host.addEventListener('focus',()=>inspectPoint(host,chartStates.get(host).groups.length-1));
    host.addEventListener('blur',clearReadout);
    host.addEventListener('keydown',e=>{
      const last=chartStates.get(host).groups.length-1;
      const steps={Home:0,End:last,ArrowLeft:Math.max(0,activeIndex-1),ArrowRight:Math.min(last,activeIndex+1)};
      if(Object.hasOwn(steps,e.key)){e.preventDefault();inspectPoint(host,steps[e.key]);}
      else if(e.key==='Escape' && activeHost===host){clearReadout();}
    });
  }
  function plotBounds(host,leftInset,rightInset,indexed) {
    if(host===graph && inlineHost?.closest('.chart-page')){
      const inset=tokenPixels(indexed?'--size-56':'--size-40');
      return [inset,host.clientWidth-inset];
    }
    return [leftInset,host.clientWidth-rightInset];
  }
  function draw(host,groups,lines,{mini=false,indexed=false,stacked=false,unfilled=false,bounds}={}) {
    const w=host.clientWidth, h=host.clientHeight;
    if(!w || !h) return;
    if(activeHost===host) clearReadout();
    const [left,right]=bounds ?? (mini?[1,w-1]:plotBounds(host,w<480?49:61,indexed?58:10,indexed));
    const top=unfilled?1:mini?5:12, bottom=h-(unfilled?1:mini?3:27);
    const lanes=stacked?2:1, gap=stacked?40:0, height=(bottom-top-gap)/lanes;
    let axes='',defs='',fills='',paths='';
    const x=i=>groups.length===1?(left+right)/2:left+(right-left)*i/(groups.length-1);
    for(let lane=0;lane<lanes;lane++){
      const members=lines.filter(s=>!stacked || s.lane===lane);
      const yy=top+lane*(height+gap);
      const scale=(s,n)=>indexed?100*n/s.values[0]:n;
      const values=members.flatMap(s=>s.values.map(v=>scale(s,v)));
      const min=Math.min(...values),max=Math.max(...values),span=Math.max(max-min,max*.04);
      const lo=mini?min-span*.25:0, hi=mini?max+span*.22:axisMax(max*1.035);
      const y=n=>yy+height*(1-(n-lo)/(hi-lo));
      if(!mini) {
        for(let j=0;j<=4;j++){
          const tick=hi*j/4, pos=y(tick);
          axes+=line(left,pos,right,pos,'var(--chart-grid)');
          const value=(s)=>indexed?tick*s.values[0]/100:tick;
          axes+=svgText(left-8,pos+3,format(members[0].key,value(members[0]),true),'end',indexed?members[0].color:'');
          if(indexed) axes+=svgText(right+7,pos+3,format(lines[1].key,value(lines[1]),true),'start',lines[1].color);
        }
        if(stacked) axes+=svgText(left+5,yy+12,members[0].label,'start',members[0].color);
      }
      for(const s of members){
        s.points=s.values.map((v,i)=>[x(i),y(scale(s,v))]);
        const path=curve(s.points), grad='area-'+host.id+'-'+lines.indexOf(s);
        defs+='<linearGradient id="'+grad+'" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="'+s.color+'" stop-opacity="'+(mini?'.18':'.07')+'"/><stop offset="1" stop-color="'+s.color+'" stop-opacity="0"/></linearGradient>';
        if(!unfilled && !s.prior && groups.length>1) fills+='<path d="'+path+' L '+x(groups.length-1)+' '+(yy+height)+' L '+x(0)+' '+(yy+height)+' Z" fill="url(#'+grad+')" />';
        paths+='<path class="series-line" fill="none" d="'+path+'" stroke="'+s.color+'" stroke-width="var(--stroke-2)" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" '+(s.prior?'stroke-dasharray="5 4"':'')+'/>';
        if(groups.length===1) paths+=dot(...s.points[0],s.color,'var(--size-4)');
      }
    }
    if(!mini){
      const stride=Math.max(1,Math.ceil(groups.length/Math.max(2,Math.floor((right-left)/58))));
      groups.forEach((g,i)=>{
        if(i===groups.length-1 || (i%stride===0 && (i===0 || groups.length-1-i>=stride))) axes+=svgText(x(i),h-5,date(g.start),'middle');
      });
    }
    host.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><defs>'+defs+'</defs>'+axes+fills+paths+'<g class="focus-layer"></g></svg>';
    chartStates.set(host,{groups,lines,mini,indexed,top,bottom,left,right});
  }

  function drawBars(host,groups,lines,{indexed,stacked,bounds},horizontal){
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    clearReadout();
    const [left,right]=bounds ?? plotBounds(host,w<480?48:61,12,indexed);
    const top=14,bottom=h-28;
    const lanes=stacked?2:1,gap=stacked?32:0,laneHeight=(bottom-top-gap)/lanes;
    let markup='';
    for(let lane=0;lane<lanes;lane++){
      const members=lines.filter(s=>!stacked||s.lane===lane),y0=top+lane*(laneHeight+gap);
      const scaled=(s,v)=>indexed?100*v/s.values[0]:v;
      const limit=axisMax(Math.max(...members.flatMap(s=>s.values.map(v=>scaled(s,v))))*1.035);
      const band=(horizontal?laneHeight:right-left)/groups.length;
      for(let j=0;j<=4;j++){
        const x=left+(right-left)*j/4,y=y0+laneHeight*(1-j/4);
        const tick=indexed?Math.round(limit*j/4):format(members[0].key,limit*j/4,true);
        markup+=horizontal?line(x,y0,x,y0+laneHeight,'var(--chart-grid)')+svgText(x,y0+laneHeight+15,tick,'middle'):
          line(left,y,right,y,'var(--chart-grid)')+svgText(left-8,y+3,tick,'end');
      }
      if(stacked)markup+=svgText(left+4,y0+10,members[0].label,'start',members[0].color);
      members.forEach((s,k)=>{
        s.points=[];
        groups.forEach((g,i)=>{
          const offset=i*band+band*.14+k*band*.72/members.length,thickness=band*.72/members.length;
          const length=scaled(s,s.values[i])/limit*(horizontal?right-left:laneHeight);
          const x=horizontal?left:left+offset,y=horizontal?y0+offset:y0+laneHeight-length;
          s.points.push(horizontal?[x+length,y+thickness/2]:[x+thickness/2,y]);
          markup+='<rect data-period="'+i+'" x="'+x+'" y="'+y+'" width="'+(horizontal?length:thickness)+'" height="'+(horizontal?thickness:length)+'" rx="var(--radius-2)" fill="'+s.color+'" opacity="'+(s.prior ? 0.55 : 1)+'"/>';
        });
      });
      const stride=Math.max(1,Math.ceil((horizontal?17:55)/band));
      groups.forEach((g,i)=>{if(i%stride===0)markup+=horizontal?svgText(left-6,y0+(i+.5)*band+3,date(g.start),'end'):svgText(left+(i+.5)*band,y0+laneHeight+15,date(g.start),'middle')});
    }
    host.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+markup+'<g class="focus-layer"></g></svg>';
    chartStates.set(host,{groups,lines,indexed,top,bottom,left,right,horizontal,periodAt(e){
      if(e.target.hasAttribute('data-period'))return Number(e.target.dataset.period);
      const r=host.getBoundingClientRect(),dy=Math.max(0,e.clientY-r.top-top);
      const fraction=horizontal?(dy-Math.min(lanes-1,Math.floor(dy/(laneHeight+gap)))*(laneHeight+gap))/laneHeight:(e.clientX-r.left-left)/(right-left);
      return Math.max(0,Math.min(groups.length-1,Math.floor(fraction*groups.length)));
    }});
  }

  function series(key,groups,lane=0,prior=false) {
    return {key,groups,lane,prior,label:labels[key]+(prior?' · previous':''),color:palette[lane+(prior?2:0)],values:groups.map(g=>g.values[key])};
  }
  // The card and the modal share this weekly series and aggregation functions.
  function renderMini(host,key){
    host.dataset.metric=key;
    draw(host,weekly,[series(key,weekly)],{mini:true});
    connectGraph(host);
  }
  window.kpiTrend={
    renderMini,openPlot,clearReadout,buckets,format,period,
    renderLine(host,groups,key){
      if(!chartStates.has(host))connectGraph(host);
      draw(host,groups,[series(key,groups)]);
    },
    monthly:key=>format(key,may[key]),
    change:key=>(current[key]/priorFour[key]-1)*100
  };
  connectGraph(graph);
  const layout=plot.querySelector('.trend-layout'),closeButton=id('close-trend');
  let inlineHost=null, chartType='Line';
  function placeLayout(container){
    container.prepend(layout);
    const inline=container!==plot;
    closeButton.hidden=inline;
    layout.classList.toggle('inline-plot',inline);
  }
  customElements.define('portal-plot',class extends HTMLElement {
    connectedCallback(){
      inlineHost=this;placeLayout(this);
      chartType='Line';resetPlot('spend');update();
    }
    disconnectedCallback(){
      if(inlineHost!==this)return;
      clearReadout();closeList();inlineHost=null;chartType='Line';placeLayout(plot);
    }
    setType(type){chartType=type;update()}
    showExample(state){
      closeList();resetPlot('spend');update();
      const choose=(select,value)=>{
        select.value=value;
        select.dispatchEvent(new Event('change',{bubbles:true}));
      };
      if(state==='open')selections.get(primary).button.click();
      if(state==='side'||state==='indexed'){
        choose(secondary,'clicks');
        choose(mode,state==='indexed'?'index':'stack');
      }
      if(state.startsWith('prior-')){
        choose(range,'4');
        if(state==='prior-on')previous.click();
      }
      if(['custom','chosen','invalid'].includes(state)){
        choose(range,'custom');
        if(state!=='custom'){
          choose(from,state==='invalid'?'8':'6');choose(to,state==='invalid'?'4':'9');
          id('weeks-form').requestSubmit();
        }
      }
    }
    expand(button){
      clearReadout();opener=button;placeLayout(plot);
      document.body.style.overflow='hidden';plot.showModal();plot.scrollTop=0;update();closeButton.focus();
    }
  });
  let start=0,end=11,rangeChoice='full', opener;
  const selections = new Map();
  function syncDropdowns(){ selections.forEach(control=>control.sync()); }
  function update(){
    if(!plot.open && !inlineHost) return;
    const keys=[primary.value];
    if(secondary.value) keys.push(secondary.value);
    const count=end-start+1, step=Number(interval.value), hasPrior=start>=count;
    previous.disabled=!hasPrior;
    if(!hasPrior) previous.checked=false;
    id('mode-filter').hidden=keys.length===1;
    const groups=buckets(start,end,step), lines=keys.map((key,lane)=>series(key,groups,lane));
    if(previous.checked){
      const earlier=buckets(start-count,start-1,step);
      keys.forEach((key,lane)=>lines.push(series(key,earlier,lane,true)));
    }
    const indexed=keys.length===2 && mode.value==='index';
    const settings={indexed,stacked:keys.length===2 && !indexed};
    function renderChart(bounds){
      const options={...settings,bounds};
      if(chartType==='Line')draw(graph,groups,lines,options);
      else drawBars(graph,groups,lines,options,chartType==='Bar');
    }
    renderChart();
    if(graph.clientWidth && graph.closest('.chart-page')){
      // Axis labels extend past the grid. Balance the visible chart, including those labels.
      const ink=graph.querySelector('svg').getBBox();
      const {left,right}=chartStates.get(graph);
      const inset=Math.max(0,ink.x);
      renderChart([left+inset-ink.x,right+graph.clientWidth-(ink.x+ink.width)-inset]);
    }
    id('trend-legend').innerHTML=lines.map(s=>'<span class="trend-key"><i class="trend-swatch '+(s.prior?(chartType==='Line'?'dashed':'prior-bar'):'')+'" style="--series:'+s.color+'"></i>'+s.label+'</span>').join('');
    const totals=aggregate(start,end),last=groups.at(-1);
    id('trend-summary').innerHTML=keys.map(key=>'<span>Window '+labels[key]+' <b>'+format(key,totals[key])+'</b></span><span>Latest '+(step===1?'week':'interval')+' <b>'+format(key,last.values[key])+'</b></span>').join('');
    id('trend-status').textContent=period(start,end)+' · '+interval.selectedOptions[0].text+'. '+(indexed?'Both series start at index 100. '+(chartType==='Line'?'Axis labels show the original units. ':'Axis labels show the index. '):'')+(!hasPrior?'Choose a shorter or later range to compare with the previous period.':previous.checked?'Previous period: '+period(start-count,start-1)+'.':'');
    syncDropdowns();
  }
  function setCompareOptions(){
    const old=secondary.value;
    secondary.replaceChildren(new Option('None',''));
    Object.entries(labels).filter(([key])=>key!==primary.value).forEach(([key,label])=>secondary.add(new Option(label,key)));
    secondary.value=Object.hasOwn(labels,old)&&old!==primary.value?old:'';
  }
  Object.entries(labels).forEach(([key,label])=>primary.add(new Option(label,key)));
  weekly.forEach((w,i)=>[from,to].forEach(input=>input.add(new Option(period(i,i),String(i)))));
  setCompareOptions();
  primary.addEventListener('change',()=>{setCompareOptions();update();});
  [secondary,mode,interval,previous].forEach(control=>control.addEventListener('change',update));
  function resetPlot(key){
    primary.value=key;secondary.value='';setCompareOptions();mode.value='stack';interval.value='1';
    previous.checked=false;start=0;end=11;rangeChoice='full';range.querySelector('[value="chosen"]')?.remove();range.value='full';
  }
  function openPlot(key,button){
    clearReadout();opener=button;chartType='Line';resetPlot(key);
    const rect=button.getBoundingClientRect();plot.style.setProperty('--origin-x',rect.left+'px');plot.style.setProperty('--origin-y',rect.top+'px');
    document.body.style.overflow='hidden';plot.showModal();plot.scrollTop=0;update();
    id('close-trend').focus({preventScroll:true});
  }
  new ResizeObserver(()=>{if(plot.open||inlineHost)update();}).observe(graph);
  document.fonts.ready.then(()=>{if(graph.closest('.chart-page'))update();});
  function closePlot(){
    if(plot.classList.contains('leaving')) return;
    clearReadout();closeList();plot.classList.add('leaving');
    const done=()=>{plot.classList.remove('leaving');plot.close();};
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) done();
    else setTimeout(done,180);
  }
  id('close-trend').onclick=closePlot;
  plot.addEventListener('cancel',e=>{e.preventDefault();closePlot();});
  plot.addEventListener('close',()=>{document.body.style.overflow='';if(inlineHost){placeLayout(inlineHost);update()}opener?.focus({preventScroll:true});});
  function setWeekError(invalid){
    id('weeks-error').hidden=!invalid;
    const trigger=selections.get(to).button;
    trigger.setAttribute('aria-invalid',String(invalid));
    if(invalid)trigger.setAttribute('aria-describedby','weeks-error');else trigger.removeAttribute('aria-describedby');
  }
  range.addEventListener('change',()=>{
    if(range.value==='custom' || range.value==='chosen'){
      range.value=rangeChoice;from.value=String(start);to.value=String(end);
      setWeekError(false);weeksDialog.showModal();syncDropdowns();selections.get(from).button.focus();
    } else {
      rangeChoice=range.value;end=11;start=rangeChoice==='full'?0:12-Number(rangeChoice);update();
    }
  });
  const cancelRange=()=>weeksDialog.close();
  id('cancel-weeks').onclick=id('close-weeks').onclick=cancelRange;
  weeksDialog.addEventListener('close',()=>{closeList();syncDropdowns();selections.get(range).button.focus();});
  weeksDialog.addEventListener('click',e=>{const r=weeksDialog.getBoundingClientRect();if(e.target===weeksDialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) cancelRange();});
  [from,to].forEach(control=>control.addEventListener('change',()=>setWeekError(false)));
  id('weeks-form').onsubmit=e=>{
    e.preventDefault();
    if(+from.value>+to.value){setWeekError(true);selections.get(to).button.focus();return;}
    start=Number(from.value);end=Number(to.value);
    let opt=range.querySelector('[value="chosen"]');
    if(!opt){opt=new Option('','chosen');range.add(opt,range.options[range.options.length-1]);}
    opt.text=period(start,end);range.value=rangeChoice='chosen';
    weeksDialog.close();update();
  };
  document.addEventListener('pointerdown',e=>{if(activeHost && !activeHost.contains(e.target)) clearReadout();});
  window.addEventListener('scroll',clearReadout,true);
  // Keep form values on the select elements and expose one keyboard-operable listbox per filter.
  let opened=null, searchTimer;
  function closeList(focus=false){
    if(!opened) return;
    const {button,list}=opened;
    opened=null; clearTimeout(searchTimer); list.remove();
    button.setAttribute('aria-expanded','false');button.removeAttribute('aria-controls');
    if(focus)button.focus({preventScroll:true});
  }
  function positionList(){
    if(!opened)return;
    const {button,list}=opened,r=button.getBoundingClientRect();
    const listMinWidth=tokenPixels('--size-156');
    const clearance=tokenPixels('--spacing-10');
    const flipHeight=tokenPixels('--size-300');
    const minHeight=tokenPixels('--menu-min-visible-height');
    const maxHeight=tokenPixels('--size-360');
    const edge=tokenPixels('--spacing-6');
    const gap=tokenPixels('--spacing-2xs');
    list.style.minWidth=Math.max(listMinWidth,r.width)+'px';
    const below=innerHeight-r.bottom-clearance,above=r.top-clearance;
    const up=below<Math.min(list.scrollHeight,flipHeight) && above>below;
    list.style.maxHeight=Math.max(minHeight,Math.min(maxHeight,up?above:below))+'px';
    list.style.left=Math.max(edge,Math.min(r.left,innerWidth-list.offsetWidth-edge))+'px';
    list.style.top=(up?r.top-list.offsetHeight-gap:r.bottom+gap)+'px';
  }
  function openList(select,button,label){
    if(opened?.button===button){closeList(true);return;}
    closeList();clearReadout();
    const list=document.createElement('div');
    list.id=select.id+'-list';list.className='nova-list';list.setAttribute('role','listbox');list.setAttribute('aria-label',label);
    const title=document.createElement('div');title.className='nova-list-label';title.textContent=label;list.append(title);
    let picked;
    for(const opt of select.options){
      const item=document.createElement('button');item.type='button';item.tabIndex=-1;item.setAttribute('role','option');item.setAttribute('aria-selected',String(opt.selected));
      item.textContent=opt.text;item.className='nova-option';
      if(opt.selected){picked=item;item.insertAdjacentHTML('beforeend',uiGlyph('trend-check'));}
      item.disabled=opt.disabled;item.onclick=()=>{select.value=opt.value;closeList(true);select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));syncDropdowns();};
      list.append(item);
    }
    opened={button,list};button.setAttribute('aria-expanded','true');button.setAttribute('aria-controls',list.id);
    (button.closest('dialog') || document.body).append(list);positionList();
    picked?.focus({preventScroll:true});picked?.scrollIntoView({block:'nearest'});
    let prefix='';
    list.onkeydown=e=>{
      const items=Array.from(list.querySelectorAll('[role="option"]:enabled')),i=items.indexOf(document.activeElement);
      const direction={ArrowDown:(i+1)%items.length,ArrowUp:(i+items.length-1)%items.length,Home:0,End:items.length-1};
      if(Object.hasOwn(direction,e.key)){e.preventDefault();items[direction[e.key]].focus();}
      else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeList(true);}
      else if(e.key==='Tab'){closeList(true);}
      else if(e.key.length===1 && e.key!==' ' && !e.metaKey && !e.ctrlKey){
        prefix+=e.key.toLowerCase();clearTimeout(searchTimer);searchTimer=setTimeout(()=>prefix='',600);
        items.find(el=>el.textContent.toLowerCase().startsWith(prefix))?.focus();
      }
    };
  }
  let selectSerial=0;
  function enhanceSelect(select){
    if(selections.has(select))return;
    if(select.multiple || select.size>1 || select.hidden)return;
    if(!select.id)select.id='library-select-'+(++selectSerial);
    const label=select.getAttribute('aria-label') || select.name || select.labels?.[0]?.firstChild.textContent.trim() || 'Choose an option';
    const wrapper=select.parentElement;
    const button=document.createElement('button');button.type='button';
    button.className=wrapper.classList.contains('trend-filter')?'nova-filter-button':'nova-field-button';
    button.setAttribute('aria-haspopup','listbox');button.setAttribute('aria-expanded','false');
    select.hidden=true;
    // Move the caption into the button so its entire visible surface activates the list.
    const caption=document.createElement('span');caption.className='nova-caption';caption.textContent=label+':';
    if(wrapper.classList.contains('trend-filter')){wrapper.querySelector('span').remove();button.append(caption);}
    if(select.dataset.prependLabel){caption.className='field-prepend';button.append(caption)}
    if(select.hasAttribute('data-doc-prepend')){
      caption.className='doc-prepend';
      caption.textContent=(select.dataset.docPrepend || label)+':';
      button.append(caption);
    }
    const text=document.createElement('span');button.append(text);wrapper.insertBefore(button,select);
    const sync=()=>{
      if(select.dataset.prependLabel){
        button.setAttribute('aria-invalid',select.getAttribute('aria-invalid')||'false');
        button.setAttribute('aria-describedby',select.getAttribute('aria-describedby'));
      }
      if(button.disabled!==select.disabled)button.disabled=select.disabled;text.textContent=select.selectedOptions[0]?.text || '';button.setAttribute('aria-label',label+', '+text.textContent);};
    selections.set(select,{button,sync});select.addEventListener('change',sync);sync();
    button.onclick=e=>{e.preventDefault();openList(select,button,label);};
    button.onkeydown=e=>{if(e.key==='ArrowDown' || e.key==='ArrowUp'){e.preventDefault();openList(select,button,label);}};
  }
  [primary,secondary,mode,interval,range,from,to].forEach(enhanceSelect);
  const libraryMain=id('main');
  new MutationObserver(records=>{
    for(const record of records){
      if(record.target.matches?.('select'))selections.get(record.target)?.sync();
      for(const node of record.addedNodes){
        if(node.matches?.('select'))enhanceSelect(node);
        node.querySelectorAll?.('select').forEach(enhanceSelect);
      }
    }
    for(const select of selections.keys())if(!select.isConnected)selections.delete(select);
    if(opened&&!opened.button.isConnected)closeList();
  }).observe(libraryMain,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});

  window.addEventListener('hashchange',()=>{if(weeksDialog.open)weeksDialog.close();if(plot.open)plot.close();closeList();clearReadout();for(const [select] of selections)if(!select.isConnected)selections.delete(select);});
  document.addEventListener('pointerdown',e=>{if(opened && !opened.list.contains(e.target) && !opened.button.contains(e.target))closeList();});
  document.addEventListener('focusin',e=>{if(opened && !opened.list.contains(e.target) && !opened.button.contains(e.target))closeList();});
  window.addEventListener('resize',positionList);
  document.addEventListener('scroll',e=>{if(opened && !opened.list.contains(e.target))positionList();},true);
})();

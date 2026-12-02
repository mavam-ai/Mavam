function createPortalChartRenderer({date,period,format}) {
  const tokenPixels=name=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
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
  let activeHost=null, activeBox=null, activeIndex=0;
  function clearReadout() {
    if (!activeHost) return;
    activeHost.querySelector('.focus-layer')?.replaceChildren();
    activeHost.removeAttribute('aria-describedby');
    activeHost=null;
    if (activeBox) activeBox.hidden=true;
    activeBox=null;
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
    const box=document.getElementById(mini?'tile-readout':'plot-readout');
    activeBox=box;
    const tooltipRoot=host.closest('dialog') || document.body;
    if(box.parentElement!==tooltipRoot)tooltipRoot.append(box);
    const compact=host.matches('.provider-trend, .table-trend');
    box.classList.toggle('compact',compact);
    host.setAttribute('aria-describedby',box.id);
    const group=groups[index];
    host.querySelector('.focus-layer').innerHTML=line(x,top,x,bottom,'var(--chart-crosshair)')+lines.map(s=>dot(...s.points[index],s.color)).join('');
    if(compact) {
      const amount=document.createElement('b');
      const series=lines[0];
      amount.textContent=format(series.key,series.values[index]);
      box.replaceChildren(period(group.start,group.end)+' · ',amount);
    }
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
    const controller=new AbortController();
    const on=(type,handle)=>host.addEventListener(type,handle,{signal:controller.signal});
    function pick(e){
      const st=chartStates.get(host);
      if(!st) return;
      const index=Math.round((e.clientX-host.getBoundingClientRect().left-st.left)/Math.max(1,st.right-st.left)*(st.groups.length-1));
      inspectPoint(host,Math.max(0,Math.min(st.groups.length-1,index)));
    }
    on('pointermove',pick);
    on('pointerdown',pick);
    on('pointerleave',()=>{if(activeHost===host) clearReadout();});
    on('focus',()=>{const st=chartStates.get(host);if(st) inspectPoint(host,st.groups.length-1);});
    on('blur',clearReadout);
    on('keydown',e=>{
      const state=chartStates.get(host);
      if (!state) return;
      const last=state.groups.length-1;
      const steps={Home:0,End:last,ArrowLeft:Math.max(0,activeIndex-1),ArrowRight:Math.min(last,activeIndex+1)};
      if(Object.hasOwn(steps,e.key)){e.preventDefault();inspectPoint(host,steps[e.key]);}
      else if(e.key==='Escape' && activeHost===host){clearReadout();}
    });
    return ()=>{
      controller.abort();
      if(activeHost===host) clearReadout();
      chartStates.delete(host);
    };
  }
  function draw(host,groups,lines,{mini=false,indexed=false,stacked=false,unfilled=false,insetAxisLabels=false}={}) {
    const w=host.clientWidth, h=host.clientHeight;
    if(!w || !h) return;
    if(activeHost===host) clearReadout();
    const rightInset=mini?1:(indexed?58:10);
    const left=insetAxisLabels?rightInset:mini?1:(w<480?49:61), right=w-rightInset, top=unfilled?1:mini?5:12, bottom=h-(unfilled?1:mini?3:27);
    const lanes=stacked?2:1, gap=stacked?40:0, height=(bottom-top-gap)/lanes;
    let axes='',insetLabels='',defs='',fills='',paths='';
    const x=i=>groups.length===1?(left+right)/2:left+(right-left)*i/(groups.length-1);
    for(let lane=0;lane<lanes;lane++){
      const members=lines.filter(s=>!stacked || s.lane===lane);
      const yy=top+lane*(height+gap);
      const scale=(s,n)=>indexed?100*n/s.values[0]:n;
      const values=members.flatMap(s=>s.values.map(v=>scale(s,v)));
      const min=Math.min(...values),max=Math.max(...values),span=Math.max(max-min,Math.abs(max)*.04) || 1;
      const lo=mini?min-span*.25:0, hi=mini?max+span*.22:axisMax(max*1.035);
      const y=n=>yy+height*(1-(n-lo)/(hi-lo));
      if(!mini) {
        for(let j=0;j<=4;j++){
          const tick=hi*j/4, pos=y(tick);
          axes+=line(left,pos,right,pos,'var(--chart-grid)');
          const value=(s)=>indexed?tick*s.values[0]/100:tick;
          const label=format(members[0].key,value(members[0]),true);
          if(insetAxisLabels) insetLabels+=svgText(left,pos-4,label);
          else axes+=svgText(left-8,pos+3,label,'end',indexed?members[0].color:'');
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
        if(i===groups.length-1 || (i%stride===0 && (i===0 || groups.length-1-i>=stride))) axes+=svgText(x(i),h-5,date(g.start),insetAxisLabels && i===0?'start':insetAxisLabels && i===groups.length-1?'end':'middle');
      });
    }
    host.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><defs>'+defs+'</defs>'+axes+fills+paths+(insetLabels?'<g class="inset-axis-labels">'+insetLabels+'</g>':'')+'<g class="focus-layer"></g></svg>';
    chartStates.set(host,{groups,lines,mini,indexed,top,bottom,left,right});
  }
  document.addEventListener('pointerdown',event=>{
    if(activeHost && !activeHost.contains(event.target)) clearReadout();
  });
  window.addEventListener('scroll',clearReadout,true);
  return {draw,connectGraph,clearReadout};
}

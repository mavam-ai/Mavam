// The report uses the calculations, attribution rules and controls from the customer export.
const reportQuery=new URLSearchParams(parameters.get('report'));
const reportLevel=reportQuery.get('level') || (reportQuery.has('by')?'blended':'campaign');
const reportTab=reportQuery.get('view') || 'pivot';
const reportRange=value=>{
  if(!value)return 'last6';
  const custom=/^(\d+)-(\d+)$/.exec(value);
  return custom?{fromWeek:Number(custom[1]),toWeek:Number(custom[2])}:value;
};
const serializeRange=value=>typeof value==='object'?value.fromWeek+'-'+value.toWeek:value;

// Campaigns in the local table include regional rows. Use their own totals and the
// same weekly series shown on their detail page when opening the campaign report.
const reportCampaign=JSON.parse(parameters.get('campaignRow')||'null');
function campaignReportOptions(options){
  if(!reportCampaign || !options.some(o=>o.id===reportCampaign.templateId) || options.some(o=>o.id===reportCampaign.id))return options;
  return [...options,{id:reportCampaign.id,label:reportCampaign.name}];
}
function campaignReportDetail(detail){
  if(!reportCampaign || !detail)return detail;
  const row=reportCampaign, series=key=>row.weeks.map((week,i)=>({week:i+1,value:week[key]}));
  const ratio=(n,d,multiplier=1)=>d?n/d*multiplier:null;
  return {...detail,entityId:row.id,label:row.name,spend:row.spend,customers:row.customers,cac:ratio(row.spend,row.customers),
    spendSeries:series('spend'),customersSeries:series('customers'),
    funnel:{impressions:row.impressions,clicks:row.clicks,customers:row.customers,
      ctrPct:ratio(row.clicks,row.impressions,100),cvrPct:ratio(row.customers,row.clicks,100),
      cpc:ratio(row.spend,row.clicks),cpm:ratio(row.spend,row.impressions,1000),
      impressionsSeries:series('impressions'),clicksSeries:series('clicks')},funnelWithheldReason:null,
    attributedSeries:[],attributedRevenue:row.value??null,roas:row.value==null?null:ratio(row.value,row.spend),
    attributionWithheldReason:row.value==null?'No conversion value was reported for this campaign.':null};
}
function analyticsInitialEntities(){
  let id=reportQuery.get('entity');
  if(reportLevel==='account'&&['google','meta','tiktok'].includes(id))id='acct-'+id+'-ads';
  return id?{[reportLevel]:id}:{};
}
function initializeAnalytics(load){
  merchantPage.analyticsTooltip=load(8402);
  const measures=load(87746).useAdsMetricsView.getState();
  const chart=load(53285).useAdsChartView.getState();
  let dimension=reportQuery.get('by')||'time';
  if(dimension==='week')dimension='time';
  if(dimension==='status')dimension='overview';
  measures.setGrain(reportLevel);
  measures.setDimension(reportTab==='funnel'?'overview':dimension);
  measures.setRender(reportTab==='trend'?'trend':'pivot');
  measures.setColumns((reportQuery.get('columns')||'spend,customers,cac,roas,cpc,cpm,ctr,clicks,impressions').split(','));
  measures.setMetric(reportQuery.get('metric')||'spend');
  chart.setInterval(({'1':'week','2':'biweek','4':'fourweek'})[reportQuery.get('interval')]||reportQuery.get('interval')||'week');
  chart.setRange(reportRange(reportQuery.get('range')));
  chart.setComparePrevious(reportQuery.get('compare')==='1');
  chart.setMetricA('metrics',reportQuery.get('metricA')||reportQuery.get('metric')||'spend');
  chart.setMetricB('metrics',reportQuery.get('metricB'));
  chart.setPairMode(reportQuery.get('pair')||'indexed');
  document.body.classList.add('analytics-report-frame');
  document.body.dataset.reportTab=reportTab;
  document.body.classList.toggle('analytics-overview',dimension==='overview'&&reportTab==='pivot');
  const main=document.querySelector('#main');
  const observer=new ResizeObserver(()=>parent.postMessage({type:'analytics-height',height:Math.ceil(main.getBoundingClientRect().height)},'*'));
  observer.observe(main);
}

function useAnalyticsBridge(React,entities,columns,chart,metric){
  const choices=JSON.stringify(entities.map(e=>[e.id,e.label]));
  const controls=JSON.stringify({columns:columns.join(','),range:serializeRange(chart.range),interval:chart.interval,
    compare:chart.comparePrevious?'1':'0',metric,metricA:chart.metrics.metrics.a,metricB:chart.metrics.metrics.b||'',pair:chart.pairMode});
  const previous=React.useRef(null);
  React.useEffect(()=>{
    parent.postMessage({type:'analytics-entities',choices:JSON.parse(choices)},'*');
  },[choices]);
  React.useEffect(()=>{
    const current=JSON.parse(controls);
    if(previous.current){
      const changes=Object.fromEntries(Object.entries(current).filter(([key,value])=>previous.current[key]!==value));
      if(Object.keys(changes).length)parent.postMessage({type:'analytics-controls',changes},'*');
    }
    previous.current=current;
  },[controls]);
}

function AnalyticsKpiTile({testId,label,value,metricId,sub,sourceBadge,note,progress}){
  const el=merchantPage.React.createElement;
  return el(merchantPage.KpiTile,{testId,label,value,metricId,sub},
    el('div',{className:'analytics-kpi-detail'},
      progress,note&&el('p',{'data-testid':testId+'-note'},note),sourceBadge));
}

function AnalyticsFunnelSteps({children}){
  const React=merchantPage.React;
  const viewport=React.useRef(null);
  React.useLayoutEffect(()=>{
    const region=viewport.current;
    // The report lives in an iframe offset by the portal sidebar.
    const widthObserver=new ResizeObserver(()=>parent.postMessage({type:'analytics-funnel-layout'},'*'));
    widthObserver.observe(region);
    function centerClicks(event){
      if(event.source!==parent||event.data?.type!=='analytics-funnel-center')return;
      if(region.scrollWidth>region.clientWidth){
        const clicks=region.querySelector('[data-testid="metrics-funnel-clicks"]').getBoundingClientRect();
        region.scrollLeft+=clicks.left+clicks.width/2-event.data.center;
      }
    }
    window.addEventListener('message',centerClicks);
    return ()=>{
      widthObserver.disconnect();
      window.removeEventListener('message',centerClicks);
    };
  },[]);
  return React.createElement('div',{className:'analytics-funnel-viewport',ref:viewport,role:'region',tabIndex:0,'aria-label':'Funnel stages'},
    React.createElement('div',{className:'analytics-funnel-steps'},children));
}

function ComparePeriodHint({reason,testId,children}){
  if(!reason)return children;
  const el=merchantPage.React.createElement;
  const {Tooltip,TooltipTrigger,TooltipContent}=merchantPage.analyticsTooltip;
  return el(Tooltip,{disableHoverableContent:true},
    el(TooltipTrigger,{asChild:true},
      el('span',{className:'compare-period-hint',tabIndex:0,role:'button','aria-disabled':true,
        'aria-label':'Compare to previous period'},children)),
    el(TooltipContent,{'data-testid':testId,side:'bottom',sideOffset:8,collisionPadding:8,
      className:'compare-period-tooltip'},reason));
}

// Display the range picker over the entire portal, including its sidebar.
function ReportWeeksDialog({initial,onApply,onOpenChange,testIdPrefix}){
  const React=merchantPage.React;
  const handlers=React.useRef({onApply,onOpenChange});
  handlers.current={onApply,onOpenChange};
  React.useEffect(()=>{
    function receive(event){
      if(event.source!==parent||event.data?.type!=='analytics-custom-weeks-result')return;
      if(event.data.range)handlers.current.onApply(event.data.range);
      else handlers.current.onOpenChange(false);
      document.querySelector('[data-testid="'+testIdPrefix+'-range"]')?.focus({preventScroll:true});
    }
    window.addEventListener('message',receive);
    parent.postMessage({type:'analytics-custom-weeks',initial:{fromWeek:initial.fromWeek,toWeek:initial.toWeek}},'*');
    return ()=>window.removeEventListener('message',receive);
  },[initial.fromWeek,initial.toWeek,testIdPrefix]);
  return null;
}

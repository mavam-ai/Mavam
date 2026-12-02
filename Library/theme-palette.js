// Semantic overrides for the redesigned light merchant palette in colors.js.
// The six lender overrides follow reference/tokens.json, accent.lender.
const lenderAccent = {
  '--primary':['#302476','#B49CFC'],
  '--primary-foreground':['#FFFFFF','#10111A'],
  '--primary-strong':['#3F32A1','#CDBCFD'],
  '--sidebar-primary':['#302476','#B49CFC'],
  '--sidebar-primary-foreground':['#FFFFFF','#10111A'],
  '--sidebar-accent-foreground':['#3F32A1','#CDBCFD']
};
const darkPalette = {
  '--background':'#191A20','--foreground':'#F1F1F5','--card':'#23242D','--card-foreground':'#F1F1F5',
  '--popover':'#262832','--popover-foreground':'#F1F1F5','--secondary':'#30323B','--secondary-foreground':'#D2D3DD',
  '--muted':'#262832','--muted-foreground':'#ABAEBC',
  '--accent':'#191A20','--accent-strong':'#383B48','--accent-foreground':'#F1F1F5',
  '--border':'#424451','--input':'#656878','--input-strong':'#A4A7B9','--input-background':'#23242D',
  '--primary':'#88A7FF','--primary-foreground':'#101522','--primary-strong':'#ADC3FF',
  '--destructive':'#FF91A6','--ring':'#88A7FF','--ring-error':'#FF91A6CC',
  '--sidebar':'#21222A','--sidebar-foreground':'#D2D3DD','--sidebar-accent':'#30323B','--sidebar-border':'#424451',
  '--sidebar-primary':'#88A7FF','--sidebar-primary-foreground':'#101522','--sidebar-accent-foreground':'#ADC3FF','--sidebar-ring':'#88A7FF',
  '--table-header':'#292B35','--table-header-hover':'#292B35','--table-row-hover':'#30323B','--table-row-selected':'#263856',
  '--viz-bar-track':'#343641','--viz-bar-neutral':'#979BAD',
  '--viz-series-1':'#88A7FF','--viz-series-2':'#B8C9F8','--viz-series-3':'#62E59E','--viz-series-4':'#FFAA72',
  '--viz-series-5':'#F28E8C','--viz-series-6':'#EDB0F4','--viz-series-7':'#A591FA','--viz-series-8':'#BECE70',
  '--badge-foreground-primary':'#10111A','--alpha-white-outline-bg':'#23242D'
};
for(const [role,color] of Object.entries({success:'#75DC9A',neutral:'#CDCFDF',destructive:'#FF91A6',info:'#88A7FF',warning:'#FFC079'})){
  darkPalette['--badge-'+role+'-foreground-secondary']=color;
  darkPalette['--badge-'+role+'-background-secondary']=color+'26';
  darkPalette['--badge-'+role+'-background-secondary-strong']=color+'40';
  darkPalette['--badge-'+role+'-background-primary']=color;
}
darkPalette['--badge-info-background-primary-strong']='#ADC3FF';
for(const [collection,path,,light] of window.libraryColors){
  if(path.startsWith('alpha/white/switch/'))darkPalette[cssColorName(path)]='#23242D'+light.slice(7);
  if(collection==='shadows')darkPalette[cssColorName(path)]='#00000055';
}
function themeDeclarations(entries){return entries.map(([key,value])=>key+':'+value).join(';')}
const paletteSheet=document.createElement('style');
paletteSheet.textContent=':root[data-palette=dark]{color-scheme:dark;'+themeDeclarations(Object.entries(darkPalette))+'}'+
  ['light','dark'].map((mode,i)=>':root[data-brand=lender][data-palette='+mode+']{'+themeDeclarations(Object.entries(lenderAccent).map(([key,pair])=>[key,pair[i]]))+'}').join('');
document.head.append(paletteSheet);
function applyLibraryPalette(mode,brand){
  document.documentElement.dataset.palette=mode==='dark'?'dark':'light';
  document.documentElement.dataset.brand=brand==='lender'?'lender':'merchant';
}
if(document.currentScript.hasAttribute('data-portal-theme')){
  let preference='Light';
  try{preference=JSON.parse(localStorage.getItem('portal.theme'))||preference}catch{}
  const dark=preference==='Dark'||(preference==='System'&&matchMedia('(prefers-color-scheme: dark)').matches);
  applyLibraryPalette(dark?'dark':'light','merchant');
}else{
  let initialPalette={};try{initialPalette=JSON.parse(localStorage.getItem('library.palette'))||{}}catch{}
  applyLibraryPalette(initialPalette.mode,initialPalette.brand);
}

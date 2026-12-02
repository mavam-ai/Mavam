const adsLevelTabs = [
  ['campaigns','Campaigns'],
  ['ad-sets','Ad sets'],
  ['creatives','Ads']
];

function renderAdsTabs() {
  main.classList.remove('catalog-page');
  const levels=adsLevelTabs.map(([id,label])=>'<a href="#tabs/'+id+'">'+label+'</a>').join('');
  controlPage('Tabs','<h2>Ads levels</h2><div class="ads-level-strip"><nav aria-label="Advertising levels">'+levels+'</nav>'+
    '<small>'+inlineInfoIcon()+'Only the last 12 weeks are shown</small></div>'+
    '<a class="fig-reference" data-open-level></a>',[
      ['Ads levels','Campaigns, Ad sets and Ads link to separate pages. Use Onest Regular 14/20 px with a 20 px gap and 4 px of padding below each label.'],
      ['Current page','Use primary text and a 1.5 px underline on the active link. The other links use secondary foreground. A 1 px secondary divider spans the row.'],
      ['Keyboard','Tab moves between page links and Enter opens the focused page.']
    ]);
  const preview=main.querySelector('.control-preview');
  preview.insertAdjacentHTML('beforebegin','<nav class="tabs-versions" aria-label="Tabs examples">'+
    '<a href="#tabs" aria-current="page">Merchant portal: Page links</a><a href="#tabs/2">Merchant portal: Tabs component</a><a href="#tabs/3">Lender console</a></nav>');
}

function syncTabsExample(anchor) {
  if(anchor==='2'||anchor==='3'){
    if(!main.querySelector('.story-frame')){
      main.classList.remove('control-page');
      catalogPages.tabs();
    }
    syncStoryRoute('tabs',anchor);
    return;
  }
  if(!main.querySelector('.ads-level-strip'))renderAdsTabs();
  const [id,label]=adsLevelTabs.find(([key])=>key===anchor)||adsLevelTabs[0];
  main.querySelectorAll('.ads-level-strip nav a').forEach(link=>{
    if(link.hash==='#tabs/'+id)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  const link=main.querySelector('[data-open-level]');
  link.href='../index.html#/ads/'+id;
  link.textContent='Open '+label+' in Ads ↗';
  link.target='_blank';
  link.rel='noopener';
}

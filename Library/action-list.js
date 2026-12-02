// Both merchant examples render the live portal component in its own document.
function syncActionList(version) {
  const overview=version==='2';
  const lender=version==='3';
  const page=overview?'overview':'ads';
  const route='../index.html';
  const source=lender?'assets/component-stories.html?preview=lender-actions&mode='+document.documentElement.dataset.palette+'#c-action-list--3':route+'?preview=action-list&mode='+document.documentElement.dataset.palette+'#/'+page;
  if(main.querySelector('.action-list-preview')?.getAttribute('src')===source)return;
  const versions=[['#action-list','Ads'],['#action-list/2','Overview'],['#action-list/3','Lender console']];
  main.classList.remove('catalog-page');
  main.classList.add('control-page');
  main.innerHTML='<h1>Action list</h1><nav class="kit-segments action-list-versions" aria-label="Action list examples">'+
    versions.map(([href,label],i)=>'<a href="'+href+'"'+(i===(lender?2:Number(overview))?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>'+
    (lender?'<section class="kit-options">'+choice('Role',['Sari Wibowo, Credit Officer','Andi Prasetyo, Relationship Manager'])+choice('Preview',['Responsive','Phone'])+'</section>':'')+
    '<section><iframe class="action-list-preview" title="'+(lender?'Lender console · Early warning':overview?'Overview · This week':'Ads · Recommendations')+'" sandbox="'+(lender?'allow-scripts allow-same-origin allow-downloads':'allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox')+'"></iframe></section>'+
    '<section><h2>Specification</h2>'+specFields(lender?[
      ['Summary','Four KPI tiles show Urgent, Review, FYI and the number of merchants named. Counts follow the selected role and current watchlist.'],
      ['Action row','Group findings by severity. Each row includes a status badge, a linked finding, supporting evidence and an advisor link.'],
      ['Watchlist','Use the star to add or remove the merchant. The filled star indicates membership. Keyboard focus is visible on all actions.'],
      ['Export CSV','Download the findings available to the selected role.'],
      ['Phone','Tiles form two columns. Long findings wrap and the watchlist action moves below the text.']
    ]:overview?[
      ['This week','Recommendations and alerts share a list. Each row has a severity badge, a title linked to its source and module information.'],
      ['Alerts','Acknowledge updates the status and the open count. Undo reopens the alert. The row menu offers View source, Resolve alert and View activity.']
    ]:[
      ['Recommendations','Each row contains a severity badge, a title, supporting evidence and a link-style action with an arrow.'],
      ['Actions','Review opens Recommendations. Open Google Ads leads to the provider workspace. The header link opens the recommendations list.']
    ])+(lender?'':'<p><a href="'+route+'#/'+page+'" target="_blank" rel="noopener">Open in '+(overview?'Overview':'Ads')+' ↗</a></p>')+'</section>';
  const frame=main.querySelector('iframe');
  if(lender){
    frame.classList.add('lender-action-frame');
    const role=main.querySelector('[aria-label="Role"]');
    role.onchange=()=>{const url=new URL(source,location.href);url.searchParams.set('role',role.selectedIndex?'manager':'officer');frame.src=url.href};
    main.querySelector('[aria-label="Preview"]').onchange=e=>frame.classList.toggle('phone',e.target.value==='Phone');
  }
  frame.setAttribute('src',source);
}
window.addEventListener('message',event=>{
  const frame=document.querySelector('.action-list-preview');
  if(!frame || event.source!==frame.contentWindow || event.data?.type!=='action-list-height')return;
  const height=event.data.height;
  if(Number.isFinite(height)&&height>0)frame.style.height=Math.ceil(height)+'px';
});

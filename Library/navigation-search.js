(() => {
  const host=document.getElementById('library-search');
  const nav=host.nextElementSibling;
  host.innerHTML=searchField('Search components and foundations','Search library')+
    '<div class="library-search-results" id="library-results" role="listbox" aria-label="Library pages" hidden></div>'+
    '<div class="library-search-status" role="status"></div>';
  const input=bindSearchField(host.querySelector('.search-pill'));
  const list=host.querySelector('[role="listbox"]'),status=host.querySelector('[role="status"]');
  input.setAttribute('role','combobox');
  input.setAttribute('aria-autocomplete','list');
  input.setAttribute('aria-controls',list.id);
  input.setAttribute('aria-expanded','false');

  const normalize=text=>text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const entries=[];
  let section='Foundations';
  for(const item of nav.children){
    if(item.matches('small')){section=item.textContent.trim();continue}
    if(!item.matches('a[href^="#"]'))continue;
    const route=item.hash.slice(1),label=item.textContent.trim();
    const group=section==='Foundations'?'Foundations':'Components';
    const aliases=catalogRecords.filter(([id,,,live,target])=>(target||(live?id:null))===route).map(([id,name])=>id+' '+name);
    entries.push({link:item,label,group,route,search:normalize([label,route,group,section,...aliases].join(' '))});
  }
  let results=[],active=-1;
  function activate(index){
    const previous=list.querySelector('[aria-selected="true"]');
    if(previous)previous.setAttribute('aria-selected','false');
    active=index;
    const option=list.querySelector('[data-index="'+index+'"]');
    if(option){
      option.setAttribute('aria-selected','true');
      input.setAttribute('aria-activedescendant',option.id);
      option.scrollIntoView({block:'nearest'});
    }else input.removeAttribute('aria-activedescendant');
  }
  function open(){
    const words=normalize(input.value).split(' ').filter(Boolean);
    results=entries.filter(entry=>words.every(word=>entry.search.includes(word)));
    list.replaceChildren();
    for(const group of ['Foundations','Components']){
      const matches=results.filter(entry=>entry.group===group);
      if(!matches.length)continue;
      const section=document.createElement('div');
      section.setAttribute('role','group');section.setAttribute('aria-label',group);
      const heading=document.createElement('div');
      heading.className='library-search-group';heading.textContent=group;heading.setAttribute('aria-hidden','true');section.append(heading);
      for(const entry of matches){
        const option=document.createElement('div');
        option.className='nova-option';option.setAttribute('role','option');option.setAttribute('aria-selected','false');
        option.id='library-option-'+entry.route;option.dataset.index=results.indexOf(entry);option.textContent=entry.label;
        if(entry.link.title)option.title=entry.link.title;
        section.append(option);
      }
      list.append(section);
    }
    if(!results.length){
      const empty=document.createElement('div');empty.className='library-search-empty';empty.textContent='No matching pages';list.append(empty);
    }
    activate(-1);
    list.hidden=false;list.scrollTop=0;input.setAttribute('aria-expanded','true');
    status.textContent=results.length+' matching '+(results.length===1?'page':'pages');
  }
  function close(){
    list.hidden=true;input.setAttribute('aria-expanded','false');
    activate(-1);status.textContent='';
  }
  function select(index){
    const entry=results[index];if(!entry)return;
    input.value='';host.querySelector('.search-pill button').hidden=true;close();
    function focusPage(){
      const heading=document.querySelector('main h1');
      if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
    }
    if(location.hash===entry.link.hash)focusPage();
    else {window.addEventListener('hashchange',focusPage,{once:true});location.hash=entry.link.hash;}
  }
  input.addEventListener('focus',open);
  input.addEventListener('click',()=>{if(list.hidden)open()});
  input.addEventListener('input',open);
  input.addEventListener('keydown',event=>{
    if(event.isComposing)return;
    if(event.key==='Escape'&&!list.hidden){event.preventDefault();close();return}
    if(event.key==='Enter'&&!list.hidden){event.preventDefault();select(active<0?0:active);return}
    if(!['ArrowDown','ArrowUp'].includes(event.key))return;
    event.preventDefault();if(list.hidden)open();if(!results.length)return;
    activate(event.key==='ArrowDown'?(active+1)%results.length:(active<=0?results.length-1:active-1));
  });
  list.addEventListener('mousedown',e=>e.preventDefault());
  list.addEventListener('click',e=>{
    const option=e.target.closest('[role="option"]');
    if(option)select(Number(option.dataset.index));
  });
  host.addEventListener('focusout',e=>{if(!host.contains(e.relatedTarget))close()});
  document.addEventListener('pointerdown',e=>{if(!host.contains(e.target)&&!list.hidden)close()});
  window.addEventListener('hashchange',close);
})();

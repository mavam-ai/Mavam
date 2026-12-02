// The caller supplies the main button and menu items, including their action handlers.
let splitMenuId = 0;
customElements.define('ds-split-button', class extends HTMLElement {
  static get observedAttributes() { return ['data-menu-disabled','data-variant','data-menu-label','data-size']; }
  connectedCallback() {
    queueMicrotask(() => { if (this.isConnected && !this.toggleButton) this.initialize(); });
  }
  attributeChangedCallback() {
    if (!this.toggleButton) return;
    const size = this.dataset.size === '28' ? '28' : '32';
    this.toggleButton.dataset.size = size;
    const mainButton = this.querySelector('.split-main button');
    if (mainButton) mainButton.dataset.size = size;
    this.toggleButton.dataset.variant = this.dataset.variant || 'Secondary';
    this.toggleButton.disabled = this.hasAttribute('data-menu-disabled');
    this.toggleButton.title = this.dataset.menuDisabled || this.dataset.menuLabel || 'More actions';
    this.toggleButton.setAttribute('aria-label', this.dataset.menuLabel || 'More actions');
  }
  initialize() {
    const menu = this.querySelector('[role="menu"]');
    if (!menu) return;
    menu.id ||= 'split-menu-' + ++splitMenuId;
    const toggle = this.toggleButton = document.createElement('button');
    toggle.type = 'button';
    toggle.popoverTargetElement = menu;
    toggle.className = 'nova-demo split-toggle';
    toggle.setAttribute('aria-haspopup','menu');
    toggle.setAttribute('aria-controls',menu.id);
    toggle.setAttribute('aria-expanded','false');
    toggle.innerHTML = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    this.insertBefore(toggle,menu);
    this.attributeChangedCallback();
    const items = () => Array.from(menu.querySelectorAll('[role="menuitem"]:not(:disabled)'));
    const open = () => menu.matches(':popover-open');
    const position = () => {
      const r = this.getBoundingClientRect(), gap = parseFloat(getComputedStyle(menu).paddingTop);
      menu.style.left = Math.max(gap,Math.min(r.right - menu.offsetWidth,innerWidth - menu.offsetWidth - gap))+'px';
      menu.style.top = (r.bottom + gap + menu.offsetHeight > innerHeight && r.top >= menu.offsetHeight + gap ? r.top - menu.offsetHeight - gap : r.bottom + gap)+'px';
    };
    const show = last => {
      if (!open()) menu.showPopover({source:toggle});
      position();
      items().at(last ? -1 : 0)?.focus({preventScroll:true});
    };
    toggle.addEventListener('click',event=>{event.preventDefault();if(open())menu.hidePopover();else show(false)});
    toggle.addEventListener('keydown',event=>{
      if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
      event.preventDefault(); show(event.key==='ArrowUp');
    });
    menu.addEventListener('beforetoggle',event=>{
      const showing = event.newState==='open';
      toggle.setAttribute('aria-expanded',String(showing));
      if (showing) {
        this.tracking?.abort();
        this.tracking = new AbortController();
        const options = {capture:true,signal:this.tracking.signal};
        window.addEventListener('resize',position,options);
        document.addEventListener('scroll',position,options);
      } else this.tracking?.abort();
    });
    menu.addEventListener('keydown',event=>{
      const options=items(), index=options.indexOf(document.activeElement);
      if (event.key==='Escape' || event.key==='Tab') {
        menu.hidePopover(); toggle.focus();
        if (event.key==='Escape') event.preventDefault();
      } else if (['ArrowDown','ArrowUp','Home','End'].includes(event.key) && options.length) {
        event.preventDefault();
        const offset=event.key==='ArrowUp'?-1:1;
        const next=event.key==='Home'?0:event.key==='End'?options.length-1:(index+offset+options.length)%options.length;
        options[next].focus();
      }
    });
    menu.addEventListener('click',event=>{
      if (event.target.closest('[role="menuitem"]:not(:disabled)')) { menu.hidePopover(); toggle.focus(); }
    });
  }
  disconnectedCallback() { this.tracking?.abort(); }
});

function showSplitButtonPage() {
  const variants=['Primary','Secondary'];
  const examples=variants.map(variant=>'<div class="split-example"><h2>'+variant+'</h2><ds-split-button data-size="28" data-variant="'+variant+'" data-menu-label="More role actions">'+
    '<span class="split-main"><button type="button" class="nova-demo" data-size="28" data-variant="'+variant+'">Make Owner</button></span>'+
    '<div role="menu" aria-label="Role actions" popover="auto"><button type="button" role="menuitem">Make Admin</button></div>'+
    '</ds-split-button><p class="split-result" role="status"></p></div>').join('');
  toc.replaceChildren();
  main.classList.add('control-page');
  main.innerHTML='<h1>Split button</h1><section class="kit-options">'+choice('Size',['28 px','32 px'])+'</section><section class="split-examples">'+examples+'</section><section><h2>Specification</h2>'+specFields([
    ['Variants','Use Primary for the main page action and Secondary for repeated row actions. Both variants support 28 px and 32 px. Use 28 px in the members table. The 10 px chevron sits in a square segment matching the button height.'],
    ['Main action','The text button runs the named action. Selecting an alternative runs that action once and keeps the main label.'],
    ['Menu','The chevron opens the alternatives. Enter, Space or the arrow keys open the menu. Escape closes it and returns focus to the chevron.'],
    ['Availability','Disable each segment according to its own permissions. A pending member can be made Admin while ownership transfer is unavailable.']
  ])+'</section>';
  const splits=main.querySelectorAll('ds-split-button');
  main.querySelector('select').addEventListener('change',event=>{
    const size=event.target.value.split(' ')[0];
    for (const split of splits) split.dataset.size=size;
  });
  for (const split of splits) {
    split.addEventListener('click',event=>{
      const button=event.target.closest('.split-main button,[role="menuitem"]');
      if (button) split.nextElementSibling.textContent='Selected action: '+button.textContent;
    });
  }
}

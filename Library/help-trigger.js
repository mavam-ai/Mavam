const helpBubble=document.createElement('div');
helpBubble.id='component-help-tooltip';
helpBubble.className='help-tooltip';
helpBubble.setAttribute('role','tooltip');
helpBubble.hidden=true;
document.body.append(helpBubble);
let helpAnchor=null;

function hideHelpTooltip(){
 helpAnchor?.removeAttribute('aria-describedby');
 helpAnchor=null;
 helpBubble.hidden=true;
}
function showHelpTooltip(anchor){
 hideHelpTooltip();
 helpAnchor=anchor;
 helpBubble.textContent=anchor.dataset.help;
 helpBubble.hidden=false;
 anchor.setAttribute('aria-describedby',helpBubble.id);
 const box=anchor.getBoundingClientRect(),width=helpBubble.offsetWidth,height=helpBubble.offsetHeight;
 const center=box.left+box.width/2;
 const inset=tokenPixels('--spacing-xs');
 const clearance=tokenPixels('--spacing-md');
 const left=Math.max(inset,Math.min(center-width/2,innerWidth-width-inset));
 const above=box.top>=height+clearance;
 helpBubble.dataset.side=above?'top':'bottom';
 helpBubble.style.left=left+'px';
 helpBubble.style.top=(above?box.top-height-inset:box.bottom+inset)+'px';
 helpBubble.style.setProperty('--arrow',Math.max(inset,Math.min(width-inset,center-left))+'px');
}
for(const event of ['pointerover','focusin','click']){
 document.addEventListener(event,e=>{
  const trigger=e.target.closest('.help-trigger');
  if(trigger)showHelpTooltip(trigger);
 });
}
document.addEventListener('pointerout',e=>{if(helpAnchor===e.target&&document.activeElement!==helpAnchor)hideHelpTooltip()});
document.addEventListener('focusout',e=>{if(helpAnchor===e.target)hideHelpTooltip()});
document.addEventListener('pointerdown',e=>{if(helpAnchor&&!helpAnchor.contains(e.target))hideHelpTooltip()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideHelpTooltip()});
window.addEventListener('scroll',hideHelpTooltip,true);
window.addEventListener('resize',hideHelpTooltip);


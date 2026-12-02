function helpTrigger(label,message){
 return '<button type="button" class="help-trigger" aria-label="'+html(label)+'" data-help="'+html(message)+'"></button>';
}
function showTooltipPage(){
 toc.replaceChildren();
 main.innerHTML='<h1>Tooltip</h1><section><h2>Preview</h2><div class="component-stage"><div class="tooltip-demo">Spend '+helpTrigger('About Spend',spendHelp)+'</div></div></section>'+
  '<section><h2>Specification</h2>'+specFields([
   ['Trigger','16 × 16 px help icon. Hover, focus or tap to show the explanation. Escape dismisses it.'],
   ['Icon color','Default #C0C0D0 · KPI hover and keyboard focus #707084.'],
   ['Surface','256 px wide, constrained by the viewport. Background #1E1F23; text #FAFAFA.'],
   ['Type and spacing','Onest Regular 12/16 px · 6 px vertical and 12 px horizontal padding · 6 px radius.'],
   ['Placement','8 px from the trigger, above when space permits and below near the top edge.']
  ])+'</section>';
}

function inlineInfoIcon(){
 return '<svg class="inline-info-icon" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5"/><path d="M6 6v2M6 4h.01"/></svg>';
}

function showInfoTipPage(){
 const note='Only the last 12 weeks are shown';
 controlPage('Info tip',
  '<h2>Standalone help</h2><div class="tooltip-demo">Spend '+helpTrigger('About Spend',spendHelp)+'</div>'+
  '<h2>Inline information</h2><span class="info-note">'+inlineInfoIcon()+note+'</span>',[
   ['Standalone help','Use the filled question mark beside a metric in a KPI tile or table header when its explanation is available on demand.'],
   ['Interaction','The 16 px button changes from --neutral-400 to --muted-foreground on hover or keyboard focus. Hover, focus or tap opens the tooltip. Escape dismisses it. Give the button a name that identifies its metric.'],
   ['Inline information','Pair the outlined information icon with visible text in a badge or note, such as the reporting period. The text contains the full message.'],
   ['Inline behavior','The icon inherits the text color and is decorative for screen readers. It has no separate tab stop, hover state or tooltip.']
  ]);
 main.insertAdjacentHTML('beforeend','<p><a href="#table">Table</a> · <a href="#kpi-tile">KPI Tile</a> · <a href="#tabs">Ads tabs</a></p>');
}

const adsPageStates = {
  default:'Default', unlinked:'Not connected', syncing:'First sync running',
  lost:'Connection lost', empty:'No data yet', viewer:'View-only role',
  withheld:'Figures withheld', off:'Recommendations off'
};

function showAdsPageStates(){
  const scopes = {'Ads overview':'ads',Campaigns:'ads/campaigns','Google Ads':'ads/google','Meta Ads':'ads/meta','TikTok Ads':'ads/tiktok'};
  const picker=(label,options)=>'<label class="kit-choice"><select data-doc-prepend aria-label="'+label+'">'+
    options.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
  const pagePicker=picker('Page',Object.entries(scopes).map(([name,path])=>[path,name]));
  const statePicker=picker('State',Object.entries(adsPageStates));
  controlPage('Ads page states','<div class="ads-state-controls">'+statePicker+pagePicker+'</div>'+
    '<iframe class="ads-state-frame" title="Ads page preview"></iframe>',[
    ['Default','Shows the connected workspace with its current reporting data.'],
    ['Not connected / Connection lost','View connections opens the integrations directory to connect or reconnect an account.'],
    ['First sync running / No data yet','Explain whether the first report is pending or the platform returned no activity. View sync status opens the collection history.'],
    ['View-only role','Reporting stays available. Actions that change campaigns or approve recommendations are disabled.'],
    ['Figures withheld','Show spend and customers. A dash marks each unavailable metric.'],
    ['Recommendations off','The Ads overview keeps reporting available and hides its recommendations section.']
  ]);
  const [state,page]=main.querySelectorAll('.ads-state-controls select');
  const frame=main.querySelector('.ads-state-frame');
  function update(){
    const overview=page.value==='ads';
    const off=state.querySelector('[value="off"]');
    off.disabled=off.hidden=!overview;
    if(!overview && state.value==='off'){state.value='default';state.dispatchEvent(new Event('change'));return;}
    frame.title=page.selectedOptions[0].text+' · '+state.selectedOptions[0].text;
    frame.src='../index.html?preview=ads-states#/'+page.value+'?state='+state.value;
  }
  page.onchange=state.onchange=update;
  update();
}

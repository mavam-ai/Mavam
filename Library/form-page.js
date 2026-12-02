let savedReport = {
  title:'', provider:'All providers', weeks:'4', breakdown:'Campaign',
  metrics:['Spend','Clicks'], compare:false, notes:''
};

function formPage() {
  const metrics = ['Spend','Clicks','Impressions'];
  const providers = ['All providers','Google Ads','Meta Ads','TikTok Ads'];
  const breakdowns = ['Campaign','Ad group'];
  controlPage('Form', `
    <form class="report-form" aria-labelledby="report-heading" novalidate>
      <h2 id="report-heading">Report settings</h2>
      <div class="report-fields">
        <div class="kit-field">
          <label for="report-name">Report name</label>
          <span class="field-shell"><input id="report-name" name="title" placeholder="e.g. Weekly performance" required aria-describedby="report-name-error"></span>
          <small id="report-name-error" aria-live="polite"></small>
        </div>
        <div class="kit-field">
          <label id="report-provider-label" for="report-provider">Ad platform</label>
          <span class="field-shell"><select id="report-provider" name="provider" aria-label="Ad platform">${providers.map(p=>'<option>'+p+'</option>').join('')}</select></span>
        </div>
      </div>
      ${numberField('report-weeks','Default',{label:'Reporting weeks',min:1,max:12,initial:4,required:true})}
      <fieldset class="choice-group"><legend>Breakdown</legend><div class="choice-options horizontal">
        ${breakdowns.map(label=>'<label><input class="ds-radio" type="radio" name="breakdown" value="'+label+'">'+label+'</label>').join('')}
      </div></fieldset>
      <fieldset class="choice-group"><legend>Metrics</legend><div class="choice-options horizontal">
        ${metrics.map(label=>'<label>'+checkboxControl(label,'default',false,'metrics')+label+'</label>').join('')}
      </div><small id="report-metrics-error" aria-live="polite"></small></fieldset>
      <label class="kit-switch-label"><input class="kit-switch" type="checkbox" role="switch" name="compare">Compare to previous period</label>
      <div class="kit-field"><label for="report-notes">Notes (optional)</label>
        <textarea id="report-notes" name="notes" placeholder="Add a note about this report"></textarea></div>
      <div class="report-actions">
        <button type="button" class="nova-demo" data-variant="Secondary" data-size="36">Discard changes</button>
        <button type="submit" class="nova-demo" data-variant="Primary" data-size="36">Save settings</button>
      </div>
      <p class="report-feedback" role="status"></p>
    </form>`, [
      ['Components','Input, Select, Number Input, Radio button, Checkbox, Switch, Textarea and Button.'],
      ['Vertical spacing','Separate consecutive field rows and control groups by 32 px (--spacing-2xl), including when the fields stack on mobile.'],
      ['Validation','Enter a report name, choose 1–12 reporting weeks and include at least one metric. Saving moves focus to the first field that needs attention.'],
      ['Actions','Save settings keeps this example in memory while the library is open. Discard changes restores the last saved settings.']
    ]);
  const form = main.querySelector('.report-form'), fields = form.elements;
  const title = fields.namedItem('title'), weeks = form.querySelector('#report-weeks');
  const checkboxes = [...form.querySelectorAll('[name="metrics"]')];
  const titleError = form.querySelector('#report-name-error'), metricsError = form.querySelector('#report-metrics-error');
  const feedback = form.querySelector('[role="status"]');
  bindNumberField(form.querySelector('.number-field'));
  function validateName() {
    const error = !title.value.trim();
    title.setAttribute('aria-invalid', String(error));
    titleError.textContent = error ? 'Enter a report name.' : '';
    return !error;
  }
  function validateMetrics() {
    const error = !checkboxes.some(box=>box.checked);
    for (const box of checkboxes) {
      box.setAttribute('aria-invalid', String(error));
      box.setAttribute('aria-describedby', metricsError.id);
    }
    metricsError.textContent = error ? 'Select at least one metric.' : '';
    return !error;
  }
  function restore() {
    title.value = savedReport.title;
    fields.provider.value = savedReport.provider;
    fields.provider.dispatchEvent(new Event('change',{bubbles:true}));
    weeks.value = savedReport.weeks;
    weeks.dispatchEvent(new Event('input',{bubbles:true}));
    fields.breakdown.value = savedReport.breakdown;
    for (const box of checkboxes) box.checked = savedReport.metrics.includes(box.value);
    fields.compare.checked = savedReport.compare;
    fields.notes.value = savedReport.notes;
    title.removeAttribute('aria-invalid');
    titleError.textContent = '';
    validateMetrics();
  }
  restore();
  // The visible Select trigger replaces the native select after the page mounts.
  form.querySelector('#report-provider-label').onclick = () => form.querySelector('.nova-field-button')?.focus();
  form.addEventListener('input',()=>{
    feedback.textContent = '';
    if (titleError.textContent) validateName();
    if (metricsError.textContent) validateMetrics();
  });
  form.querySelector('.report-actions [type="button"]').onclick = ()=>{
    restore();
    feedback.textContent = 'Changes discarded.';
  };
  form.onsubmit = event=>{
    event.preventDefault();
    const nameValid = validateName(), metricsValid = validateMetrics();
    if (!nameValid || !weeks.validity.valid || !metricsValid) {
      feedback.textContent = '';
      const first = !nameValid ? title : !weeks.validity.valid ? weeks : checkboxes[0];
      first.focus();
      return;
    }
    title.value = title.value.trim();
    savedReport = {
      title:title.value, provider:fields.provider.value, weeks:weeks.value,
      breakdown:fields.breakdown.value, metrics:checkboxes.filter(box=>box.checked).map(box=>box.value),
      compare:fields.compare.checked, notes:fields.notes.value
    };
    feedback.textContent = 'Report settings saved.';
  };
}

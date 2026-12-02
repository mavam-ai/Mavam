function numberRangeMessage(min,max,step=1) {
  if (Number(step) > 1) return "Use increments of "+step+" from "+min+" to "+max+".";
  return "Enter a whole number from "+String(min).replace("-", "−")+" to "+max+".";
}

function numberField(id, state = 'Default', {label='Adjustment', min=-5, max=5, step=1, initial=0, required=false} = {}) {
  const rangeMessage = numberRangeMessage(min,max,step);
  const invalid = state.startsWith('Error');
  const disabled = state === 'Disabled';
  const readOnly = state === 'Read only';
  const value = ({Empty:'', Placeholder:'', Filled:'3', Minimum:min, Maximum:max})[state] ?? (invalid ? max + 1 : initial);
  function stepButton(direction, unavailable) {
    const minus = direction === 'minus';
    return '<button type="button" class="nova-demo" data-icon-only data-variant="Secondary" data-size="32" data-step="'+direction+
      '" aria-label="'+(minus ? 'Decrease' : 'Increase')+' '+html(label.toLowerCase())+'" aria-controls="'+id+'"'+
      (disabled || readOnly || unavailable ? ' disabled' : '')+'>'+uiGlyph('number-'+direction)+'</button>';
  }
  return '<div class="number-field"><label for="'+id+'">'+html(label)+'</label>'+
    '<div class="number-control" data-state="'+state+'">'+stepButton('minus',value !== '' && Number(value) <= min)+
    '<input type="number" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"'+
    (required ? ' required' : '')+(state === 'Placeholder' ? ' placeholder="0"' : '')+(disabled ? ' disabled' : '')+(readOnly ? ' readonly' : '')+
    ' aria-invalid="'+invalid+'" aria-describedby="'+id+'-error">'+stepButton('plus',value !== '' && Number(value) >= max)+'</div>'+
    '<small id="'+id+'-error" aria-live="polite">'+(invalid ? rangeMessage : '')+'</small></div>';
}


function bindNumberField(preview) {
  const input = preview.querySelector('input');
  const rangeMessage = numberRangeMessage(input.min,input.max,input.step);
  const minus = preview.querySelector('[data-step="minus"]'), plus = preview.querySelector('[data-step="plus"]');
  const message = preview.querySelector('small');
  function sync() {
    const value = input.valueAsNumber;
    minus.disabled = value <= Number(input.min);
    plus.disabled = value >= Number(input.max);
    input.setAttribute('aria-invalid', String(!input.validity.valid));
    message.textContent = input.validity.valid ? '' : rangeMessage;
  }
  input.addEventListener('input', sync);
  function step(up) {
    if (up) input.stepUp();
    else input.stepDown();
    input.dispatchEvent(new Event('input', {bubbles:true}));
    input.dispatchEvent(new Event('change', {bubbles:true}));
    if ((up ? plus : minus).disabled) input.focus();
  }
  minus.onclick = () => step(false);
  plus.onclick = () => step(true);
  sync();
}

// The linked Figma specimen uses 32 px steppers and an editable, centered value.
function numberInputPage() {
  const states = ['Default', 'Empty', 'Placeholder', 'Filled', 'Hover', 'Focus', 'Error',
    'Error focus', 'Minimum', 'Maximum', 'Read only', 'Disabled'];

  controlPage('Number Input', numberField('number-adjustment'), [
    ['Anatomy','A centered numeric input between two 32 × 32 px Secondary icon buttons. Each button contains a 16 px icon. The 1 px outer border has an 8 px radius.'],
    ['Value','The white field uses Onest Regular 14/20 px and a 10 px horizontal inset. The example starts at zero and accepts integers from −5 to 5.'],
    ['Interaction','Type a number, use the Up and Down arrow keys in the field, or activate a step button. At either limit the opposite direction stays available. An empty field is allowed.'],
    ['Validation','Keep an out-of-range or fractional value visible for correction. Clear the message when the value is valid.'],
    aboveFieldLabelSpec, sharedFocusSpec, fieldHoverSpec, fieldErrorSpec, disabledFieldSpec,
    ['Read only','The value can receive focus and be copied. Both step buttons are disabled.']
  ]);

  const preview = main.querySelector('.control-preview');
  preview.insertAdjacentHTML('afterend','<section><h2>States</h2><div class="field-grid">'+
    states.map((state,index)=>'<article><h3>'+state+'</h3><div inert>'+numberField('number-sample-'+index,state)+'</div></article>').join('')+'</div></section>');

  bindNumberField(preview);
}

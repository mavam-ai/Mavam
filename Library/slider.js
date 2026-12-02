// The six controls and presets used in the merchant What-if planner.
const plannerSliders = [
  ['Move ad spend TikTok → Meta', '$/day', -11, 5, 1],
  ['Overall ad budget', '%', -50, 50, 5],
  ['Average order value', '%', -30, 30, 1],
  ['Cash buffer', '$', -5000, 10000, 500],
  ['Monthly payroll', '$', -2000, 3000, 100],
  ['Monthly fixed costs', '$', -500, 1000, 50]
];
const sliderPresets = [
  ['Move all TikTok spend to Meta', [5,0,0,0,0,0]],
  ['Trim ad budget 20%', [0,-20,0,0,0,0]],
  ['Raise AOV 10%, add $5,000 buffer', [0,0,10,5000,0,0]]
];

function sliderControl(label, values, {min=0,max=100,step=1,vertical=false,state='',unit=''}={}) {
  const inputs=values.map((value,i)=>{
    const name=values.length===1 ? label : label+(i===0?' minimum':' maximum');
    return '<input type="range" aria-label="'+html(name)+'" aria-orientation="'+(vertical?'vertical':'horizontal')+
      '" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"'+(state==='Disabled'?' disabled':'')+'>';
  });
  return '<div class="ds-slider" data-orientation="'+(vertical?'vertical':'horizontal')+'" data-state="'+state+
    '" data-unit="'+unit+'"><span class="ds-slider-rail" aria-hidden="true"><i></i></span>'+inputs.join('')+'</div>';
}

function sliderValue(value,unit) {
  const sign=value<0?'−':value>0 && unit?'+':'';
  const amount=Math.abs(value).toLocaleString('en-US');
  return sign+(unit.startsWith('$')?'$':'')+amount+(unit==='$/day'?'/day':unit==='%'?'%':'');
}

function bindSlider(element) {
  const inputs=Array.from(element.querySelectorAll('input'));
  const [first,last]=inputs;
  const percent=value=>100*(value-first.min)/(first.max-first.min)+'%';
  const output=element.closest('[data-slider-sample]').querySelector('output');
  function paint(changed) {
    if(last && first.valueAsNumber>last.valueAsNumber) changed.value=(changed===first?last:first).value;
    element.style.setProperty('--slider-start',last?percent(first.valueAsNumber):'0%');
    element.style.setProperty('--slider-end',percent((last||first).valueAsNumber));
    if(Number(first.min)<0) element.style.setProperty('--slider-zero',percent(0));
    const labels=inputs.map(input=>{
      const text=sliderValue(input.valueAsNumber,element.dataset.unit);
      input.setAttribute('aria-valuetext',text);
      return text;
    });
    output.textContent=labels.join(' – ');
  }
  inputs.forEach(input=>input.addEventListener('input',()=>paint(input)));
  if(last) {
    // On the shared track move the nearest thumb. Each thumb retains native drag and keyboard handling.
    element.addEventListener('pointerdown',event=>{
      if(event.target instanceof HTMLInputElement || event.button!==0)return;
      const bounds=element.querySelector('.ds-slider-rail').getBoundingClientRect();
      const ratio=Math.max(0,Math.min(1,(event.clientX-bounds.left)/bounds.width));
      const target=Number(first.min)+ratio*(first.max-first.min);
      const active=target<(first.valueAsNumber+last.valueAsNumber)/2?first:last;
      const move=e=>{
        const value=Number(first.min)+(e.clientX-bounds.left)/bounds.width*(first.max-first.min);
        active.value=value;
        active.dispatchEvent(new Event('input',{bubbles:true}));
      };
      event.preventDefault();
      active.focus();
      element.setPointerCapture(event.pointerId);
      move(event);
      element.addEventListener('pointermove',move);
      element.addEventListener('lostpointercapture',()=>{
        element.removeEventListener('pointermove',move);
        active.dispatchEvent(new Event('change',{bubbles:true}));
      },{once:true});
    });
  }
  paint(first);
}

function showSliderPage() {
  const rows=plannerSliders.map(([label,unit,min,max,step],i)=>{
    const name=label+' ('+unit+')';
    return '<div class="planner-slider" data-slider-sample><div class="slider-heading"><label for="slider-value-'+i+'">'+html(label)+
      '</label><output></output></div><div class="planner-inputs"><div>'+sliderControl(name,[0],{min,max,step,unit})+
      '<div class="slider-limits"><span>'+sliderValue(min,unit)+'</span><span>'+sliderValue(max,unit)+'</span></div></div>'+
      numberField('slider-value-'+i,'Default',{label:name,min,max,step,required:true})+'</div></div>';
  });
  const buttons=sliderPresets.map(([label],i)=>'<button type="button" class="nova-demo" data-variant="Secondary" data-size="32" aria-pressed="false" data-preset="'+i+'">'+html(label)+'</button>');
  controlPage('Slider','<h2>What-if planner</h2><div class="kit-toolbar slider-presets">'+buttons.join('')+
    '<button type="button" class="nova-demo" data-size="32" data-variant="Ghost" data-reset>Reset to today</button></div><div class="planner-sliders">'+rows.join('')+'</div>',[
    ['Value','Drag the thumb, click the track or use the arrow keys. Home and End select the limits.'],
    ['Planner','Each slider is paired with a Number Input. Both use the same bounds and step. A tick marks zero.'],
    ['Range','Tab to either thumb to adjust its boundary. The lower value cannot exceed the upper value.'],
    ['Appearance','The active track uses primary, the remaining track uses secondary, and the thumb uses the input surface. Keyboard focus adds the shared focus ring. Disabled controls use 50% opacity.']
  ]);
  function sample(title,values,options) {
    return '<article data-slider-sample><div class="slider-heading"><h3>'+title+'</h3><output></output></div>'+
      sliderControl(title,values,options)+'</article>';
  }
  const states=['Default','Hover','Focus','Disabled'];
  const stateSamples=states.map(state=>'<article><h3>'+state+'</h3>'+
    [0,20,-50].map(value=>'<div data-slider-sample><div class="slider-heading"><span>Overall ad budget</span><output></output></div>'+
      sliderControl(state+' · initial '+value+'%',[value],{min:-50,max:50,step:5,state,unit:'%'})+'</div>').join('')+'</article>');
  main.querySelector('.control-preview').insertAdjacentHTML('afterend','<section><h2>States</h2><div class="field-grid slider-samples">'+
    stateSamples.join('')+'</div></section>'+
    '<section><h2>Variants</h2><div class="field-grid slider-samples">'+sample('Single',[50])+sample('Range',[20,70])+sample('Vertical',[40],{vertical:true})+'</div></section>');
  main.querySelectorAll('.ds-slider').forEach(bindSlider);
  const controls=Array.from(main.querySelectorAll('.planner-slider'));
  const reset=main.querySelector('[data-reset]');
  const presets=Array.from(main.querySelectorAll('[data-preset]'));
  function syncPresets() {
    const values=controls.map(row=>row.querySelector('input[type=number]').valueAsNumber);
    reset.disabled=values.every(v=>v===0);
    presets.forEach((button,i)=>button.setAttribute('aria-pressed',String(values.every((v,j)=>v===sliderPresets[i][1][j]))));
  }
  controls.forEach(row=>{
    const range=row.querySelector('input[type=range]');
    const field=row.querySelector('.number-field');
    const number=field.querySelector('input');
    bindNumberField(field);
    number.addEventListener('input',()=>{
      if(number.validity.valid && range.value!==number.value){
        range.value=number.value;
        range.dispatchEvent(new Event('input',{bubbles:true}));
      }
      syncPresets();
    });
    range.addEventListener('input',()=>{
      if(number.value!==range.value){
        number.value=range.value;
        number.dispatchEvent(new Event('input',{bubbles:true}));
      }
    });
  });
  function apply(values) {
    controls.forEach((row,i)=>{
      const input=row.querySelector('input[type=number]');
      input.value=values[i];
      input.dispatchEvent(new Event('input',{bubbles:true}));
    });
  }
  presets.forEach((button,i)=>button.onclick=()=>apply(sliderPresets[i][1]));
  reset.onclick=()=>apply(controls.map(()=>0));
  syncPresets();
  main.insertAdjacentHTML('beforeend','<p><a href="assets/component-stories.html#c-slider" target="_blank" rel="noopener">Open full What-if planner example ↗</a> · <a href="'+gallerySource+'#c-slider" target="_blank" rel="noopener">Original Storybook ↗</a></p>');
}

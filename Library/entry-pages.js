const entrySource='../Login%20scenario/index.html';
const entryControls=[
  {id:'identity',name:'Email and passkey',scenario:'login',fields:[
    ['Identity field','A 44 px rounded field with a leading email icon. It accepts an email address or username and shows validation below the field.'],
    ['Continue and Passkey','The full-width primary and secondary buttons are at least 44 px high. Submitting shows Sending code… and disables both actions while delivery is pending.'],
    ['Remember me','A 16 px checkbox with a 6 px radius. Its label also toggles the value.'],
    ['Progress indicator','Email, Verify and Workspace identify the current step.']
  ]},
  {id:'passkey',name:'Passkey dialog',scenario:'key',dialog:'passkey',fields:[
    ['Dialog','The secondary Passkey action opens a device-prompt simulation for the current identity.'],
    ['Actions','Use demo passkey opens the workspace selection. Cancel returns to the identity field with a message.']
  ]},
  {id:'code',name:'Verification code',scenario:'code',fields:[
    ['Code field','Six 44 px cells display one numeric input. The field supports paste and one-time-code autocomplete. Keyboard focus marks the current cell.'],
    ['Continue','Enabled when all six digits are entered. The demo code appears below the form.'],
    ['Resend code','The secondary action shows a cooldown, then requests a fresh code. Change account returns to the identity step.'],
    ['Verification feedback','Incorrect, expired and locked codes have distinct messages. An expired or locked code disables the input.']
  ]},
  {id:'business',name:'Business option',scenario:'multi',fields:[
    ['Business row','A 72 px minimum-height button combines a 32 px avatar, the business name, its /org/ address and an open icon. Pointer hover adds an inset surface.'],
    ['Organization actions','Add new organization opens the creation form. Sign out returns to sign-in. An empty directory promotes Add new organization to the primary action.']
  ]},
  {id:'organization',name:'Organization fields',scenario:'blank',fields:[
    ['Name and web address','The name field generates a suggested web address. The address field has a fixed /org/ prefix and supports manual editing.'],
    ['Field feedback','Helper text changes with validation. A conflicting address offers Use suggestion. A notice explains why the address is permanent.'],
    ['Submit and return','Create business checks availability and shows a spinner while creating. The secondary button returns to the chooser. Confirmation shows the name, address and role.']
  ]},
  {id:'validation',name:'Validation and recovery',scenario:'taken',fields:[
    ['Address conflict','Submit the prefilled address to see the validation error. Use suggestion applies an available alternative.'],
    ['Submission feedback','The creation-failure scenario retains entered values, shows an error banner and offers Try again.'],
    ['Other errors','Demo scenarios includes offline delivery, passkey errors, expired codes, directory failures, lost confirmation and an expired session with a draft.']
  ]},
  {id:'scenarios',name:'Scenario dialog and select',scenario:'login',dialog:'scenarios',fields:[
    ['Scenario select','The native select groups starting states under Email & passkey, Verification, Businesses and Business creation.'],
    ['Actions','Open scenario runs the selected example. Cancel returns to the current form.']
  ]}
];

function showEntryPage(){
  const [route,anchor]=location.hash.slice(1).split('/');
  const controls=route==='entry-form-controls';
  const chooser=route==='organization-chooser';
  const item=entryControls.find(example=>example.id===anchor)||entryControls[0];
  const title=controls?'Entry form controls':chooser?'Organization chooser':'Sign-in card';
  const scenario=controls?item.scenario:chooser?'multi':'login';
  const query=new URLSearchParams({'entry-example':scenario});
  if(controls){query.set('layout','form');if(item.dialog)query.set('dialog',item.dialog)}
  const fields=controls?item.fields:chooser?[
    ['Choose a business','Open a business from its row or add an organization. Use Demo scenarios to switch between one, multiple or no businesses, directory failure and revoked access.'],
    ['Create an organization','Enter a name and review the generated web address. An available address leads to confirmation and then the workspace.']
  ]:[
    ['Email or username','Continue sends a simulated verification code. Remember me retains the identity after successful authentication.'],
    ['Verify','Enter the displayed demo code or use the passkey flow. Successful verification opens the organization chooser.'],
    ['States','Demo scenarios opens the original scenarios for offline delivery, errors, cooldowns, expired codes and locked verification.']
  ];
  toc.replaceChildren();
  main.classList.add('control-page');
  const selector=controls?'<label class="kit-choice"><select data-doc-prepend="Example" aria-label="Example">'+
    entryControls.map(example=>'<option value="'+example.id+'"'+(example===item?' selected':'')+'>'+example.name+'</option>').join('')+'</select></label>':'';
  main.innerHTML='<h1>'+title+'</h1>'+selector+
    '<iframe class="entry-preview'+(controls?' entry-control-preview':'')+'" title="'+(controls?item.name:title)+' interactive example"></iframe>'+
    '<section><h2>Specification</h2>'+specFields(fields)+'</section>'+
    '<nav class="entry-related" aria-label="Related entry examples">'+[
      ['sign-in-card','Sign-in card'],['organization-chooser','Organization chooser'],['entry-form-controls','Entry form controls']
    ].filter(([id])=>id!==route).map(([id,name])=>'<a href="#'+id+'">'+name+'</a>').join('')+
    '<a href="'+entrySource+'" target="_blank" rel="noopener">Open sign-in prototype ↗</a></nav>';
  main.querySelector('iframe').src=entrySource+'?'+query;
  if(controls)main.querySelector('select').onchange=e=>{location.hash='entry-form-controls/'+e.target.value};
}

const codeInputExamples = [
  ['empty', 'Empty', 'code'],
  ['focus', 'Focused', 'code'],
  ['partial', 'Partially entered', 'code'],
  ['filled', 'Complete', 'code'],
  ['wrong', 'Incorrect code', 'code'],
  ['expired', 'Expired code', 'expired'],
  ['locked', 'Attempt limit reached', 'locked'],
  ['resend-ready', 'Resend available', 'code'],
  ['resend', 'Resend failed', 'resend'],
  ['verify', 'Verification unavailable', 'verify']
];

function showCodeInputPage() {
  const anchor = location.hash.split('/')[1];
  const original = anchor === 'original';
  const versions = '<nav class="card-versions" aria-label="Code input versions">' +
    '<a href="#code-input"' + (original ? '' : ' aria-current="page"') + '>Sign in</a></nav>';
  if (original) {
    catalogPages['code-input']();
    main.querySelector('h1').insertAdjacentHTML('afterend', versions);
    return;
  }
  const [id, label, scenario] = codeInputExamples.find(([key]) => key === anchor) || codeInputExamples[0];
  toc.replaceChildren();
  main.classList.add('control-page');
  main.innerHTML = '<h1>Code input</h1>' + versions +
    '<section aria-label="Sign-in code preview"><label class="kit-choice"><select data-doc-prepend="State" aria-label="State">' +
    codeInputExamples.map(([key, name]) => '<option value="' + key + '"' + (key === id ? ' selected' : '') + '>' + name + '</option>').join('') +
    '</select></label><iframe class="entry-preview entry-control-preview" title="Sign-in code · ' + label + '"></iframe></section>' +
    '<section><h2>Specification</h2>' + specFields([
      ['Input', 'One numeric field displays six cells, 44 px high with a 4 px gap. Typing, pasting and one-time-code autofill use the same field. Focus follows the caret.'],
      ['Verification', 'Continue becomes available after six digits. During verification the field is read-only. A correct demo code opens the business chooser.'],
      ['Incorrect code', 'The rejected digits are selected for replacement. The same rejected code cannot be submitted again. Five incorrect attempts lock the field.'],
      ['Expiry and resend', 'The code expires after 10 minutes. Resend opens after 30 seconds. Expired and locked fields require a new code.'],
      ['Recovery', 'Retry a failed resend with Resend code. If verification is unavailable, Try again checks the same code. Change account returns to the identity step.']
    ]) + '</section><nav class="entry-related"><a href="#entry-form-controls/code">Verification in the Sign-in form</a></nav>';
  main.querySelector('select').onchange = event => { location.hash = 'code-input/' + event.target.value; };
  const params = new URLSearchParams({'entry-example': scenario, layout: 'form', 'code-preview': id});
  main.querySelector('iframe').src = entrySource + '?' + params;
}

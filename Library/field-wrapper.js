// A single label, input and feedback slot for the portal and settings examples.
function wrappedInput(id,label,{value='',hint='',placeholder='',prefix='',type='text'}={}){
  const input='<input id="'+id+'" type="'+type+'" value="'+html(value)+'" placeholder="'+html(placeholder)+'" aria-describedby="'+id+'-message">';
  return '<div class="kit-field"><label for="'+id+'">'+html(label)+'</label><span class="field-shell">'+
    (prefix?'<span class="wrapper-prefix">'+html(prefix)+'</span>':'')+input+'</span>'+
    '<small id="'+id+'-message" aria-live="polite">'+html(hint)+'</small></div>';
}

function fieldFeedback(input,message,invalid=false){
  input.setAttribute('aria-invalid',String(invalid));
  document.getElementById(input.id+'-message').textContent=message;
}

function showFieldWrapper(){
  const version=location.hash.split('/')[1];
  const settings=version==='2',entry=version==='3';
  const tabs=[['#field','Merchant portal'],['#field/2','Demo settings'],['#field/3','Sign-in']];
  const nav='<nav class="tabs-versions" aria-label="Field examples">'+tabs.map(([route,label])=>
    '<a href="'+route+'"'+(route===(settings?'#field/2':entry?'#field/3':'#field')?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>';
  let preview;
  if(entry){
    preview=choice('Step',['Email','Verification code','Incorrect code','Expired code'])+
      '<iframe class="entry-preview entry-control-preview" title="Sign-in field example"></iframe>';
  }else if(settings){
    const origin='https://wonderful-sea-04cf8e100.5.azurestaticapps.net';
    const copySetting=(label,value)=>'<div class="wrapper-copy"><strong>'+label+'</strong><code>'+value+'</code><button type="button" class="nova-demo" data-size="28" data-variant="Secondary" aria-label="Copy '+label+'" data-copy="'+value+'">Copy</button></div>';
    preview='<div class="wrapper-examples"><article class="library-card"><h2>Portals</h2>'+
      wrappedInput('wrapper-merchant','Merchant portal',{value:'https://merchant-static.mav.am/org/{slug}'})+
      wrappedInput('wrapper-partner','Partner portal',{placeholder:'https://portal-demo.mav.am/'})+'</article>'+
      '<article class="library-card"><h2>Google sign-in</h2>'+
      wrappedInput('wrapper-client','Google client ID',{placeholder:'1234567890-abc.apps.googleusercontent.com'})+
      copySetting('Authorized redirect URI',origin+'/auth/google/')+copySetting('Authorized JavaScript origin',origin)+'</article></div>';
  }else{
    preview='<div class="wrapper-examples"><article class="library-card"><h2>Create organization</h2>'+
      choice('State',['Available','Empty','Checking','Bad address','Taken, with suggestions','Taken, no suggestions','Check failed','Creating','Refused'])+
      wrappedInput('wrapper-name','Organization name',{value:'Rina’s Glow Skincare',hint:'Use the name your team recognizes.'})+
      wrappedInput('wrapper-address','Web address',{prefix:'/org/',value:'rinas-glow'})+
      '<button hidden type="button" data-wrapper-suggest class="nova-demo" data-variant="Secondary" data-size="28">Use rinas-glow-2</button>'+
      '<p class="wrapper-note">The web address is permanent once the organization is created.</p><p class="wrapper-error" role="alert" hidden></p></article>'+
      '<article class="library-card"><h2>Invite a user</h2>'+
      wrappedInput('wrapper-email','Work email',{type:'email',placeholder:'name@company.com',hint:'Enter the email address of a new team member.'})+
      '<p class="wrapper-note">Use rina@rinasglow.co to preview an existing member.</p></article></div>';
  }
  const fields=entry?[
    ['Identity','The sign-in prototype supplies the email and verification controls. Select a step to try entry, validation and recovery.'],
    ['Verification','The six visible cells share one numeric input. Paste a code or type it from the keyboard.']
  ]:[
    ['Anatomy','Keep a visible label above the input. The feedback line below it explains the expected value or how to correct an error.'],
    ['Control','32 px input on --input-background with an 8 px radius. A fixed prefix is part of the same control.'],
    ['Feedback','Place the message 6 px below the control. Use --muted-foreground for guidance and --destructive for an invalid value.'],
    ['Accessibility','Each label focuses its input. The input references the feedback line through aria-describedby and exposes errors through aria-invalid.'],
    aboveFieldLabelSpec,sharedFocusSpec,fieldHoverSpec
  ];
  controlPage('Field wrapper',preview,fields);
  main.querySelector('.control-preview').insertAdjacentHTML('beforebegin',nav);
  if(entry){
    const picker=main.querySelector('select'),frame=main.querySelector('iframe');
    function changeStep(){frame.src=entrySource+'?entry-example='+['login','code','wrong','expired'][picker.selectedIndex]+'&layout=form'}
    picker.onchange=changeStep;changeStep();return;
  }
  if(settings){
    for(const input of main.querySelectorAll('.kit-field input')){
      const client=input.id==='wrapper-client',initial=input.value;
      function validate(){
        const value=input.value.trim();
        let valid=true;
        if(client)valid=!value||/^[\w-]+\.apps\.googleusercontent\.com$/.test(value);
        else if(value){
          try{const url=new URL(value,'https://portal.invalid');valid=/^https:\/\//i.test(value)?url.protocol==='https:':/^\/(?!\/)/.test(value)&&url.origin==='https://portal.invalid'}catch{valid=false}
        }
        const hint=!value?(client?'Google sign-in is disabled.':'No portal configured.'):value===initial?'Using the build default.':'Using the preview override.';
        fieldFeedback(input,valid?hint:client?'Enter a Google client ID ending in .apps.googleusercontent.com.':'Enter a full HTTPS address or a path starting with /.',!valid);
      }
      input.oninput=validate;validate();
    }
    return;
  }
  const name=main.querySelector('#wrapper-name'),address=main.querySelector('#wrapper-address'),email=main.querySelector('#wrapper-email'),suggest=main.querySelector('[data-wrapper-suggest]');
  let linked=true;
  function validateAddress(){
    const slug=address.value,taken=slug==='rinas-glow';
    const valid=/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)&&slug.length>=3&&slug.length<=63;
    fieldFeedback(address,!valid?'Use 3–63 lowercase letters, numbers or hyphens.':taken?'This address is already taken.':'This address is available.',!valid||taken);
    suggest.hidden=!taken;
  }
  name.oninput=()=>{
    fieldFeedback(name,name.value.trim()?'Use the name your team recognizes.':'Enter an organization name.',!name.value.trim());
    if(linked){address.value=name.value.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');validateAddress()}
  };
  address.oninput=()=>{linked=false;validateAddress()};
  suggest.onclick=()=>{linked=false;address.value='rinas-glow-2';validateAddress();address.focus()};
  email.oninput=()=>{
    const exists=email.value.trim().toLowerCase()==='rina@rinasglow.co';
    fieldFeedback(email,exists?'A user with this email already exists in the workspace.':email.validity.typeMismatch?'Enter a valid email address.':'Enter the email address of a new team member.',exists||email.validity.typeMismatch);
  };
  const state=main.querySelector('select');
  const formError=main.querySelector('.wrapper-error');
  function applyState(){
    const example=state.value;
    linked=true;
    name.disabled=address.disabled=example==='Creating';
    name.value=example==='Empty'?'':'Rina’s Glow Skincare';
    address.value=example==='Empty'?'':example==='Bad address'?'rg':example.startsWith('Taken')?'rinas-glow':'rinas-glow-2';
    fieldFeedback(name,'Use the name your team recognizes.');
    validateAddress();
    if(example==='Empty')fieldFeedback(address,'');
    if(example==='Checking')fieldFeedback(address,'Checking availability…');
    if(example==='Check failed')fieldFeedback(address,'Availability check failed. Try another address.',true);
    if(example==='Taken, no suggestions')suggest.hidden=true;
    formError.hidden=example!=='Refused';
    formError.textContent=formError.hidden?'':'The organization could not be created. Try again.';
  }
  state.onchange=applyState;
  applyState();
}

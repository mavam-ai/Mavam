// The Team screen, onboarding checklist and library specimen share this dialog.
function createTeamInviteDialog(load) {
  const React = merchantPage.React;
  const el = React.createElement;
  const {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter} = load(39779);
  const {Badge} = load(23490);
  const {Button} = load(35893);
  const {usePortalStore} = load(19368);
  const {TEAM_MODULES, TEAM_MODULE_LABELS, ROLE_OPTIONS, isEmailTaken, isValidEmail} = load(62625);
  const {DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem} = merchantPage.dropdown;
  const presets = {viewer:'Viewer', manager:'Manager', custom:'Set up'};
  const allRoles = role => Object.fromEntries(TEAM_MODULES.map(module => [module, role]));
  const newRow = (id,email='') => ({id,email,mode:'viewer',custom:null,collapsed:false,touched:false});
  const keyFor = email => email.trim().toLowerCase();

  function emailError(row, rows, engine) {
    const email = keyFor(row.email);
    if (!email) return '';
    if (!isValidEmail(email)) return 'Enter a valid email address.';
    if (rows.some(other => other.id !== row.id && keyFor(other.email) === email)) return 'This email appears twice in your list.';
    if (isEmailTaken(engine,email)) return 'This person already belongs to the workspace or has a pending invitation.';
    return '';
  }

  function roleBadges(roles) {
    const badges=['manager','viewer'].flatMap(role=>{
      const modules=TEAM_MODULES.filter(module=>roles[module]===role);
      if(!modules.length)return [];
      const scope=modules.length===TEAM_MODULES.length?'All modules':modules.map(module=>TEAM_MODULE_LABELS[module]).join(', ');
      return el(Badge,{key:role,variant:'secondary'},presets[role]+' · '+scope);
    });
    return el('span',{className:'invite-role-badges'},badges.length?badges:el(Badge,{variant:'secondary'},'No module access'));
  }

  function AccessMenu({row,label,onChange}) {
    return el(DropdownMenu,null,
      el(DropdownMenuTrigger,{asChild:true},el('button',{type:'button',className:'invite-access','aria-label':'Access for '+label+', '+presets[row.mode]},
        el('span',{className:'invite-access-value'},Object.entries(presets).map(([mode,text])=>
          el('span',{key:mode,style:{visibility:row.mode===mode?'visible':'hidden'},'aria-hidden':row.mode!==mode},text))),
        el(merchantPage.ChevronDown,{'aria-hidden':true}))),
      el(DropdownMenuContent,{className:'toolbar-options',align:'start',collisionPadding:8},
        el(DropdownMenuRadioGroup,{value:row.mode,onValueChange:onChange}, Object.entries(presets).map(([value,caption])=>
          el(DropdownMenuRadioItem,{key:value,value},caption)))));
  }

  return function TeamInviteDialog({initialOpen=false,onExit,RoleRow,UserPlus}) {
    const engine = usePortalStore(state=>state.engineState);
    const [open,setOpen] = React.useState(initialOpen || merchantPage.startWithInvite===true);
    const [rows,setRows] = React.useState(()=>[newRow(1)]);
    const [receipt,setReceipt] = React.useState(null);
    const [submissionError,setSubmissionError] = React.useState('');
    const sequence = React.useRef(1);
    const ready = rows.filter(row=>keyFor(row.email));
    const update = (id,delta) => setRows(old=>old.map(row=>row.id===id ? {...row,...delta} : row));
    const focus = id => requestAnimationFrame(()=>document.getElementById('invite-email-'+id)?.focus());
    function close(destination) {
      setOpen(false);setRows([newRow(1)]);sequence.current=1;setSubmissionError('');setReceipt(null);onExit?.(Boolean(receipt),destination);
    }
    const teamHref = parameters.get('source') === 'onboarding-team'
      ? '../Onboarding/index.html#team' : merchantPage.href('/team');
    function openTeam(event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      close('team');
    }
    function add() {
      const blank=rows.find(row=>!keyFor(row.email));
      const target=blank||newRow(++sequence.current);
      setRows(old=>{
        const compact=old.map(row=>row.id!==target.id && row.mode==='custom' ? {...row,collapsed:true} : row);
        return blank?compact:[...compact,target];
      });
      focus(target.id);
    }
    function remove(id) {
      const position=rows.findIndex(row=>row.id===id);
      const remaining=rows.filter(row=>row.id!==id);
      setRows(remaining);focus(remaining[Math.min(position,remaining.length-1)].id);
    }
    function paste(event,row) {
      const values=event.clipboardData.getData('text').trim().split(/[;,\s]+/).filter(Boolean);
      if(values.length<2)return;
      event.preventDefault();
      const additions=values.slice(1).map(email=>newRow(++sequence.current,email));
      setRows(old=>old.flatMap(item=>item.id===row.id?[{...item,email:values[0],touched:true},...additions]:[item]));
      focus(additions[additions.length-1].id);
    }
    function submit(event) {
      event.preventDefault();
      const store=usePortalStore.getState();
      const invalid=ready.find(row=>emailError(row,rows,store.engineState));
      if(invalid || !ready.length){
        setRows(old=>old.map(row=>({...row,touched:true})));focus((invalid||rows[0]).id);return;
      }
      const invitations=ready.map(row=>({email:keyFor(row.email),roles:row.mode==='custom'?row.custom:allRoles(row.mode)}));
      store.dispatch({type:'INVITE_TEAM',actorId:store.actingUserId,invitations});
      const members=usePortalStore.getState().engineState.users;
      if(!invitations.every(inv=>members.some(user=>keyFor(user.email)===inv.email&&user.status==='pending'))){
        setSubmissionError('The invitations could not be created. Check your workspace permissions and try again.');return;
      }
      const workspace = parameters.get('setupWorkspace');
      const business = JSON.parse(sessionStorage.getItem('mavam.setup.workspace') || 'null');
      const slug = workspace || 'rinas-glow';
      const name = business?.id === slug ? business.name : slug === 'rinas-glow' ? "Rina's Glow Skincare" : slug;
      const recipients = invitations.map(inv => ({...inv, token:crypto.randomUUID()}));
      const engineState = usePortalStore.getState().engineState;
      const users = engineState.users.map(user => {
        const recipient = recipients.find(inv => inv.email === keyFor(user.email));
        return recipient ? {...user, invitation:{slug,name,token:recipient.token,expires:Date.now()+14*86400000}} : user;
      });
      usePortalStore.setState({engineState:{...engineState,users}});
      setReceipt(recipients);
    }
    function recipient(row,index) {
      const label=row.email.trim()||'recipient '+(index+1);
      const error=row.touched&&emailError(row,rows,engine);
      const id='invite-email-'+row.id;
      return el('li',{className:'invite-person',key:row.id},
        el('div',{className:'invite-fields'},
          el('div',{className:'invite-email-field'},el('label',{htmlFor:id},'Email address'),
            el('input',{id,type:'email',autoComplete:'off',value:row.email,placeholder:'name@company.com','aria-invalid':Boolean(error),'aria-describedby':error?id+'-error':undefined,'data-testid':index===0?'invite-email':'invite-email-'+row.id,
              onChange:e=>update(row.id,{email:e.target.value}),onBlur:()=>update(row.id,{touched:true}),onPaste:e=>paste(e,row)}),
            error&&el('p',{id:id+'-error'},error)),
          el('div',{className:'invite-access-field'},el('span',null,'Role'),el(AccessMenu,{row,label,onChange:mode=>update(row.id,{mode,collapsed:false,custom:mode==='custom'?(row.custom||allRoles(row.mode)):row.custom})})),
          rows.length>1&&el(Button,{type:'button',variant:'ghost',size:'icon-xs',className:'invite-remove','aria-label':'Remove '+label,onClick:()=>remove(row.id)},
            el('svg',{'aria-hidden':true,viewBox:'0 0 16 16'},el('use',{href:'#glyph-dialog-close'})))),
        row.mode==='custom'&&el('div',{className:'invite-custom'},
          el('button',{type:'button',className:'invite-disclosure','aria-expanded':!row.collapsed,
            'aria-label':(row.collapsed?'Expand':'Collapse')+' module roles for '+label,
            'aria-controls':'invite-modules-'+row.id,onClick:()=>update(row.id,{collapsed:!row.collapsed})},
            row.collapsed?roleBadges(row.custom):'Module roles',el(merchantPage.ChevronDown,{'aria-hidden':true})),
          el('div',{id:'invite-modules-'+row.id,hidden:row.collapsed},el(merchantPage.TeamRoleMatrix,{roles:ROLE_OPTIONS},
            TEAM_MODULES.map(module=>el(RoleRow,{key:module,moduleLabel:TEAM_MODULE_LABELS[module],groupName:'invite-'+row.id+'-'+module,testIdPrefix:'invite-'+row.id+'-'+module,value:row.custom[module],
              onSelect:role=>update(row.id,{custom:{...row.custom,[module]:role}})}))))));
    }
    const total=ready.length;
    const sentCount=receipt?.length;
    return el(Dialog,{open,onOpenChange:next=>next?setOpen(true):close()},
      el(DialogTrigger,{asChild:true},el(Button,{type:'button',size:'sm','data-testid':'invite-user'},el(UserPlus,{'aria-hidden':true,size:16,strokeWidth:1.5}),'Invite member')),
      el(DialogContent,{className:'batch-invite',closeButton:merchantPage.dialogCloseButton(Button)},
        el(DialogHeader,null,el(DialogTitle,null,receipt?(sentCount===1?'Invitation created':sentCount+' invitations created'):'Invite team members'),
          el(DialogDescription,null,receipt?el(React.Fragment,null,'Pending invitations are available in ',
            el('a',{className:'invite-team-link',href:teamHref,target:'_top',onClick:openTeam},'Team & roles'),
            '. Email delivery is simulated in this prototype.'):'Add teammates individually or paste a list of emails. Choose the access each person needs.')),
        receipt?el(React.Fragment,null,
          el('ul',{className:'invite-receipt'},receipt.map(inv=>el('li',{key:inv.email},el('span',null,inv.email),el('small',null,'Pending'), !parameters.has('specimen') && el('a',{className:'invite-team-link',target:'_top',href:'../Login%20scenario/index.html?invitation='+encodeURIComponent(inv.token)},'Preview invitation')))),
          el(DialogFooter,null,el(Button,{type:'button',onClick:()=>close(),autoFocus:true},'Done'))):
          el('form',{noValidate:true,onSubmit:submit},
            el('div',{className:'invite-scroll'},el('ul',{className:'invite-people'},rows.map(recipient)),
              submissionError&&el('p',{role:'alert'},submissionError)),
            el(DialogFooter,null,
              el(Button,{type:'button',variant:'secondary',size:'sm',className:'invite-add',onClick:add},
                el('img',{className:'invite-add-icon',src:'../Library/assets/number-plus.svg',alt:''}),'Add person'),
              el(Button,{type:'button',variant:'secondary',onClick:()=>close()},'Cancel'),
              el(Button,{type:'submit',disabled:!total,'data-testid':'invite-submit'},total>1?'Send '+total+' invitations':'Send invitation')))));
  };
}

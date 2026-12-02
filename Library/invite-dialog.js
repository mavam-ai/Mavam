function teamSpecimenPage(title,specimen,previewTitle,fields,navigation=''){
  const query=new URLSearchParams({
    view:'team',specimen,theme:document.documentElement.dataset.palette||'light',actor:'u-rina'
  });
  controlPage(title,navigation+'<iframe class="team-invite-preview" title="'+previewTitle+'"></iframe>',fields);
  main.querySelector('.team-invite-preview').src='../merchant-pages/index.html?'+query;
  main.insertAdjacentHTML('beforeend','<p><a href="../index.html#/team" target="_blank" rel="noopener">Open Team &amp; roles in the prototype ↗</a></p>');
}

function showInviteDialogPage(){
  teamSpecimenPage('Invite dialog','invite-dialog','Team &amp; roles · Invite a user',[
    ['Email','Enter a valid email that is new to this workspace. Send invite becomes available when the address is valid. An existing address shows an inline error.'],
    ['Module roles','Choose None, Viewer or Manager for each of the six modules. None is selected initially. Viewer can read the module and ask about it in chat. Manager can also act on recommendations.'],
    ['Send invite','The dialog closes and the invitation appears as Pending in Users. Copy the invite link or choose Simulate accept to see the member become Active.'],
    ['Cancel','Cancel, the close button and Escape discard the draft. Reopen it with Invite user.'],
    ['Edit roles','Use the edit action in Users to change an existing member’s module roles. Apply saves the changes. The Owner’s role is locked.']
  ]);
}

function showMembersRolesPage(){
  const matrix=location.hash==='#members-roles/2';
  const tabs='<nav class="card-versions people-editions" aria-label="Team examples">'+
    '<a href="#members-roles"'+(matrix?'':' aria-current="page"')+'>Members table</a>'+
    '<a href="#members-roles/2"'+(matrix?' aria-current="page"':'')+'>Edit roles</a></nav>';
  teamSpecimenPage('Members table and role matrix',matrix?'edit-roles':'members-roles',
    matrix?'Team · Edit module roles':'Team · Members table',[
      ['Users','The first column shows the name and email. Global role and invitation status have separate badges. Exactly one Owner is required. The Owner’s permissions are locked.'],
      ['Module manager and Module viewer','Each column lists the modules granted at that level. All six appear as one neutral All modules badge. A dash means the member has no grants at that level.'],
      ['Edit roles','Choose the pencil in a member’s row. The matrix allows one choice per module: None, Viewer or Manager. Viewer grants read and chat access. Manager also grants permission to act.'],
      ['Apply and Cancel','Apply becomes available when a role changes. Applying updates the member’s badges and grant counts. Cancel, Escape and Close discard the draft.'],
      ['Pending invitations','The pending row includes the invitation link. Copy it or use Simulate accept to see the member become Active.']
    ],tabs);
}

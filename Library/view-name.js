// Shared by the portal and the standalone component gallery.
function openViewNamePopover(trigger, save, {placeholder='', maxLength}={}) {
  const form=trigger.ownerDocument.createElement('form');
  form.popover='auto';
  form.className='view-name-popover';
  form.setAttribute('role','dialog');
  form.setAttribute('aria-label','Save view');
  form.innerHTML='<label>View name<input type="text" name="viewName" autocomplete="off" required></label>'+
    '<div class="view-name-actions"><button type="button" class="nova-demo" data-variant="Secondary" data-size="28">Cancel</button>'+
    '<button type="submit" class="nova-demo" data-variant="Primary" data-size="28" disabled>Save view</button></div>';
  const input=form.elements.viewName, confirm=form.querySelector('[type=submit]');
  input.placeholder=placeholder;
  if(maxLength)input.maxLength=maxLength;
  trigger.after(form);
  trigger.style.setProperty('anchor-name','--view-name-button');
  trigger.setAttribute('aria-expanded','true');
  const rect=trigger.getBoundingClientRect();
  form.style.setProperty('--trigger-bottom',rect.bottom+'px');
  form.style.setProperty('--trigger-left',rect.left+'px');
  form.addEventListener('toggle',event=>{
    if(event.newState==='closed'){
      if(!trigger.nextElementSibling?.matches('.view-name-popover:popover-open')){
        trigger.style.removeProperty('anchor-name');
        trigger.setAttribute('aria-expanded','false');
      }
      form.remove();
    }
  });
  function close(){
    form.hidePopover();
    trigger.focus({preventScroll:true});
  }
  form.querySelector('[type=button]').onclick=close;
  input.oninput=()=>{confirm.disabled=!input.value.trim()};
  form.onsubmit=event=>{
    event.preventDefault();
    const name=input.value.trim();
    if(!name)return;
    close();
    save(name);
  };
  form.showPopover({source:trigger});
  input.focus({preventScroll:true});
}

// Each saved view has two independent menu actions: apply the view or remove it.
function decorateSavedViewMenu(select,list,close){
  list.setAttribute('role','menu');
  const items=list.querySelectorAll('[role="option"]');
  for(const [index,item] of items.entries()){
    const option=select.options[index];
    item.setAttribute('role','menuitemradio');
    item.setAttribute('aria-checked',String(option.selected));
    item.removeAttribute('aria-selected');
    if(option.value==='')continue;
    const row=document.createElement('div');
    row.className='saved-view-row';
    row.setAttribute('role','none');
    item.replaceWith(row);
    const remove=document.createElement('button');
    remove.type='button';remove.tabIndex=-1;remove.className='saved-view-delete';
    remove.setAttribute('role','menuitem');
    remove.setAttribute('aria-label','Delete saved view '+option.text);
    remove.title='Delete saved view';
    remove.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg>';
    remove.onclick=()=>{close();select.removeSavedView(option.value)};
    row.append(item,remove);
  }
}

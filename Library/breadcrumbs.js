// The parent link is shared by the library preview and the portal routes.
function parentBreadcrumb(label='Ads overview', href='#/ads') {
  const nav=document.createElement('nav');
  nav.setAttribute('aria-label','Breadcrumb');
  nav.className='parent-breadcrumb';
  const link=document.createElement('a');
  link.className='ads-crumb';
  link.setAttribute('href',href);
  link.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9.52864 3.52864C9.78899 3.26829 10.211 3.26829 10.4713 3.52864C10.7317 3.78899 10.7317 4.211 10.4713 4.47134L6.9427 7.99999L10.4713 11.5286C10.7317 11.789 10.7317 12.211 10.4713 12.4713C10.211 12.7317 9.78899 12.7317 9.52864 12.4713L5.52864 8.47134C5.26829 8.211 5.26829 7.78899 5.52864 7.52864L9.52864 3.52864Z"/></svg>';
  const text=document.createElement('span');
  text.textContent=label;
  link.append(text);
  nav.append(link);
  return nav.outerHTML;
}

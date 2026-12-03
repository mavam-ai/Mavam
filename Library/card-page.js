const cardEditions = [
  {name:'Merchant portal', title:'Cost & efficiency', description:'What this selection spends and what one purchase costs.', action:'Manage'},
  {name:'Lender console', title:'Risk bands (lender policy)', action:'Draft it'},
  {name:'Sign-in pages', title:'Reset demo settings', description:'Forgets every setting above, the remembered organizations and the signed-in session.', action:'Go to sign-in'}
];

function showCardPage() {
  const edition=Number(location.hash.split('/')[1]) || 1;
  const data=cardEditions[edition-1] || cardEditions[0];
  const lender=data===cardEditions[1], identity=data===cardEditions[2];
  const titleTag=lender?'div':'h2';
  const description=data.description || 'Content sits 16 px in from the edge.';
  const signIn='../Login%20scenario/index.html';

  function action(variant) {
    const attrs='class="nova-demo" data-size="32" data-variant="'+variant+'"';
    return identity ? '<a '+attrs+' href="'+signIn+'">'+data.action+'</a>' :
      '<button type="button" '+attrs+'>'+data.action+'</button>';
  }
  function card({title=data.title,tag=titleTag,small=false,desc='',body='',headerAction='',footer='',center=false}={}) {
    const titleClass=small?'type-small paragraph-small medium':'type-heading-3';
    const icon=center?'<span class="card-page-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM12 17h.01M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"/></svg></span>':'';
    const heading=title?'<header><div><'+tag+' class="card-title '+titleClass+'">'+html(title)+'</'+tag+'>'+
      (desc?'<p class="card-description type-small paragraph-small">'+html(desc)+'</p>':'')+'</div>'+headerAction+'</header>':'';
    return '<article class="library-card'+(small?' compact':'')+(center?' centered':'')+'">'+
      icon+heading+(body?'<div class="type-regular">'+html(body)+'</div>':'')+(footer?'<footer>'+footer+'</footer>':'')+'</article>';
  }
  function example(label,contents) {
    return '<figure><figcaption class="type-mini">'+html(label)+'</figcaption>'+contents+'</figure>';
  }
  function section(title,examples) {
    return '<section><h2>'+title+'</h2><div class="card-examples">'+examples.join('')+'</div></section>';
  }
  const versions=cardEditions.map((item,i)=>'<a href="#card'+(i?'/'+(i+1):'')+'"'+(item===data?' aria-current="page"':'')+'>'+item.name+'</a>').join('');
  const identityExamples=identity?section('Page examples',[
    example('Settings',card({desc:description})),
    example('Page not found',card({tag:'h1',title:'This page does not exist',desc:'The address may be mistyped, or the page has moved.',center:true,footer:action('Primary')}))
  ]):'';
  toc.replaceChildren();
  main.classList.add('control-page');
  main.innerHTML='<h1>Card</h1><nav class="card-versions" aria-label="Card examples">'+versions+'</nav>'+identityExamples+
    section('Sizes',[false,true].map(small=>example(small?'Small':'Default',card({small,desc:description,body:lender?'Content.':'Content sits 16 px in from the edge.'}))))+
    section('Parts',[
      example('Content only',card({title:'',body:'A card with content only.'})),
      example('Header action',card({desc:description,headerAction:action('Secondary'),body:'Content.'})),
      example('Footer action',card({body:'Content.',footer:action('Primary')}))
    ])+
    section(lender?'Title':'Title levels',(lender?['div']:['h1','h2','h3','h4','div']).map(tag=>example(tag,card({tag,small:true}))))+
    '<section><h2>Specification</h2>'+specFields([
      ['Surface','Use the card background, 16 px padding on all sides and --shadow-4 from KPI Tile. The card has no border.'],
      ['Typography','Default title: Heading 3. Small title: Paragraph small medium. Description: Paragraph small in muted foreground. Body: Paragraph regular.'],
      ['Actions','Use a 32 px Secondary button in the header and a 32 px Primary button in the footer. Both use the shared Button focus style.']
    ])+'</section>';
  if(lender){
    const mode=document.documentElement.dataset.palette==='dark'?1:0;
    for(const el of main.querySelectorAll('.library-card')){
      for(const [name,colors] of Object.entries(lenderAccent))el.style.setProperty(name,colors[mode]);
    }
  }
}

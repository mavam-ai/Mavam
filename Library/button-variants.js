const buttonSizes = [
  {"height":32,"padding":[6,10,6,10],"radius":8,"gap":6,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":32,"padding":[6,0,6,0],"radius":8,"gap":3,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":32,"padding":[6,10,6,10],"radius":8,"gap":3,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":36,"padding":[8,12,8,12],"radius":8,"gap":6,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":36,"padding":[8,0,8,0],"radius":8,"gap":3,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":36,"padding":[8,12,8,12],"radius":8,"gap":3,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":28,"padding":[4,10,4,10],"radius":8,"gap":6,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":24,"padding":[4,8,4,8],"radius":6,"gap":6,"fontSize":12,"lineHeight":16,"weight":"Medium"},
  {"height":28,"padding":[4,0,4,0],"radius":8,"gap":3,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":24,"padding":[4,0,4,0],"radius":6,"gap":3,"fontSize":12,"lineHeight":16,"weight":"Medium"},
  {"height":28,"padding":[4,10,4,10],"radius":8,"gap":3,"fontSize":14,"lineHeight":20,"weight":"Medium"},
  {"height":24,"padding":[4,8,4,8],"radius":6,"gap":3,"fontSize":12,"lineHeight":16,"weight":"Medium"},
];
const buttonPaints = [
  {"opacity":1,"background":["shadcn colors/general/primary","rgba(43,107,237,1)"],"border":null,"foreground":["shadcn colors/general/primary foreground","rgba(255,255,255,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["--primary-strong","var(--primary-strong)"],"border":null,"foreground":["shadcn colors/general/primary foreground","rgba(255,255,255,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":0.5,"background":["shadcn colors/general/primary","rgba(43,107,237,1)"],"border":null,"foreground":["shadcn colors/general/primary foreground","rgba(255,255,255,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["shadcn colors/general/secondary","rgba(236,238,245,1)"],"border":null,"foreground":["shadcn colors/general/secondary foreground","rgba(87,87,104,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["shadcn colors/general/accent strong","rgba(224,224,233,1)"],"border":null,"foreground":["shadcn colors/general/secondary foreground","rgba(87,87,104,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":0.5,"background":["shadcn colors/general/secondary","rgba(236,238,245,1)"],"border":null,"foreground":["shadcn colors/general/secondary foreground","rgba(87,87,104,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/outline-bg","rgba(255,255,255,1)"],"border":["shadcn colors/general/border","rgba(210,210,222,0.4)"],"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/switch/alpha-30","rgba(255,255,255,0.3)"],"border":["shadcn colors/general/border","rgba(210,210,222,0.4)"],"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":0.5,"background":["alpha/white/outline-bg","rgba(255,255,255,1)"],"border":["shadcn colors/general/border","rgba(210,210,222,0.4)"],"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[[0,1,2,0,[28,29,32,0.05]]],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/switch/alpha-001","rgba(255,255,255,0)"],"border":null,"foreground":["shadcn colors/general/secondary foreground","rgba(87,87,104,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/switch/alpha-001","rgba(255,255,255,0)"],"border":null,"foreground":["tw-raw/blue/700","rgba(43,107,237,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["shadcn colors/general/secondary","rgba(236,238,245,1)"],"border":null,"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":null,"border":null,"foreground":["--primary-strong","var(--primary-strong)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":0.5,"background":["alpha/white/switch/alpha-001","rgba(255,255,255,0)"],"border":null,"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["--destructive / 15%","color-mix(in srgb, var(--destructive) 15%, transparent)"],"border":null,"foreground":["shadcn colors/general/destructive","rgba(218,61,96,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["--destructive / 30%","color-mix(in srgb, var(--destructive) 30%, transparent)"],"border":null,"foreground":["shadcn colors/general/destructive","rgba(218,61,96,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":0.5,"background":["--destructive / 15%","color-mix(in srgb, var(--destructive) 15%, transparent)"],"border":null,"foreground":["shadcn colors/general/destructive","rgba(218,61,96,1)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":null,"border":null,"foreground":["--primary-strong","var(--primary-strong)"],"borderWidth":1,"shadow":[],"decoration":"NONE"},
  {"opacity":1,"background":["shadcn colors/general/primary","rgba(43,107,237,1)"],"border":["--ring","var(--ring)"],"foreground":["shadcn colors/general/primary foreground","rgba(255,255,255,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[191,219,254,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["shadcn colors/general/primary","rgba(43,107,237,1)"],"border":["--destructive","var(--destructive)"],"foreground":["shadcn colors/general/primary foreground","rgba(255,255,255,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[255,208,219,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["shadcn colors/general/secondary","rgba(236,238,245,1)"],"border":["--ring","var(--ring)"],"foreground":["shadcn colors/general/secondary foreground","rgba(87,87,104,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[191,219,254,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["shadcn colors/general/secondary","rgba(236,238,245,1)"],"border":["--destructive","var(--destructive)"],"foreground":["shadcn colors/general/secondary foreground","rgba(87,87,104,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[255,208,219,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/switch/alpha-100","rgba(255,255,255,1)"],"border":["--ring","var(--ring)"],"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[191,219,254,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/switch/alpha-100","rgba(255,255,255,1)"],"border":["--destructive","var(--destructive)"],"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[255,208,219,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/switch/alpha-001","rgba(255,255,255,0)"],"border":["--ring","var(--ring)"],"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[191,219,254,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["alpha/white/switch/alpha-001","rgba(255,255,255,0)"],"border":["--destructive","var(--destructive)"],"foreground":["shadcn colors/general/foreground","rgba(28,29,32,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[255,208,219,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["--destructive / 15%","color-mix(in srgb, var(--destructive) 15%, transparent)"],"border":["--ring","var(--ring)"],"foreground":["shadcn colors/general/destructive","rgba(218,61,96,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[191,219,254,1]]],"decoration":"NONE"},
  {"opacity":1,"background":["--destructive / 15%","color-mix(in srgb, var(--destructive) 15%, transparent)"],"border":["--destructive","var(--destructive)"],"foreground":["shadcn colors/general/destructive","rgba(218,61,96,1)"],"borderWidth":1,"shadow":[[0,0,0,2,[255,208,219,1]]],"decoration":"NONE"},
];
const buttonVariants = [
  ["32","Primary","Default",0,0],
  ["32","Primary","Hover & Active",0,1],
  ["32","Primary","Focus",0,18],
  ["32","Primary","Invalid",0,19],
  ["32","Primary","Disabled",0,2],
  ["32","Secondary","Default",0,3],
  ["32","Secondary","Hover & Active",0,4],
  ["32","Secondary","Focus",0,20],
  ["32","Secondary","Invalid",0,21],
  ["32","Secondary","Disabled",0,5],
  ["32","Outline","Default",0,6],
  ["32","Outline","Hover & Active",0,7],
  ["32","Outline","Focus",0,22],
  ["32","Outline","Invalid",0,23],
  ["32","Outline","Disabled",0,8],
  ["32","Ghost","Default",0,9],
  ["32","Link","Default",1,10],
  ["32","Ghost","Hover & Active",0,11],
  ["32","Link","Hover & Active",1,12],
  ["32","Ghost","Focus",0,24],
  ["32","Ghost","Invalid",0,25],
  ["32","Link","Focus",1,24],
  ["32","Link","Invalid",2,25],
  ["32","Ghost","Disabled",0,13],
  ["32","Link","Disabled",2,13],
  ["32","Destructive","Default",0,14],
  ["32","Destructive","Hover & Active",0,15],
  ["32","Destructive","Focus",0,26],
  ["32","Destructive","Invalid",0,27],
  ["32","Destructive","Disabled",0,16],
  ["36","Primary","Default",3,0],
  ["36","Primary","Hover & Active",3,1],
  ["36","Primary","Focus",3,18],
  ["36","Primary","Invalid",3,19],
  ["36","Primary","Disabled",3,2],
  ["36","Secondary","Default",3,3],
  ["36","Secondary","Hover & Active",3,4],
  ["36","Secondary","Focus",3,20],
  ["36","Secondary","Invalid",3,21],
  ["36","Secondary","Disabled",3,5],
  ["36","Outline","Default",3,6],
  ["36","Outline","Hover & Active",3,7],
  ["36","Outline","Focus",3,22],
  ["36","Outline","Invalid",3,23],
  ["36","Outline","Disabled",3,8],
  ["36","Ghost","Default",3,9],
  ["36","Link","Default",4,10],
  ["36","Ghost","Hover & Active",3,11],
  ["36","Link","Hover & Active",4,12],
  ["36","Ghost","Focus",3,24],
  ["36","Ghost","Invalid",3,25],
  ["36","Link","Focus",4,24],
  ["36","Link","Invalid",5,25],
  ["36","Ghost","Disabled",3,13],
  ["36","Link","Disabled",5,13],
  ["36","Destructive","Default",3,14],
  ["36","Destructive","Hover & Active",3,15],
  ["36","Destructive","Focus",3,26],
  ["36","Destructive","Invalid",3,27],
  ["36","Destructive","Disabled",3,16],
  ["28","Primary","Default",6,0],
  ["24","Primary","Default",7,0],
  ["28","Primary","Hover & Active",6,1],
  ["24","Primary","Hover & Active",7,1],
  ["28","Primary","Focus",6,18],
  ["28","Primary","Invalid",6,19],
  ["24","Primary","Focus",7,18],
  ["24","Primary","Invalid",7,19],
  ["28","Primary","Disabled",6,2],
  ["24","Primary","Disabled",7,2],
  ["28","Secondary","Default",6,3],
  ["24","Secondary","Default",7,3],
  ["28","Secondary","Hover & Active",6,4],
  ["24","Secondary","Hover & Active",7,4],
  ["28","Secondary","Focus",6,20],
  ["28","Secondary","Invalid",6,21],
  ["24","Secondary","Focus",7,20],
  ["24","Secondary","Invalid",7,21],
  ["28","Secondary","Disabled",6,5],
  ["24","Secondary","Disabled",7,5],
  ["28","Outline","Default",6,6],
  ["24","Outline","Default",7,6],
  ["28","Outline","Hover & Active",6,7],
  ["24","Outline","Hover & Active",7,7],
  ["28","Outline","Focus",6,22],
  ["28","Outline","Invalid",6,23],
  ["24","Outline","Focus",7,22],
  ["24","Outline","Invalid",7,23],
  ["28","Outline","Disabled",6,8],
  ["24","Outline","Disabled",7,8],
  ["28","Ghost","Default",6,9],
  ["24","Ghost","Default",7,9],
  ["28","Link","Default",8,10],
  ["24","Link","Default",9,10],
  ["28","Ghost","Hover & Active",6,11],
  ["24","Ghost","Hover & Active",7,11],
  ["28","Link","Hover & Active",8,12],
  ["24","Link","Hover & Active",9,17],
  ["28","Ghost","Focus",6,24],
  ["28","Ghost","Invalid",6,25],
  ["24","Ghost","Focus",7,24],
  ["24","Ghost","Invalid",7,25],
  ["28","Link","Focus",8,24],
  ["28","Link","Invalid",10,25],
  ["24","Link","Focus",9,24],
  ["24","Link","Invalid",11,25],
  ["28","Ghost","Disabled",6,13],
  ["24","Ghost","Disabled",7,13],
  ["28","Link","Disabled",10,13],
  ["24","Link","Disabled",11,13],
  ["28","Destructive","Default",6,14],
  ["24","Destructive","Default",7,14],
  ["28","Destructive","Hover & Active",6,15],
  ["24","Destructive","Hover & Active",7,15],
  ["28","Destructive","Focus",6,26],
  ["28","Destructive","Invalid",6,27],
  ["24","Destructive","Focus",7,26],
  ["24","Destructive","Invalid",7,27],
  ["28","Destructive","Disabled",6,16],
  ["24","Destructive","Disabled",7,16],
];

// Native Button instances and the gallery use the same Figma variant records.
function spacingValue(value) {
  const names = {2:'3xs',4:'2xs',8:'xs',12:'sm',16:'md',20:'lg',24:'xl',32:'2xl',40:'3xl',48:'4xl',64:'5xl',80:'6xl',96:'7xl',112:'8xl',128:'9xl',144:'10xl'};
  return value ? 'var(--spacing-' + (names[value] || String(value).replace('.','-')) + ')' : '0px';
}
function radiusValue(value,name) {
  const names = {0:'none',6:'sm',8:'md',14:'xl',16:'2xl',18:'3xl',24:'4xl',999:'full'};
  return 'var(--radius-' + (name === 'radius-lg (radius)' ? 'lg' : names[value] || value) + ')';
}
function buttonStyleRules(variants) {
  const states = {
    Default: '',
    'Hover & Active': ':is([data-preview="hover"], :where(:not([data-preview]):is(:enabled,a[href]:not([aria-disabled="true"])):not(:focus-visible)):is(:hover,:active))',
    Focus: ':is([data-focus-preview="focus"], :where(:not([data-preview]):is(:enabled,a[href]:not([aria-disabled="true"]))):focus-visible)',
    Invalid: '[data-focus-preview="invalid"]',
    Disabled: ':disabled'
  };
  function color(paint) {
    if (!paint) return 'transparent';
    const [name, fallback] = paint;
    return name.startsWith('--') ? fallback : 'var(' + cssColorName(name) + ')';
  }
  const rules = variants.map(([height, variant, state, sizeIndex, paintIndex]) => {
    const size = buttonSizes[sizeIndex], paint = buttonPaints[paintIndex];
    const selector = '.nova-demo[data-size="' + height + '"][data-variant="' + variant + '"]' + states[state];
    const shadows = [];
    if (paint.border) shadows.unshift('inset 0 0 0 var(--stroke-1) ' + color(paint.border));
    return selector + ' {' +
      'height:var(--size-' + size.height + '); padding:var(--button-padding,' + size.padding.map(spacingValue).join(' ') + ');' +
      'gap:' + spacingValue(size.gap) + '; border-radius:' + radiusValue(size.radius) + '; border:0;' +
      'font:500 var(--type-length-' + size.fontSize + ')/var(--type-length-' + size.lineHeight + ') Onest,sans-serif;' +
      'color:' + color(paint.foreground) + '; background:' + color(paint.background) + ';' +
      'opacity:' + paint.opacity + '; box-shadow:' + (shadows.join(',') || 'none') + ';' +
      'text-decoration:' + (paint.decoration === 'UNDERLINE' ? 'underline' : 'none') + ';}';
  });
  return rules.join('\n');
}
function installButtonStyles() {
  const style = document.createElement('style');
  style.textContent = buttonStyleRules(buttonVariants);
  document.head.append(style);
}
installButtonStyles();

// A layered relief drawn from the outline. The same cubes can assemble or morph between outlines.
function createCubeArtwork(canvas, paths, {hue=228, saturation=88, entranceDelay=820} = {}) {
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stencil = document.createElement('canvas').getContext('2d');
  const shapes = paths.map(path => {
    const outline = new Path2D(path);
    stencil.lineWidth = 5; stencil.lineJoin = 'round'; stencil.lineCap = 'round';
    const points = [];
    for (let y = 8; y <= 88; y += 2)
      for (let x = 8; x <= 88; x += 2)
        if (stencil.isPointInStroke(outline,x,y)) points.push([x-48,y-48]);
    return points;
  });
  // Keep a fixed origin for each cube throughout the entrance, including resizes.
  const scatter = shapes[0].map(() => {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random());
    return {x:Math.cos(angle)*radius, y:Math.sin(angle)*radius, delay:Math.random()*180};
  });
  let active = 0, previous = 0, changed = 0, frame = 0, assembling = false;
  const smooth = t => t*t*(3-2*t);
  function paint(now) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || document.hidden) return;
    const dpr = Math.min(devicePixelRatio || 1,2);
    if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
      canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    const t = reduced.matches ? 0 : now/1000;
    const elapsed = Math.max(0,now-changed);
    const ease = reduced.matches ? 1 : smooth(Math.min(1,elapsed/850));
    const intro = assembling && !reduced.matches && elapsed < entranceDelay + 1640;
    ctx.globalAlpha = intro ? smooth(Math.min(1,Math.max(0,(elapsed-entranceDelay)/240))) : 1;
    const tilt = .3 + .13*Math.sin(t*.82);
    const scale = Math.min(h/110,w/115);
    const next = shapes[active], old = shapes[previous];
    for (let z = -8; z <= 0; z += 2) {
      for (let i=0; i<next.length; i++) {
        const [x,y] = next[i], origin = old[Math.floor(i*old.length/next.length)];
        let px = origin[0]*(1-ease)+x*ease, py = origin[1]*(1-ease)+y*ease;
        if (intro) {
          const cloud = scatter[i];
          const gather = smooth(Math.min(1,Math.max(0,(elapsed-entranceDelay-380-cloud.delay)/1080)));
          const spreadX = Math.min(92,w/(2.4*scale));
          px = cloud.x*spreadX*(1-gather) + x*gather;
          py = cloud.y*46*(1-gather) + y*gather;
        }
        const sx = w/2 + scale*(px*Math.cos(tilt)+z*Math.sin(tilt));
        const sy = h/2 + scale*(py*.95-px*.10-z*.49+Math.sin(t*.94)*.95);
        const light = z<0 ? 28+(z+8)*1.6 : 49+11*Math.sin(px*.035+py*.027-t*.9);
        ctx.fillStyle=`hsl(${hue},${saturation}%,${light}%)`;
        ctx.fillRect(sx,sy,scale*1.56,scale*1.6);
      }
    }
    if (!reduced.matches) frame=requestAnimationFrame(paint);
  }
  function restart(){
    cancelAnimationFrame(frame);
    if(ctx) frame=requestAnimationFrame(paint);
  }
  document.addEventListener('visibilitychange',restart);
  window.addEventListener('resize',restart);
  reduced.addEventListener('change',restart);
  function show(index, assembleFirst){
    assembling = assembleFirst;
    previous=frame ? active : index; active=index; changed=performance.now();
    restart();
  }
  function destroy(){
    cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange',restart);
    window.removeEventListener('resize',restart);
    reduced.removeEventListener('change',restart);
  }
  return {show,destroy};
}

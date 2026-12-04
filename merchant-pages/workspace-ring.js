// An inclined ring of thin discs. Its resting angle depends only on checklist progress.
function createWorkspaceRing() {
  const art = document.createElement('div');
  art.className = 'setup-art';
  art.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  art.append(canvas);
  canvas.className = 'setup-ring';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let angle = 0, target = 0, workspace, frame;
  let closeUp = false;
  const compactCard = matchMedia('(max-width: 900px)');
  const discCount = 12, turn = Math.PI / 12;
  // Keep the outer radius at 1.72 while opening the gap between opposite rims.
  const orbitRadius = 1.08, discRadius = .64;

  // Each surface is baked once so its finish follows the disc through the turn.
  function makeSurface(colors, finish) {
    const tile = document.createElement('canvas');
    const size = 384;
    tile.width = tile.height = size;
    const brush = tile.getContext('2d');
    const wash = brush.createLinearGradient(18, 0, size * .82, size);
    [0, .34, .76, 1].forEach((stop, i) => wash.addColorStop(stop, colors[i]));
    brush.fillStyle = wash;
    brush.fillRect(0, 0, size, size);
    const pixels = brush.getImageData(0, 0, size, size);
    let seed = 137;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const grain = (seed / 4294967296 - .5) * (finish === 'matte' ? 11 : 4);
        let tone = grain;
        if (finish === 'brushed') {
          tone += 3 * Math.sin(y * 1.29 + x * .16 + Math.sin(y * .24));
        } else if (finish === 'satin') {
          const band = (x + y * .63 - size * .62) / (size * .19);
          tone += 13 * Math.exp(-band * band);
        }
        const pos = (y * size + x) * 4;
        for (let c = 0; c < 3; c++) pixels.data[pos + c] += tone;
      }
    }
    brush.putImageData(pixels, 0, 0);
    return tile;
  }
  const surfaces = [
    makeSurface(['#237bdb', '#124ec6', '#08369e', '#102369'], 'matte'),
    makeSurface(['#3e51ec', '#2625bc', '#14117c', '#231880'], 'brushed'),
    makeSurface(['#1058b1', '#072c74', '#071b50', '#0c3880'], 'satin'),
    makeSurface(['#1985da', '#0068d5', '#0649b5', '#115ec7'], 'satin')
  ];

  // Preserve the framing and derive visibility from these same two screen axes.
  const screenX = [.97 * .62, -.24, .97 * .78];
  const screenY = [.24 * .62 + .29 * .78, .97 * .86, .24 * .78 - .29 * .62];
  const towardViewer = [
    screenX[1] * screenY[2] - screenX[2] * screenY[1],
    screenX[2] * screenY[0] - screenX[0] * screenY[2],
    screenX[0] * screenY[1] - screenX[1] * screenY[0]
  ];
  function paint() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!ctx || !w || !h || getComputedStyle(canvas).position !== 'absolute') return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w*ratio) || canvas.height !== Math.round(h*ratio)) {
      canvas.width = Math.round(w*ratio); canvas.height = Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,w,h);
    // Keep the framing area separate from the full-card drawing surface.
    const compact = closeUp && compactCard.matches;
    const viewWidth = compact ? w * .48 : w;
    const viewHeight = closeUp && !compact ? Math.max(1, h - 112) : h;
    const scale = (closeUp ? 1.62 : 1) * Math.min(viewWidth*.42,viewHeight*.315);
    // Frame the upper arc inside the card while the lower arc extends past the crop.
    const centerX = w - viewWidth + viewWidth * (closeUp ? .76 : .5);
    const centerY = closeUp ? .06*viewHeight + 1.58*scale : .48*h;
    // The plates lie in separate angular sectors. Their bisector planes order
    // them back to front by the component of each center along the viewing ray.
    const discs = Array.from({length:discCount}, (_, i) => {
      const t = angle + i * Math.PI * 2 / discCount - .74;
      const x = Math.cos(t), y = Math.sin(t);
      return {x, y, i, depth:x * towardViewer[0] + y * towardViewer[1]};
    }).sort((a,b) => a.depth - b.depth);

    for (const {x,y,i} of discs) {
      const halfThickness = .018;
      const radialX = scale * (x * screenX[0] + y * screenX[1]);
      const radialY = scale * (x * screenY[0] + y * screenY[1]);
      const cx = centerX + orbitRadius * radialX, cy = centerY + orbitRadius * radialY;
      const ux = discRadius * radialX, uy = discRadius * radialY;
      const vx = discRadius * scale * screenX[2], vy = discRadius * scale * screenY[2];
      const side = -y * towardViewer[0] + x * towardViewer[1] >= 0 ? 1 : -1;
      const dx = side * halfThickness * scale * (-y * screenX[0] + x * screenX[1]);
      const dy = side * halfThickness * scale * (-y * screenY[0] + x * screenY[1]);

      // Trace the continuous visible half of the cylinder wall, including the
      // edge-on case where the circular face projects to a line.
      const start = Math.atan2(towardViewer[2], x * towardViewer[0] + y * towardViewer[1]) - Math.PI / 2;
      ctx.beginPath();
      for (let k = 0; k <= 48; k++) {
        const t = start + Math.PI * k / 48;
        const px = cx - dx + ux * Math.cos(t) + vx * Math.sin(t);
        const py = cy - dy + uy * Math.cos(t) + vy * Math.sin(t);
        if (k === 0) ctx.moveTo(px,py);
        else ctx.lineTo(px,py);
      }
      for (let k = 48; k >= 0; k--) {
        const t = start + Math.PI * k / 48;
        ctx.lineTo(cx + dx + ux * Math.cos(t) + vx * Math.sin(t),
                   cy + dy + uy * Math.cos(t) + vy * Math.sin(t));
      }
      ctx.closePath();
      const rim = ctx.createLinearGradient(cx - scale*.6,cy - scale*.5,cx + scale*.6,cy + scale*.5);
      rim.addColorStop(0,'#6bbaff');
      rim.addColorStop(.34,'#3688f0');
      rim.addColorStop(.72,'#203c9d');
      rim.addColorStop(1,'#0a235c');
      ctx.fillStyle = rim;
      ctx.fill();

      ctx.save();
      ctx.transform(ux,uy,vx,vy,cx+dx,cy+dy);
      ctx.beginPath();
      ctx.arc(0,0,1,0,Math.PI*2);
      ctx.clip();
      ctx.drawImage(surfaces[i % surfaces.length],-1,-1,2,2);
      ctx.restore();
    }
  }
  new ResizeObserver(paint).observe(canvas);
  // Transform the background and textured discs together. The text and progress
  // bar are siblings of the filtered artwork and keep their original colours.
  const colorMatrix = document.getElementById('setup-art-colors');
  // One sRGB transform per completed step, starting with the original artwork.
  const palettes = [
    [1,0,0,0,0, 0,1,0,0,0, 0,0,1,0,0],
    [0,0,0,0,0, 0,.675,.323,0,.006, .374,.097,.576,0,.403], // cobalt
    [.206,.064,0,0,.002, .215,.453,.723,0,.048, .729,.224,.574,0,.393], // cyan blue
    [.04,.026,-.01,0,0, .216,.156,.684,0,.251, .236,.481,.856,0,.043], // turquoise
    [0,0,0,0,0, 0,.067,.932,0,.045, .696,1.297,0,0,.05], // emerald
  ];
  let paletteProgress = 0;
  function setPalette(progress) {
    paletteProgress = progress;
    const position = Math.max(0, Math.min(1, progress)) * (palettes.length - 1);
    const index = Math.min(Math.floor(position), palettes.length - 2);
    const from = palettes[index];
    const to = palettes[index + 1];
    const mix = position - index;
    const channels = from.map((value,i) => value + (to[i] - value) * mix);
    colorMatrix.setAttribute('values', channels.join(' ') + ' 0 0 0 1 0');
  }
  function update(parent,id,count,total,{useCloseUp = false, welcome = false} = {}) {
    closeUp = useCloseUp;
    parent.prepend(art);
    const next = count * turn, progress = count / total;
    if (welcome || workspace !== id || reduced.matches || next < target) {
      cancelAnimationFrame(frame);
      workspace = id;
      angle = target = next;
      setPalette(progress);
      if (!welcome || reduced.matches) { paint(); return; }
      // Approach the saved orientation with a short forward turn.
      angle -= Math.PI / 15;
      paint();
    } else if (next === target) { paint(); return; }
    cancelAnimationFrame(frame);
    const fromAngle = angle, fromPalette = paletteProgress;
    let start;
    const turnDuration = 850;
    target = next;
    function move(now) {
      start ??= now;
      const t = Math.max(0, Math.min((now - start) / turnDuration, 1));
      const ease = 1 - (1 - t) ** 3;
      angle = t === 1 ? target : fromAngle + (target - fromAngle) * ease;
      if (fromPalette !== progress) setPalette(t === 1 ? progress : fromPalette + (progress - fromPalette) * ease);
      paint();
      if (t < 1) frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
  }
  return {update};
}

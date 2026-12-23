// Reuse the same pencil marks at every zoom level and on every export.
function pencilTile(seed) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 288;
  const ctx = canvas.getContext('2d');
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 780; i++) {
    const x = random() * 288, y = random() * 288;
    const a = Math.sin(x*Math.PI/144) + .55*Math.cos(y*Math.PI/144) + random()*.4;
    const length = 9 + 37 * random();
    const color = random() < .55 ? '#fff8dc' : '#763622';
    const curve = random() * 8 - 4;
    // Wrap strokes at the tile boundaries.
    for (const dx of [0, x < 144 ? 288 : -288]) {
      for (const dy of [0, y < 144 ? 288 : -288]) {
        ctx.setTransform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), x+dx, y+dy);
        ctx.strokeStyle = color;
        for (let j = -3; j <= 3; j++) {
          ctx.globalAlpha = (color === '#fff8dc' ? .095 : .027) * (1 - Math.abs(j) / 5);
          ctx.lineWidth = j === 0 ? 1.2 : .76;
          ctx.beginPath();
          ctx.moveTo(-length/2 + j, j*1.6);
          ctx.quadraticCurveTo(1, curve+j*1.7, length/2, j*1.3);
          ctx.stroke();
        }
      }
    }
  }
  const pixels = ctx.getImageData(0,0,288,288);
  for (let i=3; i<pixels.data.length; i+=4) pixels.data[i] *= random()*1.5+.2;
  ctx.putImageData(pixels,0,0);
  return canvas.toDataURL();
}

function renderPostcard(scene, proof = '', grain = pencilTile(scene.seed)) {
  const fill = color => Object.hasOwn(scene.palette, color) ? `url(#${color})` : color;
  const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const gradients = Object.entries(scene.palette).map(([id, colors]) =>
    `<radialGradient id="${id}" cx="53%" cy="44%" r="62%">
      ${colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')}
    </radialGradient>`).join('');

  function draw(node) {
    const id = node.id ? `id="${node.id}"` : '';
    switch (node.type) {
      case 'group':
        return `<g ${id} transform="${node.transform}">${node.children.map(draw).join('')}</g>`;
      case 'rect':
        return `<rect ${id} x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}" rx="${node.radius}" fill="${node.fill}"/>`;
      case 'path': {
        const {d, stroke, width} = node;
        let art = `<path d="${d}" fill="${fill(node.fill)}" stroke="${stroke}" stroke-width="${width}"/>`;
        if (Object.hasOwn(scene.palette,node.fill)) {
          art += `<path d="${d}" fill="url(#pencil)"/>`;
        }
        if (width >= 1.2) {
          art += `<path d="${d}" transform="translate(-.48 .65)" fill="none" stroke="${stroke}" stroke-width="${width*1.6}" opacity=".23"/>`;
        }
        return art;
      }
      case 'circle':
        return `<circle cx="${node.x}" cy="${node.y}" r="${node.r}" fill="${node.fill}"/>`;
      case 'text':
        return `<text transform="translate(${node.x} ${node.y}) rotate(${node.angle})" font-size="${node.size}" fill="${node.fill}">${escape(node.value)}</text>`;
      case 'label':
        return `<g ${id} font-family="KaiTi, STKaiti, serif" font-weight="bold">
          ${Array.from(scene.title).map((letter,i) =>
            `<g transform="translate(${node.x+21*i} ${node.y}) rotate(${i%2?3:-3})">
              <rect width="20" height="19" fill="#ffe5a1"/>
              <text x="1" y="15" font-size="17" fill="#a13720">${escape(letter)}</text>
            </g>`).join('')}</g>`;
      case 'face-slot': {
        const checked = proof === node.id || proof === 'all';
        return `<g data-slot="${node.id}" data-subject="${node.subject_id}" data-direction="${node.face_direction}">
          <clipPath id="clip-${node.id}"><path d="${node.d}"/></clipPath>
          <g clip-path="url(#clip-${node.id})">
            <path data-layer="photo" d="${node.d}" fill="${checked?'url(#proof)':fill(node.tint)}"/>
            <g data-layer="shade">
              <path d="${node.d}" fill="url(#pencil)" opacity=".32"/>
              <path d="${node.d}" fill="none" stroke="#c35629" stroke-width="9" opacity=".18"/>
              ${node.children.map(draw).join('')}
            </g>
          </g>
          <path d="${node.d}" fill="none" stroke="#ad502c" stroke-width="1.4"/>
        </g>`;
      }
      default: throw new Error(`不支持的图层类型：${node.type}`);
    }
  }

  const [paper,panels,...layers] = scene.children;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${scene.width}" height="${scene.height}"
      viewBox="${scene.viewBox.join(' ')}" stroke-linejoin="round" stroke-linecap="round"
      font-family="Comic Sans MS, cursive">
    <title>${escape(scene.title)} · 四格贴纸</title>
    <defs>
      ${gradients}
      <pattern id="pencil" patternUnits="userSpaceOnUse" width="144" height="144">
        <image width="144" height="144" href="${grain}"/>
      </pattern>
      <pattern id="proof" patternUnits="userSpaceOnUse" width="18" height="18">
        <rect width="18" height="18" fill="#5b54ce"/>
        <path d="M0 0h9v9H0z M9 9h9v9H9z" fill="#8be3fa"/>
      </pattern>
      <filter id="tooth" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".38" numOctaves="3" seed="7" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.45" xChannelSelector="R" yChannelSelector="G"/>
        <feGaussianBlur stdDeviation=".32"/>
      </filter>
    </defs>
    ${draw(paper)}${draw(panels)}
    <g filter="url(#tooth)">${layers.map(draw).join('')}</g>
  </svg>`;
}

// Freeze just the procedural sky so the exported SVG travels without a GPU.
let skyImage;
function sky() {
  if (skyImage) return skyImage;
  const surface = document.createElement('canvas');
  surface.width = 1800;
  surface.height = 3900;
  const gl = surface.getContext('webgl2', { alpha: false });
  if (!gl || gl.drawingBufferHeight !== surface.height || gl.drawingBufferWidth !== surface.width) {
    throw new Error('星空需要支持 1800 × 3900 的 WebGL 2。可直接查看 demo03.png。');
  }
  const program = gl.createProgram();
  function attach(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, `#version 300 es\n${code}`);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  attach(gl.VERTEX_SHADER, `
    void main(){
      vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      gl_Position = vec4(corner * 2. - 1., 0., 1.);
    }`);
  attach(gl.FRAGMENT_SHADER, `
    precision highp float;
    out vec4 outColor;
    float hash(vec2 p) {
      vec3 a = fract(p.xyx * vec3(.1031,.1030,.0973));
      a += dot(a, a.yzx + 33.33);
      return fract((a.x + a.y) * a.z);
    }
    vec3 lights(vec2 p, float spacing) {
      vec2 cell = floor(p / spacing);
      float lum = hash(cell + 17.1);
      vec2 offset = vec2(hash(cell),hash(cell+1.9)) * .72 + .14;
      vec2 v = abs(fract(p / spacing) - offset) * spacing;
      float size = .45 + pow(lum, 6.) * spacing * .043;
      float d = length(v);
      float star = 1. - smoothstep(size * .36, size + .45, d);
      float crossLight = exp(-min(v.x,v.y) * 2.8 - d/size) * smoothstep(.92,1.,lum);
      vec3 tint = mix(vec3(.45,.85,1.),vec3(1.,.71,.38), hash(cell+22.));
      return tint * (star + crossLight + .22 * exp(-d/size*.5)) * (.15 + lum*.81);
    }
    void main(){
      vec2 p = gl_FragCoord.xy * .5;
      float band = (p.y - 790. - 360. * sin(p.x * .004)) / 440.;
      vec3 c = vec3(.022,.031,.082) + vec3(.038,.051,.11) * exp(-band*band);
      float quiet = smoothstep(1300.,1530.,p.y);
      c += (lights(p,39.) + lights(p+84.,106.)) * (1.-.66 * quiet);
      outColor = vec4(c,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (gl.getError() !== gl.NO_ERROR || gl.isContextLost()) throw new Error('星空渲染失败。');
  skyImage = surface.toDataURL();
  if (!skyImage.startsWith('data:image/png')) throw new Error('无法保存星空图层。');
  return skyImage;
}

function caption(x, y, angle, strokes, english, color, pointsLeft = false) {
  const label = path('M-139 -80 Q-102 -89 111 -84 Q166 -82 169 -38 L170 -3 L195 9 L170 17 L168 45 Q164 79 127 79 Q-36 85 -131 80 Q-169 78 -170 39 L-170 -37 Q-171 -74 -139 -80Z', color, 5);
  return place(x, y, 1, angle, (pointsLeft ? flip(label) : label)
    + place(-85, -62, .8, 0, path(strokes, 'none', 10))
    + `<text y="55" font-size="33" font-weight="bold" text-anchor="middle" font-family="Comic Sans MS,cursive" fill="${ink}">${english}</text>`);
}

function wish() {
  return bib() + both(place(46, 182, 1, 7, foot())) + scarf() + head('night-1', 'left')
    + path('M60 88 C117 122 76 181 49 141', gold)
    + path('M-48 159 L-172 12', 'none', 15)
    + path('M-48 159 L-172 12', 'none', 8, '#deb193')
    + path('M-46 98 Q-109 61 -103 106 Q-98 138 -51 137', gold)
    + place(-177, -2, 1.68, -13, star('#fba6b2', true))
    + sparkle(-155, -64, 1, cream) + sparkle(-219, 48, .85, mint);
}

function cloud() {
  return path('M-154 33 C-215 31 -209 -36 -148 -28 C-154 -69 -86 -81 -64 -51 C-37 -83 17 -83 36 -54 Q106 -92 127 -35 C204 -46 201 40 138 38 Q113 73 69 48 Q19 78 -25 53 Q-72 70 -98 46 Q-144 61 -154 33Z', '#fff7df', 4)
    + path('M-145 24 Q-132 46 -98 34 M-64 42 Q-35 50 -22 38 M4 49 Q40 57 66 36 M117 -26 Q131 -39 148 -33', 'none', 8, '#f0ccaa')
    + both(dot(52, 8, 5) + dot(68, 16, 9, '#ffb9a6'))
    + path('M-10 14 Q0 26 10 14', 'none', 3);
}

function moon() {
  return path('M6 -157 C-65 -126 -76 -15 0 27 Q87 72 147 -18 C171 -42 165 57 114 102 C63 156 -37 160 -106 107 C-217 20 -153 -151 6 -157Z', gold, 4.6)
    + path('M-137 13 Q-153 -30 -112 -81 M-125 40 l8 12', 'none', 12, cream)
    + paint('M-107 100 Q-19 159 72 112 Q130 84 157 0 C147 122 4 195 -107 100', apricot)
    + dot(-65, 89, 13, '#f5b545') + dot(-37, 81, 7, '#f5b545');
}

function night() {
  const wishText = 'M13 9 L27 22 M5 41 L25 40 L24 84 L42 70 M62 5 L44 34 M56 20 L94 17 M42 51 L98 50 M70 21 L71 94 M120 14 L210 11 M121 14 Q125 72 109 91 M158 17 l-8 13 M137 31 h35 v28 h-35z M139 45 h32 M155 61 V89 l-10 -2 M136 71 l-7 10 M168 71 l6 7 M184 29 L207 28 L206 66 M185 65 L184 29 M196 17 L192 27 M195 43 Q197 80 177 94 M199 78 L211 93';
  const goText = 'M13 16 L12 47 L83 45 L85 17 M49 4 L49 86 M8 66 L8 90 L92 87 L92 63 M126 11 L119 31 L205 26 M156 4 Q145 69 111 85 M149 49 L193 46 Q179 80 140 94 M149 52 Q165 81 205 90 M181 3 L189 12';
  const starText = 'M7 29 L38 26 M22 7 L21 93 L11 88 M7 60 L35 48 M66 4 L72 12 M42 18 L98 17 M53 21 L60 31 M84 20 L78 31 M44 95 L45 34 L95 34 L95 93 L86 91 M56 50 H84 M69 41 V63 M58 64 H82 V82 H58Z M135 6 H201 L199 40 H134Z M136 22 H199 M133 51 L118 70 M129 58 H205 M166 47 V91 M133 75 H197 M117 93 H211';
  const sleepText = 'M6 18 L30 17 V79 L7 81Z M8 49 L29 48 M58 5 L40 26 M54 11 L79 10 L65 28 M45 31 H92 V57 H44Z M68 32 Q69 74 37 91 M75 58 V80 Q75 98 93 87 L97 75 M156 5 L163 15 M121 34 L123 19 L205 19 L205 32 M114 47 L211 45 M157 31 L136 64 Q174 72 196 92 M189 48 Q174 86 122 95';
  const stars = [
    [131,566,1.02,-14,mint], [312,621,.72,16,'#ffadba'], [838,539,.78,18,'#98c8fa'],
    [51,1010,.84,14,red], [437,936,.72,-13,gold], [846,1190,.89,14,mint],
    [52,1288,.79,-12,'#a7befb'], [461,1476,.58,13,'#f7aba4'], [836,1536,.86,18,gold],
    [432,1658,.57,-16,mint], [88,1814,.81,17,'#ffa7bc'], [780,1870,.68,9,'#99bafb']
  ].map(([x,y,s,a,color]) => place(x,y,s,a,star(color))).join('');
  const sleeper = bib() + scarf() + head('night-4', 'right')
    + place(78, 143, 1.15, -55, foot()) + place(30, 164, 1, -59, foot())
    + path('M-52 96 Q-12 111 34 87 Q54 85 56 105 C60 142 -32 153 -56 127', gold);
  return illustration(900, 1950, '小满摘星记',
    `<image data-layer="sky" width="900" height="1950" href="${sky()}"/>`
    + stars
    + caption(231, 763, -4, wishText, 'Make a wish', '#cae9e1')
    + place(678, 720, .91, 5, wish())
    + place(792, 875, 1.17, 6, flip(chick()))
    + place(224, 1022, .86, -14, flying('night-2'))
    + place(223, 1195, .97, -4, cloud())
    + place(398, 1023, 1.13, 12, star('#ffbb49', true))
    + caption(662, 1058, 3, goText, 'Off we go!', '#ffe6ae', true)
    + caption(244, 1410, -3, starText, 'Catch a star', '#ffcbd0')
    + place(651, 1342, .91, 7, hug('night-3', place(0, 115, 2.05, -10, star('#ffae41', true))))
    + place(302, 1648, .74, 8, sleeper)
    + place(222, 1730, 1.23, -3, moon())
    + place(361, 1710, .81, 4, star('#ffbb49', true))
    + caption(665, 1727, 3, sleepText, 'Sweet dreams', '#d5defd', true)
    + sparkle(55, 687, .85, gold) + sparkle(551, 1217, .89, cream)
    + sparkle(401, 1575, 1.15, '#ffc2aa') + sparkle(458, 1807, .95, '#ffda64'));
}

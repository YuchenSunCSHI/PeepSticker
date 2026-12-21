import * as THREE from 'three';

const tau = 2 * Math.PI;

// Each patch runs from the opening (or centre) to the outer silhouette.
// Return screen x/y, height toward camera and local occlusion.
function hood(a, t) {
  const s = Math.sin(a), c = Math.cos(a), up = Math.max(0, c);
  const x = 450 + s * (182 + 79 * t) - 64 * up ** 5 * t;
  const y = 1038 - c * (132 + t * (206 * Math.min(1, up * 3.5) + 101 * up ** 10))
    + 15 * (1 - t) * Math.max(0, -c) ** 5 + 20 * t * Math.max(0, -c);
  const arch = Math.sqrt(Math.max(0, 4 * t * (1 - t)));
  const folds = 5 * Math.cos(a * 9 + 4 * t) + 2 * Math.sin(a * 17 - 6 * t);
  const fold = Math.exp(-((t - 0.21) ** 2) * 240);
  return [x + s * folds * arch, y - c * folds * arch,
    (55 + up * 63 + folds) * arch - 6 * fold,
    (0.53 + 0.47 * Math.min(1, t * 8)) * (1 - 0.09 * fold) * (0.82 + 0.18 * up)];
}

function star(a, t) {
  const angle = a - 0.18;
  const r = 62 + 14 * Math.cos(5 * a) - 1.8 * Math.cos(10 * a);
  return [383 + Math.sin(angle) * r * t, 548 - Math.cos(angle) * r * t,
    30 * Math.sqrt(1 - t * t) * (1 + 0.27 * t ** 3 * Math.cos(5 * a)),
    1 + 0.06 * Math.cos(a)];
}

function sleeve(side) {
  return (a, t) => {
    const x = Math.sin(a) * t, y = -Math.cos(a) * t;
    return [450 + side * (157 + 11 * y) + 84 * x, 1160 + 58 * y - 8 * x * side,
      80 + 54 * Math.sqrt(1 - t * t), 0.86 - y * 0.12];
  };
}

const vertexShader = `
  attribute vec4 surface;
  attribute vec4 grooming;
  attribute vec3 anchor;
  uniform float honey;
  varying vec3 color;
  varying float edge;

  void main() {
    float h = position.y;
    float seed = grooming.w;
    vec2 n = surface.xy;
    vec3 normal3 = normalize(vec3(n, surface.z));
    vec3 light = normalize(vec3(0.93, -0.86, 0.32));
    float sun = max(0., dot(normal3, light));
    float sky = 0.5 - 0.5 * normal3.y;
    float rim = pow(1. - max(0., normal3.z), 2.) * sun;
    float energy = (0.32 + sky * 0.31 + sun * 0.42 + 0.18 * rim) * surface.w;
    energy *= (0.70 + 0.34 * h + 0.32 * seed);
    vec3 root = vec3(0.32, 0.115, 0.022);
    vec3 middle = mix(vec3(1., 0.735, 0.244), vec3(1., 0.626, 0.045), honey);
    vec3 tip = mix(vec3(1.05, 1., 0.845), vec3(1.05, 0.93, 0.47), honey);
    color = mix(root, middle, smoothstep(0.01, 0.59, energy));
    color = mix(color, tip, smoothstep(0.55, 1.14, energy));
    color += vec3(.18,.17,.10) * rim * h;
    vec2 d = grooming.xy;
    vec2 perp = vec2(-d.y, d.x) / max(length(d), 0.001);
    float wave = sin(h * 5.8 + seed * 24.) - sin(seed * 24.);
    vec2 curl = perp * wave * grooming.z;
    float width = (1. - h * 0.84) * (0.44 + seed * 0.45);
    vec2 offset = h * d + curl + perp * position.x * width;
    edge = position.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(anchor.xy + offset, anchor.z + h * 12., 1.);
  }
`;

const fragmentShader = `
  varying vec3 color;
  varying float edge;
  void main() {
    gl_FragColor = vec4(color, 1. - smoothstep(0.55, 1., abs(edge)));
  }
`;

function patch(shape, count, length, honey, random) {
  const rows = 48, columns = 192;
  const base = new THREE.BufferGeometry();
  const strands = new THREE.InstancedBufferGeometry();
  const grid = [], indices = [], normals = [], coat = [];
  const roots = new Float32Array(count * 3);
  const surfaces = new Float32Array(count * 4);
  const grooming = new Float32Array(count * 4);
  const area = [];
  let total = 0;
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= columns; i++) {
      const a = tau * i / columns, t = j / rows;
      const [x, y, z, ao] = shape(a, t);
      const [ax, ay, az] = shape(a + 0.001, Math.max(0.001, t));
      const [bx, by, bz] = shape(a - 0.001, Math.max(0.001, t));
      const [cx, cy, cz] = shape(a, Math.min(1, t + 0.002));
      const [dx, dy, dz] = shape(a, Math.max(0, t - 0.002));
      const n = new THREE.Vector3(cx - dx, cy - dy, cz - dz)
        .cross(new THREE.Vector3(ax - bx, ay - by, az - bz));
      const weight = n.length();
      n.normalize();
      grid.push(x, y, z);
      normals.push(n.x, n.y, n.z, ao);
      coat.push(0, 0, 0, 0.28);
      if (j < rows && i < columns) {
        const k = j * (columns + 1) + i;
        indices.push(k, k + 1, k + columns + 1, k + 1, k + columns + 2, k + columns + 1);
        // Weight roots by surface area, including the almost vertical rim.
        total += weight;
        area.push(total);
      }
    }
  }
  base.setIndex(indices);
  base.setAttribute('anchor', new THREE.Float32BufferAttribute(grid, 3));
  base.setAttribute('surface', new THREE.Float32BufferAttribute(normals, 4));
  base.setAttribute('grooming', new THREE.Float32BufferAttribute(coat, 4));
  base.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(grid.length), 3));

  for (let i = 0; i < count; i++) {
    const q = random() * total;
    let lo = 0, hi = area.length - 1;
    while (lo < hi) {
      const k = (lo + hi) >> 1;
      if (area[k] < q) lo = k + 1;
      else hi = k;
    }
    const row = Math.floor(lo / columns), col = lo % columns;
    const u = random(), v = random();
    const [x, y, z, ao] = shape(tau * (col + u) / columns, (row + v) / rows);
    const k = (lo + row) * 4;
    const next = k + (columns + 1) * 4;
    const normal = axis => (1 - v) * ((1 - u) * normals[k + axis] + u * normals[k + 4 + axis])
      + v * ((1 - u) * normals[next + axis] + u * normals[next + 4 + axis]);
    const nx = normal(0), ny = normal(1);
    const clump = Math.sin(x * 0.41 + Math.sin(y * 0.28)) + Math.cos(y * 0.48 + x * 0.21);
    const flow = Math.sin(x * .059 + y * .035) + Math.sin(y * .096 - x * .07);
    const angle = clump * 1.7 + flow + random() * 3.1;
    const size = (0.42 + random() * 0.85) * length;
    roots.set([x, y, z + 0.5], i * 3);
    surfaces.set([nx, ny, normal(2), ao * (1 + 0.09 * clump + 0.045 * flow)], i * 4);
    grooming.set([(nx + Math.cos(angle) * .58) * size,
      (ny + Math.sin(angle) * .58 + .13) * size, random() * length * 0.15, random()], i * 4);
  }
  const ribbon = [], faces = [];
  for (let i = 0; i <= 5; i++) {
    ribbon.push(-1, i / 5, 0, 1, i / 5, 0);
    const k = 2 * i;
    if (i) faces.push(k - 2, k - 1, k, k, k - 1, k + 1);
  }
  strands.setAttribute('position', new THREE.Float32BufferAttribute(ribbon, 3));
  strands.setAttribute('anchor', new THREE.InstancedBufferAttribute(roots, 3));
  strands.setAttribute('surface', new THREE.InstancedBufferAttribute(surfaces, 4));
  strands.setAttribute('grooming', new THREE.InstancedBufferAttribute(grooming, 4));
  strands.instanceCount = count;
  strands.setIndex(faces);
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader,
    uniforms: { honey: { value: honey } },
    transparent: true, side: THREE.DoubleSide
  });
  material.forceSinglePass = true;
  const meshes = [base, strands].map(geometry => new THREE.Mesh(geometry, material));
  for (const mesh of meshes) mesh.frustumCulled = false;
  return meshes;
}

export function plush(random) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(1200, 1600, false);
  const camera = new THREE.OrthographicCamera(150, 750, 440, 1240, 1, 1000);
  camera.position.z = 500;
  const scene = new THREE.Scene();
  const pieces = [
    patch(star, 16000, 2.5, 1, random),
    patch(hood, 218000, 9.2, 0, random),
    patch(sleeve(-1), 20000, 8, 0, random),
    patch(sleeve(1), 20000, 8, 0, random)
  ];
  for (const [i, pair] of pieces.entries()) {
    pair.forEach((mesh, j) => {
      mesh.renderOrder = i * 2 + j;
      scene.add(mesh);
    });
  }
  return (ctx, fur) => {
    for (const [, strands] of pieces) strands.visible = fur;
    renderer.render(scene, camera);
    ctx.drawImage(renderer.domElement, 150, 440, 600, 800);
  };
}

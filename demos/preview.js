const scenes = { '01': portrait, '02': daytime, '03': night };
const canvas = document.querySelector('canvas');
// Keep the static export and the mask proof on the same rasterization path.
const context = canvas.getContext('2d', { willReadFrequently: true });
const statusLine = document.querySelector('[role="status"]');
const proof = document.querySelector('input');
const [png, svg] = document.querySelectorAll('button');
let version = 0;

function save(blob, filename) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function render() {
  const token = ++version;
  const id = location.hash.slice(1) || '01';
  png.disabled = svg.disabled = true;
  context.clearRect(0, 0, canvas.width, canvas.height);
  statusLine.textContent = '正在绘制…';
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === `#${id}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (!Object.hasOwn(scenes, id)) throw new Error('请选择已有样张。');
  const source = scenes[id]();
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
  if (doc.querySelector('parsererror')) throw new Error('SVG 格式错误。');
  const slots = doc.querySelectorAll('[data-layer="photo"]');
  if (proof.checked) slots.forEach(slot => slot.setAttribute('fill', 'url(#proof)'));
  const blob = new Blob([new XMLSerializer().serializeToString(doc)], { type: 'image/svg+xml' });
  const image = new Image();
  image.src = URL.createObjectURL(blob);
  try {
    await image.decode();
    if (version !== token) return;
    canvas.width = image.width;
    canvas.height = image.height;
    context.drawImage(image, 0, 0);
  } finally {
    URL.revokeObjectURL(image.src);
  }
  const filename = `PeepSticker-${id}${proof.checked ? '-proof' : ''}`;
  png.onclick = () => canvas.toBlob(data => {
    if (data) save(data, `${filename}.png`);
    else statusLine.textContent = 'PNG 编码失败，请刷新重试。';
  });
  svg.onclick = () => save(blob, `${filename}.svg`);
  statusLine.textContent = `${canvas.width} × ${canvas.height}　·　${slots.length} 个脸部槽位`;
  png.disabled = svg.disabled = false;
}

function update() {
  render().catch(error => {
    statusLine.textContent = `渲染失败：${error.message}`;
    console.error(error);
  });
}
proof.onchange = window.onhashchange = update;
update();

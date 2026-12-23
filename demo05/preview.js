let scene = makePostcard(document.querySelector('#theme')?.value);
let defaultTitle = scene.title;
let grain = pencilTile(scene.seed);
const select = document.querySelector('#slot');
const title = document.querySelector('#title');
const zoom = document.querySelector('#zoom');
const canvas = document.querySelector('canvas');
// Keep preview, proof and export on the same rasterization path.
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const original = document.querySelector('img');
const statusLine = document.querySelector('[role="status"]');
const downloads = document.querySelectorAll('footer button');
let version = 0;

// The reference is a sibling of the artboard, never an input to the renderer.
if (original) {
  original.onerror = () => {
    document.querySelector('#original').remove();
    document.querySelector('#error').textContent = '未找到本地参考图，仅显示重绘稿。';
  };
  original.src = '../afd45a9825eae7b999ef8582881105e7.jpg';
}

function replacePostcard(next) {
  if (title.value === defaultTitle) title.value = next.title;
  if (scene.seed !== next.seed) grain = pencilTile(next.seed);
  defaultTitle = next.title;
  scene = next;
  update();
}

function save(blob, extension) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `PeepSticker-${canvas.dataset.demo}.${extension}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function update() {
  const token = ++version;
  downloads.forEach(b => b.disabled = true);
  statusLine.textContent = '正在绘制…';
  scene.title = title.value;
  const image = new Image();
  try {
    const svg = new Blob([renderPostcard(scene, select.value, grain)], { type:'image/svg+xml' });
    image.src = URL.createObjectURL(svg);
    await image.decode();
    if (token !== version) return;
    ctx.drawImage(image, 0, 0);
    if (select.value) {
      statusLine.textContent = '检查模式 · 切回「原色」即可导出空白模板。';
      return;
    }
    document.querySelector('#svg').onclick = () => save(svg, 'svg');
    document.querySelector('#json').onclick = () =>
      save(new Blob([JSON.stringify(scene,null,2)], { type:'application/json' }), 'json');
    downloads.forEach(b => b.disabled = false);
    statusLine.textContent = `${scene.width} × ${scene.height} · 四个独立脸槽`;
  } catch (error) {
    if (token === version) statusLine.textContent = `绘制失败：${error.message}`;
  } finally {
    URL.revokeObjectURL(image.src);
  }
}

document.querySelector('#png').onclick = () => canvas.toBlob(blob => {
  if (blob) save(blob, 'png');
  else statusLine.textContent = 'PNG 编码失败，请刷新后重试。';
});
zoom.onclick = canvas.onclick = () => {
  const large = document.querySelector('section').classList.toggle('zoom');
  zoom.setAttribute('aria-pressed', large);
  zoom.textContent = large ? '适应窗口' : '放大细节';
};
if (original) original.onclick = zoom.onclick;
title.value = scene.title;
title.oninput = select.onchange = update;
update();

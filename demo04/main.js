import { plush } from './fur.js';
import { forest, foreground, opening, layer } from './autumn.js';

const stage = document.querySelector('#stage');
const canvas = document.querySelector('canvas');
const display = canvas.getContext('2d');
const note = document.querySelector('#note');
const toggle = document.querySelector('#fur');
const download = document.querySelector('a');
const buttons = document.querySelectorAll('button');
const output = layer();
let seed = 414;
function random() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}

let mode = 0, x = 0, y = 0, drag;
function preview() {
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = mode ? Math.round(stage.clientWidth * scale) : 1800;
  canvas.height = mode ? Math.round(stage.clientHeight * scale) : 3200;
  canvas.style.width = mode ? '100%' : `min(100%, ${stage.clientHeight * 9 / 16}px)`;
  canvas.style.height = mode ? '100%' : 'auto';
  canvas.classList.toggle('detail', mode !== 0);
  pan();
}

function pan() {
  x = Math.min(1800 - canvas.width, Math.max(0, x));
  y = Math.min(3200 - canvas.height, Math.max(0, y));
  display.drawImage(output.canvas, -x, -y);
}

function choose(index, cx, cy) {
  mode = index;
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === mode));
  preview();
  x = cx - canvas.width / 2;
  y = cy - canvas.height / 2;
  pan();
}
buttons.forEach((button, i) => button.onclick = () => choose(i, 895, i === 1 ? 1520 : 1870));
canvas.onpointerdown = e => {
  if (!mode) {
    const box = canvas.getBoundingClientRect();
    choose(1, (e.clientX - box.left) * 1800 / box.width, (e.clientY - box.top) * 3200 / box.height);
    return;
  }
  canvas.setPointerCapture(e.pointerId);
  drag = { x, y, left: e.clientX, top: e.clientY };
};
canvas.onpointermove = e => {
  if (!drag) return;
  x = drag.x + (drag.left - e.clientX) * canvas.width / canvas.clientWidth;
  y = drag.y + (drag.top - e.clientY) * canvas.height / canvas.clientHeight;
  pan();
};
canvas.onlostpointercapture = () => { drag = null; };
new ResizeObserver(preview).observe(stage);

function render() {
  const drawHood = plush(random);
  const background = forest(random), front = foreground(random);
  function composite() {
    if (download.href.startsWith('blob:')) URL.revokeObjectURL(download.href);
    download.removeAttribute('href');
    output.drawImage(background, 0, 0, 900, 1600);
    opening(output);
    drawHood(output, toggle.checked);
    output.drawImage(front, 0, 0, 900, 1600);
    preview();
    output.canvas.toBlob(blob => {
      if (!blob) {
        note.textContent = 'PNG 编码失败，请刷新重试。';
        return;
      }
      download.href = URL.createObjectURL(blob);
      note.textContent = '点击画面放大，拖动查看细节。';
      toggle.disabled = false;
    });
  }
  toggle.onchange = () => {
    toggle.disabled = true;
    composite();
  };
  composite();
}
requestAnimationFrame(() => {
  if (!document.createElement('canvas').getContext('webgl2')) {
    note.textContent = 'WebGL 2 不可用，当前为预渲染图。启用硬件加速后刷新可对比绒毛。';
    const img = new Image();
    img.onload = () => { output.drawImage(img, 0, 0, 900, 1600); preview(); };
    img.src = 'autumn.png';
    return;
  }
  render();
});

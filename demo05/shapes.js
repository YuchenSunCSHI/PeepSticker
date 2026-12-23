function postcardShapes(brown) {
  const path = (d, fill, width = 1.35, stroke = brown) => ({ type: 'path', d, fill, stroke, width });
  const line = (d, stroke = brown, width = 1) => path(d, 'none', width, stroke);
  const wash = (d, fill) => path(d, fill, 0, 'none');
  const dot = (x, y, r, fill = brown) => ({ type: 'circle', x, y, r, fill });
  const group = (id, children, transform = '') => ({ type: 'group', id, children, transform });
  const at = (x, y, angle, scale, children) =>
    group(null, children, `translate(${x} ${y}) rotate(${angle}) scale(${scale})`);
  const text = (value, x, y, size, angle, fill = '#4b3026') =>
    ({ type: 'text', value, x, y, size, angle, fill });
  const slot = (id, subject, direction, d, tint, children) =>
    ({ type: 'face-slot', id, subject_id: subject, face_direction: direction, d, tint, children });
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));
  return { path, line, wash, dot, group, at, text, slot, repeat };
}

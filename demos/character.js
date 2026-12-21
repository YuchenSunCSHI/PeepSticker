const ink = '#543831';
const gold = '#ffda64';
const apricot = '#f4a542';
const red = '#eb6558';
const mint = '#81cabe';
const cream = '#fff9df';
const path = (d, fill = 'none', width = 3, stroke = ink) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const paint = (d, color) => path(d, color, 0, 'none');
const dot = (x, y, r, fill = ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const place = (x, y, scale, angle, content) =>
  `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${content}</g>`;
const flip = content => `<g transform="scale(-1 1)">${content}</g>`;
const both = content => content + flip(content);

function star(fill = gold, smile = false) {
  return path('M-9 -19 Q-2 -42 8 -21 L13 -12 Q43 -14 26 4 L18 10 Q26 40 2 24 L-2 22 Q-29 39 -20 10 Q-44 -11 -18 -12 L-13 -12Z', fill, 2.8)
    + paint('M-19 9 Q-12 22 -2 16 Q15 25 17 10 L18 10 Q25 38 -2 21 Q-27 37 -19 9', '#b44d322b')
    + dot(-4, -17, 2.8, '#fff9')
    + (smile ? both(dot(8, 1, 1.9) + dot(12, 6, 3, '#fb9471')) + path('M-3 5 Q0 10 3 5', 'none', 1.8) : '');
}

function heart(fill = red, outline = 2.7) {
  return path('M0 -9 C14 -36 46 -9 17 13 L1 25 Q-34 5 -24 -13 Q-14 -27 0 -9Z', fill, outline)
    + path('M-18 -7 Q-16 -13 -11 -12', 'none', 4, '#fff8');
}

function sparkle(x, y, size, color) {
  return place(x, y, size, 8, paint('M0 -25 Q3 -3 18 0 Q3 2 0 25 Q-2 3 -18 0 Q-3 -3 0 -25', color));
}

function chick() {
  return path('M-9 25 l-3 8 -5 1 M10 25 l2 8 5 1', 'none', 3)
    + path('M-11 -21 Q-19 -40 -3 -29 Q8 -45 9 -24 C42 -21 45 27 6 28 Q-36 30 -32 1 Q-29 -17 -11 -21Z', cream)
    + path('M-14 4 Q-21 -2 -27 6 Q-28 25 -10 15', '#f7cf75', 2)
    + dot(4, -5, 3) + dot(24, -5, 3) + dot(-4, 2, 4, '#fda58a')
    + path('M9 2 Q14 -3 20 2 Q16 11 9 2Z', apricot, 2);
}

function illustration(width, height, title, art) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 2}" height="${height * 2}"
    viewBox="0 0 ${width} ${height}" stroke-linecap="round" stroke-linejoin="round">
    <title>${title}</title>
    <defs>
      <pattern id="gingham" width="17" height="17" patternUnits="userSpaceOnUse">
        <rect width="17" height="17" fill="${mint}"/>
        <path d="M4 0V17 M0 4H17" stroke="#fff8dd" stroke-width="7" opacity=".22"/>
      </pattern>
      <pattern id="proof" width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="#5b54ce"/>
        <path d="M0 0h12v12H0z M12 12h12v12H12z" fill="#8be3fa"/>
      </pattern>
      <pattern id="grain" width="145" height="137" patternUnits="userSpaceOnUse">
        ${Array.from({length: 360}, (_, i) => dot((i * 97 + i ** 2) % 145, (i * 29 + i ** 3) % 137, i % 3 * .35 + .3,
          i % 2 ? '#fffcdd33' : '#63312012')).join('')}
      </pattern>
    </defs>
    ${art}
    <rect width="100%" height="100%" fill="url(#grain)" pointer-events="none"/>
  </svg>`;
}

// Slot geometry and its occluders share local coordinates, even in mirrored poses.
function head(id, direction = 'front') {
  const side = direction !== 'front';
  const opening = side
    ? 'M-113 -10 C-109 -88 -16 -91 24 -46 C73 10 41 81 -30 81 C-94 81 -133 64 -119 22 Q-113 10 -113 -10Z'
    : 'M-95 -7 C-92 -61 -38 -82 13 -75 C70 -72 96 -35 96 3 Q97 21 100 31 C107 72 53 83 -1 82 C-67 83 -113 68 -99 24Z';
  const art = path('M-104 -33 C-98 -84 -69 -115 -21 -119 C20 -125 60 -100 97 -138 Q98 -104 83 -89 C142 -40 129 52 83 70 Q64 82 2 78 C-88 90 -134 47 -104 -33Z', gold, 3.8)
    + paint('M97 -133 Q97 -102 81 -89 Q121 -56 117 -7 Q103 -72 56 -86 Q86 -94 97 -133 M-104 -23 Q-109 56 -54 58 L-8 77 Q-131 86 -104 -23', apricot)
    + path('M-86 -62 Q-68 -100 -29 -106 M-14 -108 l7 0', 'none', 7, '#fff1a8')
    + path('M61 -73 Q70 -84 83 -89 M68 -70 l6 -5', 'none', 2.4, '#c67a27')
    + place(97, -139, .97, 12, star('#ffb34c', true))
    + place(26, -95, .36, 14, star(cream))
    + dot(51, -95, 3, cream) + dot(-41, -91, 3.8, cream)
    + `<g data-slot="${id}" data-subject="baby-1" data-direction="${direction}">
      <clipPath id="clip-${id}"><path d="${opening}"/></clipPath>
      <g clip-path="url(#clip-${id})">
        <rect data-layer="photo" x="-135" y="-90" width="270" height="190" fill="#ffd2b9"/>
        <path data-layer="shade" d="${opening}" fill="none" stroke="#cf6945" stroke-width="16" opacity=".17" transform="translate(1 3)"/>
      </g>${path(opening, 'none', 3.1)}</g>`;
  return direction === 'right' ? flip(art) : art;
}

function bib() {
  return path('M-64 75 Q-92 112 -77 161 Q-65 189 0 186 Q68 188 77 154 Q90 110 58 71Z', gold, 3.6)
    + path('M-53 78 L-33 76 L-26 112 Q0 109 26 112 L33 76 L54 77 L54 113 Q59 130 79 128 L78 164 Q57 190 -1 185 Q-64 190 -79 160 L-80 129 Q-54 131 -54 111Z', 'url(#gingham)')
    + both(dot(41, 119, 5) + dot(41, 119, 3.6, cream))
    + path('M-24 133 Q-2 131 25 133 Q28 166 1 166 Q-24 167 -24 133Z', cream, 2.5)
    + place(0, 148, .43, -10, heart());
}

function foot() {
  return path('M-37 0 C-38 -29 27 -31 38 -6 C55 26 -39 30 -37 0Z', gold)
    + paint('M-34 2 Q-10 16 38 1 Q30 20 -18 18 Q-35 14 -34 2', apricot)
    + path('M-24 -6 Q-19 -12 -12 -12', 'none', 4, '#fff5b7');
}

function scarf() {
  return path('M-54 65 Q-70 76 -96 67 Q-90 90 -66 89 L-77 102 Q-50 112 -39 81Z', red)
    + path('M-66 65 Q-8 78 62 63 Q77 72 61 80 L12 98 Q0 103 -12 97 L-60 83 Q-70 79 -66 65Z', red)
    + both(dot(22, 85, 2.6, cream) + dot(44, 76, 2.4, cream)) + dot(0, 91, 2.6, cream);
}

function cheeks(id) {
  const sleeve = path('M-72 134 Q-100 117 -86 68 Q-79 39 -57 45 Q-28 49 -37 79 Q-43 125 -63 134 Q-67 137 -72 134Z', gold, 3.4)
    + paint('M-84 87 Q-82 127 -61 127 Q-65 137 -74 131 Q-91 121 -84 87', apricot)
    + path('M-79 78 Q-60 92 -40 85', 'none', 2, '#c98035')
    + path('M-76 64 Q-74 56 -68 55', 'none', 5, '#fff2ae');
  return bib() + both(place(46, 182, 1, 7, foot())) + scarf() + head(id)
    + `<g data-layer="foreground">${both(sleeve)}</g>`;
}

function portrait() {
  return illustration(720, 900, '小满捧脸',
    `<rect width="720" height="900" fill="#fcf4df"/>`
    + paint('M67 462 C36 278 176 153 337 165 C538 128 679 312 658 490 C646 666 554 751 341 745 Q85 743 67 462', '#dfebce')
    + `<ellipse cx="363" cy="757" rx="249" ry="18" fill="#b7ba793f"/>`
    + place(353, 402, 1.78, -3, cheeks('solo'))
    + place(133, 697, 1.71, -6, chick()) + place(600, 495, 1.24, 15, heart())
    + place(125, 223, 1.02, -17, star('#ffb7ae')) + place(570, 674, .77, 8, star(mint))
    + sparkle(82, 356, 1.23, '#479c88') + sparkle(183, 131, .99, apricot)
    + sparkle(640, 344, 1.3, cream) + sparkle(124, 544, 1, red)
    + path('M299 136 l-17 -37 M317 128 l5 -43 M343 134 l21 -27 M91 628 l-14 -16 M105 618 l-5 -17', 'none', 7, '#bd573c'));
}

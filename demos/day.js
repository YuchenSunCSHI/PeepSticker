function gift() {
  return path('M-50 -27 H51 L47 45 Q0 50 -47 45Z', '#fb9685')
    + path('M-50 -31 Q-11 -25 55 -33 L55 -9 Q4 -4 -55 -8 L-56 -31Z', red)
    + path('M-9 -29 Q-24 -61 -42 -54 Q-57 -36 -9 -29 M5 -28 Q20 -65 36 -53 Q51 -34 5 -28 M-10 -30 L8 -30 L9 46 L-9 47Z', gold)
    + both(dot(32, 14, 4, cream) + dot(22, 32, 3.5, cream));
}

function sitting(id) {
  const arm = path('M7 89 Q-17 83 -44 102 C-98 156 -2 159 23 119', gold, 3.4)
    + path('M-27 94 Q-41 103 -43 112', 'none', 5, '#fff0ad');
  return bib() + place(-89, 158, .97, 59, foot()) + place(-34, 164, 1.13, 65, foot())
    + scarf() + head(id, 'left') + place(-125, 144, 1.09, -4, gift())
    + `<g data-layer="foreground">${arm}</g>`;
}

function flying(id) {
  return place(-78, 141, 1, 22, foot()) + place(16, 186, 1, 38, foot())
    + bib() + scarf()
    + path('M-54 92 C-173 43 -149 140 -66 139', gold, 3.5)
    + head(id, 'right')
    + path('M60 116 Q110 149 136 84 Q148 52 124 49 Q104 47 95 69 L62 79', gold, 3.5);
}

function hug(id, present) {
  const arm = path('M-72 104 Q-92 106 -86 138 C-77 173 -15 161 -33 126 Q-42 111 -55 109', gold)
    + path('M-73 118 Q-65 114 -59 117', 'none', 5, '#fff1b0');
  return bib() + both(place(48, 179, .99, 11, foot())) + scarf() + head(id)
    + `<g data-layer="foreground">${present}${both(arm)}</g>`;
}

function balloon(color) {
  return path('M0 65 L-6 75 L8 74 L3 64', color)
    + path('M0 64 C-36 57 -63 8 -43 -31 C-25 -65 33 -64 46 -20 Q60 31 0 64Z', color)
    + path('M-33 -11 Q-30 -28 -17 -32', 'none', 7, '#fff9') + dot(-34, 3, 3.8, '#fff9');
}

function balloons() {
  return path('M-38 184 Q24 50 -3 -45 M-38 184 Q-62 84 -89 -12 M-38 184 Q-23 113 26 17', 'none', 2.3)
    + place(-26, -21, .97, -8, balloon(mint))
    + place(-79, 16, .92, -23, balloon('#ffad82'))
    + place(6, 36, 1.09, 17, balloon('#fa8e99'))
    + place(4, 37, .77, 16, heart(cream));
}

function daisy(x, y, s) {
  return place(x, y, s, 13,
    path('M-16 -14 C-21 -42 19 -42 15 -14 C42 -26 48 13 21 10 C46 31 4 47 0 22 C-14 50 -45 18 -22 9 C-47 4 -39 -29 -16 -14Z', cream)
    + dot(0, 0, 13) + dot(0, 0, 10, gold));
}

function tile(x, y, color, art) {
  return place(x, y, 1, 0, `<rect width="386" height="430" rx="52" fill="${color}"/>
    <rect x="11" y="11" width="364" height="408" rx="43" fill="none" stroke="#fffce2" stroke-width="3" stroke-dasharray="6 9"/>
    <ellipse cx="193" cy="384" rx="142" ry="13" fill="#80503020"/>` + art);
}

// Hand-lettered paths keep the title independent of installed Chinese fonts.
function headline() {
  const green = '#44634a';
  return place(139, 644, 1.35, -7, path('M24 4 Q20 38 11 61 L43 87 M4 32 L43 28 Q40 74 8 93 M56 12 L92 10 L69 37 Q86 88 62 95 L54 89 M49 53 Q74 49 98 50', 'none', 10, green))
    + place(285, 617, 1.38, 4, path('M8 14 Q49 10 94 12 M21 27 L80 26 L79 42 L22 43Z M18 56 L82 54 L81 80 L18 81 M5 68 L96 66 M49 2 L51 90 Q52 102 37 95', 'none', 9, green))
    + place(450, 647, 1.3, -6, path('M20 12 L13 31 L92 27 M52 5 Q37 63 5 85 M43 49 L82 47 Q72 80 33 94 M43 55 Q61 82 95 91 M74 3 L82 11', 'none', 10, green))
    + place(621, 625, 1.35, 5, path('M24 14 Q19 32 7 44 M21 30 L87 27 M51 4 L53 88 M21 60 L82 57 M6 91 Q44 87 94 89', 'none', 10, green))
    + path('M786 660 l-13 56', 'none', 18, red) + dot(766, 740, 10, red)
    + path('M497 787 Q630 767 731 787 M750 787 l7 1', 'none', 9, '#ebb44b')
    + path('M79 692 Q91 642 116 653 C138 666 102 688 101 647 Q101 617 137 614', 'none', 7, green)
    + place(738, 602, .73, 17, star('#fab1a4')) + sparkle(106, 764, .97, '#69ae9b');
}

function daytime() {
  const one = tile(48, 839, '#d7e4c2',
    place(186, 187, 1.02, -4, cheeks('day-1')) + place(63, 346, 1.09, -7, chick())
    + place(45, 82, .82, -14, heart()) + daisy(344, 280, .94)
    + path('M98 53 L86 31 M114 43 L110 15 M132 43 L146 20', 'none', 5, '#b6583c'));
  const two = tile(466, 839, '#fae1c5',
    place(251, 190, .98, 4, sitting('day-2')) + place(76, 222, 1.3, -10, chick())
    + path('M35 178 l-13 -7 M44 166 l-6 -14', 'none', 4, '#aa5735')
    + place(62, 99, .69, -8, star(cream)) + place(107, 149, .6, 12, heart())
    + sparkle(329, 290, .95, '#4b9e84'));
  const three = tile(48, 1299, '#cce5df',
    place(149, 191, .97, -12, flying('day-3'))
    + place(338, 70, .95, 8, balloons()) + place(289, 341, 1.05, 8, flip(chick()))
    + sparkle(351, 268, 1.04, red) + daisy(19, 221, .82)
    + path('M62 352 l-17 15 M91 365 l-11 19', 'none', 5, '#519b86'));
  const four = tile(466, 1299, '#f3d5cd',
    place(184, 190, 1, 5, hug('day-4', place(0, 113, 2.95, -5, heart(red, 1.5))))
    + place(174, 38, 1.12, 6, chick())
    + place(62, 65, .78, -16, heart('#ff9f92')) + place(326, 167, .77, 12, heart())
    + place(63, 296, .92, -11, star(cream)));
  return illustration(900, 1950, '好事发生 · 小满与小啾',
    '<rect width="900" height="1950" fill="#f3f4df"/>'
    + headline() + one + two + three + four
    + daisy(452, 1283, 1.08)
    + place(842, 1268, .76, 9, star('#ffae7e'))
    + `<text x="450" y="1842" fill="#506f50" font-size="57" text-anchor="middle"
        font-family="Comic Sans MS, cursive" font-weight="bold">Lucky days!</text>`
    + bothLeaves());
}

function bothLeaves() {
  const leaf = path('M-5 1 Q-41 -8 -33 -30 Q-11 -29 -5 1 M-15 13 Q-36 33 -56 12 Q-37 -3 -15 13', '#7fa578', 0);
  return place(251, 1815, 1, 7, leaf) + place(649, 1815, 1, -7, flip(leaf));
}

// Accessories use the same local coordinates as the hoods, hands and letters.
function christmasLayers({heart, sparkle}) {
  const ink = '#77422d', pine = '#285744', gold = '#a76129', cream = '#fff7dc';
  const {path,line,wash,dot,group,at,text,repeat} = postcardShapes(ink);
  const palette = {
    pine:['#58906a','#37755b','#235748'],
    fir:['#87aa74','#578859','#32624b'],
    gold:['#fff3a2','#ffce59','#e99430'],
    snow:['#fffef5','#fffdf0','#e2e8dc'],
    velvet:['#ee6347','#cf3830','#98262a'],
    jam:['#da4432','#bd302e','#952328'],
    poppy:['#f06a4a','#da3e31','#b52b2c'],
    lagoon:['#5b9778','#36735c','#235746']
  };
  const star = (x,y,a,s) => at(x,y,a,s,[
    path('M-5 -6Q-1 -23 4 -8L6 -5Q24 -5 9 5Q14 22 0 11Q-15 21 -9 4Q-23 -7 -5 -6Z','gold',1.5,gold),
    line('M-10 -2L-4 -3L0 -11',cream,1.65)
  ]);
  const flake = (x,y,a,s,color=cream) => at(x,y,a,s,
    repeat(6,i=>at(0,0,i*60,1,[line('M0 0L0 -14M-4 -10L0 -7L4 -10',color,1.8)])));
  const berry = (x,y,s=1) => at(x,y,0,s,[
    path('M-7 1C-8 -9 6 -10 7 -1C8 9 -6 10 -7 1Z','jam',1,'#87272a'),
    dot(-2,-3,1.7,'#ffdd9d')
  ]);
  const leaf = (x,y,a,s,color='pine') => at(x,y,a,s,[
    path('M0 2Q-5 -8 -16 -9Q-8 -17 -15 -26Q-5 -24 -2 -40Q2 -29 13 -29Q8 -18 17 -14Q6 -13 0 2Z',color,1.5,pine),
    line('M0 -2L-2 -32M0 -11L9 -15M-1 -17L-9 -21','#c4cb82',1.3)
  ]);
  const holly = (x,y,a,s) => at(x,y,a,s,[
    leaf(-3,-3,-63,.97),leaf(3,-2,45,1.07,'fir'),
    berry(-6,-6),berry(6,-5),berry(0,5)
  ]);
  const bell = (x,y,a,s) => at(x,y,a,s,[
    path('M-5 -15C-8 -29 9 -29 5 -14Z','gold',1.6),
    path('M-16 4C-19 -27 20 -25 16 3L22 10Q22 19 0 18Q-24 18 -22 10Z','gold',1.75),
    path('M-21 12Q-2 6 21 12Q1 22 -21 12Z','#b5642c',1),
    path('M-6 12Q0 11 6 12Q7 25 0 24Q-8 23 -6 12Z','gold',1.2),
    line('M-10 -3Q-10 -10 -4 -11M-15 6L-8 5',cream,3)
  ]);
  const bow = (x,y,a,s) => at(x,y,a,s,[
    path('M-7 2Q-15 24 -34 30L-19 31L-18 42Q0 23 2 3Q6 26 21 38L24 26L36 24Q16 17 11 0Z','jam',1.35),
    path('M0 -3C-23 -30 -43 -31 -38 -5C-44 15 -25 19 -1 5C29 23 43 14 38 -6Q43 -39 0 -3Z','velvet',1.8),
    line('M-31 -13Q-23 -19 -10 -7M12 -6Q29 -20 32 -13','#ffa16a',2.4),
    line('M-31 6Q-24 -1 -9 2M8 1Q21 -4 30 5','#912a26',2.1),
    path('M-9 -6Q0 -14 9 -6L8 8Q1 14 -8 8Z','poppy',1.4)
  ]);
  const parcel = (x,y,a,s,color,ribbon) => at(x,y,a,s,[
    path('M-28 -19L27 -20L26 26L-27 27Z',color,1.6),
    ...repeat(4,i=>dot(i%2?17:-16,i<2?2:16,2.3,'#fff4bd')),
    path('M-32 -24L31 -25L31 -12L-31 -10Z',color,1.65),
    path('M-6 -24L5 -25L7 26L-4 27Z',ribbon,1.3),
    path('M0 -24C-33 -19 -26 -51 -10 -40L0 -28C14 -53 33 -27 0 -24Z',ribbon,1.5),
    line('M-2 -25Q-18 -37 -16 -31M3 -26Q16 -36 15 -30',ink,1.6)
  ]);
  const pom = (x,y,s) => at(x,y,0,s,[
    path('M-17 -4Q-20 -13 -10 -13Q-7 -22 1 -17Q11 -22 14 -12Q23 -8 17 1Q22 10 12 13Q8 22 -2 17Q-11 21 -14 12Q-23 9 -17 -4Z','snow',1.55),
    line('M-11 2Q-6 13 1 10Q6 13 11 5','#e5ceac',2.8)
  ]);
  function firTree(x,y,s) {
    return at(x,y,0,s,[
      path('M-4 -27L4 -23L6 1H-6Z','toast'),
      path('M0 -118L-31 -73L-19 -75L-39 -44L-26 -46L-49 -14Q-1 -2 49 -16L26 -47L41 -45L19 -74L30 -73Z','pine',1.6,pine),
      line('M-26 -73Q-1 -62 26 -74M-34 -45Q2 -32 35 -46M-44 -14Q-2 -4 44 -16','#fff7e2',6),
      ...[[-7,-78],[14,-54],[-14,-50],[3,-27],[-26,-23],[26,-26]].map(([x,y],i)=>
        dot(x,y,3.7,i%2 ? '#ffc957' : '#f16a48')),
      star(0,-117,7,.86)
    ]);
  }
  const bulb = (x,y,a,color) => at(x,y,a,1,[
    dot(0,9,17,'#ffcf6035'),dot(0,9,11,'#ffe39c80'),
    path('M-3 -2H3L4 4H-3Z','pine',1,pine),
    path('M-4 5Q-7 16 0 17Q7 16 4 5Z',color,.95,gold),
    dot(-1,9,1.6,cream)
  ]);
  const lights = [[-1,18],[17,78],[15,141],[-2,202],[-20,267],[-14,330],[21,394],[35,459],
    [25,524],[1,591],[-16,656],[-15,726],[7,795],[23,858],[23,924],[12,992],[-4,1055],[-11,1120],[-5,1193],[10,1269]];
  const cord = 'M-12 -6' + lights.map(([x,y],i)=>{
    const dx = ((lights[i+1]?.[0] ?? 16) - (lights[i-1]?.[0] ?? -12))/6;
    return `S${x-dx} ${y-20} ${x} ${y}`;
  }).join('') + 'L16 1290';
  const garland = (x,side) => group(null,[
    line(cord,pine,4.3),line(cord,'#8ba36b',1.45),
    ...lights.map(([x,y],i)=>bulb(x,y,i%2 ? -37:31,['gold','poppy','fir','gold'][i%4])),
    holly(12,50,14,.8),bell(-5,83,22,.7),bell(15,89,-17,.65),bow(9,61,-8,.76),
    holly(7,366,29,.88),star(6,388,9,.87),
    holly(16,838,-16,.86),bell(11,858,15,.81),bow(15,841,-4,.6),
    holly(3,1220,-31,.7),star(5,1238,-19,.82)
  ],`translate(${x} 0) scale(${side} 1)`);
  const border = group('fairy-lights',[
    garland(34,1),garland(734,-1),
    ...[[93,138],[658,182],[72,284],[696,248],[127,379],[606,373],[706,703],[62,1017]].map(
      ([x,y],i)=>flake(x,y,i*11,.55+i%3*.14,'#c5d7cb'))
  ]);
  const panels = ['#f9d4bd','#32536b','#597e88','#f6d6b4'];
  const scenery = group('christmas-eve',[[94,444],[396,444],[94,860],[396,860]].map(([x,y],i)=>{
    const dark = i===1 || i===2;
    return group(`winter-${i+1}`,[
      ...(i===1 ? [
        dot(229,51,38,'#ffd88319'),dot(229,51,29,'#ffd88330'),
        path('M237 27C218 39 226 63 253 60C239 87 199 69 205 44Q211 24 237 27Z','gold',1.35,gold),
        sparkle(249,32,.59)
      ] : []),
      ...(dark ? [
        ...repeat(84,j=>dot(13+(j*79+i*11)%251,13+(j*j*17+j*27+i*23)%344,1+j%3*.63,'#fffde2cb')),
        flake(36,53,9,.94),flake(249,112,20,.75),flake(17,180,4,.6),
        sparkle(79,29,.52),sparkle(178,22,.46),
        ...(i===1 ? [firTree(241,344,.83)] : [firTree(41,345,.85),firTree(242,337,.65)]),
        wash('M0 340Q56 305 123 341Q201 309 278 335V362Q278 390 251 390H27Q0 390 0 362Z','#d8e9e7')
      ] : [
        line('M0 47Q103 -3 278 41',pine,1.4),
        ...repeat(9,j=>{
          const t=(j+1)/10;
          return bulb(206*t+72*t*t,47-100*t+94*t*t,12-j*3,j%2?'gold':'poppy');
        }),
        firTree(i===0?247:32,291,.98),flake(i===0?31:244,158,19,1),
        flake(37,65,-10,.63),flake(232,72,17,.56),
        wash('M0 343Q95 329 278 342V361Q278 389 251 389H27Q0 389 0 361Z','#ffebd4')
      ])
    ],`translate(${x} ${y})`);
  }));

  const mouse = {
    write:[group('santa-hat',[
      path('M-62 -108C-54 -162 -15 -203 44 -189Q87 -182 98 -140Q78 -154 50 -149L65 -111Z','velvet',1.9),
      path('M55 -123Q52 -160 24 -165Q71 -165 97 -140L86 -124Q73 -139 55 -123Z','jam',1.3),
      line('M-44 -153Q-28 -178 -4 -179M-33 -140L-22 -146','#fc9371',3.1),
      path('M-67 -108Q-76 -120 -62 -127Q-56 -139 -45 -136Q-37 -146 -25 -141Q-16 -149 -4 -144Q8 -149 21 -143Q33 -147 43 -138Q57 -140 63 -130Q77 -124 69 -111Q76 -99 64 -94Q58 -86 46 -95Q35 -92 27 -99Q13 -95 4 -102Q-8 -97 -20 -101Q-32 -94 -40 -98Q-53 -87 -61 -94Q-73 -94 -67 -108Z','snow',1.7),
      line('M-47 -106Q-42 -101 -34 -108M16 -106Q24 -101 34 -104M42 -104Q53 -94 58 -105','#ecd2ac',3.3),
      pom(94,-133,1.16),holly(-50,-105,-13,.82)
    ])],
    read:[holly(-78,-111,-18,1.06),bow(-82,-102,-26,.93),bell(-74,-86,-18,.49)]
  };
  const antler = side => group(null,[
    path('M58 -110C69 -139 44 -146 51 -160Q58 -169 74 -143Q83 -156 82 -177Q88 -191 97 -178Q101 -158 95 -148Q111 -147 117 -162C125 -171 133 -163 127 -151Q118 -131 90 -131L76 -100Z','biscuit',1.8),
    line('M68 -125Q82 -136 87 -156M100 -136L111 -140','#a86543',1.5)
  ],`scale(${side} 1)`);
  const duck = {
    fly:[group('reindeer', [antler(-1),antler(1),holly(78,-114,35,.72),bell(87,-94,-11,.6)])],
    swim:[group('knit-cap',[
      path('M-77 -86C-110 -155 -35 -192 26 -161Q62 -145 75 -95Z','pine',1.9),
      ...repeat(5,i=>line(`M${-64+i*29} -110Q${-74+i*24} -149 ${-50+i*16} -162`,'#9cb88177',2.6)),
      pom(-53,-161,1.22),
      path('M-90 -83Q-104 -104 -85 -118Q-12 -155 66 -127Q91 -119 83 -92Q84 -75 70 -83Q1 -108 -75 -76Q-88 -68 -90 -83Z','velvet',1.7),
      line('M-87 -111Q-12 -148 74 -118M-84 -84Q-13 -119 78 -88',cream,2.8),
      ...repeat(7,i=>flake(-75+i*23,-114+(i-3.3)**2*1.35,10-i*5,.56)),
      holly(74,-92,21,.72)
    ])]
  };
  const sweater = [group('knitted-coat',[
    path('M-55 78Q-1 91 56 75L55 113Q-1 128 -54 115Z','pine',1.1,pine),
    line('M-50 88Q0 100 52 85M-51 111Q0 120 52 109',cream,2),
    ...repeat(5,i=>flake(-42+i*21,105-(2-i)**2*1.2,i*6,.55)),
    path('M-87 82Q-109 79 -107 112Q-103 131 -83 137L-64 102Z','velvet'),
    path('M59 81Q101 70 106 116L80 133L54 101Z','velvet'),
    line('M-98 95L-79 111M-101 102L-82 118M74 93L96 102M69 100L90 108',cream,3)
  ])];
  const pencil = [
    path('M-10 -133H10V-24L0 -23L-10 -25Z','snow',1.2),
    ...repeat(5,i=>wash(`M-9 ${-121+i*21}l18 -10v10l-18 10Z`,'#cf3930')),
    line('M5 -130L5 -27','#fff8e086',2.3),star(0,-157,-3,1.12)
  ];
  const wish = at(41,171,1,.31,[firTree(0,0,1)]);
  const surprise = at(4,3,2,.63,[firTree(0,0,1),heart(0,-55,2,1.25,'jam')]);
  const cargo = [parcel(101,84,16,.99,'fir','gold'),parcel(126,95,19,.63,'gold','jam')];
  const sleigh = group('sleigh',[
    path('M-87 163L-72 163L-82 197L-96 198ZM58 170L72 168L86 196L70 196Z','gold',1.5),
    path('M-127 174C-163 152 -168 197 -126 206Q-35 223 126 202L136 191Q-26 207 -123 196Q-154 188 -132 182Z','gold',1.7),
    line('M-109 203Q0 214 111 197','#fff5aa',2.1),
    path('M-139 107C-117 112 -92 139 10 123Q90 118 106 90L138 100L113 167Q82 192 -92 178Q-129 173 -139 107Z','velvet',1.9),
    path('M-140 119Q-161 114 -153 101Q-149 87 -130 95C-74 142 77 127 102 84Q134 78 143 99Q148 109 136 111L110 101C68 143 -67 151 -134 112Z','gold',1.45),
    line('M-115 153Q-71 181 81 166L104 159','#ffb256',2.8),
    text('NORTH POLE',-53,160,14,-2,cream),
    flake(71,145,-9,.94),star(-125,119,-18,.76),
    holly(119,97,12,.74),bell(120,116,-16,.55)
  ]);
  const wreath = group('wreath',[
    path('M-124 111C-80 153 83 163 125 106Q157 192 3 198Q-152 192 -124 111Z','pine',1.7,pine),
    ...repeat(17,i=>{
      const a = (i-8)*.171;
      return at(117*Math.sin(a),118+54*Math.cos(a),-a*51,.85,[
        leaf(0,5,i<8?-57:57,.95,i%2?'fir':'pine'),
        leaf(0,-3,i<8?-103:103,.79,i%2?'pine':'fir')
      ]);
    }),
    ...[[-119,142],[-93,168],[-44,168],[42,170],[86,147],[115,135]].map(
      ([x,y],i)=> i%2 ? star(x,y,i*14,.69) : berry(x,y,.95)),
    bow(6,163,0,1.05),bell(3,182,9,.69)
  ]);
  const drift = [
    path('M-145 160Q-133 145 -115 168Q-94 167 -70 185Q-29 184 -10 199Q30 201 78 181Q107 180 118 162Q132 157 146 168Q140 215 0 218Q-142 219 -145 160Z','snow',1.45,'#6993a5'),
    line('M-121 181Q-90 203 -58 200M34 205Q58 206 78 193M103 188Q111 182 119 181','#bcdce3',3.2),
    pom(-133,139,.43),pom(136,153,.49),holly(-91,188,-12,.68),sparkle(122,-28,.78)
  ];
  const gifts = [
    parcel(105,174,7,.93,'velvet','gold'),parcel(73,190,-8,.65,'fir','gold'),
    holly(-89,195,-21,.67)
  ];
  return {palette,panels,border,scenery,mouse,duck,sweater,pencil,wish,surprise,cargo,sleigh,wreath,drift,gifts};
}

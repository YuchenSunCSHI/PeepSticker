function makePostcard(theme) {
  const ink = '#78432d', red = '#ac3928', sea = '#3f747e', milk = '#fff7d9';
  const {path, line, wash, dot, group, at, text, slot, repeat} = postcardShapes(ink);
  const palette = {
    biscuit: ['#f7d9a6','#e9b982','#c88c5e'],
    toast: ['#dfaa78','#cf8756','#b26849'],
    rose: ['#ffd3b7','#f6ac95','#e17f72'],
    cheek: ['#f6ac7b','#f39f70','#e67e55'],
    honey: ['#ffeb96','#ffda6c','#f5b540'],
    yolk: ['#ffcc5e','#f9a23c','#e47827'],
    linen: ['#fffdf2','#fff6dc','#f4deb2'],
    vanilla: ['#fff7d5','#ffeaba','#ecc283'],
    poppy: ['#f97653','#ea4c38','#c6372a'],
    jam: ['#dc4238','#c8322c','#a92527'],
    lagoon: ['#acdcd9','#77bfcb','#5a99ad'],
    deep: ['#58879b','#406479','#344d61'],
    sky: ['#e9f6ec','#c9e6e7','#99c9d8'],
    ribbon: ['#dff0ef','#b8dce2','#8abfc9']
  };
  const heart = (x,y,a,s,color='poppy') => at(x,y,a,s,[
    path('M0 13C-4 10 -18 0 -13 -9Q-8 -17 0 -8C6 -18 17 -13 14 -3Q12 4 0 13Z',color,1.5,red),
    line('M-10 -5Q-9 -10 -6 -9','#ffce9c',1.8)
  ]);
  const sparkle = (x,y,s=1) => at(x,y,9,s,[
    path('M0 -15Q1 -2 10 0Q2 2 0 14Q-2 2 -10 0Q-1 -2 0 -15Z','honey',1,'#c67a32')
  ]);
  const starfish = (x,y,a,s) => at(x,y,a,s,[
    path('M-7 -9C-4 -15 -5 -30 1 -29Q6 -29 9 -10C13 -7 28 -8 28 -3Q27 1 13 8C12 13 21 24 16 26Q12 28 -1 16C-7 16 -16 29 -20 24Q-23 22 -14 7C-15 4 -31 1 -29 -5Q-29 -9 -7 -9Z','yolk',1.45,'#af5430'),
    line('M-22 -5L-10 -4M1 -22L0 -13M12 20L6 12','#ffe69e',2.3),
    dot(-6,0,1.6),dot(6,0,1.55),line('M-2 3Q0 6 3 3',ink,1.25),
    dot(-14,15,1.6,'#d65e32'),dot(18,-3,1.3,'#d65e32')
  ]);
  const flower = (x,y,a,s) => at(x,y,a,s,[
    path('M-7 -10C-12 -28 8 -31 8 -11C18 -26 31 -12 14 -3C32 -5 30 16 12 10C19 28 -2 31 -3 13C-11 30 -28 17 -13 6C-34 10 -29 -14 -13 -6Q-23 -21 -7 -10Z','linen',1.3),
    line('M0 -16L1 -6M16 5L6 3M6 16L4 9M-17 0L-10 0','#dbad6e',1.3),
    path('M-9 -1C-8 -11 8 -11 9 0C9 11 -10 10 -9 -1Z','honey',1),
    dot(-3,-3,1.5,milk),dot(4,2,1,'#c7823f')
  ]);
  const mail = (x,y,a,s) => at(x,y,a,s,[
    path('M-47 -28L46 -30L48 29L-46 31Z','linen',1.6),
    line('M-45 29L-8 -3L44 27','#bf8055',1.25),
    path('M-47 -28L46 -30L5 6Q-1 11 -8 6Z','linen',1.25),
    heart(0,5,-6,.8,'jam'),
    ...repeat(6,i=>line(`M${-40+i*14} -25l5 0`, i%2 ? sea : red,2.3))
  ]);
  const wind = (x,y,a,s) => at(x,y,a,s,[
    line('M-27 0Q-5 3 12 -3C28 -9 14 -17 10 -10M-16 7Q1 9 26 4',sea,1.2),
    line('M-32 2L-29 2M-4 12L6 12',milk,2.3)
  ]);

  function streamer(x,flip) {
    return group(null,[
      path('M-14 -5C45 138 -47 151 -14 282C12 367 46 377 -9 496S18 663 12 757C8 829 -50 892 -11 984S24 1142 -18 1289L-4 1288C64 1101 -42 1043 -20 915C-14 864 49 817 10 679C-21 576 -39 562 7 475C58 362 -20 318 -21 237C-22 160 56 105 12 -5Z','ribbon',1.6,sea),
      line('M-5 -4Q20 63 6 110M-14 280Q-6 306 2 323M15 386Q16 425 -1 459M-9 623Q21 703 8 775M-13 967Q12 1036 11 1070','#fffcdf99',2.8),
      line('M8 15Q29 78 6 135M-14 207Q-26 247 -9 295M10 447Q-17 513 -18 540M20 716Q31 789 -10 868M-9 1007Q10 1069 13 1117','#48768880',1.2),
      starfish(10,56,-14,.77),heart(-19,553,-18,.65),
      starfish(-9,858,23,.61),heart(10,1113,8,.82)
    ],`translate(${x} 0) scale(${flip} 1)`);
  }
  const winter = theme === 'christmas' ? christmasLayers({heart, sparkle}) : null;
  if (winter) Object.assign(palette, winter.palette);
  const border = winter ? winter.border : group('sea-breeze',[
    streamer(44,1),streamer(725,-1),mail(67,368,21,.46),mail(708,375,-13,.43),
    sparkle(42,333,.55),sparkle(739,340,.62)
  ]);

  const eye = (x,y) => at(x,y,0,1,[
    path('M-4 0C-4 -8 4 -8 4 0C4 7 -4 7 -4 0Z','#543123',.8),dot(-1,-2,1.25,milk)
  ]);
  const blush = (x,y) => at(x,y,0,1,[
    wash('M-14 -1C-12 -11 16 -9 14 0C12 9 -16 9 -14 -1Z','#ef806493'),
    line('M-7 1L-4 -3M-2 3L1 -2M4 2L6 -1','#cd6553',1.3)
  ]);
  const ear = (x,y,a,s) => at(x,y,a,s,[
    path('M34 27C20 60 -44 54 -49 5C-55 -43 -4 -61 28 -34Q58 -10 34 27Z','biscuit',1.9),
    path('M24 25C-8 46 -43 23 -38 -8C-33 -36 -5 -39 15 -25Q43 -7 24 25Z','rose',1.2,'#b0634c'),
    line('M-36 -21Q-19 -44 5 -34M-44 3Q-44 11 -41 17','#ffeec3',3),
    line('M-29 -7C-17 -26 9 -16 5 7Q1 17 -12 12','#c5785a',1.4),
    line('M-25 0l8 8M-22 -4l9 9M-15 -4l5 5','#e79274',2.3)
  ]);
  function mouse(id,angle,look) {
    return group(`${id}-hood`,[
      ear(-76,-84,-19,.98),ear(75,-86,48,.91),
      path('M-96 -24C-91 -82 -55 -112 -19 -116Q-32 -125 -27 -128Q-11 -131 -3 -119Q-5 -138 5 -135Q13 -130 11 -119C72 -118 99 -67 96 -11C105 46 71 80 13 84C-51 91 -109 60 -96 -24Z','biscuit',1.9),
      path('M-79 -1C-76 -33 -60 -49 -33 -56C-15 -60 -22 -81 0 -82C22 -83 19 -62 35 -57C70 -47 82 -29 82 8C84 59 46 79 1 78C-57 78 -88 49 -79 -1Z','vanilla',1,'#ab724b'),
      line('M-84 -43Q-79 -74 -51 -91M-45 -96L-38 -99M18 -112Q33 -110 44 -104','#ffe7bd',3.1),
      line('M-94 14Q-91 44 -72 55M87 26Q86 34 74 49M-10 -114l-6 5M-5 -112l-4 6','#a05b3caa',1.5),
      ...(id==='read' ? [line('M-44 -78Q-36 -69 -30 -78M29 -78Q36 -68 43 -78',ink,2.7)]
        : [eye(-36,-77),eye(36,-78)]),
      blush(-58,-60),blush(58,-61),
      path('M-9 -70Q-3 -77 8 -72Q14 -68 0 -61Q-9 -62 -9 -70Z','#653829',1),dot(-3,-70,1.6,milk),
      line('M-48 -61Q-78 -75 -106 -78M-53 -57Q-87 -63 -110 -55M48 -61Q85 -76 105 -72M50 -56Q82 -60 111 -50',ink,1.15),
      line('M81 2l10 1M80 10l10 2M78 18l10 2M-86 12l7 -1M-85 18l7 -2','#a96748',1.1),
      slot(id,'hazel',look,'M-69 -3C-66 -37 -34 -54 1 -54C43 -55 73 -27 71 11C69 53 41 70 2 70C-41 71 -75 45 -69 -3Z','cheek',[]),
      ...(winter ? winter.mouse[id] : [flower(-75,-102,-15,.87),flower(-96,-81,22,.48)])
    ],`rotate(${angle})`);
  }
  const lens = (x,y,a) => at(x,y,a,1,[
    path('M-32 -1C-31 -37 31 -34 34 -5C39 35 -38 37 -32 -1Z','toast',1.7),
    path('M-25 -1C-25 -28 26 -28 27 -3C29 24 -27 26 -25 -1Z','deep',1.2),
    wash('M-23 0Q-21 -20 5 -18L-12 15Q-20 12 -23 0Z','#8fced9'),
    line('M-13 -10L-19 2M-4 -14L-15 8M10 -11L15 -9','#fff8db',2.6),
    line('M0 20Q15 21 25 11','#ffcc75',1.7)
  ]);
  function duck(id,angle,look) {
    return group(`${id}-hood`,[
      path('M-97 -18Q-100 -97 -24 -116C-38 -125 -39 -134 -20 -129Q-28 -152 -5 -138L10 -126Q28 -145 28 -132Q28 -122 21 -117C78 -109 97 -64 94 -13C117 47 65 85 0 84C-73 84 -114 46 -97 -18Z','honey',1.9),
      line('M-89 -32Q-87 -65 -65 -83M-12 -129L-1 -122M87 -39Q91 -22 87 -11','#fff8ba',3.5),
      line('M-92 17Q-87 49 -56 60M87 21Q84 36 69 49','#d88930',1.5),
      eye(-43,-68),eye(42,-69),blush(-65,-54),blush(65,-56),
      slot(id,'pip',look,'M-70 5C-67 -31 -39 -48 -1 -48C39 -49 70 -30 72 9C74 51 40 72 1 71C-36 72 -74 52 -70 5Z','cheek',[]),
      path('M-30 -55Q-11 -62 0 -60L31 -54C30 -39 9 -36 -3 -37Q-28 -38 -30 -55Z','yolk',1.4),
      path('M-31 -57C-11 -60 -18 -72 1 -70C18 -69 14 -61 30 -59C46 -51 22 -45 4 -46C-12 -45 -45 -48 -31 -57Z','yolk',1.6),
      dot(-6,-64,1.3),dot(7,-64,1.25),line('M-23 -54Q-17 -55 -13 -58','#ffe39c',2.2),
      ...(winter ? winter.duck[id] : []),
      ...(id==='fly' ? [
        path('M-93 -49Q-84 -88 -54 -100L66 -98Q85 -87 94 -51L89 -41Q72 -77 56 -81L-66 -79L-92 -37Z','toast',1.4),
        path('M-20 -109Q0 -118 21 -107L21 -95Q0 -104 -16 -96Z','biscuit'),
        lens(-43,-106,-8),lens(42,-107,12)
      ] : winter ? [] : [starfish(61,-93,21,.93),starfish(85,-72,-9,.43)])
    ],`rotate(${angle})`);
  }

  const paw = (x,y,a,s=1) => at(x,y,a,s,[
    path('M-19 -4C-21 -21 -3 -25 1 -18Q17 -23 17 -10C31 3 13 21 -4 19Q-20 16 -19 -4Z','vanilla',1.5),
    line('M2 -18L1 -11M17 -10L13 -6','#a86640',1.25),
    line('M-14 -8L-11 -13',milk,3)
  ]);
  const foot = (x,y,a) => at(x,y,a,1,[
    path('M-25 0Q-26 -32 -2 -36C24 -40 36 7 21 25Q8 44 -12 30Q-25 21 -25 0Z','biscuit',1.65),
    path('M-13 7C-11 -7 9 -10 15 6C22 25 -16 24 -13 7Z','rose',1,'#bb6747'),
    dot(-13,-12,4,'#db8167'),dot(-3,-20,4.3,'#db8167'),dot(8,-17,3.8,'#db8167')
  ]);
  const shadow = wash('M-115 201Q-121 187 -18 185C96 180 139 199 111 206Q-13 225 -115 201Z','#c9875733');
  const tail = d => group(null,[line(d,ink,9),line(d,'#ee9b82',6),line(d,'#ffd2a4',1.3)]);
  const pencil = at(-26,158,-38,1,[
    path('M0 0L-10 -24L-10 -145Q0 -154 10 -145L10 -24Z','honey',1.7),
    path('M-10 -142L-10 -25L-3 -21L-2 -145Z','poppy',1.1),
    line('M5 -135L5 -28','#fff4b7',2.1),
    path('M-10 -24Q-6 -29 -2 -22Q1 -28 5 -22L10 -24L0 0Z','vanilla',1.1),
    path('M-4 -9L4 -9L0 0Z','#50362d',1),
    path('M-10 -142L-10 -155Q-9 -164 6 -161Q10 -159 10 -154L10 -141Z','rose'),
    path('M-11 -133L-11 -145L11 -145L11 -133Z','lagoon'),
    line('M-10 -141L10 -141M-10 -137L10 -137',sea,1.1),
    ...(winter ? winter.pencil : [])
  ]);
  const writer = group('letter-writer',[
    shadow,tail('M-71 178C-146 185 -156 121 -125 122C-102 124 -113 152 -133 142'),
    path('M-55 42C-87 64 -100 100 -92 143Q-118 178 -71 195C-37 209 69 207 92 181Q108 161 84 136Q88 76 49 49Z','poppy',1.8),
    path('M-85 84Q-112 83 -104 120C-100 144 -68 147 -55 124L-41 97Z','linen'),
    path('M50 83Q99 61 104 117Q100 136 69 142L44 112Z','linen'),
    line('M-96 88Q-111 118 -92 131M88 85Q101 93 98 114',red,5),
    ...(winter ? winter.sweater : []),
    mouse('write',10,'three_quarter_right'),
    group('writing-desk',[
      path('M-86 129L76 112L110 174L-52 195Z','linen',1.65),
      line('M-53 191L105 172M-80 132L-54 183','#d8b572',1.1),
      text(winter ? 'Dear Santa,' : 'Dear you,',-27,142,12,-6,sea),
      line('M-26 158q4 1 10 -1q6 -7 7 -1t10 -2q9 4 15 -2M-14 164q5 -4 11 -1t10 -2M-12 171l17 -2',sea,1.35),
      ...(winter ? [winter.wish] : [heart(38,151,10,.8),heart(56,137,-10,.38)]),
      pencil,paw(-65,111,-38),paw(78,125,25,.93),
      foot(-79,173,-29),foot(84,173,36)
    ]),
    heart(130,-40,23,.66),...(winter ? [] : [sparkle(122,-12,.68)]),sparkle(-128,-18,.73)
  ],'translate(232 613)');

  const scarf = group('flight-scarf',[
    path('M19 62C48 40 77 89 111 57Q135 35 154 49L135 66L151 74C111 67 106 119 45 89Z','poppy',1.65),
    line('M78 77C115 93 113 48 143 56','#ffab70',2.4),
    path('M48 63Q94 66 124 111L102 105L99 119Q77 81 43 89Z','jam',1.4),
    line('M126 51L133 73M121 56L128 74',milk,2)
  ]);
  const vehicle = winter ? winter.sleigh : group('paper-plane',[
    path('M-159 124L132 92L59 143L48 209L-58 178Z','sky',1.7,sea),
    path('M-159 124L59 143L48 209Z','lagoon',1.7,sea),
    path('M-159 124L154 159L8 195Z','linen',1.8),
    path('M8 195L48 209L37 188Z','deep',1.2),
    line('M-127 130L85 155M16 189L124 164','#ecc38c',1.2),
    ...repeat(9,i=>line(`M${-65+i*21} ${140+i*2.25}l10 1`, i%2 ? sea : red,3.4)),
    text('AIR MAIL',-11,167,12,5,sea),heart(60,166,10,.53)
  ]);
  const pilot = group('flying-post',[
    ...(winter ? winter.cargo : [wind(104,-132,-15,1.1),wind(123,-89,-13,.58)]),
    scarf,
    path('M-76 48Q-118 83 -95 124Q-55 162 25 148Q88 141 79 80L41 39Z','honey',1.8),
    path('M-86 64Q-51 84 24 53L50 78Q-45 118 -85 83Z','poppy',1.65),
    duck('fly',-12,'three_quarter_left'),
    group('air-delivery',[
      path('M-20 75Q42 64 71 116L64 135Q16 81 -19 88Z','toast',1.2),
      mail(24,91,8,.83),
      path('M63 66C99 77 70 142 18 139Q2 137 9 128C-1 123 5 114 12 111C8 104 23 105 37 96Q52 90 52 79','honey',1.65),
      line('M9 128L25 123M12 111L27 107M50 120Q69 107 69 88','#c98732',1.35),
      vehicle,
      path('M-80 60C-93 64 -129 107 -106 137Q-97 147 -93 140Q-86 153 -77 142Q-66 149 -62 131Q-55 114 -68 99','honey',1.7),
      line('M-93 140L-95 130M-77 142L-79 130','#bb762c',1.45),
      line('M-107 103Q-105 89 -94 82','#fff3b2',3)
    ]),
    ...(winter ? [sparkle(-121,38,.74)] : [wind(113,193,-12,.82),sparkle(-127,36,.79),heart(-123,69,-23,.58)])
  ],'translate(537 606)');

  const ring = winter ? winter.wreath : group('life-ring',[
    path('M-124 116C-106 154 79 158 125 115C151 166 100 194 9 196C-64 199 -147 176 -124 116Z','linen',1.9),
    path('M-94 136Q-73 145 -44 147Q-55 172 -45 191Q-76 188 -94 175Q-105 154 -94 136Z','poppy',1.25),
    path('M41 145Q74 144 94 134Q105 151 96 178Q80 186 48 193Q56 164 41 145Z','poppy',1.25),
    line('M-112 137Q-88 161 -24 160M44 158Q91 157 112 138','#fffbe6b5',3.3),
    text('POST',-27,181,15,0,sea),
    dot(20,176,2,sea),dot(-31,176,2,sea)
  ]);
  const seaFoam = group('waves',[
    path('M-146 176Q-138 151 -114 150Q-130 169 -101 173Q-74 168 -57 188Q-22 182 -1 197C37 168 78 204 108 175Q136 148 149 172Q139 167 135 185C113 226 -127 228 -146 176Z','sky',1.35,sea),
    path('M-134 181Q-104 180 -82 198Q-51 216 -24 203Q-6 197 11 205Q47 214 64 201Q95 208 122 190C98 221 -101 237 -134 181Z','lagoon',1.25,sea),
    line('M-108 187Q-93 188 -87 195M-70 203L-55 205M18 202Q33 207 46 201M110 187Q129 177 132 170',milk,3.5),
    ...[[-138,137,4],[-125,128,2],[141,151,5],[133,139,2],[-6,187,3],[27,194,2]].map(([x,y,r])=>dot(x,y,r,'#fffef1'))
  ]);
  const swimmer = group('sea-post',[
    ...(winter ? [] : [wind(-109,-107,9,.76),wind(-128,-84,5,.5)]),
    path('M-108 103Q-14 52 93 91Q146 108 123 146L-116 151Q-140 114 -108 103Z','poppy',1.6),
    path('M-44 35Q-80 68 -89 93Q-109 80 -123 87Q-124 99 -116 103Q-136 101 -136 111Q-103 151 6 155Q81 162 84 121L62 56Z','honey',1.75),
    path('M-44 139C-34 88 56 73 71 138Q21 160 -44 139Z','vanilla',1.1,'#ca8738'),
    path('M-24 67C-82 61 -108 18 -147 50L-128 54L-142 71Q-115 59 -82 80Q-57 91 -19 83Z','poppy',1.6),
    line('M-122 42L-119 62M-115 42L-112 62',milk,2.3),
    duck('swim',8,'three_quarter_right'),
    path('M-68 55Q-39 85 28 83Q6 105 -62 82Z','poppy',1.4),
    path('M-70 56Q-57 60 -57 76Q-63 89 -79 79Q-85 61 -70 56Z','jam',1.3),
    line('M-77 66Q-75 61 -70 62','#ffb688',2.1),
    group('dry-letter',[
      path('M55 87C71 70 87 65 99 37Q117 31 122 47Q120 102 74 118','honey',1.6),
      mail(109,35,18,.9),
      path('M97 72Q86 63 93 51Q101 39 106 53Q119 46 118 61Q129 63 119 75Q111 84 101 83','honey',1.5),
      line('M106 53L105 61M118 61L114 67','#c27c36',1.4)
    ]),
    ring,
    path('M-39 93C-86 72 -103 122 -81 154C-76 163 -65 164 -63 155Q-50 166 -44 151Q-26 157 -31 136L-35 122','honey',1.7),
    line('M-63 155L-68 143M-44 151L-50 139','#c78135',1.4),
    ...(winter ? winter.drift : [
      seaFoam,starfish(-97,180,-22,.56),sparkle(121,-24,.82),sparkle(137,-39,.46),
      path('M-141 135Q-159 126 -152 121Q-146 118 -141 135Z M130 135Q131 115 139 119Q144 125 130 135Z','sky',1.1,sea)
    ])
  ],'translate(230 1024)');

  const reader = group('letter-hug',[
    shadow,
    tail('M63 173C123 201 153 130 127 115C102 101 92 138 117 139Q125 139 124 131'),
    path('M-57 48Q-100 83 -88 145Q-103 200 -21 203Q85 214 98 171Q102 151 84 131C94 89 76 62 51 46Z','lagoon',1.8),
    path('M-56 69Q-45 130 14 103Q39 120 65 78Z','linen',1.35),
    line('M-31 193Q-5 197 24 193M-25 188L0 191','#e4f8da',2.6),
    mouse('read',-14,'three_quarter_left'),
    group('open-letter',[
      at(-5,125,-11,1,[
        path('M-72 -39L2 -91L70 -40L69 49L-70 51Z','vanilla',1.65),
        path('M-55 -63L57 -69L58 30L-53 29Z','linen',1.45),
        line('M-40 -49L-12 -50M-40 -43L-21 -44M34 -54L41 -54',sea,1.2),
        winter ? winter.surprise : heart(3,-35,3,1.65,'jam'),
        path('M-72 -39L0 8L70 -40L69 49L-70 51Z','linen',1.4),
        path('M-70 51Q-3 -13 4 -4L69 49Z','linen',1.1),
        ...repeat(9,i=>line(`M${-61+i*14} 44l7 0`, i%2 ? sea : red,2.7)),
        winter ? text('Merry Xmas',-30,34,11,-2,red) : text('For you',-24,28,13,-4,red)
      ]),
      path('M-82 77Q-109 119 -60 143L-38 115Q-66 91 -64 80','lagoon',1.6),
      path('M80 61C124 107 59 144 37 139L24 110Q55 93 57 78','lagoon',1.6),
      line('M-74 130L-57 105M-80 124L-63 99M65 129L48 99M73 124L56 95',milk,3),
      paw(-43,128,-65,1.08),paw(32,122,60,1.1),
      foot(-76,169,-26),foot(73,174,25),
      ...(winter ? winter.gifts : [flower(90,196,7,.64),flower(112,188,33,.4)])
    ]),
    heart(92,-126,12,1.1),heart(127,-147,26,.58,'jam'),
    heart(-126,69,-26,.71),sparkle(122,-93,.7),sparkle(-119,98,.59)
  ],'translate(536 1033)');
  return {
    version:1, width:1280, height:2132, viewBox:[0,0,768,1279.2], seed:1206,
    title:winter ? '圣诞来信' : '海边来信', palette,
    children:[
      {type:'rect',id:'paper',x:0,y:0,width:768,height:1279.2,radius:0,fill:'#fdf4eb'},
      group('panels',[[94,444],[396,444],[94,860],[396,860]].map(([x,y],i)=>({
        type:'rect',id:`panel-${i+1}`,x,y,width:278,height:389,radius:27,
        fill: winter ? winter.panels[i] : (i===0 || i===3 ? '#ffddca' : '#d8ebe6')
      }))),
      border,...(winter ? [winter.scenery] : []),writer,pilot,swimmer,reader,
      {type:'label',id:'caption',x:611,y:79}
    ]
  };
}

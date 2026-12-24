(() => {
  const ink = '#293953', milk = '#fff6dc', cocoa = '#71391f';
  const svg = (w,h,b,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`;
  const p = (d,c='none',s=ink,w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const paint = (d,c) => p(d,c,'none');
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,b,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const row = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const toast = (x,y,s) => at(x,y,
    p('M-28 0C-39-3-31-22-14-26C7-33 33-24 32-8Q32 0 24 0Z','#ef9b46','#925137',3)
    +p('M-17-22l6 8M-3-24l6 8M11-22l6 8','none','#ffe79c',5),s);
  const pane = box(0,0,118,140,22,'#cf8053')+box(6,6,106,127,17,'#a5e5f5')
    +paint('M7 70Q13 56 25 59C24 37 56 32 61 55Q82 51 88 70Z','#fffef4')
    +paint('M6 109Q20 85 38 101Q65 70 84 99Q101 88 112 93V120Q112 133 96 133H22Q6 133 6 118Z','#96cf88')
    +p('M59 6V132M6 78H112','none',milk,7)+box(-6,133,130,12,5,'#b46a47');
  const stripes = (y,a,b) => row(9,i=>at(i*45-15,y,
    p('M0 0H45V50C45 79 0 79 0 50Z',i%2?a:b,'#ae6047',2)
    +paint('M2 47Q22 61 43 47V51C43 76 2 76 2 51Z',i%2?'#df5346':'#ffce91')));
  const shelf = box(0,0,124,94,12,'#cf8960')+box(6,6,112,81,8,'#94553e')
    +toast(33,43,.83)+toast(89,43,.8)+box(-4,42,132,8,3,'#ffbd73')
    +row(3,i=>at(24+38*i,85,p('M-15 0Q-21-24 0-24Q21-24 15 0Z','#ffc362','#9b502b',2)+p('M-7-16Q0-10 7-16','none','#fff0ae',4)))
    +box(-5,84,134,11,4,'#f4ac69');
  const bg = svg(375,667,box(0,0,375,667,0,'#fff0c8')
    +row(12,i=>box(i*34,0,12,194,0,'#ffe7b5'))
    +box(0,191,375,101,0,'#fff2d3')+box(0,275,375,392,0,'#f6cc96')
    +at(14,48,pane,.96)+at(235,82,shelf)+stripes(-7,'#fc7760','#fff5ce')
    +p('M182 63V103','none','#885248',3)
    +p('M156 126Q158 101 182 101Q206 101 208 126Z','#459d98','#426269',3)
    +e(182,127,26,6,'#ffe595','#426269')+e(182,127,14,4,'#fffceb'),3);
  const bloom = (x,y,c,s=1) => at(x,y,
    paint('M0 0Q-16-2-8-11Q-4-14-1-10Q5-21 11-12Q14-8 9-5Q20 0 12 6Q9 9 5 6Q3 19-5 12Q-9 10-6 6Q-18 8-14-2Z',c)
    +e(0,-2,5,5,'#ffb938'),s);
  const bgGoal = svg(375,667,box(0,0,375,667,0,'#ffe6ad')
    +box(0,0,375,52,0,'#92e2f2')+box(0,60,375,63,0,'#f5bb81')
    +pair(at(-22,132,pane,1.1),375)
    +p('M122 336V179C122 91 253 91 253 179V336Z','#57b6ac','#774639',5)
    +p('M137 221V180C137 114 238 114 238 180V221Z','#bbecf6','#357e82',4)
    +paint('M140 196L196 133Q206 134 212 139L143 218H140ZM165 218L227 150L231 157L176 218Z','#edfcfc')
    +p('M187 133V220M138 180H237','none','#478f90',5)
    +e(231,246,8,8,'#ffcf51','#88502e')+box(142,246,69,71,7,'#428e89')
    +stripes(27,'#ff7460','#fff9db')+box(0,16,375,14,3,'#c75342')
    +box(0,331,375,336,0,'#a4da79')+box(101,323,173,22,7,'#d59769')
    +paint('M110 345H265L455 667H-80Z','#ffe1a4')
    +pair(p('M-6 354V279Q5 249 30 270C49 234 95 253 87 287Q132 288 119 343Z','#60bc80','#388476',3)
      +bloom(37,299,'#fffce7')+bloom(65,273,'#ff96a1',.7)
      +bloom(54,476,'#fff9ed',.8)+bloom(28,456,'#ff8690',.65)
      +paint('M36 495Q22 477 34 481L40 488Q47 467 50 482L45 495Z','#60b570'),375)
    +[80,187,295].map(x=>e(x,422,38,7,'#85683344')).join(''),3);
  const dai = svg(375,373,box(0,0,375,373,0,'#ffdc9e')
    +p('M-5 2H380','none',ink,4)+p('M-5 7H380','none','#fff1c4',5)
    +p('M-5 73H380M-5 169H380M-5 278H380','none','#efb87e',3)
    +p('M4 32q20-5 53 0M12 39h17M320 255q21-4 57 0M337 99h26','none','#f5c084',3)
    +box(0,296,375,77,0,'#c4784c')+box(0,310,375,8,0,'#a35b42')
    +box(0,297,375,11,0,'#f6ab65')+p('M-4 296H380M-4 310H380M84 318V378M291 318V378','none','#784939',3)
    +e(188,166,154,128,'#b467414d')+e(187,162,150,131,'#925032',ink)
    +e(187,154,150,130,'#c47a46',ink)+e(187,154,144,124,'none','#e59c5f'),3);
  const futa = svg(280,260,
    box(101,4,78,49,19,'#614455',ink)+box(117,17,46,28,9,'#ffc960',ink)
    +p('M16 211C16 75 51 25 140 25S264 75 264 211Q264 250 140 250T16 211Z','#c52940',ink,6)
    +paint('M20 186C23 71 59 32 140 32Q235 32 247 136Q247 208 135 218Q34 218 20 186Z','#fa5142')
    +p('M57 80Q71 60 93 54M106 50l5-1','none','#ffb299',9)
    +e(140,139,79,79,'#ac2939')+e(140,133,78,78,'#fff0b5',ink)
    +e(140,133,65,65,'#ef762a',ink)+e(140,142,59,53,'#ffa62e')
    +paint('M91 164Q136 115 189 164Q141 226 91 164Z','#ffce51')
    +p('M95 116Q100 99 116 92M128 87l3-1','none','#fff3b8',8)
    +p('M7 205Q140 242 273 205V229C257 265 23 265 7 229Z','#e33737',ink,6)
    +p('M19 217Q138 248 261 217','none','#ff8970',5),5);
  // パンの顔。左上には生地のつやが入る。
  const eyes = (x,y,r=5,c=ink,w=120) => pair(e(x,y,r,r*1.23,c)+e(x-1.4,y-2,1.65,1.8,'white'),w);
  const crumbs = pair(e(27,65,9,5,'#ffad84'),116)+eyes(38,54,6.5,cocoa,116);
  const bun = b => svg(116,116,b,3);
  const art = {
    'pan/bg':bg, 'pan/bg_goal':bgGoal, 'pan/dai':dai, 'pan/futa':futa,
    'pan/k_neko':bun(p('M45 21l3 9M58 17v11M71 21l-3 9','none','#ae5829',6)
      +crumbs+pair(p('M15 59l11 2M17 73l10-4','none',cocoa,3),116)
      +paint('M52 61Q58 58 64 61Q59 72 52 61Z',cocoa)+p('M44 68Q50 78 58 65Q66 78 72 68','none',cocoa,4.5)),
    'pan/k_usagi':bun(e(58,68,19,14,milk)+crumbs+e(58,61,5,3.6,cocoa)
      +p('M47.6 69Q58 82 68.4 69M58 62V75','none',cocoa,3.9)),
    'pan/k_kame':bun(p('M58 34L79 46V70L58 82L37 70V46ZM58 34V14M79 46L96 36M79 70L96 80M58 82V102M37 70L20 80M37 46L20 36','#ffc46a','#91451f',6)
      +eyes(47,-28,4.6,cocoa,116)+pair(e(43,-19,5,3,'#ffad84'),116)
      +p('M51 -19Q58 -9 65 -19','none',cocoa,3.5)).replace('<svg ','<svg overflow="visible" '),
    'pan/k_hitode':bun(crumbs+p('M42.4 64Q58 70.5 73.6 64Q58 98 42.4 64Z','#ff9885',cocoa,4.5)
      +[ [58,22],[24,44],[92,44],[38,86],[78,86] ].map(([x,y])=>e(x,y,4,4,milk)).join(''))
  };
  // 頭の輪郭と足は表情に依存しない。手の内側がパンのふちにかかる。
  const blush = (x,y) => pair(e(x,y,8,5,'#ff9387'));
  const look = (a,x,y) => a ? pair(p(`M${x-6} ${y+2}q6-10 12 0`)) : eyes(x,y,5.4);
  const smile = p('M53 55Q60 63 67 55','none',ink,3.5);
  const ears = (x,y,r,c) => pair(e(x,y,r,r,c,ink)+e(x,y,r*.58,r*.58,'#ffaca0'));
  const animal = (id,c,cloth,head,tail='') => {
    const body = tail+pair(e(40,137,16,10,c,ink))
      +p('M26 117Q23 73 60 67Q97 73 94 117C94 146 26 146 26 117Z',c)
      +p('M39 77H81L88 130Q60 142 32 130Z',cloth)
      +p('M46 107H74V115Q60 131 46 115Z',milk,ink,3)
      +p('M37 77L60 96L83 77Z',milk,ink,3);
    for(const a of [false,true]){
      const hands = pair(a
        ? p('M25 92C12 102 13 123 29 124C45 125 47 103 32 103',c)
        : p('M26 93C14 102 13 123 25 126C40 129 41 109 35 102',c));
      art['pan/'+id+(a?'_a':'')] = svg(120,150,body+head(a)+hands,4.2);
    }
  };
  const fox = '#ff993c', hip = '#ac9de2', giraffe = '#ffcf54', duck = '#fffdf3', ham = '#edb16b';
  animal('kitsune',fox,'#36bba4',a=>
    p('M18 43Q10 23 17 5Q34 7 43 22Q60 17 77 22Q86 7 103 5Q110 23 102 43L114 57Q95 82 60 83Q25 82 6 57Z',fox)
    +pair(paint('M21 13Q20 25 24 34L36 25Z','#ffcfaa'))
    +paint('M10 57Q33 53 60 48Q87 53 110 57Q90 81 60 81Q30 81 10 57Z',milk)
    +blush(26,61)+look(a,39,44)+e(60,51,6,4,ink)+p('M50 56Q55 63 60 55Q65 63 70 56','none',ink,3),
    p('M79 128Q91 111 95 82Q130 116 91 133Z',fox)+paint('M96 87L94 105L102 100L107 105Q105 96 96 87Z',milk));
  animal('kaba',hip,'#ff8966',a=>
    ears(25,19,12,hip)+p('M15 55Q10 12 40 12Q53 12 60 20Q67 12 80 12Q110 12 105 55Z',hip)
    +p('M9 60C9 39 29 38 60 41C91 38 111 39 111 60C111 92 9 92 9 60Z','#d8bcf0')
    +look(a,37,31)+pair(e(46,49,4,3,ink)+box(37,59,10,10,3,'white',ink))
    +blush(24,59)+p('M33 56Q60 62 87 56','none',ink,3.5));
  animal('kirin',giraffe,'#54b6dc',a=>
    pair(p('M45 28L39 10', 'none',ink,9)+e(39,10,7,7,'#b5683d',ink)
      +p('M33 36Q10 46 5 20Q26 14 33 36Z',giraffe)+e(18,28,6,4,'#ed9961'))
    +p('M25 56Q21 18 60 18Q99 18 95 56Q95 82 60 82Q25 82 25 56Z',giraffe)
    +pair(e(33,34,5,6,'#bc6b34'))+e(60,63,35,19,milk,ink)
    +look(a,43,37)+blush(34,61)+pair(e(51,51,2.6,2.4,'#994e33'))+smile);
  animal('ahiru',duck,'#ff7369',a=>
    p('M53 16Q41 4 55 4Q61 4 63 12Q79 2 72 17C109 23 121 83 60 83C-1 83 11 21 53 16Z',duck)
    +look(a,40,39)+blush(29,55)
    +p('M39 54Q45 52 51 48Q60 42 69 48Q75 52 81 54C85 66 35 66 39 54Z','#ffb52e',ink,3.5)
    +p('M47 54Q60 58 73 54','none','#a24d24',2.6));
  animal('hamu',ham,'#82c967',a=>
    ears(26,21,16,ham)+p('M17 42C19 4 101 4 103 42C132 85 80 83 60 81C40 83-12 85 17 42Z',ham)
    +paint('M51 16Q60 13 69 16C55 45 94 39 104 58Q111 81 60 79Q9 81 16 58C26 39 65 45 51 16Z',milk)
    +look(a,38,41)+blush(24,58)+e(60,49,5,3.5,ink)
    +p('M49 54Q55 62 60 53Q65 62 71 54','none',ink,3.5));
  window.ART = Object.assign(window.ART || {},art);
})();

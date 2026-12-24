(() => {
  const ink = '#293953', milk = '#fffbee';
  const svg = (w,h,line,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,t='') => `<path d="${d}" fill="${c}" stroke="${s}" ${t}/>`;
  const flat = (d,c) => p(d,c,'none');
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const dot = (x,y,r,c,s) => e(x,y,r,r,c,s);
  const group = (t,b) => `<g transform="${t}">${b}</g>`;
  const pair = (b,w=120) => b+group(`translate(${w} 0) scale(-1 1)`,b);
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const star = (x,y,s,c) => group(`translate(${x} ${y}) scale(${s})`,
    flat('M0-10L3-4 10-3 5 2 6 9 0 6-6 9-5 2-10-3-3-4Z',c));

  function park(night) {
    const tint = (day,dark) => night?dark:day;
    const light = tint('#fff6da','#ffe579'), edge = tint('#537088','#34396b');
    const cloud = 'M0 0C-16 0-13-23 5-21C9-48 48-49 54-20C69-26 78-16 78-10Q99-10 92 0Z';
    const sky = night ? repeat(33,i=>{
      const x=9+i*89%361,y=14+i*i*31%321;
      return i%4?dot(x,y,1+i%3*.45,'#fff5d2'):flat(`M${x} ${y-6}q1 5 5 6q-4 1-5 6q-1-5-5-6q4-1 5-6`,'#fff1ab');
    }) : [[-20,166,1],[258,103,.82],[70,68,.58],[318,287,1.14],[-39,303,.9]].map(
      ([x,y,s])=>group(`translate(${x} ${y}) scale(${s})`,flat(cloud,'#f7ffff'))).join('');
    const tree = (x,y,s) => group(`translate(${x} ${y}) scale(${s})`,
      p('M-4 0L-3-28H4L5 0Z','#a77365',edge)+
      p('M0-14C-34-14-17-65 0-65S34-14 0-14Z',tint('#43b697','#396386'),edge)+
      flat('M-16-35Q-7-79 9-56Q15-23-16-35',tint('#8cda83','#5485a0')));
    const tent = (x,y,s,c) => group(`translate(${x} ${y}) scale(${s})`,
      p('M0-45V-82M0-82L20-76L0-70Z',light,edge)+
      p('M-33-38H33V0H-33Z',tint('#ffe4bd','#9874ac'),edge)+
      p('M-14 0Q-4-13 0-34Q3-13 14 0',tint('#916786','#ffcc61'),edge)+
      p('M-41-35Q-13-48 0-66Q13-48 41-35Z',c,edge)+
      flat('M-26-36Q-8-49 0-65Q-4-49-10-36M26-36Q8-49 0-65Q4-49 10-36',milk)+
      repeat(5,i=>p(`M${-40+i*16}-35h16v4a8 8 0 0 1-16 0Z`,i%2?milk:c,edge))+
      pair(e(-23,-15,5,7,light,edge),0)+repeat(5,i=>dot(-32+16*i,-32,2.6,light)));
    return svg(375,667,2.1,
      flat('M0 0H375V667H0Z',tint('#99e2fb','#484589'))+sky+
      flat('M0 392Q100 319 225 395Q316 339 375 357V470H0Z',tint('#a8df99','#545e95'))+
      flat('M0 375Q131 436 270 390T390 386V470H0Z',tint('#74cda0','#396386'))+
      tree(6,418,1.15)+tree(77,425,.83)+tree(300,422,.96)+tree(370,419,1.22)+
      tent(36,425,.88,tint('#fa8990','#d45889'))+tent(342,426,.79,tint('#ac94ed','#8260b9'))+
      flat('M0 416Q187 431 375 416V500H0Z',tint('#95d97b','#437695'))+
      flat('M0 442Q187 417 375 442V667H0Z',tint('#ffe5b3','#7166a2'))+
      flat('M0 442Q187 417 375 442V450Q187 425 0 450Z',tint('#fff3d5','#9783bd'))+
      e(188,448,71,6,tint('#e6b88b','#514c84'))+
      p('M130 439H245V446Q245 450 240 450H135Q130 450 130 446Z',tint('#e48c60','#b46089'))+
      p('M128 440L134 433H241L247 440Z',light)+
      repeat(7,i=>dot(142+i*15,445,2.5,light)));
  }

  const legs = svg(200,210,3.6,pair(
    p('M92 10L14 201H34L108 18Z','#478dc7')+
    p('M94 18L23 194','none','#94e5ff','stroke-width="4"')+
    p('M8 206L11 195Q12 192 16 192H32Q37 192 38 196L40 206Z','#ff8264')+
    dot(24,199,3,milk),200)+dot(100,14,12,'#ffe57a',ink));
  const wheel = svg(280,280,3,
    repeat(6,i=>group(`rotate(${60*i} 140 140)`,p('M135 140L137 18H143L145 140Z','#fff2c9')))+
    [70,122].map((r,i)=>[ink,i?'#ff7166':'#48cbbd'].map((c,j)=>
      `<circle cx="140" cy="140" r="${r}" fill="none" stroke="${c}" stroke-width="${(i?13:10)-j*5}"/>`).join('')).join('')+
    repeat(36,i=>group(`rotate(${10*i} 140 140)`,dot(140,18,5.3,i%2?'#ffea66':milk,ink)+dot(139,17,2,'white')))+
    repeat(6,i=>group(`rotate(${60*i} 140 140)`,dot(140,70,6,'#ffdb52',ink)))+
    dot(140,140,24,'#ffb334',ink)+dot(140,140,19,'#ffe658')+star(140,140,1.55,milk));
  const back = svg(80,90,3,p('M8 63V27Q8 12 40 12T72 27V63Z','#fff4cf')+
    flat('M10 24H70V35Q40 27 10 35Z','#ffdfa2'));
  const cabin = (c,shade) => svg(80,90,3,
    p('M36 14V5Q40-2 44 5V14Z',shade)+dot(40,4,2,milk)+
    pair(p('M5 62V23H10V62Z',c),80)+
    p('M4 24Q5 10 40 10T76 24Z',c)+
    p('M16 18Q23 15 32 15','none',milk)+
    p('M4 60H76L72 76Q70 87 57 87H23Q10 87 8 76Z',c)+
    flat('M10 77Q40 84 70 77Q68 85 57 85H23Q13 85 10 77',shade)+
    p('M4 60H76','none',ink,'stroke-width="4"')+
    star(40,72,.93,milk)+pair(dot(17,69,2.7,milk),80));

  // 毛色、服、差し色。顔と靴はポーズを替えても動かさない。
  const colors = {
    koala:['#afc7da','#f87369','#fff1b0'],
    zou:['#92c5f4','#ffbf32','#ef6857'],
    lion:['#ffcb55','#39bdae','#fff7ce'],
    kuma:['#c98953','#568ee4','#ffda48'],
    buta:['#ffb5bb','#a77dde','#fff1cf'],
    usagi:['#fffaf3','#f9658a','#fff4bb'],
    panda:['#fffdf5','#45c29d','#ffce46']
  };
  function animal(id,up) {
    const [fur,shirt,trim]=colors[id], paw=id==='panda'?ink:fur;
    const dark='#354363', peach='#ff8989';
    const ears = {
      koala:dot(26,37,23,fur,ink)+dot(26,37,15,milk),
      zou:e(24,54,21,29,fur,ink)+e(23,54,13,20,'#e1bce4'),
      lion:'',
      kuma:dot(29,29,16,fur,ink)+dot(29,29,9,'#ffcf91'),
      buta:p('M20 45Q13 28 20 18Q25 13 44 26Z',fur)+flat('M23 35L22 23L34 28Z',peach),
      usagi:p('M35 43C5-4 42-14 50 35Z',fur)+p('M39 32Q29 14 33 13','none','#ffb0b3','stroke-width="7"'),
      panda:dot(29,31,17,dark,ink)
    };
    const mane = id==='lion'?p(`M60 12Q78 0 87 19Q107 17 106 38Q124 50 109 65Q115 85 95 88Q87 106 70 96Q55 111 42 96Q24 101 20 84Q1 80 11 62Q-2 46 15 36Q14 16 35 20Q45 3 60 12Z`,'#eb7938')+
      pair(dot(32,34,11,fur,ink)+dot(32,34,6,'#ea9053')):'';
    const foot = p('M34 116L32 133C19 138 24 147 35 147H49Q56 147 55 140L56 119Z',paw)+
      p('M32 140Q34 137 39 137','none',milk,'stroke-width="3"');
    const arm = up?
      p('M37 92L21 70C22 55 4 55 3 69Q2 90 28 109L39 106Z',paw)+
      p('M42 87L28 79L15 98L32 111Z',shirt):
      p('M37 87Q16 92 15 111L33 117L44 98Z',shirt)+
      e(25,115,11,12,paw,ink);
    const badges = {
      koala:star(60,109,1.1,trim),
      zou:pair(flat('M34 104H48V114Q41 121 34 114Z',trim))+dot(60,101,3,milk),
      lion:pair(flat('M41 101L51 109L60 99H41Z',trim))+dot(60,115,3,trim),
      kuma:p('M32 107H88M32 117H88','none',trim,'stroke-width="6"'),
      buta:pair(dot(44,109,4,trim))+dot(60,118,4,trim),
      usagi:flat('M60 118C34 103 54 96 60 105C66 96 86 103 60 118Z',trim),
      panda:p('M45 106H75V113Q60 129 45 113Z',trim)
    };
    const body = pair(foot)+pair(arm)+
      p('M43 81Q60 75 77 81Q91 93 91 121Q90 129 60 129T29 121Q29 93 43 81Z',shirt)+
      flat('M31 119Q60 126 89 119Q92 127 60 127T31 119',ink+'22')+badges[id];
    const head = id==='usagi'?
      p('M22 62C22 18 98 18 98 62C104 103 16 103 22 62Z',fur):
      p('M18 57C18 7 102 7 102 57C110 104 10 104 18 57Z',fur);
    const patches = {
      panda:pair(p('M29 59C26 41 48 36 51 51C54 66 32 74 29 59Z',dark,'none')),
      kuma:e(60,68,21,16,'#ffe1ae'),
      lion:e(60,69,22,15,'#fff0bc')+flat('M46 24Q56 25 55 32L62 25L66 33L74 23Q60 19 46 24','#ee9134'),
      koala:e(60,73,19,12,'#edf7fb'),
      zou:p('M52 31Q60 29 68 31M55 38H65','none','#5e96cc','stroke-width="3"'),
      buta:'',usagi:''
    };
    const eyes = up?p('M34 55Q41 44 48 55','none',id==='panda'?milk:ink,'stroke-width="4.8"'):
      (id==='panda'?e(41,53,6.7,8,milk):'')+e(41,53,5,6.4,ink)+dot(39.6,51,1.9,'white');
    const nose = {
      koala:e(60,58,8,10,ink)+e(58,54,3,2,'#73869c'),
      zou:p('M53 51C53 66 54 77.5 68 77.5Q75 77.5 80 73C86 67 78 58 72 63C67 67 67 61 67 51',fur)+
        p('M57 57Q60 58 63 57M58 63Q60 64 63 63','none','#5687bd','stroke-width="2.6"'),
      buta:e(60,62,14,9,'#ff8393',ink)+pair(e(55,62,2.2,3.5,ink)),
      usagi:flat('M55 60Q60 56 65 60Q60 69 55 60',ink)
    };
    const mouth = id==='zou'?p('M41 68Q44 73 48 69'):
      group(`translate(0 ${id==='buta'?4:id==='koala'?2:0})`,up?
        p('M51 68Q60 70 69 68C67 81 53 81 51 68Z','#f96975',ink,'stroke-width="3"'):
        p('M52 69Q60 78 68 69','none',ink,'stroke-width="3.6"'));
    return svg(120,150,4.3,mane+pair(ears[id])+body+head+patches[id]+
      pair(e(31,65,7,4.4,peach)+eyes)+mouth+
      (nose[id]||flat('M53 60Q60 56 67 60Q68 64 60 66Q52 64 53 60',ink)));
  }
  const animals = {};
  for (const id of Object.keys(colors)) {
    animals['kanran/'+id]=animal(id,false);
    animals['kanran/'+id+'_a']=animal(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'kanran/bg':park(false), 'kanran/bg_goal':park(true),
    'kanran/ashi':legs, 'kanran/wa':wheel, 'kanran/g_oku':back,
    'kanran/g_aka':cabin('#ff6469','#dc4056'),
    'kanran/g_ki':cabin('#ffcc32','#f7942f'),
    'kanran/g_ao':cabin('#46baff','#327bdb'),
    ...animals
  });
})();


(() => {
  const ink = '#293953';
  const svg = (body,w=100,h=w,line=3.5) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,l=3.5) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`;
  const paint = (d,c) => p(d,c,'none');
  const line = (d,c,l) => p(d,'none',c,l);
  const oval = (x,y,rx,ry,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,s,b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const star = paint('M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10','#fff3a5');
  const shadow = (x,y,r) => `<g opacity=".23">${oval(x,y,r,Math.min(8,r*.14),'#203251')}</g>`;
  const pine = c => paint('M-4 0V-16Q-38-9-29-20L-15-40Q-34-34-23-48L-11-66Q-25-61-15-76L-4-98Q0-108 4-98L16-74Q23-62 11-66L24-46Q32-34 15-40L30-19Q37-9 4-16V0Z',c);
  const sky = night => {
    const y = night?242:301;
    const colors = night?['#394e91','#849cda']:['#fa9292','#ffe49b'];
    const rgb = c => c.slice(1).match(/../g).map(v=>parseInt(v,16));
    const [a,b] = colors.map(rgb);
    const wash = Array.from({length:64},(_,i)=>{
      const c = a.map((v,j)=>Math.round(v+(b[j]-v)*i/63));
      return paint(`M0 ${i*4}h375v5H0Z`,`rgb(${c})`);
    }).join('');
    const cloud = paint('M0 0Q-12-8 7-12C9-26 23-29 32-24C42-53 79-43 79-17Q103-18 104-4Q102 0 90 0Z','#fff0c4');
    const lights = night?
      oval(105,111,31,31,'#fff1ad')+paint('M113 81A31 31 0 0 1 134 122Q96 123 113 81','#5366a7')+
      [[80,43],[151,65],[215,34],[276,88],[313,143],[45,163],[199,131],[249,159],[167,20],[329,93],[23,109],[119,172]].map(([x,t],i)=>at(x,t,[.55,.85,1][i%3],star)).join('')+
      Array.from({length:32},(_,i)=>oval((i*97)%375,8+i*37%174,1.6,1.6,'#dae8ff')).join(''):
      oval(244,142,44,44,'#fff4ac')+at(41,127,.86,cloud)+at(272,163,.8,cloud)+at(154,86,.42,cloud);
    const trees = Array.from({length:20},(_,i)=>at(i*20,y+4,.49+(i*7%9)*.052,pine(night?'#344c7b':'#537e76'))).join('');
    const ground = paint(`M0 ${y}q180-18 375 0V667H0Z`,night?'#476e89':'#a9ce78')+
      paint(`M0 ${y+45}q190-47 375 9V667H0Z`,night?'#527f95':'#c1dc82')+
      paint('M0 492Q215 543 375 470V667H0Z',night?'#416580':'#aed476');
    const camp = shadow(92,255,48)+p('M46 250L81 189L122 194L145 250Z','#f19c53',ink,3)+
      p('M46 250L81 189L114 250Z','#ffcc68',ink,3)+p('M65 250L81 215L97 250Z','#fff4ad',ink,2.5)+
      oval(187,386,140,50,'#708887')+oval(187,389,91,35,'#a49b7f')+oval(187,395,59,24,'#d2ae76')+
      shadow(91,402,44)+shadow(187,327,44)+shadow(284,402,44)+shadow(187,422,40);
    return svg(paint("M0 0H375V667H0Z",colors[1])+wash+lights+at(0,y,1,paint('M0-81L47-124Q59-134 71-122L132-61L177-96Q191-108 201-97L253-52L324-116Q335-125 347-112L375-81V0H0Z',night?'#506298':'#bf8791')+
      paint('M0-54Q76-101 153-48Q247-102 375-59V7H0Z',night?'#435685':'#86888b'))+trees+ground+
      pair(at(6,y+26,1.53,pine(night?'#253f69':'#356a64')),375)+
      (night?camp:shadow(187,469,125))+
      [[25,390],[352,418],[80,510],[295,532],[18,611],[360,572],[155,486],[227,649],[31,484],[332,496]].map(([x,t],i)=>at(x,t,.7+i%3*.2,paint('M-12 0Q-22-17-5-6Q-4-26 1-6Q18-19 10 0Z',night?'#395e77':'#83b568'))).join(''),375,667);
  };

  const tent = shadow(145,280,135)+
    p('M7 265Q70 158 126 35Q145 2 164 35Q220 158 283 265Q286 280 268 281Q145 292 22 281Q4 280 7 265Z','#ed7040',ink,5)+
    p('M20 264Q75 159 130 39Q145 13 160 39Q215 159 270 264Q145 280 20 264Z','#ffac43',ink,4)+
    pair(p('M9 255Q63 176 119 47L94 128L81 255Z','#ff8741',ink,4)+line('M24 242L74 150','#ffca71',6),290)+
    p('M7 260Q145 278 283 260L281 277Q145 295 9 277Z','#368986',ink,4)+
    p('M117 46L132 21Q145 7 158 21L173 46Q145 36 117 46Z','#68cbc0',ink,4)+
    pair(line('M8 273L27 286M11 283L21 270',ink,5),290);

  const pack = shadow(145,281,126)+
    p('M109 38C107-9 183-9 181 38H166C165 14 125 14 124 38Z','#f7b95d',ink,4)+
    p('M16 189C6 83 49 23 145 23S284 83 274 189L264 245Q260 284 217 285H73Q30 284 26 245Z','#208789',ink,5)+
    p('M9 180C5 66 49 7 145 7S285 66 281 180Q278 204 254 207H36Q12 204 13 180Z','#48c8bc',ink,4)+
    line('M38 101Q54 55 95 45','#9be7d5',7)+
    p('M81 211H209L206 255Q205 271 187 271H103Q85 271 84 255Z','#69d8c5',ink,4)+
    p('M79 207H211V222Q211 234 198 234H92Q79 234 79 222Z','#ffbd57',ink,4)+
    p('M132 225H158V244Q145 257 132 244Z','#f18450')+oval(145,237,4,4,'#fff2ba');

  const bed = shadow(145,279,108)+
    p('M34 104C34-24 256-24 256 104L249 236Q245 285 188 286H102Q45 285 41 236Z','#9177d6',ink,5)+
    p('M49 106C49-7 241-7 241 106L234 232Q231 270 189 271H101Q59 270 56 232Z','#c1a1ed',ink,4)+
    pair(line('M54 88Q59 62 77 49','#f3dbff',6)+line('M38 139L50 143M40 187L52 191M43 233L56 235','#584887',4),290)+
    line('M85 277Q145 285 205 277','#e6ccff',4);

  const pull = p('M21 4H39Q47 4 46 13L42 29H18L14 13Q13 4 21 4Z','#e79629')+
    oval(30,15,8,5,ink)+
    p('M24 16Q30 11 36 16L38 27A26 26 0 1 1 22 27ZM30 38A14 14 0 1 0 30 66A14 14 0 1 0 30 38Z','#ffcf39')+
    line('M11 49Q12 38 23 34M29 20V25','#fff9bd',4);

  const fire = pair(p('M10 81L78 61Q89 59 92 76L18 97Z','#a96446')+oval(15,89,10,9,'#ffbf78',ink)+oval(15,89,4,4,'#bd6941'),100)+
    p('M49 78C17 79 10 50 23 29Q26 42 34 42C29 21 57 16 49 3Q73 15 66 40Q76 36 78 23C98 57 76 79 49 78Z','#ff7540')+
    paint('M50 75Q20 71 34 49L42 55Q40 42 55 29Q54 50 63 54L69 45Q80 71 50 75','#ffcf32')+
    paint('M50 74Q34 71 51 51Q67 72 50 74','#fff6af')+at(27,15,.65,star)+at(85,9,.47,star);

  const cream = '#fff4d7', cocoa = '#694544';
  const round = 'M60 16C91 16 108 36 108 60C108 87 85 94 60 94S12 87 12 60C12 36 29 16 60 16Z';
  const ear = (c,inset,x=29,y=24,r=17) => pair(oval(x,y,r,r,c,ink)+oval(x,y,r*.57,r*.57,inset));
  const animals = {
    kitsune: {
      fur:'#ff9c32', paw:'#905137',
      tail:p('M69 116Q84 79 114 80Q119 128 71 127Z','#ff9c32')+paint('M97 86L103 92L99 98L111 101Q114 92 112 82Z',cream),
      head:'M14 51Q7 27 13 6Q19 2 41 23Q60 16 79 23Q101 2 107 6Q113 27 106 51L115 66Q111 68 104 69L109 75Q60 115 11 75L16 69L5 66Z',
      detail:pair(paint('M19 39L18 16L34 29Z','#b65840')+paint('M10 65Q31 57 60 74V93Q35 92 14 75L20 68Z',cream))
    },
    tanuki: {
      fur:'#b87c53',paw:cocoa, ears:ear(cocoa,'#edab87',28,24,16),
      tail:p('M74 123Q76 82 104 83C131 87 105 136 74 123Z',cocoa)+paint('M87 94Q101 96 108 109L101 118Q96 105 81 104Z','#cb9162'),
      detail:oval(60,69,44,23,cream)+pair(paint('M56 56C57 33 24 38 17 59C12 81 46 82 56 56Z','#815651'))
    },
    risu: {
      fur:'#db804b',paw:'#b35b37',ears:ear('#db804b','#ffbb99',32,23,15),
      tail:p('M67 125C108 87 61 76 85 56C111 35 134 95 103 119Q91 131 67 125Z','#c55f38')+line('M83 119Q112 111 106 78','#ffbd69',7),
      detail:pair(paint('M18 62Q35 55 60 71V92Q21 92 18 62Z',cream)+paint('M37 24Q43 22 48 20L50 42Q40 37 37 24Z','#974534'))+paint('M55 18H65L60 40Z','#ffda90')
    },
    harinezumi: {
      fur:'#b57454',paw:'#f3b480',
      head:'M15 83L6 74L11 65L4 55L14 48L9 36L22 33L22 19L35 20L41 8L52 14L61 4L70 14L83 9L87 21L101 20L100 34L112 37L107 49L116 56L110 66L114 76L101 82Q60 111 15 83Z',
      detail:paint('M60 47C34 15 6 61 24 80Q60 107 96 80C114 61 86 15 60 47Z',cream)+pair(line('M25 43L20 39M39 30L36 25M53 31L52 24','#ffcf96',3))
    },
    kuma: {
      fur:'#ac6847',paw:'#804a38',ears:ear('#ac6847','#ffc293',27,23,19),
      detail:oval(60,72,23,18,cream)+pair(line('M33 43L39 41',cocoa,3))
    },
    fukurou: {
      fur:'#9472aa',paw:'#ffa839',
      head:'M15 38Q9 25 12 9L37 21Q60 13 83 21L108 9Q111 25 105 38C122 81 96 95 60 95S-2 81 15 38Z',
      detail:pair(oval(40,56,24,25,cream)+paint('M21 20L36 28L23 32Z','#eebbc5'))+oval(60,76,22,15,cream)
    }
  };
  const child = (id,up) => {
    const {fur,paw,ears='',tail='',head=round,detail} = animals[id];
    const owl = id==='fukurou';
    const arms = up?'M36 98Q24 93 20 80C15 67-1 75 4 89Q11 109 33 115Z':
      'M35 90Q16 96 19 114Q24 125 34 115L43 98Z';
    const eyes = up?line('M32 57Q39 45 46 57',ink,4.5):
      oval(39,55,5.6,7.2,ink)+oval(37.5,52.5,1.9,2.2,'#fff');
    const smile = up?p('M50 72Q60 75 70 72C69 89 51 89 50 72Z','#963f50',ink,2.6)+paint('M54 80Q60 76 66 80Q60 87 54 80','#ff9292'):
      line('M52 73Q60 81 68 73',ink,3);
    return svg(tail+
      pair(p(arms,fur)+oval(up?12:26,up?83:111,5,5,up?'#ffbf9f':paw))+
      oval(60,103,32,30,fur,ink)+oval(60,111,21,18,cream)+
      (owl?pair(line('M44 106q4 6 8 0M52 116q4 6 8 0','#d9a272',2.6)):'')+
      pair(oval(41,129,14,9,paw,ink)+line('M34 129l2-2','#ffdfb3',2.4))+
      ears+p(head,fur)+detail+
      pair(eyes+oval(29,68,8,4.5,'#ff9b91'))+smile+
      (owl?p('M52 62Q60 56 68 62L60 70Z','#ffac37',ink,2.4):
      paint('M53 64C53 59 67 59 67 64Q60 74 53 64Z',ink)),120,140);
  };
  const friends = {};
  for (const id of Object.keys(animals)) {
    friends['tent/'+id] = child(id,false);
    friends['tent/'+id+'_a'] = child(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'tent/bg':sky(false), 'tent/bg_goal':sky(true),
    'tent/tent':svg(tent,290), 'tent/ryukku':svg(pack,290),
    'tent/nebukuro':svg(bed,290), 'tent/tsumami':svg(pull,60,80),
    'tent/takibi':svg(fire), ...friends
  });
})();


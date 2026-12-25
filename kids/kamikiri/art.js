(() => {
  const ink = '#293953', cream = '#fff8dc', pink = '#ff6680', mint = '#51d9c5';
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const g = (t,b) => `<g transform="${t}">${b}</g>`;
  const at = (x,y,b,s=1) => g(`translate(${x} ${y}) scale(${s})`,b);
  const pair = (b,w=230) => b + g(`translate(${w} 0) scale(-1 1)`,b);
  const p = (d,c='none',s=ink,l=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`;
  const o = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const glint = (x,y,r,c='white') => at(x,y,p('M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12',c,'none'),r);
  const bottle = (x,y,c,s=1) => at(x,y,
    box(-5,-43,10,14,2,'#fffdf1','#877078')+box(-12,-33,24,33,7,c,'#877078')+
    box(-9,-27,4,12,2,'white')+o(1,-13,6,6,cream),s);
  const shelf = box(-8,226,76,10,5,'#ffc27f','#bd8062')+
    bottle(18,225,'#ff9ca6',1.2)+bottle(48,225,'#92e4cd',.85)+
    box(308,226,78,10,5,'#ffc27f','#bd8062')+
    at(337,213,g('rotate(16)',box(-4,-30,8,43,4,'#ffb36b','#996c66')+
    o(0,-34,12,20,'#ff9998','#996c66')+[-42,-34,-26].map(y=>pair(o(4,y,2,2,'#fff4db'),0)).join('')))+
    box(319,201,32,24,5,'#94e3dc','#678e99')+bottle(368,225,'#ffe375');
  const floor = [390,422,466,523,598,684].slice(1).map((b,i)=>{
    const a=[390,422,466,523,598][i];
    const x=(n,y)=>187+n*(45+(y-390)*.2);
    return Array.from({length:6},(_,j)=>{
      const n=j*2-6+i%2;
      return p(`M${x(n,a)} ${a} H${x(n+1,a)} L${x(n+1,b)} ${b} H${x(n,b)}Z`,'#ffdfbd','none');
    }).join('');
  }).join('');
  const salon = box(0,0,375,667,0,'#fff4dc')+box(0,0,375,390,0,'#c6f3eb')+
    Array.from({length:10},(_,i)=>box(i*40,0,16,390,0,'#d7faf1')).join('')+
    box(0,275,375,110,0,'#96ded9')+box(0,269,375,10,0,'#fffdea')+
    box(0,376,375,14,0,'#fff8df')+floor+shelf+
    o(187,219,126,126,'#80c9c6')+o(187,215,125,125,'#ffce72','#ae7363')+
    o(187,215,114,114,'#e9faff','#d99757')+o(187,215,109,109,'#bdeafa')+
    p('M87 172L144 115Q168 104 196 107L79 224Q76 197 87 172M82 242L216 110L228 115L86 257Z','white','none')+
    glint(252,169,1.25)+glint(234,184,.55)+glint(115,245,.8)+
    Array.from({length:9},(_,i)=>g(`rotate(${(i-4)*20} 187 215)`,o(187,96,3.5,3.5,'#fff9ce'))).join('');
  const party = [
    [89,36],[153,65],[200,24],[249,54],[293,29],
    [30,105],[72,136],[121,97],[186,119],[228,88],[276,131],[343,94],
    [101,172],[155,147],[207,192],[305,161],[52,184],[252,154],
    [138,220],[79,237],[189,236],[292,205],[234,222],[338,253],
    [28,273],[111,282],[271,267],[64,314],[311,307],[130,324]
  ].map(([x,y],i)=>{
    const c=[pink,'#ffa932','#28bdad','#a18bee','#ff88bb'][i%5];
    return at(x,y,g(`rotate(${i*47})`,i%3?box(-3,-7,6,14,2,c):glint(0,0,.9,c)));
  }).join('');
  const chair = o(115,312,102,14,'#e5b99a')+
    box(96,251,38,57,6,'#8cb4ca',ink)+box(103,261,9,42,4,'#e9fbff')+
    p('M47 313Q49 294 93 294H137Q181 294 183 313Q183 324 115 324T47 313Z','#9cbcd2')+
    p('M64 307Q77 302 100 302','none','white',5)+
    box(26,123,178,140,34,'#de5265',ink)+box(30,228,170,44,19,'#ff7a80',ink)+
    pair(box(9,191,42,62,17,'#ee6274',ink)+box(7,185,47,31,14,'#ff9194',ink)+p('M16 197q2 -5 10 -5','none','#ffe3cf'))+
    p('M69 160Q38 169 28 228Q24 244 49 244Q64 257 83 250Q115 263 147 250Q166 257 181 244Q206 244 202 228Q192 169 161 160Z','white')+
    pair(p('M49 241Q57 222 65 216Q59 233 61 247Z M83 248L91 225L95 251Z','#d3eaf3','none'))+
    p('M76 182Q115 211 154 182','none',mint,10)+glint(115,220,1,'#ffbf3c');
  // 毛、毛の陰、顔、耳の内側
  const colors = [
    ['#fffefa','#d2e3f2','#ffdfb8','#ffac93'],
    ['#ff9438','#e9672f','#ffce61','#ff9271'],
    ['#dd9185','#bb6769','#f8bca4','#ae5e61'],
    ['#ffedb9','#edbf81','#fff9e3','#ffab96']
  ];
  const trim = (i,happy) => {
    const [fur,shade] = colors[i];
    const fringe = happy ? [
      'Q193 102 166 88Q147 106 125 90Q102 107 82 89Q55 104 40 87',
      'Q184 103 157 79Q149 98 114 105L120 88Q90 102 71 80Q56 98 40 87',
      'Q191 106 163 86Q133 108 114 82Q94 110 67 87Q48 101 40 87',
      'Q178 107 143 81Q128 101 96 97L104 84Q67 106 40 87'
    ][i] : 'Q210 92 225 75Q224 94 207 101Q216 109 225 107Q207 129 182 104L178 87'+
      'Q160 99 144 85Q127 99 115 86Q103 99 86 85Q70 99 52 87L48 104'+
      'Q23 129 5 107Q14 109 23 101Q6 94 5 75Q20 92 40 87';
    const top = [
      'M40 87C10 79 20 41 48 42Q49 15 81 22C88 1 122 0 134 19Q167 7 177 39C209 33 223 75 190 87',
      'M40 87Q18 66 40 43L54 47Q48 22 86 19L79 8Q111 4 129 21Q158 5 179 34L175 42Q213 42 190 87',
      'M40 87C9 72 30 32 58 39C57 17 85 7 100 19C122 -7 158 12 159 32C191 19 216 60 190 87',
      'M40 87Q32 53 68 42Q63 19 105 18L99 7Q144 4 155 34Q199 42 190 87'
    ][i];
    return p(top+fringe+'Z',fur)+
      p('M62 59C67 39 93 42 87 57Q83 66 76 59M133 58Q148 40 163 58','none',shade,5)+
      p('M96 32Q104 24 114 28','none',i===0?'#e1eff8':'#fff3d9',6);
  };
  const accessory = i => [
    at(169,50,g('rotate(22)',p('M0 0Q-39 -34 -29 12Q-25 28 0 9Q31 29 31 9Q36 -31 0 0Z',pink)+o(0,4,10,11,'#ffcc47',ink))),
    at(102,37,g('rotate(-10)',p('M-31 0L-37 -28L-14 -17L0 -34L14 -17L37 -28L31 0Q0 8 -31 0Z','#ffe352')+o(0,-10,6,6,pink))),
    at(162,50,Array.from({length:5},(_,j)=>g(`rotate(${72*j})`,o(0,-15,11,13,'#fffdf3',ink))).join('')+o(0,0,11,11,'#ffcb36',ink)),
    at(84,38,g('rotate(-12)',box(-30,-29,60,38,12,mint,ink)+box(-28,-13,56,11,1,'#ff756b')+box(-41,-3,82,13,7,mint,ink)))
  ][i];
  const head = (i,happy) => {
    const [fur,shade,skin,ear] = colors[i];
    const ears = [
      p('M59 90Q10 75 5 113Q14 145 56 114Z',skin)+p('M17 113Q29 100 44 104','none',ear,8),
      o(51,77,27,28,skin,ink)+o(51,77,16,16,ear),
      p('M62 63Q18 51 17 103C-9 133 15 174 45 163Q73 157 62 63Z',fur)+p('M23 124Q16 144 34 147','none',shade,6),
      p('M47 78Q18 39 38 9Q68 12 77 62Z',fur)+p('M48 29L57 56','none',ear,10)
    ][i];
    const mane = i===1 ? p('M48 60C13 49 4 86 15 106Q-7 133 23 153Q21 183 57 181Q74 209 104 193Q127 213 150 191Q182 198 191 174Q224 168 213 139Q237 111 210 90Q218 53 179 53Z',fur) : '';
    const eyes = happy ? p('M66 129Q78 107 91 129','none',ink,7) :
      p('M67 111Q78 110 86 102','none',ink,5)+
      o(79,130,11,11,ink)+o(76,126,3.5,3.5,'white');
    return mane+pair(ears)+o(115,119,79,67,skin,ink)+
      pair(o(62,150,13,8,'#ff907e')+eyes)+
      o(115,157,34,23,i===3?'#ffe2b7':'#fff4d7')+
      (happy?p('M96 155Q115 161 134 155C132 184 98 184 96 155Z',ink)+p('M103 168Q115 160 127 168Q115 181 103 168','#ff808a','none'):
      p('M96 160Q104 169 115 158Q125 169 134 160M115 151V158'))+
      p('M104 146C104 139 126 139 126 146Q115 162 104 146Z',ink)+
      trim(i,happy)+(happy?accessory(i):'');
  };
  const standing = i => {
    const [fur,shade,skin] = colors[i];
    return o(75,170,55,6,'#dfb597')+
      pair(box(45,144,23,30,10,skin,ink)+p('M57 130C25 133 22 101 36 102Q44 102 59 115Z',skin),150)+
      o(75,130,32,31,fur,ink)+o(75,137,17,17,cream)+
      p('M53 119Q75 132 97 119','none',i===2?mint:pink,8)+o(75,129,6,6,'#ffda46',ink)+
      at(3.7,0,head(i,true),.62);
  };
  const lock = ([fur,shade]) =>
    p('M30 2C60 2 62 45 52 81C67 101 52 128 31 128C8 128 0 109 3 83C7 52 -9 2 30 2Z',fur)+
    p('M42 16C61 42 37 67 39 84C49 101 30 111 22 96Q21 114 45 109C29 132 5 111 11 83C17 58 42 53 42 16Z',shade,'none')+
    p('M52 81C35 67 14 84 23 98Q31 109 40 97','none',ink,3)+
    p('M22 15Q12 22 15 44','none',fur==='#fffefa'?'#e1edf7':'#fff5dd',5);
  const scissors = open => {
    const arm = (color,steel) => g(`rotate(${open?19:0} 51 51)`,
      p('M58 64L45 54Q28 38 9 14Q5 5 14 9L57 45L69 56Z',steel)+
      p('M14 13L43 40','none','white',3)+
      p('M55 62L64 53L72 74L59 78Z',color)+
      o(64,84,15,13,color,ink)+o(64,84,6,5,'#fff7db',ink));
    return g('translate(2 2) scale(.94)',g('matrix(0 1 1 0 0 0)',arm(mint,'#91bdd4'))+
      arm(pink,'#d6effa')+o(51,51,7,7,'#ffda54',ink));
  };
  const friend = rabbit => {
    const fur=rabbit?'#fffdf6':'#e7a469', shirt=rabbit?'#ff8499':'#60d7cb';
    return o(60,135,44,5,'#dfb597')+
      pair(box(34,114,21,23,10,fur,ink)+(rabbit?
        p('M28 49C6 -2 41 -13 49 40Z',fur)+p('M33 17L38 36','none','#ffafaf',7):
        o(26,39,18,18,fur,ink)+o(26,39,10,10,'#ffcc96')),120)+
      box(28,78,64,46,19,shirt,ink)+o(60,65,49,39,fur,ink)+
      pair(p('M28 67Q35 54 43 67','none',ink,5)+o(30,78,8,5,'#ff9684')+
        g('rotate(-28 45 108)',o(45,108,12,16,fur,ink))+
        p('M17 102L8 98M19 112L8 115','none','#eb8f36'),120)+
      o(60,73,6,4,ink)+p('M51 80Q60 84 69 80Q60 99 51 80Z',pink);
  };
  const art = {
    'kamikiri/bg':svg(375,667,salon,2.5),
    'kamikiri/bg_goal':svg(375,667,salon+party,2.5),
    'kamikiri/hasami':svg(100,100,scissors(true)),
    'kamikiri/hasami_t':svg(100,100,scissors(false)),
    'kamikiri/tomo_1':svg(120,140,friend(true)),
    'kamikiri/tomo_2':svg(120,140,friend(false))
  };
  ['hitsuji','raion','poodle','alpaca'].forEach((name,i)=>{
    const key='kamikiri/'+name;
    art[key]=svg(230,330,chair+head(i,false));
    art[key+'_a']=svg(150,180,standing(i));
    art[key+'_ke']=svg(60,130,lock(colors[i]));
  });
  window.ART = Object.assign(window.ART || {}, art);
})();

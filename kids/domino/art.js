(() => {
  const ink = '#293953', cream = '#fff9e5';
  const svg = (w,h,line,body) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const path = (c,d,s='none') => `<path fill="${c}" stroke="${s}" d="${d}"/>`;
  const edge = (c,d) => path(c,d,ink);
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const rect = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const group = (t,b) => `<g transform="${t}">${b}</g>`;
  const both = (b,w=120) => b+group(`translate(${w} 0) scale(-1 1)`,b);
  const spark = (x,y,k,c) => group(`translate(${x} ${y}) scale(${k})`,path(c,'M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9'));
  const colors = ['#ff637d','#ffbb33','#36c7b2','#629df6','#b087ec'];
  const balloon = (x,y,tilt,c) => group(`translate(${x} ${y}) rotate(${tilt})`,
    path('none','M0 25C-14 44 15 58 0 81','#907784')+
    path(c,'M0 21L-5 29H5Z','#635775')+oval(0,0,19,23,c,'#635775')+
    path('none','M-12-6Q-11-13-5-15','#fff9e6'));
  const party = path('none','M-4 54Q187 169 379 54','#a6735f')+
    Array.from({length:13},(_,i)=>{
      const t=(i+.5)/13;
      return group(`translate(${-4+383*t} ${54+230*t*(1-t)}) rotate(${Math.atan(.6*(1-2*t))*180/Math.PI})`,
        path(colors[i%5],'M-12 0H12L0 24Z','#fffdf3'));
    }).join('')+
    balloon(37,199,-9,colors[2])+balloon(85,175,13,colors[1])+balloon(53,148,-14,colors[0])+
    balloon(332,204,13,colors[0])+balloon(287,173,-10,colors[4])+balloon(326,143,10,colors[3]);
  const room = win => svg(375,667,2.6,
    rect(0,0,375,217,0,'#fff0cc')+
    Array.from({length:14},(_,i)=>rect(28*i,0,10,201,0,'#ffe9c2')).join('')+
    rect(0,215,375,452,0,'#ffdaab')+
    path('none','M0 247H375M0 298H375M0 365H375M0 454H375M0 565H375M72 215L-30 422M303 215L405 422M188 215V277','#efbd94')+
    rect(-4,201,383,14,2,'#fffaf0','#d6a17e')+
    rect(108,22,159,110,12,'#fffcf0','#ca936d')+
    rect(116,30,143,92,6,'#95def7')+
    oval(155,59,17,17,'#ffda57')+
    path('#fffef6','M128 82Q125 70 139 70C142 54 164 57 165 71Q178 70 177 82ZM199 66Q197 55 208 54C209 38 233 40 234 54Q247 53 247 66Z')+
    path('#8dd4a1','M116 103Q150 80 187 109Q222 78 259 96V122H116Z')+
    path('#b9e294','M116 111Q156 99 203 113Q239 102 259 107V122H116Z')+
    rect(184,27,7,97,1,'#fffdf0')+rect(114,85,146,5,1,'#fffdf0')+
    both(path('#70cfca','M98 23H139Q140 62 110 80Q122 99 119 124Q100 131 84 122Q95 91 95 78Q84 51 98 23Z','#488f9c')+
      path('none','M111 33Q111 58 103 69M104 91L101 112','#b2eee0')+
      rect(91,75,23,9,4,'#ffc75d','#bc805c'),375)+
    rect(84,16,207,8,4,'#e8a572','#b37a59')+
    rect(99,124,177,9,4,'#ffdc99','#c9916a')+
    path('#8fc8c4','M-40 667L9 318Q17 265 72 265H303Q358 265 366 318L415 667Z')+
    path('#b9e6db','M-38 667L13 318Q20 270 72 270H303Q355 270 362 318L413 667Z')+
    '<path fill="none" stroke="#eef7de" stroke-width="3" stroke-dasharray="7 9" d="M-24 667L25 320Q31 282 72 282H303Q344 282 350 320L399 667"/>'+
    (win?party:''));
  const stand = oval(57,95,22,4.8,'#52848955')+
    oval(59,93,18,5.7,'#4695c7',ink)+oval(59,91,17,4,'#8ddffc',ink)+
    edge('#74c9ec','M60 90V14Q60 9 55 9H32V15H27V6Q27 3 30 3H56Q66 3 66 14V90Q63 93 60 90Z')+
    oval(30,15,4,4,'#ff9964',ink);
  const shell = edge('#ffca30','M30 16A24 24 0 0 0 30 64Z')+
    path('#ff9825','M28.7 62Q12 60 8 44Q17 53 28.7 51Z')+
    path('#fff193','M11 36Q14 22 28.7 18V25Q17 27 11 36Z');
  const opened = group('translate(30 16) rotate(24) scale(.81) translate(-30 -16)',shell)+
    group('translate(30 16) rotate(-24) scale(-.81 .81) translate(-30 -16)',shell);
  const confetti = [[5,60,30],[11,77,-30],[51,58,-16],[73,39,23],[47,87,28],[72,68,-33],[8,89,44],[44,66,18],[16,55,20],[54,75,-26]]
    .map(([x,y,a],i)=>group(`translate(${x} ${y}) rotate(${a})`,rect(-1.8,-3.5,3.6,7,.7,colors[i%5]))).join('');
  const dama = open => svg(80,100,2.5,stand+(open?
    opened+edge('#ff5875','M28 23Q14 53 20 83L25 77L30 82Q23 48 32 23Z')+
    edge('#36c8bc','M30 23Q44 43 42 77L37 73L33 79Q36 49 28 25Z')+
    path('#ffe052','M29 23Q24 56 28 89L32 84L36 88Q31 50 33 23Z')+
    confetti+spark(30,39,1.1,'#fff')+spark(72,20,.68,'#ffc131'):
    edge('none','M30 62Q31 78 15 89')+
    edge('#ff5268','M15 88Q3 78 4 91Q5 96 15 92Q24 100 27 92Q30 84 15 88Z')+
    oval(15,90,3,3,'#ffcb40',ink)+
    shell+group('translate(60 0) scale(-1 1)',shell)+
    edge('#ff6475','M7 37Q30 44 53 37L53 44Q30 51 7 44Z')+
    spark(20,30,1,'#fff')+spark(40,50,.6,cream)));
  const hat = c => edge(c,'M39 41L60 8L81 41Q60 48 39 41Z')+
    path('#fff2a0','M51 26L57 17L67 23L75 36Z')+
    oval(60,8,5.8,5.8,'#ffdc4c',ink)+
    rect(38,38,44,8,4,cream,ink);
  const animals = {
    kuma:['#d99053','#f15561',both(oval(28,47,16,16,'#d99053',ink)+oval(28,47,9,9,'#995535')),''],
    usagi:['#fffaf4','#32c1af',both(edge('#fffaf4','M28 56C13 26 18 6 29 6Q45 5 45 50Z')+
      oval(32,32,6,18,'#ffb6b9')),''],
    inu:['#ffdf9b','#549cf5','',both(edge('#b56c44','M31 44C21 37 5 56 5 77C5 93 23 94 27 80Q38 50 31 44Z'))],
    penguin:['#466988','#ff736e','',path(cream,'M21 78C21 51 48 46 60 62C72 46 99 51 99 78Q99 101 60 101Q21 101 21 78Z')],
    hitsuji:['#fffaf1','#aa81ed',both(edge('#bc805e','M29 57C-4 41 1 79 27 73Z'))      
      ,oval(60,74,34,26,'#ffe0af')+path('#fffaf1','M30 60Q31 41 60 43Q89 41 90 60Q82 70 72 61Q60 73 49 61Q39 70 30 60Z')]
  };
  const head = 'M16 73C16 48 34 36 60 36S104 48 104 73Q104 104 60 104Q16 104 16 73Z';
  const wool = 'M19 65Q12 50 29 46Q31 31 47 36Q59 24 72 36Q89 30 92 47Q109 49 101 65Q115 77 101 86Q101 102 84 99Q75 112 60 103Q44 112 36 99Q19 102 19 86Q5 77 19 65Z';
  const animal = (id,up) => {
    const [fur,shirt,ears,mark] = animals[id], bird=id==='penguin', sheep=id==='hitsuji';
    const paw = sheep?'#bc805e':fur;
    const feet = bird?'#ffad34':paw;
    const arms = up ? both(edge(paw,'M37 104Q25 99 21 88C17 76 2 80 3 92Q4 111 33 121Z')) : '';
    const fists = both(edge(paw,'M34 107C24 101 19 124 33 126Q40 128 49 118C57 110 47 98 38 104L34 107Z')+
      path('none','M38 104Q33 104 32 109',ink));
    const eyes = both(oval(33,84,8,4.6,'#ff928d')+(up?
      edge('none','M35 77Q41 65 47 77'):
      oval(41,76,5.3,7,ink)+oval(39.5,73.5,1.8,2,'white')));
    const mouth = bird ? edge('#ffb535',up?'M48 83Q60 71 72 83Q60 104 48 83Z':'M49 84Q60 73 71 84Q60 94 49 84Z') :
      oval(60,86,16,12,cream)+
      (up?edge('#ff7580','M50 84Q60 88 70 84Q69 97 60 97Q51 97 50 84Z'):
        edge('none','M51 88Q55 93 60 87Q65 93 69 88M60 87V82'))+
      oval(60,81,id==='usagi'?4:6,3.8,id==='usagi'?'#e97583':ink);
    return svg(120,150,4,
      oval(60,143,44,7,'#77545a30')+arms+
      both(oval(41,138,15,9.8,feet,ink))+
      edge(bird?fur:shirt,'M37 91Q22 105 28 128Q30 139 60 139Q90 139 92 128Q98 105 83 91Z')+
      (bird?oval(60,119,21,17,cream):path('#ffedac','M55 114L60 106L65 114L74 115L67 122L69 131L60 127L51 131L53 122L46 115Z'))+
      ears+edge(fur,sheep?wool:head)+mark+
      (id==='inu'?oval(41,71,14,17,'#d58a55'):'')+eyes+mouth+
      (up?hat(shirt):fists));
  };
  const art = {'domino/bg':room(false),'domino/bg_goal':room(true),
    'domino/dama':dama(false),'domino/dama_a':dama(true)};
  for (const id of Object.keys(animals)) {
    art['domino/'+id] = animal(id,false);
    art['domino/'+id+'_a'] = animal(id,true);
  }
  window.ART = Object.assign(window.ART || {}, art);
})();

(() => {
  const ink = '#293953', white = '#fffdf6'
  const svg = (w,h,body,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,w=3.5) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const r = (x,y,a,b,k,c,s='none',w=3) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${k}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const at = (x,y,body,k=1,t=0) => `<g transform="translate(${x} ${y}) rotate(${t}) scale(${k})">${body}</g>`
  const pair = (body,w=160) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const star = (c,s='none') => p('M0-12L3.8-4.4 12-3 6 3 7.5 11 0 7-7.5 11-6 3-12-3-3.8-4.4Z',c,s,1.7)
  const flower = c => repeat(5,i=>at(0,0,e(0,-6,4.6,6,c),1,i*72))+e(0,0,4,4,'#ffbb37')
  const car = p('M-12 5V0Q-12-3-7-3L-4-8H4L8-3Q13-3 13 1V5Z','#ff735a',ink,1.8)+r(-4,-6,8,4,1,'#fff')+pair(e(-7,6,3,3,ink),0)
  const patterns = {
    hoshi:['#ffcb46','#ffe993',star('#fff9dc','#d88026')],
    heart:['#ff849d','#ffc6d6',p('M0 11C-24-4-8-16 0-7C8-16 24-4 0 11Z','#fff7ef','#dd4768',1.6)],
    hana:['#ac93f3','#e2d4ff',flower('#fffef4')],
    mizu:['#51c5f2','#bdefff',e(-5,-5,5,5,white)+e(6,5,5,5,white)+e(-7,7,3,3,'#ffea7a')+e(7,-7,3,3,'#ffea7a')],
    kuruma:['#64dfbc','#c3f7df',car]
  }
  const band = ([base,light,motif]) => r(2,2,96,36,16,base,ink,3.6)+
    p('M11 9Q14 6 21 6H79Q85 6 88 9','none',light,2.8)+
    r(34,5,32,30,6,light,ink,2)+repeat(3,i=>repeat(3,j=>e(41+i*9,11+j*9,1.65,1.65,base)))+
    at(18,20,motif,.93)+at(82,20,motif,.93)
  const art = {}
  for (const [name,v] of Object.entries(patterns)) art['isha/b_'+name]=svg(100,40,band(v))
  art['isha/kizu']=svg(60,60,e(30,30,18,14,'#ffacb9')+e(30,30,14,11,'#ff738b')+
    e(26,26,4,2.4,'#ffd8d6')+at(12,26,star('#ffdf44','#e89627'),.6,-14)+at(47,34,star('#ffdf44','#e89627'),.65,15))
  art['isha/sheet']=svg(320,128,r(2,5,316,122,21,'#aecfd8')+r(2,1.5,316,121,21,'#fffefa','#90b6c6',2.5)+
    repeat(3,i=>r(7+i*106,42,94,44,19,'#eff7fa','#d2e5ec',2))+
    pair(repeat(6,i=>e(25+i*14,17,2.5,2.5,'#daeced')),320))
  art['isha/dai']=svg(375,199,r(-5,2,385,200,0,'#7ad6d2','#447e90',4)+r(-5,6,385,7,0,'#c4f7e7')+
    r(-5,174,385,30,0,'#49b8ba','#41899a',3)+r(-5,166,385,6,0,'#a7ebe0')+r(33,37,311,126,21,'#58baba'))
  art['isha/isu']=svg(160,90,e(80,81,75,9,'#cf9973')+
    pair(p('M26 31L18 78Q18 85 33 82L48 36Z','#efa458'))+
    r(5,18,150,34,17,'#ff9952',ink,4)+e(80,21,75,19,'#ffda67',ink)+e(80,23,57,14,'#f0a345'))
  // The same head and facial landmarks are used for all three seated expressions.
  const pets = {
    usagi:['#fffaf2','#ffb9bd','#ff8095','#fff0c7'],
    kuma:['#d99862','#ffca91','#4dc6c7','#fff1bd'],
    neko:['#ffbf62','#ff9396','#669fef','#ffdf71'],
    panda:['#fffdf5','#38435b','#ffb447','#fff7df'],
    buta:['#ffb7b6','#ed808d','#a696ec','#ffef9e']
  }
  function head(id,mood) {
    const [fur,inner]=pets[id], panda=id==='panda', cat=id==='neko', pig=id==='buta'
    const ear = {
      usagi:p('M39 37C29 19 23-30 39-32C55-34 62 3 62 31Z',fur)+p('M44 28C38 15 31-22 40-23C48-24 54 7 54 25Z',inner,'none'),
      kuma:e(34,31,23,22,fur,ink)+e(34,31,13,12,inner),
      panda:e(34,29,22,21,inner,ink)+e(29,21,8,4,'#55617a'),
      neko:p('M19 59Q13 29 22 10Q28 4 61 30Z',fur)+p('M26 43L27 19L48 32Z',inner,'none'),
      buta:p('M59 31Q35 3 14 23Q4 33 13 54Q21 62 41 41Z',fur)+p('M18 47Q12 20 38 28Z',inner,'none')
    }[id]
    const face='M80 19C117 19 143 38 146 66C151 99 119 108 80 108C41 108 9 99 14 66C17 38 43 19 80 19Z'
    const happy=mood==='a', sad=mood===''
    const eyeColor=panda?'#fff':ink
    const eye=happy?p('M42 68Q50 54 58 68','none',eyeColor,4.5):
      e(50,65,7,9,ink)+e(48,61,2.8,3,'#fff')+e(53,68,1.3,1.3,'#fff')+
      (sad?p('M43 69Q50 73 57 69Q55 77 50 77Q42 77 43 69Z','#8ce6ff','#4e99c9',1.3)+e(46,72,2,1.4,'#fff'):'')
    return pair(ear)+p(face,fur)+
      (cat?pair(p('M16 63L34 68L16 72M18 79L34 78L22 86Z','#e49342','none')+p('M29 76L6 72M29 82L9 87','none',ink,2.5))+p('M68 21L72 32L76 21L81 35L86 21L90 31L94 22Z','#e49342','none'):'')+
      (panda?pair(at(50,65,e(0,0,18,20,inner),1,28)):'')+
      (id==='kuma'||cat?e(80,82,24,19,'#fff1cf'):'')+
      pair(e(36,83,11,6,pig?'#f68191':'#ff9e99')+eye+
        (happy?'':p(sad?'M41 50Q49 51 55 45':'M43 47Q48 43 54 46','none',ink,2.8)))+
      (pig?e(80,73,15,10,'#ff8d9c',ink)+pair(e(74,73,2.6,4,ink)):
        p('M74 71Q74 67 80 68Q86 67 86 71Q80 81 74 71Z',id==='usagi'?'#b06668':ink,'none'))+
      at(80,pig?89:83,happy?p('M-12-3Q0 0 12-3Q11 12 0 12Q-11 12-12-3Z','#873e52',ink,3)+p('M-7 6Q0 1 7 6Q0 14-7 6Z','#ff96a2','none'):
        sad?p('M-8 5Q0-3 8 5','none',ink,3.3):e(0,3,4,5,'#ee8792',ink))
  }
  for(const [id,[fur,inner,shirt,trim]] of Object.entries(pets)){
    const paw=id==='panda'?inner:fur
    const jumper=p('M49 95Q80 85 111 95L119 146Q80 159 41 146Z',shirt)+
      pair(p('M51 101Q61 131 80 108L80 101Z',trim,ink,2.6))+
      at(80,133,id==='usagi'?flower(trim):star(trim),.88)
    const sitting=r(40,132,80,39,16,'#57769a',ink,3.5)+jumper+
      pair(p('M48 101C33 100 16 117 19 132Q22 147 36 142Q46 139 54 118',paw)+
        p('M21 117Q36 95 49 101L54 116L46 131Q30 121 21 117Z',shirt)+
        p('M27 114L46 124','none',trim,4)+
        p('M42 152Q54 138 72 150Q80 161 76 177L42 179Z','#789ac1')+
        at(54,172,e(0,0,21,16,paw,ink)+e(-1,2,12,9,id==='panda'?'#626f89':id==='kuma'?'#f2bf84':'#ffcdbe'),1,-18))
    const petSvg=(...args)=>id==='usagi'?svg(...args).replace('<svg ','<svg style="overflow:visible" '):svg(...args)
    for(const mood of ['','b','a']) art['isha/'+id+(mood?'_'+mood:'')]=petSvg(160,190,sitting+head(id,mood))
    const standing=pair(p('M43 141L48 184H74L79 154',paw)+e(59,184,20,10,paw,ink)+
      p('M47 107Q27 106 18 84C12 71-3 79 0 94Q6 124 43 137Z',paw)+
      p('M46 106L32 101L21 128L46 139Z',shirt))+
      p('M41 140H119L116 166H85L80 157L75 166H44Z','#6289b1')+jumper+head(id,'a')
    art['isha/'+id+'_t']=petSvg(120,150,e(60,145,47,5,'#8fc874')+at(60,10,at(-80,0,standing),.70),4.2)
  }
  const badge=at(0,0,e(0,0,44,44,'#fffef4','#70bcb5')+at(0,0,at(-50,-20,band(patterns.heart)),.73,-25))
  const leaves=p('M0 0Q-3-36 10-64M0-11L-22-43M1-18L24-34','none','#539b79',3)+
    at(-15,-39,e(0,0,11,23,'#7bcc91'),1,-45)+at(9,-57,e(0,0,12,22,'#50af8c'),1,19)+at(19,-26,e(0,0,10,20,'#88d398'),1,54)
  const mint='#88d8c8', wood='#dfaa72'
  const room=r(0,0,375,353,0,'#fff4d9')+r(0,0,375,21,0,'#ffe1b5')+
    r(0,305,375,45,0,'#b5e9d9')+repeat(16,i=>r(i*25,305,2,45,0,'#9edccb'))+
    r(-5,300,385,9,3,mint)+r(0,340,375,10,0,'#69bcb6')+
    r(0,350,375,320,0,'#ffdaa5')+p('M0 395H375M0 454H375M96 350L84 395M284 350L296 395M32 395L12 454M343 395L363 454','none','#f2bf8a',2)+
    r(-28,89,114,161,9,'#a6e7fa','#eac18b',7)+
    e(42,143,27,12,white)+e(38,134,15,14,white)+e(19,139,12,10,white)+
    e(29,241,54,33,'#9cdb90')+e(69,237,16,29,'#71c699')+
    r(35,93,6,154,0,white)+r(-10,163,94,7,0,white)+r(-15,245,111,12,5,'#ffce8a','#ce9763',2)+
    p('M-5 79H59Q53 155 19 189L32 243Q10 256-5 245Z','#66cec9','#4eacae',3)+
    p('M33 92Q29 138 12 168','none','#adf1dc',6)+r(-8,182,34,12,5,'#ffbb59')+
    r(-12,75,110,11,5,wood)+at(187,88,badge,.84)+
    r(299,124,35,212,16,'#ffd477','#e1a35c',3)+
    repeat(15,i=>r(305,150+i*12,i%3===0?18:10,3,1.5,'#ba805d'))+
    pair(e(304,118,8,9,'#eaa754'),633)+e(316.5,131,20,17,'#ffcb64')+
    pair(e(309,130,2,3,ink),633)+p('M312 137Q317 142 321 137','none',ink,2)+
    e(34,371,68,10,'#eebb88')+r(-20,285,100,86,7,'#efb773','#c79263',3)+
    r(-15,293,87,32,6,'#fff6d7')+r(-15,331,87,32,6,'#fff6d7')+
    pair(r(24,304,21,8,4,mint),0)+r(24,341,21,8,4,mint)+r(-12,275,100,13,6,'#ffd592','#cf9561',3)+
    e(352,378,45,8,'#eebb88')+at(351,329,leaves,1.15)+
    p('M320 322H382L374 373Q350 381 330 373Z','#ff9b81','#d27d69',3)+r(316,315,69,14,6,'#ffb696','#d27d69',3)
  art['isha/bg']=svg(375,667,room,3)
  const gardenSide=e(18,258,61,97,'#67bf8b')+e(10,220,51,75,'#92d981')+
    e(42,323,59,42,'#4fae82')+e(7,309,45,35,'#77cd82')+
    at(20,297,flower('#fff4bf'))+at(49,315,flower('#ff919a'),.95)+at(76,303,flower('#fff'),.74)+
    r(-12,337,110,23,7,'#f7b178','#cf886b',2.5)+r(42,338,3,21,0,'#cf886b')
  const goal=r(0,0,375,667,0,'#abeafa')+pair(e(20,85,59,18,white)+e(22,69,27,26,white),375)+
    r(0,318,375,349,0,'#b8e892')+p('M151 324H224L365 667H10Z','#ffe4ac','none')+
    r(45,140,285,196,5,'#fff0c9','#c98c68',4)+
    pair(r(64,194,49,88,19,'#8fe0ee',white,7)+r(85,193,6,90,0,white)+r(62,235,52,6,0,white),375)+
    r(126,162,123,174,24,'#62c9bf','#45989d',4)+
    pair(r(137,182,44,91,14,'#cdf6fa')+r(171,280,9,26,4,'#fff1a2'),375)+r(186,166,3,169,0,'#469da4')+
    r(111,327,153,16,7,'#fffbde','#deab79',3)+
    p('M23 149L72 66H303L352 149Z','#ff8877','#a65a5d',4)+
    repeat(10,i=>r(22.5+33*i,137,33,25,12,i%2?'#ffaf83':'#ff907c','#b96965',2))+
    at(187.5,98,badge,1.25)+pair(gardenSide,375)+
    pair(at(43,481,flower(white),.8)+at(62,469,flower('#ff9895'),.6)+at(11,536,flower('#ffec87'))+
      p('M79 520l-5-8M85 520l4-10M13 390l-4-8M19 390l5-8','none','#80c57f',4),375)
  art['isha/bg_goal']=svg(375,667,goal,3)
  window.ART = Object.assign(window.ART || {},art)
})()

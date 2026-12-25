(() => {
  const ink='#293953', white='#fffef3', gold='#ffcc48', leaf='#65bf69', red='#ff5955'
  const svg=(body,w=80,h=80,line=3.4)=>`<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p=(d,c='none',s=ink,l=3.4)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const r=(x,y,w,h,b,c,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,v,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${v}</g>`
  const pair=(v,w=120)=>v+`<g transform="translate(${w} 0) scale(-1 1)">${v}</g>`
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const shine=(x,y,k)=>at(x,y,p('M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10',white,'none'),k)
  const fruit='M40 22C14 6 1 34 12 57Q23 80 40 72Q61 80 70 55C81 22 59 11 40 22Z'
  const apple=p(fruit,red)+p('M18 50Q32 72 55 63Q65 59 69 45Q65 78 40 70Q24 77 18 50','#e53e46','none')+
    p('M40 25Q42 12 34 6','none','#674537',5)+p('M41 17Q44 1 63 5Q57 20 41 17Z',leaf)+p('M19 37Q20 30 27 29','none',white,5)
  const milk=p('M17 23L26 12V5H56V12L65 24V68L53 76H17Z',white)+
    p('M53 24L56 12L65 24V68L53 76Z','#95d9f5')+p('M17 24H53M26 12H56')+
    r(19,26,32,9,0,'#51b9ee')+r(19,64,32,10,0,'#51b9ee')+
    p('M35 38Q16 59 35 61Q54 59 35 38Z','#50b6ed','none')+e(32,54,2,3,white)
  const bread=p('M15 58Q1 52 9 36Q16 17 40 15Q65 13 74 37Q81 54 63 60Q41 68 15 58Z','#efa044')+
    p('M10 42Q30 59 70 44Q72 59 42 60Q9 61 10 42','#ffcf75','none')+
    p('M20 36Q19 25 26 21Q24 27 29 34M36 32Q33 21 40 17Q38 23 45 31M54 33Q51 24 54 20Q56 26 63 32','#fff0b4','none')
  const goods={
    ringo:apple, gyunyu:milk, pan:bread,
    banana:p('M53 6L65 9L62 20C83 66 40 85 9 61L6 54Q37 64 50 24Z',gold)+
      p('M50 19Q39 49 7 44L5 50C18 70 59 60 59 23','#ffdf52')+p('M54 12L63 15M7 46L10 49M10 57L13 60','none','#774532',5)+p('M22 49Q37 50 47 36','none',white),
    tamago:p('M5 36L14 19H66L75 36L69 60H11Z','#89cdb5')+
      many(6,i=>at(19+i%3*21,31+Math.floor(i/3)*13,p('M-10 1C-10-6-5-15 0-15S10-6 10 1Q10 11 0 11Q-10 11-10 1Z',i%2?white:'#ffe1af',ink,2.5)))+
      p('M5 42H75L69 63H11Z','#82d4b3')+r(4,40,72,8,4,'#b8f2cf',ink)+p('M25 51L26 57M40 51V57M55 51L54 57','none','#388f82'),
    ninjin:p('M48 28Q33 7 45 6Q51 5 54 18Q58 0 66 6Q71 11 61 22Q77 14 76 25Q75 32 56 34Z',leaf)+
      p('M9 72C2 67 24 24 35 19C48 12 69 34 59 45Q46 59 9 72Z','#ff893b')+p('M26 30L34 36M46 53L40 47M17 48L22 52','none','#c85531')+p('M36 26Q40 23 44 26','none','#ffe09b',5),
    sakana:p('M28 22Q39 6 52 24M25 54Q37 73 49 55','#45acc9')+
      p('M5 40Q24 4 58 33L74 21Q69 40 75 57L58 47Q25 76 5 40Z','#69d1e4')+
      p('M10 42Q25 50 55 46Q28 65 10 42','#d7f9ed','none')+e(20,36,4,4,ink)+e(19,35,1.4,1.4,white)+p('M29 29Q37 40 29 51M40 34Q48 38 40 42M49 37Q55 40 49 43','none',ink,2.5),
    ice:p('M16 35H64L43 74Q40 78 37 74Z','#ffbe59')+p('M26 51L45 64M34 44L51 56M37 67L55 48M30 56L45 43','none','#bd7139',2.5)+
      p('M15 27C16 1 58-5 65 27Q76 43 58 41Q48 52 39 42Q27 49 22 40Q4 43 15 27Z','#ff97b9')+
      p('M24 22Q26 16 32 15','none',white,5)+p('M43 14L47 17M32 31L37 29M54 26L52 30','none','#984957'),
    juice:r(32,4,16,16,4,leaf,ink)+p('M30 15H50Q51 23 59 27Q64 31 63 42V67Q63 75 54 75H26Q17 75 17 67V37Q17 29 24 25Q30 21 30 15Z','#ffae32')+
      r(19,35,42,28,1,'#fff5c6')+e(40,51,10,10,'#ff8d28','#dc6822')+p('M40 42Q43 32 53 36Q49 44 40 42',leaf,'none')+p('M26 32L32 26','none',white,4),
    cheese:p('M6 39L52 13Q70 18 74 34V61L6 67Z','#ffaf32')+p('M6 39L52 13Q70 18 74 34Z','#ffe272')+
      e(24,52,6,6,'#e17a22')+e(55,46,8,7,'#e17a22')+e(41,29,7,3,'#ef9d28')+e(41,59,3,3,'#e17a22'),
    tomato:e(40,43,34,29,red,ink)+p('M38 19L34 6L41 5L44 17L62 12L52 23L61 30L44 27L36 36L34 26L17 28L28 19L24 13Z',leaf)+p('M16 46Q15 40 21 36','none',white,5),
    cookie:e(40,40,34,34,'#d98943',ink)+e(39,37,31,29,'#ffcd78')+
      [[25,22],[48,18],[59,38],[38,36],[19,45],[34,58],[54,55]].map(([x,y],i)=>at(x,y,p('M-5 0L-2-5L4-3L5 3L0 5L-5 3Z','#84482e','#613931',1.8),i%2?.85:1)).join('')+e(30,32,2,2,white)+e(46,48,2,2,white)
  }
  const customers={
    kuma:['#d99153','#ff8067','#ffda98'],
    usagi:['#fffaf3','#ec719c','#ffabb8'],
    neko:['#ffbf66','#59c6bd','#ff9a84'],
    buta:['#ffb6b1','#65b6ed','#fa818c'],
    panda:['#fffdf5','#fe9e3e',ink],
    hitsuji:['#efbc90','#af92e8','#fffdf0']
  }
  function customer(id,pose){
    const [fur,cloth,accent]=customers[id], panda=id==='panda', sheep=id==='hitsuji'
    const hands=panda?ink:fur, happy=pose!==''
    const ears={
      kuma:e(29,29,15,15,fur,ink)+e(29,29,8,8,accent),
      usagi:e(40,27,11,25,fur,ink)+e(40,24,5,16,accent),
      neko:p('M18 49L21 15Q22 10 28 14L48 28Z',fur)+p('M25 34L26 20L38 29Z',accent,'none'),
      buta:p('M42 29Q15 3 10 35Q8 51 24 42Z',accent),
      panda:e(28,27,16,16,ink),
      hitsuji:p('M30 37Q12 33 6 47Q16 60 29 52Z',fur)
    }
    const leg=pair(r(32,113,23,25,11,hands,ink))
    const body=leg+p('M38 74Q21 90 26 119Q60 131 94 119Q99 90 82 74Z',cloth)+
      pair(p('M39 78L42 100','none',white,6))+r(38,94,44,27,7,white,ink)+
      p('M60 115C39 103 55 96 60 104C66 96 81 103 60 115Z',cloth,'none')
    const up=pair(p('M32 106Q14 102 4 77C-1 61 16 57 22 70L39 86Z',hands))
    const head=pair(ears[id])+e(60,55,44,34,sheep?accent:fur,ink)+
      (sheep?e(60,58,35,27,fur,ink)+p('M34 43C15 41 21 20 36 23Q40 10 53 16Q66 4 76 18Q91 14 93 27C107 40 88 49 80 40Q70 46 61 39Q50 48 43 40Q39 44 34 43Z',accent):'')+
      (id==='neko'?pair(p('M45 26L49 36M7 56L22 59M8 69L22 65','none','#914d32',3))+p('M60 25V36','none','#914d32',4):'')+
      (panda?pair(e(39,51,12,14,ink)):'')+
      pair(e(32,65,8,4.8,'#ff8b89')+(happy?p('M34 54Q40 43 46 54','none',panda?white:ink,4):
        e(40,51,4.6,6.5,panda?white:ink)+e(39,49,1.8,1.8,panda?ink:white)))+
      (id==='kuma'?e(60,66,19,15,'#ffdfab'):'')+
      (id==='buta'?e(60,58,12,8,accent,ink)+pair(e(56,58,2,3,ink)):
        p('M54 57Q60 54 66 57Q65 62 60 62Q55 62 54 57Z',ink,'none'))+
      (happy?p('M50 68Q60 70 70 68C69 81 51 81 50 68Z','#ff7379',ink,2.6):p('M53 69Q60 77 67 69','none',ink,3))
    const bag=at(22,78,bread,.43)+at(67,80,milk,.36)+at(46,81,apple,.34)+
      p('M24 99L96 99L90 129Q60 134 30 129Z','#ffd772')+p('M42 102C42 126 78 126 78 102','none','#bc7239',4)+
      pair(e(25,107,10,10,hands,ink))
    return svg((pose==='_a'?up:'')+body+head+(pose==='_g'?bag:pose===''?pair(e(32,102,10,10,hands,ink)):''),120,140)
  }

  // The two halves meet on the lower arc of the opening.
  const kago=e(52,23,50,21,'#ffb18c',ink)+e(52,23,44,15,'#b74c4c',ink)
  const front=p('M2 23A50 21 0 0 0 102 23L93 89Q92 106 52 108Q12 106 11 89Z','#ff805b')+
    many(7,i=>r(17+i*10.5,56-0.8*(i-3)**2,7,36-0.5*(i-3)**2,3.5,'#b64645'))+
    p('M3 25Q9 55 52 55Q95 55 101 25','none',ink,9)+p('M3 25Q9 55 52 55Q95 55 101 25','none',gold,4.5)+
    pair(e(7,30,4,4,white,ink),104)
  function lamp(on){
    return svg(e(14,14,12,12,on?'#f59927':'#537489',ink)+e(14,12,9,9,on?'#fff363':'#88a7b5')+e(11,9,3,2.4,on?white:'#bbced6'),28,28,2.6)
  }
  const desk=r(-8,264,391,420,0,'#ffce80',ink)+r(-6,274,387,258,0,'#fff0c5')+
    p('M0 280H375','none',white,5)+r(-7,545,389,140,0,'#57bdb8',ink)+r(-7,550,389,8,0,'#92e2ce')+
    r(49,563,276,56,28,'#389699')+r(49,560,276,56,28,'#b4edda',ink)+
    r(33,346,102,168,20,'#9ab3bc',ink)+r(37,354,94,152,15,'#4c657e',ink)+
    many(9,i=>r(41,364+i*16,86,5,2,'#607b91'))+
    r(142,361,90,138,18,'#258c78',ink)+r(146,365,82,130,15,'#69ff96')+
    r(153,372,68,116,10,'#224963',ink)+p('M159 407L187 379H203L159 423M177 482L215 444V461L194 482','#406984','none')+
    p('M151 395V382Q151 370 163 370H177','none','#e8ffb5',3)+e(287,491,48,12,'#eac083')
  const awning=many(11,i=>at(i*36-11,0,p('M0 0H36V28C36 51 0 51 0 28Z',i%2?'#ff8171':'#fff6d7','#945755',2.3)))
  const shelf=r(-15,112,131,140,8,'#e6ae70','#a87a59')+r(-10,119,118,123,4,'#ffdc9f')+
    many(4,i=>at(11+i*25,132,r(5,0,11,14,3,'#fffbde')+r(1,9,19,26,5,i%2?'#95d2c0':'#ff9983')+r(1,16,19,11,1,'#fff7cc')))+
    many(8,i=>at(10+i%4*26,213-Math.floor(i/4)*16,e(0,0,13,13,i%3?'#a5cd67':'#ff9168','#ce8752')+e(-4,-5,3,2,white)))+
    r(-8,166,129,11,4,'#fff1bd','#bd8259')+r(-8,221,129,19,4,'#fff1bd','#bd8259')
  const bg=r(0,0,375,667,0,'#fff6dc')+r(0,231,375,436,0,'#f3cf98')+
    r(126,63,123,160,15,'#b6e9e5','#e2b67f')+p('M135 127L189 73H216L135 154M163 153L238 78V93L178 153','#e2f8ef','none')+
    pair(shelf,375)+pair(p('M67 30V72')+p('M42 90Q67 45 92 90Z',gold)+e(67,93,23,5,white),375)+awning
  const planter=r(-8,361,110,38,7,'#e68b5d','#965355')+r(-8,352,115,15,5,'#ffa976','#965355')+
    many(5,i=>at(9+19*i,340-10*(i%2),p('M0 13V0M0 10Q-16 9-12 2Q-4 1 0 10M0 10Q9-3 13 3Q16 10 0 10',leaf,'#469862',2)+
      many(5,j=>e(7*Math.sin(j*1.257),-4+7*Math.cos(j*1.257),5,5,i%2?white:'#ff798b'))+e(0,-4,4,4,gold)))
  const outside=r(0,0,375,667,0,'#ffdfa0')+r(0,366,375,301,0,'#ffedc9')+
    p('M0 422H375M0 535H375M81 367L-12 540M294 367L387 540','none','#f7d9af',3)+
    r(65,122,245,253,9,'#fff9df','#ae7156')+pair(r(76,134,106,231,4,'#98dcd9','#4e96a2')+
      p('M79 211L153 137H179L79 237M79 251L179 151V163L79 263','#c9f4e9','none')+r(78,294,102,14,0,'#e1f6e6'),375)+
    r(0,0,375,57,0,'#8ddce8')+r(-5,51,385,45,5,'#fff4ce','#af7256')+at(0,84,awning)+
    pair(planter,375)+e(187,418,69,10,'#e6bf91')+pair(shine(116,209,1.5)+shine(101,234,.8),375)
  const art={
    'reji/bg':svg(bg,375,667),'reji/dai':svg(desk,375,667),'reji/bg_goal':svg(outside,375,667),
    'reji/kago':svg(kago,104,110),'reji/kago_mae':svg(front,104,110),
    'reji/lamp':lamp(true),'reji/lamp_0':lamp(false)
  }
  for(const [name,body] of Object.entries(goods)) art['reji/s_'+name]=svg(body)
  for(const id of Object.keys(customers)) for(const pose of ['','_a','_g']) art['reji/'+id+pose]=customer(id,pose)
  window.ART = Object.assign(window.ART || {},art)
})();

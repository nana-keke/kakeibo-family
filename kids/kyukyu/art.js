(() => {
  const ink='#293953', white='#fffefa', pink='#ff6586', glass='#87daf4'
  const svg=(w,h,b,s=3)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`
  const rect=(x,y,w,h,r,c,l='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${l}"/>`
  const oval=(x,y,a,b,c,l='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${l}"/>`
  const path=(d,c='none',l=ink)=>`<path d="${d}" fill="${c}" stroke="${l}"/>`
  const at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const both=(w,b)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const heart=(x,y,s)=>at(x,y,path('M0 12C-4 9-17 1-13-7Q-9-15 0-8Q9-15 13-7C17 1 4 9 0 12Z',pink,'none')+oval(-7,-5,3,2,'#ffc3cf'),s)
  const flower=(x,y,c)=>at(x,y,oval(0,0,3,7,c)+oval(0,0,7,3,c)+oval(0,0,2.6,2.6,'#ffb72f'))
  const tree=(x,y,s)=>at(x,y,oval(3,6,26,25,'#80c68b')+
    path('M-21 7C-34-5-20-20-11-19C-3-34 15-26 17-16C33-11 29 6 22 10C22 24 6 30-3 23C-17 29-30 16-21 7Z','#62c995','#499e80')+
    oval(-3,-5,18,16,'#91df88')+path('M-13-7Q-12-13-5-14','none','#d5f6a2'),s)
  const pane=(x,y,w,h)=>rect(x,y,w,h,5,'#81d3ec','#5595b5')+
    path(`M${x+4} ${y+h*.55}l${w*.33} ${-h*.43}h${w*.24}l${-w*.57} ${h*.73}Z`,'#c2eff8','none')
  const roof=(x,y,c,l)=>at(x,y,rect(-35,-45,70,90,6,c,l)+
    path('M-35-45L-8-24H8L35-45M-35 45L-8 24H8L35 45M-8-24V24M8-24V24','none',l)+rect(-9,-23,18,46,3,c,l))
  // 上空から。車を左右に寄せる高さには、建物や植栽のない切り込みを設ける。
  const town=rect(0,0,375,667,0,'#bce998')+
    both(375,roof(5,161,'#ffbc95','#df9578')+roof(2,555,'#a5d6ed','#78afce')+
      tree(22,65,1.2)+tree(10,265,.81)+tree(13,378,.75)+tree(12,476,.86)+tree(30,635,1.12)+
      flower(47,108,white)+flower(20,312,'#ff96ae')+flower(17,415,white)+flower(53,602,'#ff94ac')+
      rect(58,120,18,560,6,'#f8efd5')+row(16,i=>rect(59,145+i*34,11,2,1,'#e4d7bc')))+
    rect(70,120,235,560,0,'#b8c6d1')+
    both(375,rect(74,144,66,530,0,'#dce6e9')+
      [245,345,430].map(y=>rect(37,y-33,88,66,10,'#dce6e9')).join('')+
      row(14,i=>rect(141,179+i*37,4,21,2,white)))+
    rect(46,-20,283,159,14,'#fffdf2','#699cb0')+
    both(375,row(3,i=>pane(64+i*41,26,29,42))+pane(65,90,32,33))+
    rect(111,103,152,63,12,'#93aaba')+rect(112,97,150,61,12,white,'#6596ad')+
    rect(115,144,144,12,6,'#ff9fb1')+heart(187,121,1.65)
  const sparkle=(x,y,s)=>at(x,y,path('M0-15Q2-2 12 0Q2 2 0 15Q-2 2-12 0Q-2-2 0-15Z','#ffda47','#efa233'),s)
  const plaza=rect(0,0,375,667,0,'#aff0ff')+oval(52,98,82,24,white)+oval(330,80,57,20,white)+
    rect(-5,149,385,209,0,'#fff6df','#77a8bb')+
    both(375,row(2,i=>pane(8+52*i,185,38,60))+tree(20,307,1.62)+tree(61,323,1.12))+
    rect(104,71,167,282,15,white,'#77a8bb')+rect(96,62,183,24,10,'#ff96a8','#bc6983')+
    heart(187,142,3.15)+pane(119,231,136,122)+path('M187 232V350','none','#5595b5')+
    rect(86,202,203,35,11,'#ff91ab','#bd607f')+rect(93,207,189,9,4,'#ffc5c8')+
    rect(0,350,375,320,0,'#ffebbc')+path('M0 373H375M0 467H375M0 590H375M128 350L35 667M247 350L340 667','none','#f7dca7')+
    both(375,oval(0,577,45,117,'#aadf89')+flower(16,520,white)+flower(30,562,'#ff97aa')+flower(13,625,white))+
    oval(110,421,70,9,'#e3be91')+oval(218,422,31,6,'#e3be91')+oval(296,422,31,6,'#e3be91')+
    sparkle(72,261,1)+sparkle(193,289,.8)+sparkle(267,267,1.2)+sparkle(314,295,.6)
  const lamp=(x,y,w,h)=>rect(x,y,w,h,5,'#ff4056',ink)+rect(x+3,y+3,w*.44,3,1.5,'#ffbaba')
  const ambulance=both(62,rect(1,21,9,19,3,ink)+rect(1,80,9,19,3,ink))+
    rect(5,3,52,106,12,white,ink)+both(62,rect(10,11,5,89,2,pink)+rect(10,5,12,6,3,'#ffe05d')+
    rect(10,101,10,5,2,'#ff5265'))+
    path('M11 24Q31 18 51 24L48 40H14Z',glass)+path('M18 34L24 26M26 34L32 26','none',white)+
    rect(15,88,32,10,3,glass,ink)+lamp(9,43,19,12)+lamp(34,43,19,12)+heart(31,71,1)
  const front=both(140,rect(11,93,25,33,7,ink)+rect(3,48,18,22,6,white,ink)+lamp(24,5,32,21))+
    rect(13,19,114,97,21,white,ink)+rect(16,82,108,13,3,pink)+
    rect(23,31,94,44,13,glass,ink)+both(140,path('M35 57Q42 43 49 57')+oval(40,65,8,4,'#ff9da3')+
    rect(18,84,21,15,6,'#ffe575',ink))+path('M58 55H82Q80 68 70 68Q60 68 58 55Z','#ff8391')+
    rect(9,104,122,14,7,'#b9d7e6',ink)+oval(70,89,18,13,white)+heart(70,89,.85)
  const tires=both(104,rect(14,1,19,9,3,ink)+rect(14,48,19,9,3,ink))
  const lights=rect(94,12,6,10,3,'#fff29a')+rect(94,36,6,10,3,'#fff29a')+
    rect(5,13,5,9,2,'#fa4957')+rect(5,36,5,9,2,'#fa4957')
  const windshield=path('M68 11Q84 29 68 47L57 42V16Z',glass)+path('M62 28L68 21','none',white)
  const car=(c,d,x,r)=>svg(104,58,tires+path(d,c)+
    rect(x,10,68-x,38,r,glass,ink)+rect(x+10,9,48-x,40,r,c,ink)+
    rect(x+15,14,36-x,4,2,'#ffffff88')+windshield+lights+
    path('M80 13Q86 29 80 45','none','#ffffff88'))
  const truck=svg(104,58,tires+rect(7,12,89,34,4,ink)+rect(63,6,38,46,10,'#ff933e',ink)+
    rect(78,11,12,36,5,glass,ink)+lights+rect(3,4,59,50,5,'#bc9af7',ink)+
    row(3,i=>rect(10,12+i*14,45,6,3,'#e7d5ff')))
  const bus=svg(104,58,tires+rect(3,5,98,48,9,'#1bbbbe',ink)+
    row(5,i=>rect(12+14*i,10,10,38,3,'#b9f4ff',ink))+rect(8,16,74,26,4,'#fff7d7',ink)+
    rect(83,10,9,38,4,glass,ink)+lights+row(3,i=>rect(34+i*9,22,4,14,2,'#76bfc4')))
  // 同じ足もと、ほお、笑顔で耳と毛並みを描き分ける。
  function friend(id,fur,ear,shirt) {
    const doc=id==='isha', panda=id==='panda', pig=id==='buta', cat=id==='neko'
    const paw=panda?ink:fur
    const ears=both(120,id==='usagi'?
      oval(39,30,12,27,fur,ink)+oval(39,27,5,17,'#ffaabe'):
      cat||pig?path('M21 59L22 23Q23 17 30 21L52 40Z',fur)+path('M28 43L29 29L41 39Z',ear,'none'):
      doc?oval(29,52,18,29,ear,ink):oval(31,38,16,16,panda?ink:fur,ink)+oval(31,38,9,9,ear))
    const arms=both(120,path('M43 97L25 84C13 73 5 88 13 98L36 118Z',doc?white:paw)+
      (doc?oval(18,90,8,9,fur,ink):''))
    const coat=doc?path('M42 87L60 112L78 87M60 112V125M40 94Q37 113 48 113Q57 113 54 100')+
      oval(77,112,6,6,glass,ink)+path('M77 105V94'):''
    const face=oval(60,65,42,33,fur,ink)+
      (cat?path('M43 37L48 48L52 34L60 46L65 33Z','#cf782b','none')+both(120,path('M13 68L25 70M14 79L25 76')):'')+
      both(120,(panda?oval(41,62,13,14,ink):'')+path('M34 64Q41 51 48 64','none',panda?white:ink)+oval(33,75,8,5,'#ff8f9b'))+
      (pig?oval(60,70,12,8,'#ff97a7',ink)+both(120,oval(56,70,2,3,ink)):oval(60,68,5,3.5,ink))+
      path(pig?'M52 81H68Q60 95 52 81Z':'M48 75H72C70 91 50 91 48 75Z','#ff7989')
    const band=doc?rect(30,28,60,10,5,white,ink)+oval(60,31,13,13,'#c9ecf9',ink)+oval(60,31,5,5,white,ink):
      '<g transform="translate(24 96) rotate(-42)">'+rect(-10,-5,20,10,4,'#ffe3a4','#98603d')+rect(-4,-4,8,8,1,'#ffb96f')+both(0,oval(7,0,1,1,'#98603d'))+'</g>'
    return svg(120,140,both(120,oval(44,129,13,9,paw,ink))+arms+
      rect(34,87,52,40,13,shirt,ink)+(doc?coat:heart(60,112,.72))+ears+face+band,3.6)
  }
  window.ART = Object.assign(window.ART || {}, {
    'kyukyu/bg':svg(375,667,town,2.5),
    'kyukyu/bg_goal':svg(375,667,plaza),
    'kyukyu/kyukyu':svg(62,112,ambulance),
    'kyukyu/kyukyu_g':svg(140,130,front,4),
    'kyukyu/c_aka':car('#ff645a','M4 17Q4 6 21 6H68Q101 6 101 29Q101 52 68 52H21Q4 52 4 41Z',19,7),
    'kyukyu/c_ao':car('#479cff','M3 12Q3 5 11 5H76L96 10Q101 13 101 22V36Q101 45 96 48L76 53H11Q3 53 3 46Z',11,4),
    'kyukyu/c_ki':car('#ffca30','M4 29Q4 4 38 4H59Q101 4 101 29Q101 54 59 54H38Q4 54 4 29Z',17,15),
    'kyukyu/c_midori':car('#68cf75','M3 18L14 7H71L78 11H93Q101 11 101 22V36Q101 47 93 47H78L71 51H14L3 40Z',13,6),
    'kyukyu/c_truck':truck,'kyukyu/c_bus':bus,
    'kyukyu/usagi_a':friend('usagi',white,'#ffb1c0','#ff9c47'),
    'kyukyu/kuma_a':friend('kuma','#d99559','#ffcf9c','#7fddca'),
    'kyukyu/buta_a':friend('buta','#ffc2c6','#f48b9e','#95c7ff'),
    'kyukyu/neko_a':friend('neko','#ffcb75','#ff9797','#a99aff'),
    'kyukyu/panda_a':friend('panda',white,ink,'#ffce50'),
    'kyukyu/isha':friend('isha','#ffe0ac','#b47751',white)
  })
})();

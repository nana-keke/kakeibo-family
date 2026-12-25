(() => {
  const ink = '#293953', milk = '#fff9e8', gold = '#ffca46'
  const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${w===375?'none':ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s='inherit',w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const r = (x,y,w,h,b,c,s='inherit') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,body,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
  const pair = body => body+`<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
  const bloom = (x,y,k,c) => at(x,y,repeat(5,i=>`<g transform="rotate(${72*i})">${e(0,-9,7,8,c)}</g>`)+e(0,0,6,6,gold),k)
  const cloud = (x,y,k) => at(x,y,p('M0 0C-20 0-16-22 3-20C7-49 46-50 50-24Q73-34 78-15C96-16 100 0 83 0Z','#fffef4'),k)
  const sky = r(0,0,375,667,0,'#a9e4fa')+cloud(46,82,.8)+cloud(271,110,1.15)
  const tree = (x,y,k) => at(x,y,e(0,-27,19,29,'#65bd92')+e(-6,-35,11,17,'#8ed69a')+p('M0 0V-28M0-14L9-22','none','#528f76',4),k)
  const field = (y,c) => r(0,y,375,667-y,0,c)+
    p(`M0 ${y+26}q100 -27 210 -8t170 -4V667H0Z`,'#b7e892')+
    repeat(12,i=>at([22,89,302,355,65,120,241,328,13,100,260,359][i],y+38+Math.floor(i/4)*42,
      p('M-8-5L0 0L6-8','none','#88cf75',4)))+
    [[45,583],[78,630],[324,561],[293,615],[19,649],[350,646]].map(([x,b],i)=>bloom(x,b,i%2?.43:.6,i%3?'#fffef0':'#ff9c84')).join('')
  const track = (y,k) => at(0,y,r(0,0,390/k,33,0,'#b6aba1')+
    repeat(30,i=>e(i*18,18+i*7%13,5,3,i%2?'#978e8b':'#dcd0bf'))+
    repeat(15,i=>r(i*41-7,5,26,20,3,'#946352','#705357')+r(i*41-4,17,20,4,2,'#c68e65'))+
    r(-4,0,390/k,11,0,'#56667b')+r(-4,1,390/k,4,0,'#bbd1dc'),k)
  const station = sky+
    p('M0 252Q93 173 188 235T375 200V330H0Z','#94d6bd')+
    repeat(9,i=>at(45*i,270-i*17%34,r(0,0,41,90,2,i%2?'#ffedd0':'#fff7de')+
      p('M-4 1L20-17L45 1Z',i%2?'#e7a894':'#93b9ca')+r(8,10,8,13,2,'#b4d9de')+r(24,10,8,13,2,'#b4d9de')))+
    repeat(13,i=>e(i*32,317,28,18+i%3*5,'#8bce92'))+
    r(0,318,375,60,0,'#ffe8bf')+r(0,318,375,6,0,'#ebc89c')+
    repeat(5,i=>p(`M${i*81+25} 325l${(i-2)*16} 50`,'none','#f0d3a8',2))+
    r(0,366,375,10,0,'#ffbf48')+repeat(24,i=>r(i*16,369,10,4,2,'#ffe69b'))+
    r(0,376,375,32,0,'#be9178')+r(0,376,375,9,0,'#8d7066')+r(0,408,375,84,0,'#e4d2ad')+
    pairPillars()+
    p('M-8 173H383V198H-8Z','#397689')+
    p('M-12 164L42 105Q46 100 53 100H322Q330 100 334 105L387 164Z','#49bdbb','#35667a',5)+
    repeat(13,i=>p(`M${55+22*i} 109l${(i-6)*7} 48`,'none','#86ded1',5))+
    r(-6,161,387,21,5,'#ffcb62','#35667a')+r(0,165,375,5,0,'#ffe89f')+
    at(187,177,e(0,0,30,30,'#fff9df','#35667a')+repeat(12,i=>`<g transform="rotate(${i*30})">${e(0,-22,1.7,2.5,'#549399')}</g>`)+p('M-11-7L0 0L10-14','none',ink,4)+e(0,0,4,4,'#fa7552'))+
    field(525,'#90ce78')+track(492,1)
  function pairPillars(){
    return [0,1].map(i=>`<g transform="translate(${375*i} 0) scale(${1-2*i} 1)">`+
      e(17,337,28,5,'#dab992')+p('M12 249L75 188','none','#477f8f',16)+
      r(4,186,22,148,3,'#6dcac2','#437889')+r(8,196,6,124,2,'#b0e9d9')+r(-2,311,34,25,4,'#619aa2','#437889')+'</g>').join('')
  }
  const hills = sky+e(225,106,37,37,'#ffdb63')+cloud(139,143,.68)+
    p('M0 272L103 146Q115 132 129 146L241 268L305 204Q315 193 328 205L375 253V367H0Z','#76baca')+
    p('M67 190L103 146Q115 132 129 146L170 191L137 181L118 199L99 180Z','#fffef3')+
    p('M0 221Q83 219 186 289Q282 206 375 230V405H0Z','#79c99d')+
    p('M0 319Q122 238 375 323V405H0Z','#a1da78')+
    tree(32,317,1.32)+tree(69,320,.9)+tree(307,309,.95)+tree(348,314,1.6)+
    p('M0 350Q179 282 375 338V405H0Z','#c3e885')+
    field(429,'#94d576')+track(405,.73)
  // 車輪の底を原点にして、連結器と台枠を共用する。
  const chassis = at(0,-30,
    p('M0-4H130V4H0Z','#66758a','none')+p('M0-4H130M0 4H130','none',ink,3)+
    p('M0-8H5V0H10V6H4V9H0ZM130 8H125V0H120V-6H126V-9H130Z',ink,'none')+
    r(14,-8,102,16,5,'#56647c'))
  const wheel = (x,a,c) => at(x,-a-2,e(0,0,a,a,'#495976',ink)+e(0,0,a-5,a-5,c)+
    p(`M0 ${5-a}V${a-5}M${5-a} 0H${a-5}`,'none',ink,3)+e(0,0,4,4,milk))
  const glass = (x,y,w,h) => r(x,y,w,h,5,'#87dfef')+p(`M${x+5} ${y+h-10}l${w-13} ${12-h}`,'none','#dcfbff',4)
  const lamp = (x,y) => e(x,y,8,8,gold,ink)+e(x-2,y-2,3,3,milk)
  const engine = body => svg(130,118,at(0,118,chassis)+body+
    r(10,77,110,11,4,'#ef5847')+at(0,118,wheel(29,13,gold)+wheel(63,17,'#ff8965')+wheel(99,17,'#ff8965'))+
    r(57,98,48,8,4,'#dce5ec'))
  const steam = engine(
    p('M26 52L21 19H46L41 52Z','#455370')+r(15,9,37,15,7,'#566a84')+r(21,13,21,4,2,'#a6c4d6','none')+
    r(52,31,19,27,9,gold)+r(15,44,76,34,11,'#ef5547')+r(22,49,48,6,3,'#ff9680','none')+
    r(13,42,13,37,6,'#52617c')+r(40,44,9,34,2,gold)+
    r(75,16,42,62,4,'#27b5ac')+glass(83,26,25,25)+r(68,6,56,14,7,'#ffbd36')+
    e(96,65,7,7,gold)+lamp(14,62))
  const diesel = engine(r(13,45,104,33,6,'#ff963b')+r(60,18,47,60,5,'#ffb23d')+
    r(54,10,59,13,5,'#395f80')+glass(67,29,31,23)+r(15,56,100,9,1,milk,'none')+
    r(29,50,24,22,4,'#4d6178')+repeat(3,i=>r(33,54+6*i,16,3,1,'#9ab4bc','none'))+lamp(14,54))
  const electric = engine(p('M64 33L47 19L87 6M71 33L89 18L54 6M42 5H98','none',ink,5)+
    r(31,27,81,12,5,'#62738a')+p('M12 77V55L27 33H109Q118 33 118 43V77Z','#437ed5')+
    p('M16 56L29 37H53V56Z','#aceefa')+glass(62,40,20,16)+glass(90,40,20,16)+
    p('M14 70H50L67 62H116','none',milk,6)+lamp(14,67))
  const car = (c,dark,emblem) => svg(130,92,at(0,92,chassis+wheel(35,14,gold)+wheel(95,14,gold))+
    p('M12 22H118V56Q118 64 110 64H20Q12 64 12 56Z',c)+
    p('M15 54Q66 62 115 54V57Q115 62 108 62H22Q15 62 15 57Z',dark,'none')+
    r(10,20,110,9,3,c)+r(15,22,97,3,1,milk,'none')+
    [21,109].map(x=>e(x,39,2.5,2.5,milk)+e(x,54,2.5,2.5,dark)).join('')+at(65,46,emblem))
  const wave = p('M-35-3Q-27 5-18-3Q-9-11 0-3T18-3T35-3','none',milk,5)
  const star = p('M0-14L5-5L15-4L8 3L9 13L0 8L-9 13L-8 3L-15-4L-5-5Z',milk,'#e38a25',2)
  const leaf = p('M-10 8Q-19-10 13-13Q16 15-10 8Z','#eaff9b','none')+p('M-14 12L5-4','none','#389466',3)
  const apple = p('M0-7C-17-14-16 12-5 12Q0 10 5 12C16 12 17-14 0-7Z',milk,'none')+
    p('M0-6Q-1-13-5-14','none','#864839',3)+e(5,-10,5,3,'#a6f670')+e(-6,0,2,3,'#ff9779')
  const trio = motif => at(-25,1,motif,.53)+motif+at(25,1,motif,.53)
  window.ART = Object.assign(window.ART || {}, {
    'renketsu/bg':svg(375,667,station), 'renketsu/bg_goal':svg(375,667,hills),
    'renketsu/sl':steam, 'renketsu/diesel':diesel, 'renketsu/densha':electric,
    'renketsu/fune':car('#45b5f2','#2982cb',wave+at(0,10,wave,.75)),
    'renketsu/hana':car('#ff89af','#e75b89',trio(bloom(0,0,.87,milk))),
    'renketsu/hoshi':car('#ffd443','#f6a124',trio(star)),
    'renketsu/happa':car('#63cf81','#2ba772',trio(leaf)),
    'renketsu/ringo':car('#ff6052','#da3e42',trio(apple))
  })
  const white = '#fffdf3', cocoa = '#a96441', pink = '#ffadb0', black = '#39445a'
  const round = 'M17 55C17 30 34 18 60 18S103 30 103 55Q106 86 60 86T17 55Z'
  const fluff = 'M18 65C1 54 10 37 21 35Q16 17 37 18Q43 1 60 11Q78 0 84 18Q103 15 100 35Q123 41 103 65Q109 83 84 82Q74 96 60 86Q41 95 35 82Q12 84 18 65Z'
  const animals = {
    inu:{fur:'#f7bd71',bag:'#48bcca',
      ears:pair(p('M34 23Q14 12 7 46C1 75 23 76 28 55L37 32Z',cocoa)),
      marks:p('M22 48Q28 22 51 22Q62 37 49 55Q27 67 22 48Z',cocoa,'none')+e(60,67,21,15,milk)},
    neko:{fur:'#ffa954',bag:'#ed6256',
      head:'M17 54L20 15Q21 6 30 11L46 21Q60 18 74 21L90 11Q99 6 100 15L103 54Q107 86 60 86T17 54Z',
      marks:pair(p('M26 34L27 18L40 26Z','#ff877d','none')+p('M29 62L8 58M28 68L10 72','none',ink,3))+
        p('M51 23L54 31M61 23V34M71 23L68 31','none','#d66a37',4)+e(60,68,19,13,milk)},
    buta:{fur:'#ffb9bc',bag:'#71b86b',
      ears:pair(p('M20 42Q-3 11 22 12Q39 12 41 29Z','#fa869c')),
      marks:e(60,59,15,10,'#ff8299','#b94d68')+pair(e(55,59,2.3,4,'#9f4357'))},
    hitsuji:{fur:white,bag:'#ff9252',head:fluff,
      ears:pair(e(19,50,15,11,'#bb8161',ink)),
      marks:p('M24 55Q24 36 39 31Q46 42 60 30Q70 41 81 31Q96 35 96 55Q96 80 60 80T24 55Z','#f6c796','none')+
        p('M37 28Q45 39 59 28Q73 39 80 28','none','#c4885e',3)},
    panda:{fur:white,limb:black,bag:'#f69c39',
      ears:pair(e(28,25,18,18,black,ink)),
      marks:pair('<g transform="rotate(32 40 50)">'+e(40,50,13,16,black)+'</g>')},
    usagi:{fur:white,bag:'#b58be4',
      ears:pair(p('M28 40C1 0 36-15 47 33Z',white)+p('M33 30Q22 3 39 29Z','#ff9ca2','none')),
      head:'M18 59Q18 26 60 26T102 59Q102 86 60 86T18 59Z'}
  }
  function friend(id,happy) {
    const {fur,bag,limb=fur,ears='',head=round,marks=''}=animals[id]
    const panda=id==='panda', pig=id==='buta'
    const feet=pair(e(43,125,14,13,limb,ink))
    const pack=r(22,79,76,40,13,bag)
    const body=e(60,100,32,29,fur,ink)+e(60,107,18,16,milk)+
      pair(p('M39 82Q34 94 41 108','none',ink,11)+p('M39 82Q34 94 41 108','none',bag,6))
    const arms=pair(happy?
      p('M37 85L19 60C9 47-4 62 9 81L29 104Q44 103 37 85Z',limb)+e(12,66,5,5,'#ff9d95'):
      p('M30 87C14 104 29 118 42 106C54 94 41 92 35 96',limb))
    const eyes=pair(happy?p('M34 52Q41 39 48 52','none',panda?white:ink,4.5):
      e(41,49,5,6.5,ink)+e(39.5,47,1.9,2,white))
    const nose=pig?'':p('M55 58Q60 56 65 58Q65 61 60 63Q55 61 55 58Z',id==='usagi'?'#dd687a':ink,'none')
    const smile=happy?p('M50 66Q60 69 70 66Q69 78 60 78T50 66Z','#f66b76',ink,3):
      p('M52 66Q60 74 68 66','none',ink,3)
    return svg(120,140,(happy?'':e(60,135,37,5,'#dcb68a'))+pack+feet+body+arms+ears+p(head,fur)+marks+
      pair(e(31,60,6,4,pig?'#f5788e':'#ff9590'))+eyes+nose+(pig?at(12,19,smile,.8):smile))
  }
  for(const id of Object.keys(animals)){
    window.ART['renketsu/'+id]=friend(id,false)
    window.ART['renketsu/'+id+'_a']=friend(id,true)
  }
})()

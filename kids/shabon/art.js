;(() => {
  const ink = '#293953', cream = '#fff6da', pink = '#ff9295', gold = '#ffab30'
  const svg = (body,w=100,h=100,line=4) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const paint = (d,c) => p(d,c,'none')
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,body,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${body}</g>`
  const both = a => a + `<g transform="scale(-1 1)">${a}</g>`
  const petals = (c,r) => Array.from({length:5},(_,i)=>at(0,0,e(0,-r,r*.73,r*.8,c),1,i*72)).join('')
  const cloud = paint('M0 0C-14 0-12-17 3-15C7-36 34-33 36-15C49-22 61-10 57-5Q73-5 64 0Z','#fff9ec')
  function field(sunset) {
    const y = sunset ? 287 : 440
    const sky = sunset ? ['#ff9db0','#ffb7ad','#ffd093','#ffeaa3'] : ['#79cef6','#8fdbfa','#a2e5fb','#b9eff9']
    const flowers = [12,28,54,66,110,142,151,207,234,267,280,320,354,366].map((x,i)=>
      at(x,8+i*13%22,petals([cream,'#ff91a3','#fff69d'][i%3],3)+e(0,0,2,2,gold),.65+i%4*.12)).join('')
    return svg(paint('M0 0H375V667H0Z',sky[0])+
      at(0,y,paint('M0-180Q210-232 375-184V40H0Z',sky[1])+
        paint('M0-105Q194-153 375-121V38H0Z',sky[2])+
        paint('M0-47Q180-83 375-53V40H0Z',sky[3])+
        (sunset ? e(303,-58,36,36,'#fff2af')+e(303,-58,29,29,'#fffbd4') : '')+
        paint('M0 0Q77-42 191 3Q294-39 375-17V55H0Z',sunset?'#e9bb76':'#78c9a0')+
        paint('M0-9Q55-18 133 4Q247-13 375 0V58H0Z',sunset?'#e3d577':'#95d882')+
        paint('M0 0Q80-4 180 6Q300-5 375 2V390H0Z',sunset?'#ffe598':'#c4eb8d')+
        paint('M0 55Q165 20 375 51V390H0Z',sunset?'#ffda8f':'#b6e587')+flowers)+
      at(22,sunset?139:114,cloud,.68)+at(308,sunset?180:293,cloud,.78)+
      (sunset ? e(187,320,46,6,'#e7ae71') : e(85,645,41,6,'#95cf78')),375,667)
  }

  const colors = {
    f_tanuki:'#c88a58', f_neko:'#ffb34e', f_kuma:'#b97a55',
    usagi:'#fffaf3', hiyoko:'#ffdf46', hamu:'#f5b461', risu:'#e98c48',
    pengin:'#548ac4', buta:'#ffb1bb', koala:'#9db6ca'
  }
  const shirts = { f_tanuki:'#36c3b4', f_neko:'#579fef', f_kuma:'#ff6865' }
  const eye = e(-17,3,5,6.7,ink)+e(-18,1,1.9,2,'white')
  const happy = p('M-24 5Q-18-6-12 5')
  const laugh = p('M-9 14Q0 17 9 14C8 30-8 30-9 14Z','#ff737d')
  function head(id,curled=false,blow=false) {
    const c=colors[id], bird=id==='hiyoko'||id==='pengin'
    let ears='',mark='',nose=bird?'':e(0,10,4.4,3,ink)
    const roundEar = (x,y,r,inner) => both(e(x,y,r,r,c,ink)+e(x,y,r*.59,r*.59,inner))
    switch(id) {
      case 'usagi':
        ears=both(at(curled?-13:-17,-27,e(0,-14,10,20,c,ink)+e(0,-14,4.5,14,'#ffadbd'),curled?.74:1,curled?-22:-12))
        nose=e(0,10,4,3,'#e36f82')
        break
      case 'hiyoko':
        ears=p('M-10-31Q-26-52-5-44Q7-58 6-41Q21-47 10-30Z',c)
        break
      case 'pengin':
        mark=paint('M0-10C-25-40-47 13-25 25Q0 40 25 25C47 13 25-40 0-10Z',cream)
        break
      case 'buta':
        ears=both(at(curled?5:0,curled?2:0,p('M-38-9Q-58-52-20-37L-12-26Z',c)+paint('M-39-24L-41-35L-27-32Z','#f27b90')))
        nose=e(0,10,11,7,'#fa8097',ink)+both(e(-4,10,1.6,2.7,ink))
        break
      case 'koala':
        ears=curled?roundEar(-33,-18,17,'#ffcecb'):roundEar(-35,-24,19,'#ffcecb')
        nose=e(0,7,7,9,ink)
        break
      case 'hamu':
        ears=roundEar(-29,-28,13,pink)
        mark=paint('M-41 8Q-12 14-7-18Q0-40 7-18Q12 14 41 8Q37 34 0 34Q-37 34-41 8Z',cream)
        break
      case 'risu':
        ears=roundEar(-26,-32,10,'#ffca91')
        break
      case 'f_neko':
        ears=both(p('M-41-5L-39-45Q-37-51-11-30Z',c)+paint('M-34-21L-33-38L-20-28Z',pink))
        mark=both(p('M-12-30L-10-21','none','#d87839')+p('M-31 9L-44 6M-30 15L-42 18'))
        break
      case 'f_tanuki':
        ears=roundEar(-29,-28,13,'#774945')
        mark=both(at(-19,3,e(0,0,19,14,'#935a45'),1,-22))
        break
      case 'f_kuma': ears=roundEar(-29,-28,14,'#ffbf87'); break
    }
    const face=p('M-43 4C-43-20-26-36 0-36S43-20 43 4C48 46-48 46-43 4Z',c)
    if (blow) return ears+face+at(6,-6,mark,.87)+e(19,16,21,14,cream)+
      at(6,-9,both(eye),.95)+e(16,8,5,3.5,ink)+e(-20,10,9,6,pink)+
      e(27,18,7,5.5,'#ff9295',ink)
    if (shirts[id]||id==='risu') mark+=e(0,16,19,14,cream)
    const beak=p('M-11 12Q0 2 11 12Q0 29-11 12Z',gold)
    return ears+face+mark+both(curled?eye:happy)+both(e(-29,13,7,4.5,pink))+
      (bird?beak+p('M-7 13Q0 15 7 13'):nose+(id==='buta'?at(0,9,laugh,.76):laugh))
  }
  function tail(id) {
    if(id==='risu') return p('M10 112C42 108 54 86 43 74C13 49 39 15 62 32C88 51 72 131 12 130Z',colors[id])+
      p('M43 74C70 83 72 44 55 46Q44 47 52 58','none','#994c32')+
      p('M64 80Q58 102 37 111','none','#ffcc78')
    if(id==='f_neko') return p('M15 125Q53 132 50 96C47 85 36 91 37 99Q38 114 17 110Z',colors[id])
    if(id==='f_tanuki') return at(-33,111,e(0,0,15,25,'#774945',ink)+paint('M-13-8Q0-3 13-8V4Q0 10-13 4Z','#da9762'),1,-39)
    return ''
  }
  const feet = id => ['pengin','hiyoko'].includes(id)?gold:colors[id]
  function standing(id) {
    const c=colors[id], shirt=shirts[id]
    const arm=p('M-20 110Q-49 104-56 81C-59 68-44 65-39 76L-17 88Z',c)
    const squirrel=id==='risu'
    const paws=squirrel?both(p('M-20 111Q-44 108-46 89C-46 78-35 78-31 87L-17 94Z',c)):both(arm)
    return svg(at(squirrel?49:60,squirrel?4:0,(squirrel?at(0,7,tail(id),.93):tail(id))+paws+
      both(p('M-25 125Q-37 149-15 147Q-4 147-4 127Z',feet(id)))+
      p('M-22 83Q-48 140 0 135Q48 140 22 83Z',shirt||c)+
      (shirt?paint('M-27 113Q0 119 27 113L26 121Q0 127-26 121Z',cream):
        e(0,114,18,17,cream))+at(0,64,head(id),squirrel?.89:1),squirrel?.97:1),120,150,4.4)
  }
  // 輪郭を含めて中心 (50,50) の半径42に収める。
  const floats={
    usagi:[50.35,52.3,.751], hiyoko:[52,50,.77], hamu:[50.3,51.9,.759],
    risu:[45.1,52.45,.719], pengin:[49.2,45,.885], buta:[50.25,51.5,.766], koala:[50.4,52.6,.746]
  }
  function floating(id) {
    const c=colors[id]
    const [x,y,k]=floats[id]
    const plume=id==='risu'?at(4,-55,tail(id),.8):''
    return svg(at(x,y,plume+e(0,23,31,25,c,ink)+e(0,26,21,19,cream)+
      at(0,-2,head(id,true))+both(at(-15,35,e(0,0,12,13,feet(id),ink)+
        e(0,1,6,7,cream),1,-18)+at(-28,25,e(0,0,10,8,c,ink),1,32)),k,-9),100,100,3/k)
  }
  function blowing(id) {
    const c=colors[id]
    return svg(at(53,0,tail(id))+
      bothLegs(c)+p('M31 85Q8 140 53 135Q93 139 76 83Z',shirts[id])+
      paint('M27 112Q50 120 79 111L79 120Q53 128 28 121Z',cream)+
      p('M67 98Q85 95 93 64L108 68Q104 108 72 116',c)+
      at(52,58,head(id,false,true),.96,-16)+
      p('M83 64L118 37L122 43L87 70Z','#ff6976')+
      p('M115 39L120 45','none',cream)+
      e(101,63,10,11,c,ink)+
      p('M29 96Q4 116 31 126L43 111',c)+
      p('M32 103L66 103L62 132Q50 137 37 132Z','#63d8eb')+
      e(49,103,17,5,'#dffffc',ink)+e(32,117,10,9,c,ink)+e(56,118,4,4,'white'),130,150)
  }
  function bothLegs(c) {
    return p('M32 121L21 137Q16 148 33 147L50 131M57 129L65 146Q89 150 81 136L73 120',c)
  }

  const toyFace=both(e(-9,0,2.7,3.8,ink)+e(-15,5,3,2,pink))+p('M-4 5Q0 10 4 5')
  const toys={
    hoshi: at(50,50,p('M-5-28Q0-38 5-28L12-14L28-12Q37-11 30-3L18 9L21 25Q22 34 13 29L0 22L-13 29Q-22 34-21 25L-18 9L-30-3Q-37-11-28-12L-12-14Z','#ffdb3f')+
      p('M-5-15L0-24','none',cream)+toyFace,.95,-9),
    ringo: p('M50 34Q48 22 43 19')+p('M50 30Q51 14 72 24Q66 35 50 30Z','#64c974')+
      p('M50 34C19 18 12 57 32 75Q39 82 50 77Q62 82 70 73C87 53 79 19 50 34Z','#ff5961')+
      p('M31 48Q32 42 38 41','none','#ffddc4')+at(50,56,toyFace),
    kuruma: p('M21 48L30 34Q34 28 43 28H54Q61 28 70 44Q81 45 81 57Q81 64 74 64H26Q16 64 19 51Z','#ff6753')+
      p('M30 46L37 35H55L63 46Z','#c6f6ff')+p('M47 36V45')+e(74,54,4,4,cream)+
      at(50,65,both(e(-16,0,9,9,ink)+e(-16,0,4,4,'#b5e7f4'))),
    ahiru: p('M23 46C18 20 55 14 58 41Q70 51 79 40C89 79 32 89 24 59Z','#ffdc36')+
      p('M32 45L18 46Q17 56 33 55Z','#ff932e')+e(37,38,3.7,4.4,ink)+e(38,37,1,1,'white')+
      e(45,46,5,3,pink)+p('M42 56Q49 48 65 54Q57 68 44 63','#ffb82d','#d7802d'),
    hana: at(50,50,p('M-10-17C-10-38 10-38 10-17C29-26 39-4 19 4C36 18 16 36 0 21C-16 36-36 18-19 4C-39-4-29-26-10-17Z','#ff8bae')+
      e(0,0,15,15,'#ffe568',ink)+at(0,0,toyFace,.72))
  }
  const leaf = svg(p('M60 76Q67 55 60 21','none',ink)+
    p('M59 21Q42 11 51 5Q61 1 65 21Z','#409961')+
    p('M4 54Q12 18 60 16Q106 13 116 54Q102 44 83 56Q61 45 38 56Q21 45 4 54Z','#63d37c')+
    paint('M9 48Q25 22 60 19Q36 25 32 50Q21 45 9 48Z','#a9eb78')+
    p('M38 54Q41 30 60 18Q79 30 83 54M60 19V48','none','#32895c')+
    p('M24 35L32 30','none','#e6ffbd'),120,80)
  const art = {'shabon/bg':field(false),'shabon/bg_goal':field(true),'shabon/kasa':leaf}
  for(const id of Object.keys(colors)) {
    art['shabon/'+id]=shirts[id]?blowing(id):floating(id)
    art['shabon/'+id+'_a']=standing(id)
  }
  const toyFit={
    hoshi:[50.25,51.6,1.027], ringo:[50.83,48.83,1.037], kuruma:[49.67,56.03,1.079],
    ahiru:[49.05,48.55,1.085], hana:[50,49.59,1.047]
  }
  for(const [id,body] of Object.entries(toys)) {
    const [x,y,k]=toyFit[id]
    art['shabon/m_'+id]=svg(at(50,50,at(-x,-y,body),k),100,100,4/k)
  }
  window.ART = Object.assign(window.ART || {},art)
})()

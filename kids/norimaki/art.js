(() => {
  const ink = '#293953', dark = '#41465a', white = '#fffdf4'
  const svg = (w,h,body,line=3.3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':w===144?' preserveAspectRatio="xMidYMax meet"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink,w=3) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const both = b => b+`<g transform="translate(100 0) scale(-1 1)">${b}</g>`
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const flower = (x,y,c) => at(x,y,repeat(5,i=>`<g transform="rotate(${72*i})">${oval(0,-6,4,5,c)}</g>`)+oval(0,0,3,3,'#ffca55'))
  function shop(goal) {
    const top = goal ? 416 : 218
    const curtain = repeat(5,i=>at(i*76-2,0,
      path('M1 24H75V107Q38 122 1 107Z',i%2?'#368e99':'#419ea4','#306678',2)+
      path('M5 99Q38 111 71 99','none','#ace4ce',2)+flower(38,80,'#fff3ce')))
    const shelf = box(0,123,375,12,3,'#db9255')+box(0,123,375,4,1,'#ffce87')+
      repeat(3,i=>at(65+i*29,0,box(5,90,14,10,3,'#c68050')+box(1,97,22,26,6,['#ffac81','#acded0','#ffe697'][i])+oval(12,109,5,5,white)))+
      repeat(4,i=>at(245,118-i*8,path('M0 -7H58L50 4H8Z',white,'#87bcbf',2)))
    return svg(375,667,box(0,0,375,667,0,'#fff1cc')+
      repeat(10,i=>box(i*42,0,3,top,1,'#f8dfac'))+
      box(0,0,375,28,0,'#d88851')+box(0,22,375,6,0,'#faae67')+
      (goal?curtain+repeat(8,i=>flower(49+i*40,165+(i*47)%110,['#ff9984','#ffcb50','#8ed7bd'][i%3])):shelf)+
      box(0,top,375,667-top,0,'#ffda99')+
      (goal?'':box(0,235,375,15,0,'#d98b53')+box(0,235,375,4,0,'#ffb66c')+box(0,250,375,417,0,'#ffe1ac'))+
      repeat(5,i=>at(0,top+53+i*92,path('M0 0H375M18 16Q60 12 106 16M268 72Q300 69 365 72','none','#f3c58e',2)))+
      [82,187,292].map(x=>oval(x,goal?419:231,goal?43:40,goal?8:4,'#edb375')).join(''))
  }
  const mat = svg(270,300,box(2,3,266,294,6,'#bd8846')+
    repeat(21,i=>at(0,2+i*14,box(2,0,266,13,4,['#f6c367','#ffda86','#ffd077'][i%3],'#bb823a')+
      path('M8 3H260','none','#ffedac',2)+[14,75,194,255].map(x=>box(x,0,5,14,2,'#fff4cf','#cca56a')).join(''))),1)
  const fillings = ['#ffcb32','#85d857','#ff8766']
  function filling(i,x,y,w,h) {
    return at(x,y,box(0,0,w,h,4,fillings[i],ink)+
      (i===2?repeat(7,j=>path(`M${10+j*29} 2q3 12 15 ${h-4}`,'none','#ffcfad',3)):
      path(`M4 5H${w-5}`,'none',i?'#d6f99a':'#fff397',4)+path(`M4 ${h-4}H${w-4}`,'none',i?'#319662':'#f79b22',4)))
  }
  function sheet(i) {
    return svg(230,260,box(2,2,226,256,7,'#344e52',ink)+
      repeat(12,j=>path(`M${9+j*18} ${10+j%3*4}l8 -2`,'none','#55716a',3))+
      box(4,33,222,223,9,white)+
      repeat(15,j=>oval(12+j*14.7,35+j%2,8,6,white)+oval(12+j*14.7,251-j%3,8,6,white))+
      repeat(13,j=>oval(9,43+j*17,6,10,white)+oval(221,43+j*17,6,10,white))+
      repeat(62,j=>at(13+(j*71)%201,46+(j*43)%197,path(j%2?'M0 0Q-1 7 6 6':'M0 4Q6 7 7 0','none','#eee3c9',2.2)))+
      filling(i,6,181,218,28))
  }
  function cut(i) {
    return oval(0,0,17,16,'#304b4c',ink)+oval(0,0,13,12,white)+
      repeat(8,j=>`<g transform="rotate(${45*j})">${oval(0,11,3,2,white)}</g>`)+
      box(-7,-6,14,12,3,fillings[i],['#e69821','#268359','#df6043'][i])+path('M-4 -3h5','none','#fff5bf',1.6)
  }
  function plate(i) {
    return svg(120,70,oval(60,47,58,21,'#83c9da',ink)+oval(60,42,58,21,'#e7fbff',ink)+
      oval(60,43,49,14,'#addfe6')+[[38,20],[80,20],[24,38],[65,38]].map(([x,y])=>
        at(x,y,box(-16,-16,31,32,12,'#426263',ink)+at(6,1,cut(i),.94))).join(''),2.5)
  }
  function roll(i) {
    const end = oval(22,35,20,31,'#344e52',ink)+oval(22,35,15,25,white)+
      box(14,24,16,22,5,fillings[i],ink)
    return svg(240,70,box(22,4,196,62,0,'#344e52',ink)+
      path('M48 14H162M173 14H192','none','#587573',5)+
      repeat(8,j=>path(`M${46+j*20} ${33+j%3*7}l7 -1`,'none','#456162',3))+
      end+'<g transform="translate(240 0) scale(-1 1)">'+end+'</g>')
  }
  function animal(i,happy) {
    const fur = ['#ffc66c',white,'#ee9451'][i], paw = i===1?dark:fur
    const ears = [
      path('M31 20Q15 3 6 31C-5 64 16 65 22 48Z','#bc7046'),
      oval(21,24,15,15,dark,ink),
      oval(25,15,10,10,fur,ink)+oval(25,15,5,5,'#ffbc9c')
    ]
    const face = (i===2?path('M12 43C12 1 88 1 88 43C107 67 80 85 50 85S-7 67 12 43Z',fur):oval(50,48,41,36,fur,ink))+
      (i===0?path('M39 16Q50 11 61 16L56 39H44Z',white,'none'): '')+
      (i===2?both(oval(32,64,23,16,white)):'')+
      both((i===1?oval(31,46,13,14,dark):'')+
        oval(32,46,6.3,7.5,ink)+oval(30,43,2.4,2.4,'white')+oval(23,60,7,4,'#ff9b91'))+
      (i===0?oval(50,62,17,13,white):'')+oval(50,55,5,3.6,ink)+
      (happy?path('M40 62Q50 65 60 62C59 77 41 77 40 62Z','#fc8179',ink,2.3):path('M41 61Q45 67 50 61Q55 67 59 61','none',ink,2.5))
    const teeth = i===2?box(45,63,10,8,2,'white',ink)+path('M50 64v6','none',ink,1.4):''
    const tail = i===2?at(0,happy?0:-22,
      path('M65 115C148 131 153 34 108 34C74 34 74 78 99 78C118 78 118 54 104 58C121 80 89 96 67 89Z',fur)+
      path('M92 42Q84 56 94 67M114 41Q146 70 110 102Q99 111 82 110','none','#a55230',6)+
      path('M125 49Q141 80 115 100','none','#ffd28b',4)):''
    const body = oval(50,94,31,27,fur,ink)+oval(50,99,19,18,white)
    const feet = both(oval(30,117,13,8,paw,ink))
    const arms = happy?path('M26 91C6 94 -3 69 8 66Q15 64 24 76M74 91Q94 93 88 106Q80 113 67 104',paw):
      both(oval(22,95,13,7,paw,ink)+path('M19 101v-3M25 101v-3','none',ink,1.6))
    const bib = happy?at(58,95,cut(i),.91)+oval(75,103,9,8,paw,ink):''
    return svg(i===2?144:100,happy?130:104,tail+(happy?feet:'')+
      (happy?body:path('M19 96Q16 65 50 65Q84 65 81 96Z',fur))+
      both(ears[i])+face+teeth+arms+bib)
  }
  const assets = { 'norimaki/bg':shop(false), 'norimaki/bg_goal':shop(true), 'norimaki/su':mat }
  ;['tamago','kyuri','sake'].forEach((name,i)=>{
    assets['norimaki/'+name] = sheet(i)
    assets['norimaki/'+name+'_m'] = roll(i)
    assets['norimaki/'+name+'_k'] = plate(i)
  })
  ;['inu','panda','risu'].forEach((name,i)=>{
    assets['norimaki/'+name] = animal(i,false)
    assets['norimaki/'+name+'_a'] = animal(i,true)
  })
  window.ART = Object.assign(window.ART || {}, assets)
})()

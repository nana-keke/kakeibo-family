(() => {
  const ink = '#293953'
  const svg = (w,h,b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`
  const oval = (x,y,w,h,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const dot = (x,y,r,c,s) => oval(x,y,r,r,c,s)
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const gold='#ffca55', pink='#ff8996', white='#fffefa'
  const flower = (x,y,c) => pair(dot(x-5,y,5,c)+dot(x,y-5,5,c),2*x)+dot(x,y+5,5,c)+dot(x,y,4,gold)
  const sun = (x,y) => dot(x,y,34,'#ffdf804f')+dot(x,y,24,gold)+dot(x,y,18,'#fff298')
  const cloud = (x,y) => path(`M${x} ${y}c-15 0-13-18 1-17c3-23 34-23 38-3c21-5 24 20 9 20Z`,'#ffffffcf','none')
  const room = box(-5,-5,385,310,0,'#fff1d7')+
    pair(box(0,170,54,128,8,'#eed4b7')+box(0,184,44,46,4,'#fff5e0')+
      box(5,240,38,45,5,'#f8e6cd')+dot(24,253,4,'#dec1a4')+
      box(9,195,10,35,2,'#badcd7')+box(20,201,13,29,2,'#ffc9ae')+
      box(6,141,32,29,6,'#f8c7ab')+oval(20,132,10,18,'#bfdab5')+oval(32,135,8,10,'#abd4ad'),375)+
    box(-5,290,385,385,0,'#ffdfb5')+box(-5,290,385,6,0,'#f3cda1')+
    box(61,89,252,156,12,'#edbf94')+box(63,90,248,148,10,white)+box(54,230,266,11,5,'#fffbef','#e9bf9b')+
    oval(187,295,55,6,'#e8bb8b')+oval(187,607,164,26,'#edbf92')
  const garden = box(-5,-5,385,680,0,'#abebff')+sun(103,126)+cloud(226,113)+cloud(42,205)+
    path('M-5 314Q72 228 194 308Q303 226 380 290V670H-5Z','#89d5a0','none')+
    path('M-5 349Q167 293 380 343V675H-5Z','#c9ed93','none')+
    pair(flower(57,461,white)+flower(93,509,pink)+flower(27,550,gold)+flower(120,273,white),375)+
    [83,187,291].map(x=>oval(x,423,x===187?42:33,6,'#a7d97d')).join('')
  const art = {'tokei/bg':svg(375,667,room),'tokei/bg_goal':svg(375,667,garden)}
  const skies = [
    sun(43,77)+cloud(148,48),
    sun(183,40)+cloud(12,68),
    dot(38,92,26,'#ffea87')+cloud(146,66),
    path('M199 18A27 27 0 1 0 210 61Q177 62 199 18Z','#ffe589','none')+
      [[21,42],[63,21],[92,47],[145,20],[159,74],[44,84]].map(([x,y])=>path(`M${x} ${y-8}l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z`,'#fff5bd','none')).join('')
  ]
  skies.forEach((b,i)=>{
    art['tokei/sora'+i]=svg(230,130,box(0,0,230,130,0,['#ffdbab','#75dafa','#ff9c89','#414d89'][i])+b+
      path('M0 112Q40 79 113 116Q183 81 230 103V130H0Z',['#aada98','#81da9e','#ba989a','#303c69'][i],'none'))
  })
  const bell = path('M64 49L75 65')+path('M17 63Q10 22 51 15Q72 12 83 32Z',gold)+path('M25 42Q29 30 43 26',white,'#fff6ca')
  const marks = Array.from({length:12},(_,i)=>`<g transform="rotate(${30*i} 145 145)">${dot(145,33,i%3?5:8,ink)}</g>`).join('')
  art['tokei/tokei']=svg(290,290,pair(bell,290)+dot(145,145,142,'#58c6ee',ink)+
    path('M37 72Q64 30 110 21','none','#bcf4ff')+dot(145,145,126,white,ink)+marks+
    dot(165,208,5,ink)+dot(199,208,5,ink)+oval(157,217,6,4,pink)+oval(207,217,6,4,pink)+path('M175 216Q182 225 189 216'))
  function animal(id,state){
    const rabbit=id==='usagi', bird=id==='penguin', sleep=state==='3'
    const fur=rabbit?'#fff9ee':bird?'#5687b4':'#e7a36a'
    const paw=bird?gold:fur
    const ears=rabbit?pair(oval(40,30,12,27,fur,ink)+oval(40,29,5,18,'#ffb3b7')):
      bird?'':pair(dot(29,35,16,fur,ink)+dot(29,35,9,'#bd714d'))
    const armsUp=state==='0'||state==='a'
    const holding=['1','2','3'].includes(state)
    const feet=pair(oval(sleep?35:39,125,15,9,paw,ink))
    const body=oval(60,99,36,31,state==='0'?'#8de0d1':fur,ink)+
      (state==='0'?dot(60,101,3,white)+dot(60,113,3,white):oval(60,104,23,21,'#fff3d9'))
    const eyes=sleep?path('M35 65q6 7 12 0'):state==='a'?path('M34 65q7-12 14 0'):
      dot(41,62,7,ink)+dot(39,60,2.4,white)
    const mouth=bird?path('M49 74Q60 62 71 74Q60 86 49 74Z',gold):
      sleep?path('M55 76q5 5 10 0'):state==='1'?oval(60,76,5,5,ink):
      path('M51 73Q60 77 69 73Q60 94 51 73Z',pink)
    const face=ears+oval(60,61,44,37,fur,ink)+
      (bird?path('M60 47C24 12 0 94 60 94S96 12 60 47Z',white,'none'):
      rabbit?'':oval(60,75,19,15,'#ffe2b9')+oval(60,68,5,3,ink))+
      pair(eyes+oval(30,75,8,5,'#ff9398'))+mouth
    const prop=state==='1'?path('M36 109Q30 104 43 89Q60 65 77 89Q99 114 76 115H45Z',white)+box(51,99,18,16,2,ink):
      state==='2'?box(32,98,26,26,3,pink,ink)+box(60,98,26,26,3,gold,ink)+path('M46 97L60 81L75 97Z','#68d7cb'):
      sleep?path('M28 96Q19 80 38 87Q60 92 82 87Q101 80 92 96Q88 106 93 117Q99 132 81 125Q60 122 39 125Q21 132 27 117Q32 106 28 96Z','#c6b6ff')+flower(60,106,white):''
    const arms=pair(armsUp?path('M32 107C6 99 0 66 15 68Q22 69 34 87',state==='0'?'#8de0d1':fur):
      holding?oval(28,104,12,10,fur,ink):oval(26,99,11,14,fur,ink))
    return svg(120,140,feet+body+(armsUp?arms:'')+face+prop+(armsUp?'':arms))
  }
  for(const id of ['usagi','kuma','penguin']){
    for(const state of ['','0','1','2','3','a']){
      art['tokei/'+id+(state?'_'+state:'')]=animal(id,state)
    }
  }
  window.ART = Object.assign(window.ART || {}, art)
})()



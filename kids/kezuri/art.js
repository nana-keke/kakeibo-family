(() => {
  const ink='#293953', navy='#11173d', milk='#fff9df'
  const colors=['#ff577c','#ff993f','#ffe560','#55f5ac','#4ceaff','#ba8aff']
  const [red,orange,gold,mint,sky,violet]=colors
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const group=(t,b)=>`<g transform="${t}">${b}</g>`
  const at=(x,y,b,s=1,a=0)=>group(`translate(${x} ${y}) rotate(${a}) scale(${s})`,b)
  const pair=(b,w=120)=>b+group(`translate(${w} 0) scale(-1 1)`,b)
  const pen=(c,l)=>`stroke="${c}" stroke-width="${l}"`
  const p=(d,f,c='none',l=4)=>`<path d="${d}" fill="${f}" ${pen(c,l)}/>`
  const line=(d,c,l=4)=>p(d,'none',c,l)
  const oval=(x,y,w,h,f,c='none',l=4)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" ${pen(c,l)}/>`
  const dot=(x,y,r,...args)=>oval(x,y,r,r,...args)
  const box=(x,y,w,h,r,f,c='none',l=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${pen(c,l)}/>`
  const star=(x,y,r,c)=>at(x,y,p('M0-11Q2-2 9 0Q2 2 0 11Q-2 2-9 0Q-2-2 0-11Z',c),r/10)
  const pencil=(x,y,a,c)=>at(x,y,
    p('M0 0L21-9H131Q138-9 138-3V4Q138 9 131 9H21Z','#ffe8be','#76555b',2.5)+
    p('M20-8H132Q137-8 137-3V4Q137 8 132 8H20Q27 4 20 0Q27-4 20-8M2 0L11-4V4Z',c)+
    line('M30-4H128','#ffffff88',3)+line('M27 5H132','#47204133',4),1,a)
  const desk=box(0,0,375,667,0,'#ffdfad')+
    repeat(7,i=>at(0,53+i*99,line('M0 0H375','#edbc8b',2)+line('M0 3H375','#fff1cc',3)+
      line('M-5 27Q43 23 83 27M278 69Q320 64 380 69M148 49h35','#f6cb97',3)))+
    at(275,28,box(-49,-49,98,98,2,'#ec8293')+box(-57,-43,98,98,2,'#71ceca')+
      p('M-57-43L41 55H-57Z','#97e4d4')+p('M41 55L8 22H41Z','#dcfff1'),1,17)+
    pencil(213,34,187,'#f47875')+pencil(218,60,175,'#58aedc')+pencil(214,83,180,'#ffc135')+
    at(5,365,box(-70,-65,135,135,2,'#86d5bb')+box(-65,-78,129,129,2,'#ffa48e'),1,-14)+
    pencil(350,255,86,'#ac8add')+pencil(23,142,95,'#7ec989')+
    box(35,104,305,416,20,'#d59e76')+box(35,101,305,414,20,'#fffbed')+
    line('M0 528H375','#c48a67',7)+box(0,531,375,136,0,'#a6dfd9')+
    line('M0 541H375','#ddfff2',4)+
    [84,291].map(x=>oval(x,653,36,7,'#72bfbc')).join('')+
    star(137,539,10,'#fffbd9')+star(244,636,9,'#fffbd9')
  // The frame opening follows goal.kami, with a narrow ivory mat.
  const gallery=box(0,0,375,667,0,'#302a60')+
    repeat(12,i=>box(4+i*33,0,14,371,0,'#393268'))+
    p('M155 0H219L334 362H40Z','#ffeaaa19')+
    box(0,361,375,306,0,'#514582')+box(0,353,375,12,0,'#9175ad')+
    repeat(6,i=>line(`M${i*73} 367l${(i-2.5)*100} 310`,'#423771',3))+
    p('M126 366H249L382 667H-7Z','#9e467a')+
    pair(line('M136 367L13 667','#ffb479',4),375)+
    [88,286].map(x=>oval(x,422,44,9,'#302955')).join('')+
    repeat(4,i=>box(80+i*4,49+i*4,214-i*8,274-i*8,28-i*3,'none','#ffdf6830',9))+
    box(90,59,194,254,21,'#e99335','#88433c',3)+box(94,63,186,246,18,'#ffc649','#fff59e',5)+
    box(101,70,172,232,17,'#fff6cd','#b26434',3)+
    pair(star(97,68,13,milk)+star(97,302,10,milk)+star(58,172,10,gold)+star(72,245,6,sky)+star(43,269,9,violet),374)+
    star(187,37,14,gold)+pair(star(160,32,6,milk),374)
  const stick=p('M6 86L10 64L43 6Q48 0 55 6Q60 10 56 17L23 73Z','#ffdf99',ink,3)+
    p('M7 84L9 75L14 79Z','#995631')+p('M11 64L43 8Q49 1 55 9L23 71Z','#eaa052')+
    line('M17 59L43 14','#fff0b7',4)+line('M23 68L49 23','#bb733b',3)+
    p('M37 20L42 11L56 19L51 28Z','#60d8cf',ink,2.5)

  // Scratch pictures share a midnight ground and scattered flecks of foil.
  const night=box(0,0,291,400,0,navy)+repeat(108,i=>{
    const x=12+(i%9)*33+(i*37%13), y=12+Math.floor(i/9)*34+(i*17%11)
    const c=colors[(i*5+Math.floor(i/9))%6]
    return i%4===0?star(x,y,6+i%5,c):dot(x,y,1.8+i%3,c)
  })
  const rainbow=(d,w)=>colors.map((c,i)=>line(d,c,w*(6-i))).join('')
  const face=(x,y,s=1)=>at(x,y,pair(oval(-17,0,5,7,navy)+dot(-18,-2,2,'white')+oval(-26,10,7,4,red),0)+
    line('M-7 7Q0 16 7 7',navy,3.5),s)
  const bubble=(x,y,r,c)=>dot(x,y,r,'none',c,3)+dot(x-r*.32,y-r*.34,r*.2,milk)
  const waves=(y,c)=>at(0,y,line('M-12 0q20-21 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0',c,7))
  const whale=rainbow('M-38 186Q76 22 195 116',10)+
    p('M111 155Q83 60 25 83C8 35 91 33 111 116C107 41 155 5 179 29C201 60 124 34 111 155Z','#2672cc',sky,6)+
    line('M110 145Q131 57 196 77Q217 84 202 98M101 129Q70 66 46 73',milk,5)+
    [[66,22],[230,51],[151,95],[29,109]].map(([x,y])=>at(x,y,p('M0-12Q-17 10 0 11Q17 10 0-12',sky))).join('')+
    p('M23 238C10 124 158 103 190 200Q207 243 234 203Q187 185 203 140Q236 141 246 168Q252 125 281 123Q296 178 257 203C248 319 59 353 23 238Z','#3479de',sky,7)+
    p('M26 242Q80 280 160 251Q204 236 237 244C190 326 53 327 26 242Z','#afffeb',mint,4)+
    repeat(5,i=>line(`M${53+20*i} ${261-0.3*i*i}q6 21 22 ${25+i*2}`,'#40bccc',3))+
    line('M49 186Q70 159 102 159',milk,7)+face(89,216,1.26)+
    p('M149 226Q221 263 191 278Q159 285 142 244','#4054be',sky,5)+
    star(171,199,12,gold)+bubble(266,279,11,violet)+bubble(245,302,7,sky)+
    colors.slice(0,4).map((c,i)=>waves(323+i*21,c)).join('')
  const burst=(x,y,r,c)=>at(x,y,repeat(12,i=>at(0,0,
    line('M0-17Q4-30 0-42',i%2?c:gold,5)+dot(0,-53,3.5,c),1,i*30))+star(0,0,12,milk),r/55)
  const tower=(x,y,s,c)=>at(x,y,
    box(-27,0,54,119,5,'#51449e',violet,5)+
    line('M0-62V-93',gold,4)+p('M2-92L31-82L2-72Z',red,gold,3)+
    p('M-36 2L0-67L36 2Z',c,gold,5)+line('M-19-13H19',milk,4)+
    box(-10,21,20,34,10,gold,orange,4)+line('M0 26V50',orange,3),s)
  const castle=burst(59,77,54,red)+burst(227,64,59,sky)+burst(247,150,39,mint)+burst(36,161,32,violet)+
    tower(145,160,1.12,red)+pair(tower(51,227,.93,sky),291)+
    p('M73 332V217H94V232H115V217H136V232H155V217H176V232H197V217H218V332Z','#a56be3',gold,5)+
    p('M120 333V298A25 25 0 0 1 170 298V333Z','#523380',orange,6)+
    line('M145 278V331',gold,3)+dot(137,310,3,gold)+dot(154,310,3,gold)+
    pair(box(45,299,14,27,7,mint)+star(96,274,12,milk),291)+
    rainbow('M-6 383Q145 314 297 383',8)+star(145,375,13,milk)
  const dragonPath='M78 133C8 274 264 135 244 245S2 243 48 339Q73 382 161 347'
  const dragon=p('M147 355Q176 285 226 303L204 321Q254 300 274 331Q249 331 231 349L251 366Q195 387 147 355Z',red,orange,5)+
    line('M163 352Q202 331 222 338',gold,10)+
    line(dragonPath,navy,77)+rainbow(dragonPath,11)+
    [[58,178],[110,206],[163,202],[219,206],[240,257],[185,294],[122,299],[62,302],[71,356],[128,357]]
      .map(([x,y])=>star(x,y,9,milk)).join('')+
    pair(line('M79 75Q48 53 53 20M57 42L34 32',gold,10)+
      p('M63 78Q27 49 13 65Q18 98 51 105Z',mint,sky,5),204)+
    p('M44 113C30 48 148 27 159 100Q193 117 165 149Q136 174 70 157Q35 150 44 113Z','#56e4b2',mint,6)+
    p('M81 56L95 26L107 51L134 29L129 62Z',red,orange,4)+
    oval(124,132,51,26,'#fff098',gold,4)+dot(115,122,4,navy)+dot(144,122,4,navy)+
    line('M111 139Q126 151 144 137',navy,4)+
    [78,135].map(x=>dot(x,94,9,navy)+dot(x-2,91,3,milk)).join('')+oval(60,114,11,6,red)+
    line('M87 140C47 166 7 150 18 121M161 141C210 180 272 121 233 109Q210 106 216 124',gold,5)+
    dot(229,60,30,orange,gold,5)+star(228,59,18,milk)
  const wheel=(x,y,r)=>at(x,y,dot(0,0,30,navy,sky,6)+repeat(8,i=>at(0,0,line('M0-9V-25',gold,4),1,45*i))+dot(0,0,10,red,orange,4),r/33)
  const train=p('M69 20A48 48 0 1 0 96 99Q36 92 69 20Z',gold)+
    rainbow('M116 142C104 56 223 103 305 15',7)+
    [ [91,134,12],[115,109,17],[151,84,23],[204,59,27],[263,26,33] ].map(([x,y,r],i)=>
      dot(x,y,r,'#493b93',colors[5-i],4)+star(x,y,r*.65,milk)).join('')+
    at(145,246,
      box(-86,-98,34,80,6,orange,gold,5)+box(-95,-105,52,22,7,red,gold,5)+
      box(17,-103,103,140,9,'#5750ba',violet,6)+box(38,-81,60,55,12,sky,mint,5)+
      line('M68-80V-28',milk,5)+box(5,-116,127,23,11,red,orange,5)+
      box(-107,-45,132,86,30,'#38c5cb',mint,6)+face(-45,-8,1.3)+
      dot(-114,-22,14,gold,orange,5)+star(72,9,19,gold)+
      box(-125,29,256,20,7,red,orange,5)+wheel(-85,65,28)+wheel(-16,65,28)+wheel(73,56,38)+
      line('M-85 65L-16 65L73 56',milk,6)+line('M-165 99H165',sky,7)+
      repeat(10,i=>box(-150+i*32,106,20,9,4,colors[i%6])),1,-9)+
    star(62,380,12,gold)+star(233,367,12,mint)
  const feather=(a,r,i)=>at(145,270,
    p(`M0 0Q-22 -75 -29 ${42-r}C-46 ${-r-14} 46 ${-r-14} 29 ${42-r}Q22 -75 0 0Z`,
      i%2?'#165994':'#236789',mint,4)+
    line(`M0 -15V${51-r}`,sky,4)+
    at(0,34-r,oval(0,0,21,28,colors[i%3],gold,3)+oval(0,5,14,19,violet,navy,3)+dot(0,9,8,navy)+dot(-3,5,3,milk)+
      line('M-17 41L0 58L17 41',mint,4)),1,a)
  const peacock=[0,10,1,9,2,8,3,7,4,6,5].map(i=>feather((i-5)*18,254-122*Math.pow(Math.abs(i-5)/5,1.45),i)).join('')+
    pair(line('M127 340V370L113 379M127 370L136 380',orange,6),290)+
    pair(p('M115 244Q43 237 21 334Q91 346 130 295Z','#6244ae',violet,6)+
      line('M97 273L49 318M93 299L67 321',red,6),290)+
    oval(145,292,59,63,'#1976be',sky,6)+
    repeat(3,i=>at(145,287+i*19,line('M-33 0q11 15 22 0q11 15 22 0q11 15 22 0',colors[i+1],5),1-i*.13))+
    repeat(3,i=>at(145,179,line('M0 0V-46',gold,4)+dot(0,-47,8,red,gold,3),1,(i-1)*29))+
    oval(145,217,51,53,'#36cde6',sky,6)+pair(oval(124,212,16,20,milk)+dot(126,212,8,navy)+dot(124,209,3,milk)+oval(110,231,8,5,red),290)+
    p('M128 233Q145 219 162 233L145 249Z',orange,gold,4)
  const fish=(x,y,s,c)=>at(x,y,p('M-16 0L-30-12V12Z',orange,gold,3)+oval(0,0,19,13,c,gold,3)+dot(8,-2,4,navy)+dot(9,-3,1,milk),s)
  const ship=repeat(4,i=>p(`M${i*78} 0h30l-78 206h-70Z`,'#55ddff18'))+
    waves(12,sky)+fish(67,62,1.1,red)+fish(231,106,.8,mint)+
    [[21,102,9],[98,33,6],[188,65,10],[253,58,13],[45,216,8],[267,188,10],[18,169,5],[231,153,6]].map(([x,y,r])=>bubble(x,y,r,sky)).join('')+
    at(145,245,line('M0-2V-190',orange,9)+p('M3-191L62-175L3-158Z',red,gold,4)+
      p('M-10-144Q-89-108-108-34L-10-46Z','#6556ba',violet,6)+
      p('M11-140Q103-98 105-41L11-48Z','#217fae',sky,6)+
      star(-44,-80,21,gold)+star(52,-83,22,mint)+
      p('M-128-29Q-26-8 128-33L83 46H-79Z','#a34d79',orange,7)+
      line('M-110-10Q0 5 113-14',gold,5)+repeat(5,i=>dot(-76+38*i,17,10,navy,sky,4)),1,-8)+
    pair(line('M34 371Q42 349 25 315M34 350L59 324M26 328L13 323M50 333L49 310',red,9)+
      line('M62 380Q88 352 72 337',mint,8),291)+waves(387,violet)+
    box(99,284,95,66,16,'#823e82',orange,6)+box(110,295,73,36,10,navy,gold,4)+
    repeat(9,i=>dot(107+9*i,325-(i%3)*7,10,i%2?orange:gold,gold,3))+
    p('M92 329H201L194 373H99Z','#c05152',gold,6)+line('M115 331L119 370M178 331L175 370',orange,8)+
    p('M130 343L146 330L162 343L146 361Z',mint,sky,4)+star(159,302,15,milk)+star(205,317,10,gold)

  const animals={
    kuma:['#d99659','#ffdf98','#e85a63'],
    usagi:['#fff8ef','#ffafb0','#e76a92'],
    neko:['#ffa754','#ffcbc0','#47bfb7'],
    tanuki:['#c48358','#734743','#63bd76'],
    hiyoko:['#ffe264','#ff982e','#55badd'],
    buta:['#ffb8b7','#fa868f','#a284df']
  }
  function animal(id,happy){
    const [fur,inner,shirt]=animals[id]
    const chick=id==='hiyoko', pig=id==='buta', raccoon=id==='tanuki'
    const ear={
      kuma:dot(29,40,17,fur,ink)+dot(29,40,9,inner),
      usagi:at(39,33,oval(0,0,12,30,fur,ink)+oval(0,0,5,21,inner),1,-12),
      neko:p('M18 61L19 23Q20 17 26 21L52 40Z',fur,ink)+p('M25 46L26 30L39 41Z',inner),
      tanuki:dot(30,39,15,inner,ink)+dot(30,40,8,fur),
      buta:p('M26 56Q4 36 16 29Q33 20 46 39Z',inner,ink),
      hiyoko:''
    }[id]
    const hand=happy?p('M36 110C21 108 3 90 6 79Q10 68 21 77L41 98Z',fur,ink):
      oval(43,99,11,13,fur,ink)
    const eyes=happy?line('M35 62Q42 49 49 62',ink,4.6):
      oval(42,58,6.7,8.5,ink)+dot(40,54,2.7,'white')
    const mouth=happy?p('M50 74Q60 77 70 74C70 91 50 91 50 74Z','#753846',ink,3)+
      p('M54 82Q60 77 66 82Q60 89 54 82','#ff8a94'):
      line('M54 75Q60 81 66 75',ink,3)
    return svg(120,140,
      pair(oval(43,129,14,8.8,chick?inner:fur,ink))+
      box(31,80,58,47,21,shirt,ink)+star(60,112,10,milk)+
      (happy?pair(hand):'')+pair(ear)+
      oval(60,63,46,33,fur,ink)+
      (chick?p('M50 33Q39 15 57 24Q69 9 72 23L68 32',fur,ink):'')+
      (raccoon?pair(at(40,60,oval(0,0,18,14,inner),1,-23)+oval(42,59,9,10,milk)):'')+
      (id==='neko'?pair(line('M22 69L8 66M23 76L11 80',ink,3)+line('M48 36L51 42','#c86938',4))+line('M60 34V43','#c86938',4):'')+
      (id==='kuma'||raccoon?oval(60,75,19,15,'#ffe9c1'):'')+
      pair(eyes+oval(30,71,8,5,'#ff8985'))+
      (chick?p(happy?'M46 69L60 62L74 69Q60 95 46 69Z':'M47 70L60 63L73 70L60 78Z',inner,ink,3)+line('M49 70H71',ink,2.5):
        pig?at(0,6,mouth)+oval(60,69,15,10,inner,ink,3)+pair(oval(54,69,2.3,4,ink)):
        oval(60,67,5.5,3.8,ink)+mouth)+
      (happy?'':pair(hand)))
  }
  const art={
    'kezuri/bg':svg(375,667,desk),
    'kezuri/bg_goal':svg(375,667,gallery),
    'kezuri/bou':svg(60,90,stick)
  }
  const pictures={kujira:whale,oshiro:castle,ryu:dragon,kisha:train,kujaku:peacock,jugyo:ship}
  for(const [id,body] of Object.entries(pictures)) art['kezuri/e_'+id]=svg(291,400,night+body)
  for(const id of Object.keys(animals)){
    art['kezuri/'+id]=animal(id,false)
    art['kezuri/'+id+'_a']=animal(id,true)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()

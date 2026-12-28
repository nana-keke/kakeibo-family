(() => {
  const ink='#293953', gold='#ffc445', red='#f45144', dark='#394961'
  const svg=(w,h,body,line=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval=(x,y,a,b,c,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const box=(x,y,w,h,r,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const path=(d,c='none',s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}"/>`
  const pair=draw=>[-1,1].map(draw).join('')
  const cloud=path('M16 54C-4 53 0 26 15 27C12 5 39 0 46 17C63 11 72 33 59 41Q60 58 39 54Z','#fff','#d2e6ee')
  const meadow=box(-5,-5,390,680,0,'#a8e4ff','none')+
    oval(189,87,40,40,'#fff3aa','none')+
    '<g transform="translate(22 121) scale(1.3)">'+cloud+'</g><g transform="translate(252 65) scale(1.6)">'+cloud+'</g>'+
    path('M-5 322L80 225Q99 205 118 229L202 323L274 213Q295 183 319 219L390 306V520H-5Z','#94cfce','none')+
    path('M-5 361Q115 247 249 347Q320 298 390 316V670H-5Z','#bce69e','none')+
    path('M-5 401Q150 337 390 392V670H-5Z','#a3d886','none')
  const rails=box(-5,500,390,170,0,'#f6d69d','none')+
    Array.from({length:16},(_,i)=>box(i*25-7,478,15,23,3,'#ac7556','none')).join('')+
    [479,493].map(y=>box(-5,y,390,6,1,'#8496ac','#58697c')).join('')+
    pair(i=>oval(187+i*118,526,21,4,'#ebc587','none'))
  const station=box(22,179,331,234,8,'#ffdfa2','#b57c56')+
    path('M6 193L42 129H333L369 193Z','#52bcb5','#467689')+
    box(5,187,365,16,7,'#348f99','#467689')+
    path('M113 190L187 115L262 190Z','#fff2cc','#af7553')+
    path('M105 190L187 108L270 190','none','#c05746')+
    oval(187,158,23,23,'white','#ad7351')+path('M187 143V158L198 164')+
    box(140,221,94,181,44,'#6898a6','#a36b48')+
    [51,260].map(x=>box(x,230,64,82,12,'#a3e4ef','#bd8356')+path(`M${x+32} 232v78M${x} 270h64`,'none','white')).join('')+
    box(-5,376,390,300,0,'#ffe2ae','none')+
    pair(i=>oval(187+i*104,422,43,6,'#edc28b','none'))+oval(187,421,54,8,'#edc28b','none')
  const tree=x=>`<g transform="translate(${x} 0)">${box(-6,83,12,73,4,'#c79e72')}${path('M0 112L18 90M0 126L-17 106','none','#c79e72')}${path('M-22 110C-57 106 -48 62 -30 58C-29 12 26 8 31 57C62 85 33 122 0 105Q-8 114 -22 110','#70bc79')}${oval(-11,52,9,6,'#a9db81')}</g>`
  const art={
    'sl/bg':svg(375,667,meadow+rails,2),
    'sl/bg_goal':svg(375,667,meadow+station,4),
    'sl/ki':svg(375,160,'<g stroke="none" opacity=".8">'+[0,119,327,375].map(tree).join('')+
      [54,173,263,281].map(x=>path(`M${x} 154v-17`,'none','#60ad65')+oval(x,136,8,7,'#fffbe1')+oval(x,136,4,4,gold)).join('')+'</g>',3),
    'sl/kikan':svg(190,150,
      box(124,95,53,35,6,dark)+path('M161 104L186 133H153Z',red)+
      box(6,22,65,90,6,red)+box(15,32,46,28,6,'#a4edff')+path('M38 33V59M21 49L30 40','none','white')+
      box(2,12,74,13,6,dark)+box(91,33,23,29,10,gold)+
      path('M138 61L136 30L129 20H171L164 30L162 61Z',dark)+box(127,13,46,11,4,dark)+box(135,32,30,7,2,gold,'none')+
      box(63,49,111,60,19,dark)+box(77,50,8,58,3,gold)+box(106,50,8,58,3,gold)+
      path('M89 59H101M120 59H136','none','#8094a9')+
      box(3,105,179,16,5,red)+box(11,110,147,4,2,gold,'none')+
      oval(22,83,19,19,dark)+oval(22,83,15,15,'#fa4728','none')+
      path('M14 92Q9 85 17 80L18 85Q24 80 22 72Q37 88 26 94Q20 97 14 92Z','#ffdc48','none')+
      oval(153,79,32,32,gold)+oval(153,79,27,27,'#fff2ce')+
      pair(i=>oval(153+i*10,75,3.6,5,ink,'none')+oval(153+i*17,84,5,3.5,'#ff9885','none'))+
      path('M145 85Q153 96 161 85')),
    'sl/kyaku':svg(150,95,box(7,37,136,38,9,'#23b6af')+
      box(3,34,144,10,4,gold)+box(4,66,142,9,4,red)+
      [22,48,102,128].map(x=>box(x,49,6,12,3,'#86e3cb','none')).join('')+
      path('M75 45L79 51L87 52L81 58L82 65L75 62L68 65L69 58L63 52L71 51Z',gold,'#31616a'),3),
    'sl/wa':svg(40,40,oval(20,20,18,18,dark)+oval(20,20,14,14,red)+
      '<g stroke="#ffbe61">'+path('M20 7V33M7 20H33M11 11L29 29M11 29L29 11','none','#ffc467')+'</g>'+oval(20,20,5,5,'#fff2ae'),3),
    'sl/kemuri':svg(70,60,cloud,2),
    'sl/sekitan':svg(52,46,path('M3 28L9 12L27 3L43 9L49 26L40 40L17 43Z','#222e43')+
      path('M5 28L11 13L27 5L41 11L29 18L22 30Z','#51637c','none')+path('M14 16L24 11','none','#b2cada')),
    'sl/yama':svg(150,90,path('M7 54L13 34L31 23L42 24L55 13L86 15L98 24L110 20L132 30L143 51Z',dark)+
      path('M17 36L30 29M103 30L111 27L122 33','none','#8293ab')+
      box(9,46,132,38,4,'#e89b50')+path('M11 68H139','none','#ac6639')+box(4,42,142,12,4,'#ffca74')+
      [18,118].map(x=>box(x,52,14,33,2,'#ffce83')+oval(x+7,60,2,2,ink,'none')).join('')),
    'sl/eki':svg(125,70,box(4,24,117,40,4,'#d28c61')+path('M5 44H120M36 28V44M84 28V44M59 44V62','none','#ad694b')+
      path('M3 26L15 6H110L122 26Z','#ffe1a1')+box(3,26,119,9,3,'#ffbc57'),3)
  }
  function friend(id,color,joy,riding){
    const pig=id==='buta', bunny=id==='usagi', bear=id==='kuma'
    const paw=id==='penguin'?'#ffa43e':color
    const ears=pair(i=>{
      const x=60+i*32
      if(bunny) return oval(60+i*19,29,12,26,color)+oval(60+i*19,29,5,18,'#ffb2bd','none')
      if(bear) return oval(x,37,15,15,color)+oval(x,37,8,8,'#f9c27c','none')
      return pig?path(`M${x-i*14} 40q${i*30} -33 ${i*24} 12Z`,'#ff8797'):''
    })
    const body=pair(i=>oval(60+i*19,126,14,10,paw))+
      oval(60,103,32,28,color)+oval(60,109,20,17,'#fff5dc','none')+
      pair(i=>oval(60+i*37,joy?81:102,11,16,color))
    const face=ears+oval(60,65,44,36,color)+
      (id==='penguin'?path('M60 52C34 23 9 86 45 96Q60 101 75 96C111 86 86 23 60 52Z','white','none'):'')+
      pair(i=>oval(60+i*29,73,9,6,'#ff908b','none')+
        (joy?path(`M${60+i*18-7} 64q7 -12 14 0`):oval(60+i*18,61,6,7,ink,'none')+oval(58+i*18,59,2,2,'white','none')))+
      (pig?oval(60,72,13,8,'#ff8295')+pair(i=>oval(60+i*5,72,2,3,ink,'none')):
       bear?oval(60,74,17,13,'#ffe2ad','none')+oval(60,70,6,4,ink,'none'):
       bunny?oval(60,70,4,3,ink,'none'):path('M50 72Q60 62 70 72L60 79Z',gold))+
      path('M51 82Q60 90 69 82Q60 101 51 82Z','#ed655d')
    if(riding) return svg(60,60,'<g transform="translate(0 -1) scale(.5)">'+box(30,83,60,36,12,color)+face+'</g>',4)
    return svg(120,140,body+face,4)
  }
  for(const [id,color] of Object.entries({buta:'#ffb3be',usagi:'#fffdf4',penguin:'#446593',kuma:'#df9559'})){
    art['sl/'+id]=friend(id,color,false,false)
    art['sl/'+id+'_a']=friend(id,color,true,false)
    art['sl/'+id+'_n']=friend(id,color,false,true)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()

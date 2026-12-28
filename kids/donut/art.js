(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const oval = (x,y,a,b,color,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}" stroke="${s}"/>`
  const path = (d,color='none',s=ink) => `<path d="${d}" fill="${color}" stroke="${s}"/>`
  const box = (x,y,w,h,r,color,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${s}"/>`
  const repeat = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const star = (x,y,r,c) => path(`M${x} ${y-r} q1 ${r-1} ${r} ${r} q-${r-1} 1 -${r} ${r} q-1 -${r-1} -${r} -${r} q${r-1} -1 ${r} -${r}`,c,'none')
  const art = {}
  art.bg = svg(375,667,
    box(0,0,375,667,0,'#fff5dc') +
    repeat(10,i=>box(i*42-12,0,20,185,0,'#ffedcf')) +
    repeat(2,i=>{
      const x = 52+i*226
      return box(x-7,120,103,10,5,'#f2cc9f') +
        repeat(2,j=>{
          const left=x+j*45
          return box(left,78+j*11,36,42-j*11,10,'#fffdf2','#edd5b6')+
            box(left+3,71+j*11,30,9,4,j?'#fac2aa':'#a6dcd4')+
            oval(left+18,102,8,7,j?'#ffdac0':'#ffe6aa')
        })
    }) + box(0,178,375,54,0,'#d6f1e7') +
    repeat(8,i=>path(`M${i*54} 180v50`,'none','#c1e6dc')) +
    box(0,230,375,437,0,'#ffdda6') + box(0,230,375,9,0,'#efbb83') +
    repeat(5,i=>path(`M0 ${287+i*86}h375`,'none','#f9ce95')) +
    oval(187,237,51,6,'#edbb83'))
  art.bg_goal = svg(375,667,
    box(0,0,375,667,0,'#ffedc4') + box(0,141,375,235,0,'#ffc18f') +
    box(0,175,375,151,0,'#fff9e3') +
    box(37,188,301,122,17,'#a8e2e6','#e79779') +
    path('M56 262l52-54m-28 59 29-30M272 256l43-44','none','#d5f5ee') +
    box(125,171,125,210,14,'#ed9276') + box(136,184,103,183,10,'#89cbd6') +
    repeat(9,i=>path(`M${i*45-15} 83h45l${(i-4)*3} 67q-24 43-48 0Z`,i%2?'#fff9df':'#ff8280','#de7064')) +
    oval(187,87,72,67,'#fff6dc','#cb765c') +
    path('M132 87a55 49 0 1 0 110 0a55 49 0 1 0-110 0M168 87a19 16 0 1 1 38 0a19 16 0 1 1-38 0','#ff91a7','#914e49') +
    path('M148 72l9-8m30-11 9 4m25 15 5 9m-21 31-7 5m-39-14 9 5','none','#fffbe5') +
    box(0,369,375,298,0,'#ffe0ac') + repeat(3,i=>oval(83+104*i,i===1?407:422,48,8,'#efba8c')) +
    [[61,224],[109,264],[268,240],[315,208],[45,465],[322,478]].map(([x,y],i)=>star(x,y,10+i%2*4,i%2?'#ff8066':'#ffbc26')).join(''))
  function cook(kind,happy) {
    const bear=kind==='kuma', pig=kind==='buta'
    const fur=bear?'#e9a563':pig?'#ffb9b8':'#fff9e6'
    const skin=bear||pig?fur:'#ffdaac'
    const accent=bear?'#36b6ae':pig?'#f86a76':'#739de6'
    const ears=bear?oval(25,55,17,17,fur,ink)+oval(25,55,9,9,'#cd7055'):
      pig?path('M36 49Q5 28 9 56T28 70Z',fur)+path('M16 53l6 8','none','#ed8085'):
      oval(17,73,13,10,skin,ink)
    return svg(120,140,
      pair(oval(40,126,13,8,skin,ink)) +
      box(26,88,68,39,19,accent,ink) + box(39,99,42,27,9,'#fffdfa',ink) +
      pair(happy?path('M30 117C12 116 0 95 6 88Q14 79 23 96L34 102',skin):
        oval(23,114,12,11,skin,ink)) +
      pair(ears) +
      (bear||pig?oval(60,75,49,35,fur,ink):
        path('M19 89C3 82 6 62 19 58Q16 38 38 39Q58 22 78 39Q103 37 101 58C118 65 114 87 102 90Q98 110 78 106Q60 119 42 106Q22 110 19 89Z',fur)+oval(60,79,38,27,skin)) +
      path('M33 47L32 35C10 30 18 5 42 12C49 0 71 0 78 12C102 5 110 30 88 35L87 47Q60 41 33 47Z','#fffefa') +
      path('M34 36Q60 30 86 36M47 22l2 9m23-9-2 9','none','#c6dce6') +
      pair(oval(38,74,6,7,ink)+oval(36,72,2,2,'white')+oval(31,87,8,5,'#ff8584')) +
      (pig?oval(60,84,13,8,'#ff8b9c',ink)+pair(oval(55,84,2,3,ink)):
        oval(60,86,16,13,'#fff0cf')+oval(60,81,6,4,ink)) +
      (happy?path('M51 94Q60 96 69 94Q61 110 51 94Z','#ff737b'):path(pig?'M55 96q5 5 10 0':'M53 89q7 8 14 0')))
  }
  for (const id of ['kuma','buta','hitsuji']) {
    art[id]=cook(id,false)
    art[id+'_a']=cook(id,true)
  }
  art.nabe=svg(310,260,
    oval(155,240,109,18,'#e9ae77') +
    path('M11 104L23 160C40 286 270 286 287 160L299 104Z','#e95349') +
    path('M29 145C49 246 262 246 281 145Q155 232 29 145','#ff8070','none') +
    oval(155,105,144,102,'#fff3d1',ink) +
    oval(155,105,130,92,'#ffbd22','#b96832') +
    oval(155,110,128,86,'#ffdc51') +
    path('M51 69Q68 40 106 33M207 177Q225 172 239 159','none','#fff8ab') +
    [[46,107,6],[59,129,3],[115,32,4],[168,29,6],[181,38,3],[262,125,5],[244,144,3],[95,167,5]].map(([x,y,r])=>oval(x,y,r,r,'#ffef87','#f7b52b')).join('') +
    path('M27 117C-4 109-6 147 25 151L35 148Z M283 117C314 109 316 147 285 151L275 148Z','#80d4cf'))
  art.ami=svg(320,90,
    oval(160,78,150,11,'#eab67e') +
    box(11,13,298,69,20,'#8ab8c6',ink) +
    box(10,5,300,69,19,'#fff5d8',ink) +
    repeat(19,i=>path(`M${25+i*15} 16v47`,'none','#abc6ca')) +
    repeat(4,i=>path(`M21 ${18+i*14}h278`,'none','#abc6ca')) +
    box(17,12,286,55,13,'none','#789cac'),3)
  const glaze=['#754032','#ff88a4','#fffdf0']
  ;['choco','ichigo','shiro'].forEach((name,i)=>{
    art['bowl_'+name]=svg(230,150,
      oval(115,137,72,12,'#ecb57d') +
      path('M6 50C11 94 46 144 115 144S219 94 224 50Z','#6ccbc7') +
      path('M31 92Q115 138 199 92Q116 164 31 92','#44b1b4','none') +
      oval(115,50,109,46,'#fff8da',ink)+oval(115,50,96,38,glaze[i],ink)+
      path('M44 38Q61 25 89 24M149 72q16-2 27-9','none',['#bc7960','#ffd3d8','#f1dcb6'][i]))
  })
  const hole='M30 45a15 12 0 1 0 30 0a15 12 0 1 0-30 0'
  const ring='M3 45C3 21 21 6 45 6S87 22 87 45S69 84 45 84S3 69 3 45Z'
  function donut(base,top,colors) {
    const icing='M4 40C6 20 23 6 45 6S84 20 86 40Q88 55 78 54C70 53 77 68 65 67S57 77 44 76S33 64 23 66S20 51 12 53Q3 53 4 40Z'
    return svg(90,90,`<g fill-rule="evenodd">${path(ring+hole,base)}
      ${path(icing+hole,top,colors.length?'#783f38':'none')}
      ${path('M16 33Q21 21 34 19','none',colors.length?'#ffdfcd':'#fff4c7')}
      ${colors.length?[[15,44],[27,29],[45,18],[61,24],[74,39],[63,54],[47,66],[29,56]].map(([x,y],i)=>
        `<path d="M${x} ${y}l${i%2?4:-3} ${i%2?3:4}" stroke="${colors[i%colors.length]}" stroke-width="4.5"/>`).join(''):''}</g>`,3.5)
  }
  art.nama=donut('#efc491','#fff1ce',[])
  art.yake=donut('#ce6b25','#ffad39',[])
  art.d_choco=donut('#efa141',glaze[0],['#fff7df'])
  art.d_ichigo=donut('#efa141',glaze[1],['#fff4ab','#35afbc','#fff','#b54668'])
  art.d_shiro=donut('#efa141',glaze[2],['#3b83dc','#5ecce7'])
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(
    Object.entries(art).map(([name,body])=>['donut/'+name,body])))
})()



(() => {
  const ink = '#293953'
  const svg = (w,h,s,line=3.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`
  const path = (d,c='none',stroke=ink,w=3.5) => `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
  const paint = (d,c) => path(d,c,'none')
  const oval = (x,y,a,b,c,l='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${l}"/>`
  const at = (x,y,s,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`
  const pair = s => s+`<g transform="translate(130 0) scale(-1 1)">${s}</g>`
  const each = (a,f) => a.map(f).join('')
  const fruit = [
    path('M25 13C7 4-3 26 10 45Q16 53 25 49Q36 54 42 42C53 20 40 5 25 13Z','#ff5049',ink,2.8)
      +paint('M9 37Q20 50 35 40Q42 34 43 25Q44 39 35 47Q31 50 25 47Q15 52 9 37','#da334b'),
    oval(25,31,22,19,'#ffac22',ink)+paint('M5 32Q10 43 25 43Q38 43 45 29Q45 47 26 48Q8 48 5 32','#f68421')
      +paint('M15 14L22 13L25 10L29 13L35 14L28 16L24 19L22 16Z','#50893d'),
    path('M25 10C14 10 17 20 9 26C-3 40 11 51 25 51C41 51 52 39 41 26C33 19 36 10 25 10Z','#f6db56',ink,2.8)
      +paint('M7 35Q12 46 28 44Q42 42 42 31Q47 44 30 49Q11 51 7 35','#e6ad31')
  ].map((s,i)=>s+path(i===2?'M25 12Q24 6 21 3':'M25 15Q25 8 21 4','none',ink,3)
    +path('M24 10Q28 0 41 3Q37 14 24 10Z','#74ca53',ink,2.3)
    +path(i===2?'M13 33L16 29':'M11 26Q12 21 16 20','none','#fff4ce',4)
    +(i?each([[31,36],[37,32],[36,39]],([x,y])=>oval(x,y,1.3,1.3,i===1?'#e57819':'#bc8632')):''))
  const lip = 'M10 28C10 37 41 44 80 44S150 37 150 28'
  const back = oval(80,28,70,16,'#ad633d',ink)+oval(80,29,62,11,'#784437')
    +path('M10 28C10 7 150 7 150 28','none','#ffce74',4)
  const front = path(lip+'L139 79C135 102 25 102 21 79Z','#ec9b49')
    +paint('M19 51Q79 72 141 51L135 78Q127 95 80 94Q31 93 24 79Z','#d47a40')
    +each([0,1,2],j=>each(Array.from({length:6},(_,i)=>i),i=>{
      const x=80+(i-2.5)*(20-j*1.45)
      return at(x,53+j*14-0.0038*(x-80)**2,`<g transform="rotate(${(80-x)*.42})">${path('M-6 0H6','none',(i+j)%2?'#ffc56b':'#f4a34a',9)}</g>`)
    }))
    +path(lip+'L148 39C144 60 16 60 12 39Z','#ffcd72')
    +path('M28 46l3-6M49 51l3-6M72 53l3-6M95 53l3-7M117 50l3-7M137 45l3-7','none','#c27536',3)
  const animals = {}
  function guest(id,happy) {
    const elephant=id==='zou', monkey=id==='saru', pig=id==='buta', squirrel=id==='risu', panda=id==='panda'
    const fur={zou:'#90cfee',saru:'#b97950',buta:'#ffb5bb',risu:'#ef9949',panda:'#fffdf3'}[id]
    const limb=panda?ink:fur, cream='#ffebc5'
    const tail=squirrel?path('M44 134C-8 138-5 65 21 67C48 69 19 100 47 102Z',fur)
      +paint('M19 72Q-4 103 32 125Q9 100 24 80Z',cream):
      monkey?path('M43 125C0 142-2 91 18 98Q28 102 19 109','none',ink,13)
        +path('M43 125C0 142-2 91 18 98Q28 102 19 109','none',fur,6):''
    const body=path('M31 121Q29 84 65 83Q101 84 99 121Q98 143 65 143Q32 143 31 121Z',fur)
      +oval(65,119,21,20,panda?'#fffdf3':cream)
      +pair(oval(41,135,16,11,limb,ink)+oval(40,137,8,5,panda?'#53617a':'#ffe1bf'))
    const ears=pair(elephant?oval(27,57,24,34,fur,ink)+oval(25,58,15,23,'#ffc4bc'):
      pig?path('M21 43Q8 6 17 8Q37 9 45 24Z',fur)+paint('M21 32L18 15L36 23Z','#eb7a90'):
      squirrel?path('M24 40Q12 17 26 4Q45 11 44 32Z',fur)+paint('M26 30Q22 18 27 12L38 26Z','#a85037'):
      panda?oval(29,27,19,19,ink):
      oval(20,60,17,20,fur,ink)+oval(20,60,10,12,'#ffbf92'))
    const head=path(elephant?'M23 61C23 0 107 0 107 61Q110 98 65 98Q20 98 23 61Z':
      'M16 61C16 0 114 0 114 61C123 116 7 116 16 61Z',fur)
    const markings=monkey?paint('M65 44C43 20 20 45 30 66C7 105 123 105 100 66C110 45 87 20 65 44Z',cream)
      +path('M48 19Q52 8 68 6L64 13Q77 8 84 21',fur):
      squirrel?pair(paint('M65 78Q37 54 19 69Q20 96 65 97Z',cream)
        +paint('M42 22Q49 18 55 18L52 44Z','#a35235'))+paint('M60 17H70L65 40Z','#a35235'):
      panda?pair(`<ellipse transform="rotate(28 43 59)" cx="43" cy="59" rx="15" ry="19" fill="${ink}" stroke="none"/>`):
      elephant?path('M55 31Q65 27 75 31M59 37Q65 35 71 37','none','#559fc9',3):''
    const face=pair(oval(elephant?35:33,76,happy?11:9,happy?7:5,pig?'#fa7686':'#ff9989')
      +(happy?path('M36 61Q43 49 50 61','none',panda?'white':ink,4.5):
        (panda?oval(44,59,8,10,'white'):'')+oval(44,59,5.6,7.6,ink)+oval(42.5,56,2.1,2.3,'white')))
    const nose=elephant?path('M55 70C54 83 55 108 74 108Q96 108 92 88Q85 83 78 87Q78 94 73 92L74 70',fur)
      +path('M61 78h7M62 85h6','none','#529abd',2.6):
      (pig?oval(65,71,16,11,'#ff8694',ink)+pair(oval(59,71,2.4,4,ink)):
      path('M59 70Q65 67 71 70Q70 75 65 76Q60 75 59 70Z',ink))
      +(happy?path('M56 84Q65 87 74 84Q66 99 56 84Z','#fa6863',ink,2.5):
      path('M58 85Q65 92 72 85','none',ink,3))
    const paws=happy?pair(oval(40,101,12,13,limb,ink)):
      pair(path('M44 112Q21 87 12 104Q7 119 37 126Z',limb)+oval(23,109,7,5,panda?'#788298':'#ffdab0'))
    return svg(130,150,tail+body+ears+head+markings+face+nose+
      (happy?at(65,elephant?107:98,path('M-18 0Q0 8 18 0Q14 17 0 17Q-15 17-18 0Z','#ffcf54')+paint('M-14 3Q0 9 14 3Q0 20-14 3','#fff8d7')):'')+paws)
  }
  for(const id of ['zou','saru','buta','risu','panda']){
    animals['kazoe/'+id]=guest(id,false)
    animals['kazoe/'+id+'_a']=guest(id,true)
  }
  const flower = (x,y,k) => at(x,y,each([0,72,144,216,288],a=>
    `<g transform="rotate(${a})">${oval(0,-5,3.6,5,'#fffbee')}</g>`)+oval(0,0,4,4,'#ffbc36'),k)
  const sky=paint('M0 0H375V667H0Z','#b4eafa')
    +each([[0,133],[281,104],[127,63]],([x,y])=>at(x,y,paint('M0 0Q-5-23 21-21C33-59 77-43 77-22Q104-25 107 0Z','#fffef1')))
  function meadow(y){
    return at(0,y,paint('M0-104Q90-146 248-42L375-103V400H0Z','#9bdca4')
      +paint('M0-25Q256-153 375-116V400H0Z','#75c699')
      +each([5,55,315,373],(x,i)=>at(x,-11,
        path('M-6 9V-62H6V9Z','#b57e54','#688975',2)
        +path('M-39-69Q-47-93-28-102C-23-145 29-137 32-102C63-71 30-42 5-53Q-26-41-39-69Z','#55b582','#489779',2)
        +paint('M-38-81Q-39-97-26-101Q-13-149 26-106Q33-75 5-81Q-17-62-38-81','#88ce6b'),i%2?.72:1))
      +paint('M0-4Q96-17 188-3T375-8V400H0Z','#c9e882')
      +paint('M0 98Q130 57 375 97V400H0Z','#b5df76')
      +each([[47,31],[308,42],[335,141],[26,194],[161,204],[281,219],[84,7],[217,89],[12,74],[323,197]],([x,y],i)=>
        at(x,y,paint('M-12-6Q-4-6 0 0Q0-12 6-11L5 0Q10-6 16-5Q3 8-12-6','#83bf61')+(i%3?'':flower(5,-10,.85)))))
  }
  const tree=oval(187,476,91,13,'#96c861')
    +path('M129 477Q167 455 157 358Q150 315 89 285L111 259L169 302L177 246H216L210 317Q245 297 272 258L293 282Q254 326 216 350Q208 446 246 474Q217 471 207 466Q191 485 167 469Z','#bb7543')
    +paint('M139 472Q173 442 158 342L178 353Q183 447 159 466Z','#e49d57')
    +path('M190 441Q182 401 192 364M199 420l1 14M142 315l23 19','none','#915738',5)
    +path('M23 199Q4 152 47 129Q46 85 105 84Q130 43 182 63Q228 40 260 77Q318 68 326 125Q370 144 351 202Q378 256 331 279Q318 319 262 306Q230 346 181 316Q129 346 98 309Q47 320 39 277Q1 257 23 199Z','#389862')
    +paint('M25 199Q8 154 50 131Q49 87 107 87Q133 46 182 66Q227 44 259 80Q318 71 323 128Q365 146 348 202Q348 275 302 272Q269 305 231 278Q193 312 151 278Q99 298 80 266Q18 270 25 199','#65bf59')
    +paint('M26 170Q31 141 52 132Q49 90 108 89Q135 47 183 67Q227 44 258 81Q307 74 319 116Q280 95 257 112Q204 78 175 102Q135 85 114 116Q76 106 62 146Z','#98d956')
    +each([[68,117],[108,91],[184,79],[266,109],[330,181],[119,261],[173,294],[240,269],[42,191],[190,165],[302,293],[104,215],[256,194],[154,155]],([x,y],i)=>
      at(x,y,paint('M0 0Q-16 0-16-13Q-2-14 0 0Q3-17 17-16Q15-2 0 0',i%2?'#419f53':'#b2e669'),.8))
  const blanket=paint('M24 327H351L439 667H-64Z','#fff0cb')
    +each([47,103,159,215,271,327],x=>paint(`M${x-12} 327h24L${x*1.5-76} 667h-36Z`,'#ffceae'))
    +each([354,407,471,548,636],(y,i)=>`<g opacity=".43">${paint(`M${24-(y-327)*.255} ${y}H${351+(y-327)*.255}l9 ${24+i*4}H${15-(y-327)*.255}Z`,'#ff9980')}</g>`)
  const picnic=sky+meadow(251)+blanket
    +oval(187,299,122,15,'#93c768')
    +at(83,191,back,1.3)
    +each([[160,132],[121,168],[201,166],[81,198],[160,190],[239,198],[120,215],[200,215]],([x,y],i)=>at(x,y,fruit[[0,2,1,0,0,2,1,0][i]],1.1))
    +at(83,191,front,1.3)
    +each([84,187,291],x=>oval(x,420,40,7,'#db9e79'))
    +each([[52,191],[106,133],[250,127],[320,185],[66,282],[304,274]],([x,y])=>at(x,y,paint('M0-16Q2-2 12 0Q2 2 0 16Q-2 2-12 0Q-2-2 0-16','#fffbd1')))
  window.ART = Object.assign(window.ART || {}, {
    ...animals,
    'kazoe/bg':svg(375,667,sky+meadow(430)+tree+oval(101,597,55,9,'#91c460')+oval(262,624,68,10,'#91c460')),
    'kazoe/bg_goal':svg(375,667,picnic),
    'kazoe/m_ringo':svg(50,54,fruit[0],2.8),
    'kazoe/m_mikan':svg(50,54,fruit[1],2.8),
    'kazoe/m_nashi':svg(50,54,fruit[2],2.8),
    'kazoe/fuki':svg(210,80,path('M36 3H174C217 3 217 68 174 68H45Q32 77 10 77Q21 70 22 64C-9 48 0 3 36 3Z','#fffef5')),
    'kazoe/maru':svg(40,40,oval(20,20,18,18,'#ffedc6','#e3bd83'),2),
    'kazoe/kago_oku':svg(160,100,back),
    'kazoe/kago':svg(160,100,front)
  })
})()

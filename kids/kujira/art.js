(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const oval = (x,y,w,h,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${s}"/>`
  const both = (a,w=120) => a+`<g transform="translate(${w} 0) scale(-1 1)">${a}</g>`
  const eye = (x,y,r) => oval(x,y,r,r,ink)+oval(x-r*.28,y-r*.35,r*.31,r*.31,'white')
  const cloud = 'M23 57C-4 57 -5 22 21 22C26 1 54 -5 66 14C81 10 90 21 90 28C109 33 104 57 84 57Z'
  const sky = 
    Array.from({length:51},(_,i)=>{
      return path(`M0 ${i*10}H375V667H0Z`,`rgb(${158+i},${226+Math.round(i*.46)},255)`,'none')}).join('')
  const sea = path('M0 500H375V667H0Z','#66dce6','none')+
    path('M0 546Q65 528 145 548T300 544T400 542V667H0Z','#41cbdc','none')+
    path('M0 616Q80 590 180 616T375 606V667H0Z','#78e4e9','none')+
    path('M12 518h34m10 0h8m215 14h55M22 580h23m257 15h39M58 645h48m161 -3h24','none','#baf6f6')
  const island = path('M0 500Q37 472 93 500M38 494Q41 466 31 460','none','#91d8bf')+
    path('M0 500Q42 466 94 500M32 462Q15 470 12 465Q19 453 30 458Q22 445 18 449Q34 441 34 457Q50 447 54 461Z','#91d8bf','none')+
    path('M285 494H332L324 501H293Z','#efb9a2','none')+
    path('M307 490V450L283 490ZM311 490V463L329 490Z','#fffdf1','none')
  const rainbow = ['#ff999f','#ffc380','#ffeb86','#92e2bb','#87ccff','#c6b6f8'].map((c,i)=>
    `<path d="M${-25+i*17} 305A${213-i*17} ${213-i*17} 0 0 1 ${401-i*17} 305" stroke="${c}" stroke-width="18" fill="none"/>`).join('')
  const plaza = path('M0 330Q36 298 66 344Q99 331 111 383Q138 353 159 386Q190 366 219 390Q252 348 272 383Q276 337 315 345Q340 296 375 326V667H0Z','#fffefd','none')+
    path('M0 485Q46 435 101 489Q165 442 225 482Q312 428 375 473V667H0Z','#e0f5ff','none')+
    [83,187,291].map(x=>oval(x,422,37,6,'#cdeafa')).join('')
  const art = {
    'kujira/bg':svg(375,667,sky+island+sea),
    'kujira/bg_goal':svg(375,667,sky+rainbow+plaza),
    'kujira/kumo':svg(104,60,path(cloud,'#c9edff','#69b4dc')+
      path('M4 36Q7 23 23 24C29 1 54 1 65 17Q83 12 88 30Q104 35 97 45Q72 54 47 48Q7 55 4 36','white','none'),3)
  }
  function whale(face) {
    const body = 'M4 81C4 24 53 4 110 6C181 4 175 95 211 78C196 58 206 39 216 35Q229 31 227 55C246 39 256 64 238 79C227 89 216 87 211 99C191 142 115 150 68 142Q4 133 4 81Z'
    const eyes = face==='a'?path('M39 55Q49 40 59 54M121 54Q131 40 141 55'):eye(49,51,8)+eye(131,51,8)
    const mouth = face==='m'?oval(90,65,5,5,ink):face==='a'?
      path('M72 59Q90 64 108 59C105 85 75 85 72 59Z','#ff7580'):path('M78 60Q90 73 102 60')
    return svg(250,150,path(body,'#51b6f5')+
      path('M14 104C37 69 94 92 142 100Q176 107 204 106C181 141 46 166 14 104Z','#fffbed','none')+
      path(body)+path('M27 40Q38 25 58 21','none','#b1ebff')+
      oval(125,8,12,4,'#236399',ink)+eyes+
      both(oval(33,68,face==='m'?21:13,face==='m'?16:8,'#ff959e'),180)+mouth+
      path('M158 89C197 96 180 143 161 121Q151 108 149 102','#399ee4')+
      path('M7 129q15 8 29 2m161 -5q15 5 27 -4','none','#b2f5fa'))
  }
  art['kujira/kujira']=whale('')
  art['kujira/kujira_m']=whale('m')
  art['kujira/kujira_a']=whale('a')

  function friend(id,happy) {
    const bird=id==='penguin', bunny=id==='usagi', cat=id==='neko'
    const fur={penguin:'#38648a',rakko:'#bd8056',usagi:'#ffede9',neko:'#ffbd61'}[id]
    const paw=bird?'#ffaf39':fur
    let ears=''
    if(bunny) ears=both(path('M28 49C5 -7 48 -15 50 44Z',fur)+oval(36,25,5,15,'#ffabb4'))
    if(cat) ears=both(path('M15 51L18 14Q20 7 27 12L50 30Z',fur)+path('M23 34L24 20L38 30Z','#f78679','none'))
    if(id==='rakko') ears=both(oval(23,37,13,13,fur,ink)+oval(23,37,7,7,'#894e43'))
    const head=oval(60,bunny?64:56,46,bunny?34:41,fur,ink)
    const mask=bird?path('M60 43C25 10 0 90 60 92C120 90 95 10 60 43','white','none'):
      id==='rakko'?oval(60,68,30,20,'#ffe2b6'):cat?path('M50 19l3 13m13 -13l-2 13M19 64l10 2m72 -2l-10 2','none','#cd7638'):''
    const smile=happy?path('M49 68Q60 71 71 68C70 87 50 87 49 68Z','#ff7780'):
      path('M51 69Q60 79 69 69')
    const nose=bird?path('M49 64Q60 54 71 64L60 71Z','#ffbb40'):
      oval(60,62,5,3.5,ink)
    const arms=both(path(happy?'M29 101C2 95 -5 54 12 60Q20 64 30 79':'M29 82C-2 90 9 118 24 104L34 94',fur))
    const feet=both(oval(40,125,15,11,paw,ink))
    const ring=cat?oval(60,108,54,17,'#ff656e',ink)+
      both(path('M26 98L22 116L35 120L38 100Z','white','none'))+
      path('M43 105Q60 110 77 105','none','#ffbdb4'):''
    return svg(120,140,feet+oval(60,99,36,30,fur,ink)+oval(60,105,24,20,'#fff6d9')+
      ears+head+mask+both(eye(40,55,6)+oval(30,68,8,5,'#ff939c'))+smile+nose+ring+arms,4.5)
  }
  for(const id of ['penguin','rakko','usagi','neko']){
    art['kujira/'+id]=friend(id,false)
    art['kujira/'+id+'_a']=friend(id,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()


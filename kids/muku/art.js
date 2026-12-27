(() => {
  const ink = '#293953'
  const art = {}
  function add(name,w,h,body,line=4) {
    const fit = w===375 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['muku/'+name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${fit}><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  }
  const p = (d,c='none',s=ink,width=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${width}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,k,body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
  const pair = (w,body) => body+`<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const cream='#fff4cf', white='#fffef1'
  function grove(goal) {
    let scene = p('M0 0H375V667H0Z','#b8edfa','none')
    scene += e(195,208,176,119,'#e0f9ed')
    scene += at(106,101,1,p('M0 0Q-4-19 17-17C25-47 63-43 68-18Q95-22 95 0Z',white,'none'))
    scene += pair(375,p('M0 99Q63 134 47 312H9Q40 168 0 142Z','#c69b6c','none')+
      p('M0 0H122Q98 24 57 27Q89 37 96 75Q53 68 27 44Q38 93 0 127Z','#60c69a','none')+
      p('M0 140Q47 122 66 193Q114 153 132 234Q163 204 195 288V357H0Z','#92dc99','none')+
      p('M0 212Q41 180 53 254Q97 209 119 276Q158 248 191 312V365H0Z','#54bc88','none')+
      [ [44,245],[83,258],[63,271] ].map(([x,y])=>e(x,y,6,6,'#ffdf83')).join(''))
    scene += goal ? p('M0 305Q180 252 375 305V667H0Z','#c2eb92','none')+e(187,412,107,16,'#98d582') :
      p('M-5 302H380V680H-5Z','#ffe0aa','#a87351',5)+
      p('M0 313H375M0 451H375M0 600H375','none','#fff0c8',6)+
      p('M0 446H375M0 595H375M14 366Q48 359 81 365M291 403Q319 397 367 400M115 636Q167 629 213 635','none','#f3bf89',3)+
      e(187,581,96,14,'#edb882')
    scene += pair(375,p('M0 667V557Q29 570 26 624Q42 590 63 597Q61 637 38 651L84 667Z','#64c795','none')+
      p('M0 0H184Q160 35 111 20Q126 35 131 51Q83 49 49 22L0 64Z','#339f7c','none'))
    add(goal?'bg_goal':'bg',375,667,scene)
  }
  grove(false)
  grove(true)

  // Each side reaches past the centre seam under the last strip.
  function fruit(name,top,left,right,base,flesh,detail,colors,accent) {
    const [outer,middle,lining]=colors
    add(name,200,250,flesh+detail+base)
    add(name+'_k0',200,250,p(top+left+'L105 226L105 55Z',outer)+accent)
    add(name+'_k1',200,250,p(top+right+'L95 226L95 55Z',outer))
    add(name+'_k2',200,250,p(top+middleShape[name],middle)+p(glint[name],'none',lining,7))
    add(name+'_m',90,70,p('M5 47Q21 48 34 23C48-4 84 8 85 33C87 59 58 68 33 61Q14 59 5 47Z',outer)+
      p('M5 47Q28 55 47 31Q62 12 76 29Q85 44 64 51Q50 55 45 45Q30 60 5 47Z',lining)+
      p('M45 45Q57 29 65 39','none',ink,3)+p('M42 23Q49 15 58 16','none',middle,5))
  }
  const middleShape={
    banana:'C115 57 153 115 127 221Q105 237 75 221C104 151 90 84 88 48Z',
    toumorokoshi:'C136 65 142 164 111 229H88C61 160 67 66 100 11Z',
    mikan:'C131 54 160 145 126 220Q102 237 74 220C40 148 68 56 100 39Z'
  }
  const glint={banana:'M103 69Q118 119 108 156',toumorokoshi:'M96 57Q83 99 88 144',mikan:'M95 73Q80 105 82 139'}
  fruit('banana','M78 11','L58 23C117 118 46 151 21 194Q12 213 75 227',
    'L89 37C190 86 190 209 127 228',
    p('M22 204Q71 225 139 208L160 198Q158 226 121 235L113 245H78L70 236Q28 234 22 204Z','#ffcb36')+e(95,239,13,5,'#936039'),
    p('M84 48C171 79 176 189 121 220H48C30 211 27 200 45 185Q110 139 84 48Z','#fff3be'),
    p('M107 79Q150 145 88 199','none','#efd28d',7),
    ['#ffbf23','#ffdf46','#fff5a1'],p('M58 23L78 11L85 26L67 37Z','#966337'))
  let kernels=''
  for(let row=0;row<9;row++){
    const n=row===0?3:row===1?4:5
    for(let i=0;i<n;i++){
      const x=100+(i-(n-1)/2)*20,y=43+row*20
      kernels+=e(x,y,12,12,(i+row)%3?'#ffce35':'#ffe971','#cc8126')+e(x-3,y-4,5,3,cream)
    }
  }
  fruit('toumorokoshi','M100 11','Q-4 55 39 201L67 229','Q204 55 161 201L133 229',
    p('M24 184Q67 193 100 218Q142 192 176 184Q163 225 119 234L115 246H85L81 234Q38 224 24 184Z','#79c651'),
    p('M100 25C47 25 32 176 59 217H141C168 176 153 25 100 25Z','#ffc631'),kernels,
    ['#62bf64','#a3df58','#e4f99c'],p('M51 90Q38 148 60 184','none','#acf08b',6))
  fruit('mikan','M100 39','C-16 39-19 208 74 227','C216 39 219 208 126 227',
    p('M13 189Q57 222 100 216Q153 222 187 189Q172 245 100 245Q28 245 13 189Z','#ff9124'),
    e(100,139,83,85,'#ffbf64',ink),
    pair(200,p('M100 57C51 82 49 190 100 221M83 59C14 96 25 184 80 216','none',cream,5)+p('M59 97L49 115M84 173L91 190','none',cream,3))+e(100,65,14,7,cream),
    ['#ff881e','#ffa329','#ffdb77'],p('M99 40Q64 47 52 13Q88 5 99 40Z','#63c565')+p('M97 39L105 18'))
  
  function monkey(fur,shade,eating,win) {
    const face='#ffdaa6'
    const ears=pair(130,e(21,53,18,18,fur,ink)+e(21,53,10,10,'#f49e84'))
    const eyes=eating||win ? p('M37 58Q43 46 50 58','none',ink,5) :
      e(44,55,6,8,ink)+e(42,52,2,2,white)
    const head=ears+p('M17 56C17 24 37 11 57 11Q51 5 58 4Q71 3 78 13C127 21 130 99 65 100Q15 99 17 56Z',fur)+
      p('M65 42C42 18 21 45 30 63C14 86 48 96 65 96C82 96 116 86 100 63C109 45 88 18 65 42Z',face,'none')+
      pair(130,eyes+e(eating?40:39,72,eating?13:9,eating?10:6,'#ff9688'))+
      e(65,63,4,2.6,ink)+(win?p('M49 70Q65 74 81 70C79 94 51 94 49 70Z','#eb635d',ink,3):
      eating?p('M55 75Q65 84 75 75'):p('M51 71Q65 88 79 71'))
    const body=e(65,98,37,24,fur,ink)+e(65,108,22,13,face)
    const paws=pair(130,p('M27 95C9 94 10 120 26 120Q44 119 47 104Z',fur)+e(37,107,12,11,face,ink))
    const feet=pair(130,e(42,114,16,10,shade,ink)+e(42,114,10,6,face))
    if(!win) return body+head+feet+paws
    const mini = id => art['muku/'+id].replace('<svg ', '<svg width="200" height="250" ')
    const basket=at(33,97,.34,mini('banana'))+at(90,92,.36,mini('toumorokoshi'))+at(59,98,.36,mini('mikan'))
    return pair(190,p('M87 149Q27 98 18 139Q15 157 48 167Z',fur)+e(55,178,24,16,shade,ink)+e(55,179,15,10,face))+
      at(4,0,1.4,body+head)+basket+pair(190,e(35,159,16,14,face,ink))+
      pair(190,p('M18 13Q20 28 30 29Q20 31 18 44Q16 31 6 29Q16 27 18 13Z','#ffd447','none'))
  }
  for(const [id,fur,shade] of [['saru','#aa603c','#804329'],['kuro','#51516a','#383951'],['kin','#efa532','#cb792a']]){
    add(id,130,130,monkey(fur,shade,false,false))
    add(id+'_a',130,130,monkey(fur,shade,true,false))
    add(id+'_g',190,200,monkey(fur,shade,false,true))
  }
  window.ART = Object.assign(window.ART || {},art)
})()


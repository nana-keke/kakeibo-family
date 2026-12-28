(() => {
  const svg=(w,h,b,l=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="#293953" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const p=(d,c='none',s='#293953')=>`<path d="${d}" fill="${c}" stroke="${s}"/>`
  const r=(x,y,w,h,c,a=0,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${c}" stroke="${s}"/>`
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const pair=f=>f()+`<g transform="translate(140 0) scale(-1 1)">${f()}</g>`
  const ink='#293953', white='#fffaf0'
  const stall=r(0,0,375,667,'#343962')+many(21,i=>e(18+i*17,50+i*73%245,1.6,1.6,'#ffedb8'))+
    r(10,0,355,42,'#994c42')+many(5,i=>p(`M${40+i*59} 32h57v62q-28 11-57 0Z`,i%2?'#5076a0':'#456891','none'))+
    [52,323].map(x=>`<g transform="translate(${x} 0)">${r(-2,0,4,104,ink)+e(0,139,49,61,'#ffae52').replace('stroke="none"','opacity=".16" stroke="none"')+r(-13,96,26,86,ink,5)+r(-28,102,56,74,'#ff5144',25,ink)+many(4,i=>p('M-25 '+(119+i*13)+'q25 6 50 0','none','#dc3938'))+r(-19,114,7,30,'#ffb579',4)}</g>`).join('')+
    r(0,270,375,397,'#edac69')+r(0,270,375,7,'#ffda91')+r(0,308,375,132,'#c47852')+r(0,308,375,8,'#aa5944')+
    many(4,i=>r(53+i*90,317,4,123,'#b76a4d'))+r(0,440,375,227,'#ffdb9f')+r(0,440,375,6,'#ffefc1')+
    many(3,i=>r(0,508+i*72,375,3,'#f6c68d'))
  const art={bg:svg(375,667,stall+e(105,508,67,15,'#e8ad79')+e(262,508,52,12,'#e8ad79')),
    bg_goal:svg(375,667,stall+r(0,305,375,362,'#aa5944')+r(0,325,375,342,'#ffda97')+r(0,325,375,7,'#fff0bd')+[110,265].map(x=>e(x,419,62,10,'#ebb379')).join(''))}
  for(const [id,color] of Object.entries({kuma:'#d99557',tora:'#ffbb44',panda:white,buta:'#ffafad'})){
    const pig=id==='buta', tiger=id==='tora', panda=id==='panda'
    const ears=pair(()=>pig?p('M14 58Q-2 5 14 7Q38 8 46 30Z',color):e(27,29,21,21,panda?ink:color,ink)+e(27,29,11,11,panda?'#536078':'#ff9987'))
    const body=e(70,121,47,23,color,ink)+ears+p('M7 74C7 32 34 15 70 15S133 32 133 74C133 110 103 119 70 119S7 110 7 74Z',color)+
      (tiger?p('M62 17Q70 56 78 17M10 56L30 65L9 68M130 56L110 65L131 68',ink,'none'):'')+
      pair(()=>(panda?e(41,64,18,21,ink):'')+e(29,85,11,6,'#ff8380')+e(24,128,17,16,color,ink))+
      (pig?e(70,80,18,12,'#ff818c',ink)+pair(()=>e(64,80,2,4,ink)):e(70,88,26,21,'#fff0d2')+e(70,78,7,5,ink))
    for(const happy of [false,true]){
      const eye=panda?white:ink
      art[id+(happy?'_a':'')]=svg(140,150,body+pair(()=>happy?p('M35 67Q44 51 53 67','none',eye):e(44,64,9,10,eye)+e(41,60,3,3,panda?ink:white))+
        (happy?p('M59 94Q70 98 81 94Q71 116 59 94','#ff797a'):p('M62 94Q70 102 78 94')),4)
    }
  }
  art.nabe_oku=svg(150,120,p('M15 50H8Q2 50 2 43T15 36H135Q148 36 148 43T135 50Z','#819bb1')+
    e(75,37,61,23,'#f7ffff',ink)+e(75,39,56,18,'#92e3eb')+
    [25,121].map(x=>p(`M${x} 30q-10 -7 -3 -15t0 -12`,'none','#fff7e6')).join('')+e(29,39,5,3,white)+e(119,35,4,3,white))
  art.nabe=svg(150,120,p('M14 37A61 23 0 0 0 136 37L132 94C129 123 21 123 18 94Z','#accbde')+p('M15 42C18 72 132 72 135 42','none',white)+p('M30 69L32 91Q34 97 42 98','none','#e6faff'))
  const noodles=(x,y,w,n)=>many(n,i=>p(`M${x} ${y+i*5}q${w/4} -9 ${w/2} 0t${w/2} 0`,'none','#cb7728')+`<g stroke-width="2.4">${p(`M${x} ${y+i*5-1}q${w/4} -9 ${w/2} 0t${w/2} 0`,'none','#ffe576')}</g>`)
  for(const filled of [true,false]) art[filled?'tebo':'tebo_kara']=svg(74,170,r(31,65,12,51,'#afc8d3',4,ink)+r(23,4,28,83,'#ed9450',12,ink)+r(29,14,5,56,'#ffcf86',3)+
    p('M4 111L10 150Q14 166 37 164Q60 166 64 150L70 111Z','#c4dce1')+
    many(5,i=>p(`M${13+i*12} 124l${24-i*12} 34M${13+i*12} 124l${(2-i)*4} 31`,'none','#7796ab'))+
    e(37,111,33,13,'#86a6b9',ink)+(filled?e(37,108,29,13,'#ffca44')+noodles(12,104,50,3):'')+p('M4 111A33 13 0 0 0 70 111'),3.6)
  art.don=svg(150,95,r(48,73,54,16,'#d95043',5,ink)+p('M7 30Q17 83 75 83T143 30Z','#ff594c')+p('M26 61Q75 89 124 61','none','#ffe8b0')+e(75,30,68,24,white,ink)+e(75,32,62,18,'#d47832')+many(6,i=>e(24+i*20,32+i%2*8,4,2,'#ffba46')))
  art.men=svg(150,95,e(75,31,52,16,'#ffce47')+noodles(35,23,80,4)+noodles(49,40,52,2),4)
  art.sara=svg(78,40,e(39,21,36,14,'#86c3de',ink)+e(39,17,36,14,'#f6ffff',ink)+e(39,17,28,9,'#bee7ed'))
  const food=b=>svg(60,50,b,3)
  art.tamago=food(p('M4 28C4 9 36 -4 51 12C69 33 35 52 14 42Q4 38 4 28Z',white)+e(28,26,15,13,'#ffa219')+e(23,21,5,3,'#ffe076'))
  art.naruto=food(p(many(32,i=>{const a=i*Math.PI/16,d=i%2?22:27;return (i?'L':'M')+(30+d*Math.cos(a))+' '+(25+d*.82*Math.sin(a))})+'Z',white)+p('M44 29C34 46 8 30 20 17C30 7 45 20 34 27Q27 31 27 24','none','#ff698a'))
  art.chashu=food(e(30,25,27,21,'#bf6040',ink)+e(30,24,23,17,'#ffb196')+p('M11 25C17 5 53 10 47 28C43 41 19 38 22 25Q26 16 36 24','none','#ffe1ba'))
  art.nori=food(p('M5 10L47 3L55 40L13 47Z','#30645c')+many(4,i=>p(`M${13+i*9} ${15-i*1.5}l5 24`,'none','#528875')))
  art.negi=food([[29,13],[14,27],[31,36],[45,23]].map(([x,y])=>e(x,y,12,9,'#86da52',ink)+e(x,y,6,4,'#ecffbc','#429657')).join(''))
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(Object.entries(art).map(([key,value])=>['ramen/'+key,value])))
})()

(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',s=ink,w=4) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const oval = (x,y,a,b,c,s='none',w=4) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const box = (x,y,w,h,r,c,s='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('')
  const wheel = (x,y,r,c,w) => `<g transform="translate(${x} ${y})">`+
    repeat(3,i=>`<path transform="rotate(${60*i})" d="M0 -${r}V${r}" stroke="${c}" stroke-width="${w}"/>`)+
    oval(0,0,r,r,'none',c,w)+'</g>'
  const hills = path('M0 0H375V667H0Z','#b9edff','none')+
    repeat(3,i=>`<g transform="translate(${[39,225,314][i]} ${[132,76,157][i]})">`+
      path('M0 18C-13 18 -12 1 0 2C4 -16 32 -17 36 1C55 -3 61 18 46 18Z','#fffef5','none')+'</g>')+
    path('M0 198Q89 109 212 205Q302 135 375 164V400H0Z','#92cfbf','none')+
    path('M0 220Q73 163 175 234Q295 175 375 208V510H0Z','#b6df83','none')+
    repeat(12,i=>{
      const x=8+i*33, y=232+24*Math.sin(i*0.62)
      return oval(x,y,22,30,'#79bf82')+oval(x-5,y-9,14,17,'#92d589')
    })+
    box(236,186,67,56,3,'#ffedc4','#637584')+
    path('M225 190L253 160H288L314 190Z','#ee8964','#637584',3)+
    box(267,199,16,20,3,'#86d6e7','#637584')+
    wheel(239,225,25,'#865b46',5)+oval(239,225,6,6,'#ffcf76','#735341',3)+
    path('M0 284Q88 240 179 263T375 250V509H0Z','#94d670','none')+
    repeat(22,i=>oval((i*71)%375,276+i%4*5,3,3,i%2?'#fff7cd':'#ffce64'))
  const stones = (x,y,width,rows) => box(x,y,width,rows*32,0,'#8097aa')+
    repeat(rows,j=>repeat(Math.ceil(width/58)+1,i=>{
      const left=i*58-(j%2)*29
      return box(x+Math.max(0,left)+1,y+j*32+1,Math.max(0,Math.min(width,left+58)-Math.max(0,left)-2),30,5,
        ['#c4d3db','#afc4d1','#d2dfe2'][(i+j*2)%3])
    }))
  const bg = hills+box(0,300,375,275,0,'#e0eff5')+
    path('M0 300H95V500H0Z','#94d670','none')+
    repeat(6,i=>oval(i*17,490-i%3*10,18,20,'#75c779'))+
    stones(280,372,95,7)+stones(0,575,375,3)+
    box(0,575,375,13,3,'#f7e3bd','#677e90')+
    oval(187,625,41,41,'#e7eff0','#748fa1',3)
  const lake = hills+box(0,300,375,367,0,'#64cbe9')+
    path('M0 300H375V322Q300 314 210 328T0 326Z','#9de8f5','none')+
    repeat(35,i=>path(`M${i*89%375-10} ${312+i*47%350}q10 3 23 0`,'none','#a2e9f7',3))+
    [85,187,290].map(x=>oval(x,412,47,7,'#42b4d8')+path(`M${x-38} 418q35 7 70 0`,'none','#defaff',3)).join('')
  function boat(id,hull,fur,happy) {
    const bear=id==='aka', duck=id==='ki'
    const flag=happy ? path('M20 82V10','none',ink,4)+path('M20 10L52 19L20 31Z',hull)+oval(20,7,4,4,'#ffda54',ink,3) : ''
    const ears=bear ? [48,99].map(x=>oval(x,27,12,12,fur,ink)+oval(x,27,6,6,'#eb986c')).join('') : ''
    const head=duck ? path('M42 55Q37 26 65 21Q55 8 72 15Q86 6 82 21Q107 25 106 52C119 82 33 85 42 55Z',fur)
      : bear ? oval(73,47,36,32,fur,ink)
      : path('M36 49Q36 40 42 35C36 5 70 3 73 25C80 3 110 9 105 35C131 78 31 91 36 49Z',fur)
    const eyes=[0,1].map(i=>{
      const x=59+i*29,y=!bear&&!duck?26:43
      return (happy ? path(`M${x-5} ${y+2}q5 -11 10 0`) : oval(x,y,5,6,ink)+oval(x-1,y-2,1.7,1.7,'white'))+
        oval(49+i*49,54,6,4,'#ff9293')
    }).join('')
    const mouth=duck ? path('M60 54Q73 44 87 54Q87 67 73 67Q59 66 60 54Z','#ff992e',ink,3)+path('M63 56Q73 60 84 56','none',ink,2)
      : bear ? oval(73,57,15,11,'#fff0ce')+oval(73,52,6,4,ink)+path('M73 55V59Q67 65 64 58M73 59Q79 65 82 58','none',ink,2.6)
      : path('M59 46Q73 55 88 46Q78 73 59 46Z','#ff8683',ink,3)
    const arms=[0,1].map(i=>path(i?'M93 78Q117 78 119 51Q110 42 103 57L90 63':'M51 78Q27 78 27 51Q36 42 43 57L56 63',fur)).join('')
    return svg(140,120,flag+oval(73,79,28,21,fur,ink)+(happy?arms:'')+ears+head+eyes+mouth+
      path('M8 76Q78 87 132 67Q125 104 103 114H35Q15 105 8 76Z',hull)+
      path('M14 87Q72 98 125 80L122 87Q70 104 18 94Z','#fff6d9','none')+
      path('M7 74Q72 86 132 65Q141 66 134 74Q77 94 7 82Q1 78 7 74Z','#fff1bc')+
      [44,69,94].map(x=>oval(x,x===94?96:99,7,7,'#e5fcff',ink,3)+oval(x-1,x===94?95:98,3,3,'#77cbe5')).join('')+
      (happy?'':[46,98].map(x=>oval(x,76,10,7,fur,ink,3)).join('')))
  }
  const gate=box(2,2,20,296,4,'#cb8245',ink)+path('M8 7V293M16 7V293','none','#965128',2)+
    repeat(6,i=>box(1.5,4+i*55,21,16,3,'#7999ae',ink)+oval(12,11+i*55,3,3,'#e6f4fa'))
  const handle=wheel(40,40,32,ink,14)+wheel(40,40,32,'#ff5145',7)+
    oval(40,40,10,10,'#ffcd54',ink)+oval(62,18,11,11,'#ff4639',ink)+oval(59,15,4,3,'#ffb6a0')
  const art={'fune/bg':svg(375,667,bg,3),'fune/bg_goal':svg(375,667,lake,3),
    'fune/mon':svg(24,300,gate,2.5),'fune/handle':svg(80,80,handle)}
  for(const colors of [['aka','#ff584b','#dd934d'],['ki','#ffce32','#fffdf1'],['midori','#35c98c','#91de60']]){
    art['fune/'+colors[0]]=boat(...colors,false)
    art['fune/'+colors[0]+'_a']=boat(...colors,true)
  }
  window.ART = Object.assign(window.ART || {}, art)
})()


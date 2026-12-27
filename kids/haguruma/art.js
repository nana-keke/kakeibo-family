(() => {
  const ink='#293953', cream='#fff6d7', gold='#ffbf40', red='#fa635b', sea='#39bfbd'
  const svg=(body,w=120,h=w,line=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const p=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
  const e=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`
  const dot=(...args)=>`<g stroke="none">${e(...args)}</g>`
  const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const face=happy=>[-1,1].map(i=>dot(i*20,6,6.7,'#ff9088',4.4)+(happy?at(i*12,-4,p('M-5 1Q0 -7 5 1')):dot(i*12,-5,4.5,ink,6)+dot(i*12-1,-7,1.6,'white'))).join('')+
    (happy?p('M-7 4Q0 6 7 4Q6 16 0 16T-7 4Z','#a44150')+dot(0,12,4,'#ff9991',2):p('M-6 5Q0 13 6 5'))
  function wheel(n,c,light,phase=0){
    const point=(r,t)=>{
      const a=2*Math.PI*t/n+phase
      return [r*Math.sin(a),-r*Math.cos(a)].join(' ')
    }
    const rim=repeat(n,i=>`L${point(47.4,i-.27)} L${point(56.3,i-.18)} L${point(56.3,i+.18)} L${point(47.4,i+.27)} A47.4 47.4 0 0 1 ${point(47.4,i+.73)} `)
    return svg(at(60,60,p('M'+point(47.4,-.27)+rim+'Z',c)+e(0,0,39,light||'#deeef8')+
      (light?face(false):e(0,0,24,'#859db3')+e(0,0,14,'#ecf7ff')+p('M-6 0H6'))))
  }
  const socket=at(60,60,`<g stroke="#c98b51" fill="#edb875">${repeat(12,i=>`<rect transform="rotate(${30*i})" x="-8" y="-55" width="16" height="23" rx="4"/>`)}${e(0,0,46,'#edb875')}${dot(0,0,44,'#edb875')}${`<path d="M-39 14Q-29 47 10 40" stroke="#ffe5aa" fill="none"/>`}</g>`+e(0,2,18,'#bf7841')+e(0,-4,18,'#ffdc93')+dot(-5,-10,6,cream,3))
  function background(goal){
    const sky=`<defs><linearGradient id="sunset" x2="0" y2="100%"><stop stop-color="#a49be0"/><stop offset=".6" stop-color="#ffce84"/></linearGradient></defs><rect width="375" height="667" fill="url(#sunset)" stroke="none"/>`+
      [35,317,143].map((x,i)=>at(x,[151,117,63][i],dot(0,0,47,'#fff9e6',13)+dot(-13,-10,17,'#fff9e6')+dot(10,-14,23,'#fff9e6'))).join('')
    const bulbs=p('M0 24Q187 109 375 24')+repeat(11,i=>{
      const x=12+i*35
      return e(x,33+.45*x*(1-x/375),6,i%2?cream:gold,8)
    })
    if(goal) return svg(sky+dot(303,233,42,'#ffec9a')+bulbs+
      `<g stroke="none">`+p('M0 357Q48 290 115 360Q290 292 375 340V667H0Z','#62bcaa')+
      repeat(9,i=>dot(i*48,388,35,i%2?'#359b91':'#49ab94',48))+
      box(-3,402,381,270,0,'#ffdbab')+'</g>'+dot(187,421,139,'#dba278',18)+
      repeat(16,i=>at(35+i*20,105+(i*83)%248,p('M0 -7L2 -2L6 0L2 2L0 7L-2 2L-6 0L-2 -2Z',i%2?cream:gold))),375,667,2)
    const wood='<g stroke="#ce9358" stroke-width="1">'
    return svg('<g stroke="none">'+box(-4,-4,384,680,0,'#ffdfac')+'</g>'+
      wood+repeat(4,i=>box(i*124-26,-5,124,550,2,i%2?'#ffe7b9':'#ffdfac'))+'</g>'+
      box(39,12,297,229,25,'#cb8959')+box(46,19,283,215,20,cream)+
      box(52,25,271,202,16,'#b9eff2')+bulbs+
      wood+box(9,229,357,300,20,'#c68854')+box(15,233,345,287,17,'#ffe4ac')+
      repeat(3,i=>box(20,239+i*92,335,92,6,i%2?'#ffdb99':'#ffdfa3'))+'</g>'+
      [31,344].map(x=>[250,502].map(y=>e(x,y,5,'#cc9563')).join('')).join('')+
      '<g stroke="none">'+box(-4,520,384,155,0,'#e39d61')+box(-4,525,384,128,5,'#ffcf89')+'</g>'+
      wood+p('M0 580H375M132 526L112 652M243 526L263 652')+
      box(-5,649,385,10,4,'#ffdf9d')+'</g>',375,667,2)
  }

  function animal(i,joy){
    const fur=['#fff9ed','#ffb84e','#ba8569'][i]
    const ears=[
      e(-10,-17,7,fur,15)+e(10,-17,7,fur,15)+dot(-10,-19,3,'#ffa39b',9)+dot(10,-19,3,'#ffa39b',9),
      p('M-20 -4L-19 -24L-4 -15M20 -4L19 -24L4 -15',fur),
      e(-15,-15,8,fur)+e(15,-15,8,fur)+dot(-15,-15,4,'#ffafa0')+dot(15,-15,4,'#ffafa0')
    ][i]
    return box(-12,12,24,23,10,[sea,red,'#7790ec'][i])+
      [-1,1].map(k=>at(0,0,`<g transform="rotate(${k*(joy?-44:32)} ${k*10} 20)">${box(k*10-5,16,10,19,5,fur)}</g>`+e(k*9,34,6,fur,5))).join('')+
      ears+e(0,0,22,fur,19)+at(0,1,face(joy),.74)
  }
  function ride(air,joy){
    const top=joy?54:43, floor=joy?226:108, span=joy?83:58
    const roof=air?sea:red
    const base=box(-86,floor-4,172,joy?28:17,8,roof)+box(-90,floor-7,180,10,5,gold)+
      repeat(9,i=>dot(-72+i*18,floor+(joy?13:8),joy?4:2,cream))
    const riders=repeat(3,i=>{
      const x=(i-1)*span, y=floor-(i===1?32:28)
      const ship=p('M-26 -3L-34 -11V8L-24 4','#ed6260')+e(0,0,26,'#ffbf41',12)+
        p('M-23 -5Q0 4 23 -5Q0 -17 -23 -5Z',cream)+box(-10,9,20,7,3,sea)
      const horse=p('M-16 -1Q-31 -15 -31 8L-17 5','#ee7655')+
        p('M-16 3L-20 14H-12L-6 6H6L13 14H20L15 1Q26 1 25 -7L19 -14L16 -22L11 -16Q4 -16 3 -6H-11Q-21 -6 -16 3Z',cream)+
        dot(16,-10,2,ink)+p('M-8 -5Q-5 6 4 -4',red)
      return box(x-2,top,4,floor-top,2,gold)+at(x,y,animal(i,joy)+(at(0,32,air?ship:horse)),joy?1.18:.79)
    })
    const canopy=p(`M-88 ${top}Q-42 ${top-10} 0 ${joy?24:15}Q42 ${top-10} 88 ${top}Z`,roof)+
      [-1,1].map(k=>p(`M0 ${joy?24:15}Q${k*15} ${top-9} ${k*27} ${top}H${k*56}Q${k*27} ${top-13} 0 ${joy?24:15}Z`,cream)).join('')+
      repeat(7,i=>at((i-3)*25,top,p('M-12.5 0H12.5V3C12 17 -12 17 -12.5 3Z',i%2?cream:roof)))+
      at(0,joy?17:11,p('M0 -9L4 -3L11 -2L6 4L7 11L0 8L-7 11L-6 4L-11 -2L-4 -3Z',gold))
    return svg(at(joy?135:95,0,box(-7,top,14,floor-top,4,gold)+
      (joy?`<g transform="scale(1.44 1)">${base}</g>`:base)+riders+(joy?`<g transform="scale(1.44 1)">${canopy}</g>`:canopy)),joy?270:190,joy?260:130,joy?3:2.3)
  }
  window.ART = Object.assign(window.ART || {}, {
    'haguruma/bg':background(false),'haguruma/bg_goal':background(true),
    'haguruma/dai':wheel(14,red,'#ffb9a1'),
    'haguruma/chuu':wheel(11,'#449df8','#a5e7ff'),
    'haguruma/shou':wheel(8,gold,'#fff298',.32),
    'haguruma/gin':wheel(8,'#b2c9dc',null,.19),
    'haguruma/jiku':svg(socket),
    'haguruma/merry0':ride(false,false),'haguruma/merry1':ride(true,false),
    'haguruma/merry0_a':ride(false,true),'haguruma/merry1_a':ride(true,true)
  })
})()



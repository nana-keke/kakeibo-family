(() => {
  const ink='#293953', white='#fffefa', gold='#ffd359', mint='#62d7bf', red='#ff827b', blue='#79c7f8'
  const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
  const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const oval=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const group=(t,b)=>`<g transform="${t}">${b}</g>`
  const pair=(w,b)=>b+group(`translate(${w} 0) scale(-1 1)`,b)
  const star=(x,y,s)=>group(`translate(${x} ${y}) scale(${s})`,path('M0 -11Q2 -2 9 0Q2 2 0 11Q-2 2 -9 0Q-2 -2 0 -11',gold))
  function face(x,y,s,awake,joy=false){
    const eye=awake?oval(-13,0,5,7,ink)+oval(-14,-2,1.7,2,white):path('M-19 0Q-13 7 -7 0')
    return group(`translate(${x} ${y}) scale(${s})`,pair(0,eye+oval(-22,10,6,4,'#ff9394'))+
      (joy?path('M-10 9H10C9 28 -9 28 -10 9Z','#eb626a'):path(awake?'M-6 9Q0 17 6 9':'M-3 11H3')))
  }
  function room(goal){
    const pale=goal?'#fff5cb':'#dff5fc'
    const gear=group('translate(103 106)',Array.from({length:8},(_,i)=>group('rotate('+45*i+')',box(-6,-35,12,18,3,'#afdbe7'))).join('')+oval(0,0,27,27,'#afdbe7')+oval(0,0,12,12,pale))
    const jars=['#ffbbab','#84dfcf','#ffd879'].map((c,i)=>group(`translate(${216+i*39} 111)`,path('M-7 -24H7V-12Q24 12 9 12H-9Q-24 12 -7 -12Z','#fff')+oval(0,3,11,7,c)+box(-10,-29,20,7,3,'#bf997b'))).join('')
    return svg(375,667,`<g stroke="none">${box(-2,-2,380,672,0,pale)}
      ${goal?Array.from({length:12},(_,i)=>group('translate(187 370) rotate('+30*i+')',path('M0 0L-72 -480H72Z','#fffbe8'))).join(''):''}
      ${box(-2,goal?371:548,380,14,0,'#a6d5df')}${box(-2,goal?383:560,380,goal?290:110,0,'#ffe0ae')}
      ${goal?[82,187,292].map(x=>oval(x,420,42,7,'#ead6a1')).join(''):[84,187,290].map(x=>oval(x,650,42,8,'#efbe8b')).join('')}
      </g><g stroke="#91c6d4" stroke-width="2" opacity=".53">${gear+jars+box(185,124,154,10,5,'#b7dfea')}${path(goal?'M0 499H375M116 383L0 620M259 383L375 620':'M15 260H-5M360 260H380M116 560L51 670M259 560L324 670M0 610H375')}</g>
      ${goal?star(65,214,1.3)+star(181,162,1.7)+star(308,229,1.2)+star(128,261,.8)+star(251,197,.7):''}`)
  }
  const art={'tsunagu/bg':room(false),'tsunagu/bg_goal':room(true)}
  function machine(id,draw){
    for(const on of [false,true]){
      const glow=on?pair(104,star(12,16,.82)+star(94,91,.58)):''
      art['tsunagu/'+id+(on?'_a':'')]=svg(104,130,glow+draw(on))
    }
  }
  const stand=c=>box(43,83,18,35,6,'#b4c8df')+box(15,109,74,15,7,c)
  machine('denkyu',on=>stand(red)+path('M34 91C34 78 12 77 12 48C12 -4 92 -4 92 48C92 77 70 78 70 91Z',on?'#ffea68':'#fff5d3')+
    oval(30,29,5,9,white)+box(32,88,40,11,5,mint)+box(35,99,34,8,4,white)+face(52,52,1,on))
  machine('senpu',on=>stand(mint)+oval(52,55,46,46,'#e5faff',ink)+
    [0,120,240].map(a=>group('translate(52 55) rotate('+(a+(on?32:0))+')',path('M-8 -8C-32 -42 16 -49 16 -27Q16 -14 5 -6Z',blue))).join('')+
    oval(52,55,23,23,white,ink)+face(52,52,.72,on)+(on?path('M5 101Q13 106 25 102M79 102Q91 107 99 99'):''))
  const feet=pair(104,box(18,107,24,17,7,ink))
  machine('robo',on=>feet+path('M52 17V29')+oval(52,13,8,8,on?gold:red,ink)+
    pair(104,box(4,46,16,25,7,red)+box(5,85,15,24,7,mint))+
    box(15,74,74,41,13,mint)+box(11,25,82,58,18,white)+face(52,49,1.08,on)+
    [-1,0,1].map(i=>oval(52+i*16,99,5,5,on?gold:'#5599ad',ink)).join(''))
  machine('radio',on=>feet+path('M65 46L87 10')+oval(87,10,5,5,red,ink)+box(23,22,54,43,10,gold)+box(32,31,36,26,5,white)+
    box(5,43,94,72,17,red)+box(13,52,78,42,13,'#fff3d5')+face(52,69,.94,on)+
    pair(104,oval(23,104,6,6,gold,ink))+path('M37 104H67')+(on?path('M9 25L5 18M96 31L101 26'):''))
  machine('mixer',on=>box(68,35,32,45,12,white)+box(75,44,16,26,5,'#dff5fc')+
    path('M10 27H81L72 92H26L18 42Z','#e0faff')+path('M21 45Q33 39 48 45T78 44L72 92H26Z',on?'#ffb34f':'#ffcd82')+
    oval(37,36,5,5,red)+oval(57,31,4,4,gold)+box(34,6,25,13,6,mint)+box(12,16,72,12,6,mint)+face(49,61,.82,on)+
    box(15,89,73,35,12,mint)+oval(52,106,10,10,on?gold:white,ink))
  machine('kisha',on=>box(5,109,94,15,6,'#c59477')+box(15,33,18,27,3,red)+box(10,25,28,12,5,gold)+
    box(45,22,47,70,6,red)+box(39,12,59,13,6,mint)+box(54,33,28,24,5,'#dff7ff')+
    box(7,53,70,43,13,gold)+face(42,69,.88,on)+box(5,91,94,10,5,mint)+
    [24,52,80].map(x=>oval(x,103,11,11,blue,ink)+oval(x,103,4,4,white)).join('')+
    (on?oval(24,15,6,5,white,ink)+oval(12,7,4,4,white,ink):''))
  art['tsunagu/denchi']=svg(76,96,box(25,3,26,20,5,'#a6b7cc')+box(5,12,66,79,15,mint)+
    box(5,22,66,56,10,'#fff9db')+face(38,45,1,true)+path('M18 17H29'))
  for(const [id,color] of Object.entries({aka:'#ff7f7f',ao:'#6db8f2',kiiro:'#ffd257',midori:'#7ccf7f'})){
    art['tsunagu/p_'+id]=svg(60,70,pair(60,box(13,3,11,28,5,gold))+box(21,49,18,19,5,color)+
      box(5,23,50,35,15,color)+box(3,20,54,11,5,color)+path('M18 40V46M30 40V46M42 40V46'))
  }
  function animal(id,color,ears,joy){
    const arms=joy?'M29 108C-3 103 -3 67 13 72Q21 74 31 87':'M30 93C0 92 8 126 24 115L34 107'
    const muzzle=id==='buta'?oval(60,82,13,9,'#ff949e',ink)+pair(120,oval(55,82,2,3,ink)):
      id==='neko'?oval(60,81,4,3,'#a65b54')+pair(120,path('M22 78L8 75M23 85L10 89')):''
    return svg(120,140,pair(120,path(arms,color)+oval(40,124,15,10,color,ink))+
      oval(60,104,35,26,color,ink)+box(32,96,56,28,12,mint)+pair(120,oval(43,107,3,3,gold))+
      pair(120,ears)+oval(60,68,46,37,color,ink)+
      (id==='saru'?path('M60 56C20 35 7 99 60 100C113 99 100 35 60 56Z','#ffdfaf'):'')+
      box(14,39,92,13,6,'#517294')+pair(120,oval(40,44,18,15,gold,ink)+oval(40,44,12,10,'#80e3eb',ink)+path('M34 44L39 39', 'none'))+
      pair(120,(joy?path('M33 71Q39 61 45 71'):oval(39,69,6,8,ink)+oval(37,66,2,2,white))+oval(31,83,8,5,'#ff8792'))+
      muzzle+group('translate(60 '+(id==='buta'?88:78)+') scale(.85)',joy?path('M-10 5H10Q9 20 0 20Q-9 20 -10 5Z','#ed676e'):path('M-7 7Q0 15 7 7'))+
      (joy?pair(120,star(11,33,.8)):''))
  }
  const animals={
    usagi:[white,oval(39,32,14,29,white,ink)+oval(39,29,7,19,'#ffb7c7')],
    saru:['#bd8059',oval(19,57,16,17,'#bd8059',ink)+oval(18,57,9,10,'#ffcb99')+path('M50 35Q39 11 62 19Q74 19 72 34','#bd8059')],
    neko:['#ffbd67',path('M17 61L19 16Q20 10 27 15L51 35Z','#ffbd67')+path('M25 44L26 25L39 35Z','#ff9990')],
    buta:['#ffb6be',path('M20 56Q-2 15 16 19Q39 19 43 36Z','#ff8a9b')]
  }
  for(const [id,[color,ears]] of Object.entries(animals)){
    for(const joy of [false,true]) art['tsunagu/'+id+(joy?'_a':'')]=animal(id,color,ears,joy)
  }
  window.ART=Object.assign(window.ART || {},art)
})()



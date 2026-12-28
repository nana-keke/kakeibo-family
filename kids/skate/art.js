(() => {
  const svg = (w,h,body,line=3.5) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="#293953" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,f='none',s='') => `<path d="${d}" fill="${f}" ${s}/>`
  const oval = (x,y,a,b,f,s='') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`
  const at = (x,y,b,r=0,k=1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`
  const mirror = b => b+`<g transform="translate(110 0) scale(-1 1)">${b}</g>`
  const white='#fff', bare='stroke="none"'
  const star=path('M0 -8Q1 -1 6 0Q1 1 0 8Q-1 1 -6 0Q-1 -1 0 -8',white,bare)
  function rink(goal){
    let sky =''
    for(let i=0;i<29;i++){
      const x=(i*97)%375,y=10+i*37%108
      sky+=i%5===0?at(x,y,star,0,.7):oval(x,y,1.4,1.4,white)
    }
    const tree=path('M-25 0L-13 -25L-19 -24L0 -68L19 -24L13 -25L25 0Z','#5376a6')+
      path('M-18 -30L0 -70L18 -30Q10 -26 4 -33Q-6 -22 -18 -30M-22 -9L-12 -27Q-5 -21 3 -28Q9 -22 13 -26L22 -9Q12 -5 3 -12Q-9 -3 -22 -9','#dfedff')
    const forest=Array.from({length:13},(_,i)=>at(i*32-5,164,tree,0,.58+i*7%6*.11)).join('')
    const lamps=Array.from({length:20},(_,i)=>{
      const x=7+i*19,y=141+10*Math.sin(x*Math.PI/94)**2
      return oval(x,y,9,9,'#ffe595','opacity=".19"')+oval(x,y,4,4,i%2?'#fff9ba':'#ffbd96')
    }).join('')
    const beam=goal?path('M149 0H226L326 396H49Z','#fffbd6','opacity=".26"')+
      oval(187,397,142,39,'#fffde5','opacity=".8"')+oval(187,397,122,31,white):''
    return svg(375,667,`<g stroke="none">
      <rect width="375" height="667" fill="#263d78"/>
      ${oval(187,173,310,127,'#395891')+oval(187,195,300,108,'#597bb5')+sky+forest}
      <rect y="154" width="375" height="47" fill="#a1bce0"/>
      <rect y="154" width="375" height="9" fill="#f6fbff"/>
      ${lamps}
      <rect y="184" width="375" height="483" fill="#bceafa"/>
      ${oval(187,525,345,335,'#d6f6ff')+oval(187,510,278,294,'#e3f9ff')}
      <path d="M0 349Q64 322 131 322Q48 332 0 367M375 478Q329 512 236 522Q322 518 375 492M0 600Q62 638 166 644Q61 644 0 616" fill="white" opacity=".56"/>
      ${beam}
    </g>`)
  }
  const art={'skate/bg':rink(false),'skate/bg_goal':rink(true)}
  const animals=[
    ['usagi','#fffaf4','#f45b96','#ffb4cf'],
    ['kitsune','#ffa553','#139cad','#82efe0'],
    ['penguin','#466396','#f36457','#ffcd52'],
    ['neko','#ffda99','#8861d9','#eabaff']
  ]
  function animal([id,fur,dress,trim],pose){
    const fox=id==='kitsune', bird=id==='penguin', cat=id==='neko'
    const ear=bird?'':cat||fox?
      path('M19 44Q14 8 22 9Q31 10 46 28',fur)+path('M23 33L23 18L36 29Z','#ff9690',bare):
      path('M31 39C10 -1 42 -13 48 34Z',fur)+oval(35,22,5,13,'#ffb2bf',bare)
    const head=oval(55,54,40,32,fur)
    const markings=bird?path('M55 46C33 17 5 74 44 81Q55 84 66 81C105 74 77 17 55 46',white,bare):
      fox?path('M17 55Q35 51 55 65Q75 51 93 55C90 94 20 94 17 55','#fff5dc',bare):
      cat?path('M42 26Q44 42 49 29L50 24H60Q57 48 54 25L66 26Q63 43 70 28','#e99152',bare):''
    const face=at(pose?0:5,0,mirror(oval(38,55,5,6,'#293953',bare)+oval(37,53,1.7,1.7,white,bare)+oval(30,66,7,4,'#ff9296',bare))+
      (bird?path('M46 63Q55 57 64 63Q55 76 46 63','#ffb538'):
      (fox||cat?oval(55,62,4,2.8,'#293953',bare):'')+path('M48 66Q55 77 62 66','#ff837c','stroke-width="2.7"')))
    const boot=path('M-8 0V14H14Q21 14 19 9Q18 5 8 5V0Z',white)+path('M-3 15V20M11 15V20M-10 21H15Q21 21 22 17','none','stroke-width="3"')
    const feet=pose?mirror(at(72,104,boot)):
      at(14,91,boot,40,.84)+at(60,104,boot)
    const arm=path('M34 83Q6 70 5 83Q3 93 34 98',fur)
    const arms=pose?mirror(at(32,88,at(-32,-88,arm),56)):arm+path('M75 84Q99 69 105 79Q110 90 77 98',fur)
    const suit=path('M33 77Q55 69 77 77L84 103Q55 116 26 103Z',dress)+
      path('M33 91Q55 98 77 91L86 103Q76 112 64 106Q55 114 45 106Q34 112 24 103Z',trim)+
      path('M45 80L55 93L65 80',white)
    return svg(110,130,feet+arms+suit+mirror(ear)+head+markings+face+
      at(80,32,mirrorBow(trim)+oval(0,0,4,4,dress),18))
  }
  function mirrorBow(color){
    return path('M0 0Q-17 -15 -12 5Q-11 10 0 0Q15 12 13 -4Q11 -11 0 0',color)
  }
  for(const a of animals){
    for(const pose of [false,true]) art['skate/'+a[0]+(pose?'_a':'')]=animal(a,pose)
  }
  const flowers=[['#ff435e','#ff9a91','#aa284b'],['#ffdb36','#ff9636','#ac641e'],['#9382ff','#ffdc69','#5142b2']]
  flowers.forEach(([petal,center,edge],i)=>{
    const ring=Array.from({length:i?8:5},(_,j)=>at(23,23,oval(0,-11,i?7:12,9,petal,bare),j*360/(i?8:5))).join('')
    const heart=i?oval(23,23,8,8,center)+oval(21,20,3,2,white,bare):
      path('M9 19Q16 9 28 16Q39 22 28 32Q19 39 13 27Q9 18 22 17Q32 17 28 25Q24 31 19 25Q17 21 23 22',center)
    art['skate/hana'+i]=svg(46,46,`<g stroke="${edge}">${ring.replaceAll(bare,'')+ring+heart}</g>`+at(36,10,star)+at(10,31,star,0,.65),2.4)
  })
  window.ART=Object.assign(window.ART||{},art)
})()


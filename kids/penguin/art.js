(() => {
  const ink='#293953', blue='#385780', orange='#ffac39'
  const svg=(body,w=100,h=116,line=3.4)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p=(d,c='none',s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}"/>`
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const g=(t,b)=>`<g transform="${t}">${b}</g>`
  const pair=b=>b+g('translate(100 0) scale(-1 1)',b)
  const fish=(x,y,angle,flip,color)=>g(`translate(${x} ${y}) rotate(${angle}) scale(${flip} 1)`,
    p('M12 0Q22 -14 21 -6L20 0Q24 14 12 3Z','#66ddeb')+
    p('M-21 1C-21 -12 3 -13 15 0C5 14 -21 12 -21 1Z',color)+
    p('M-19 4Q-7 0 11 3Q-5 14 -19 4','#dbffff','none')+
    p('M-2 -4Q2 -1 -1 2M4 -3L6 0','none','#a2f6ff')+
    e(-12,-1,4,4,ink)+e(-13,-2,1.5,1.5,'white'))
  const pile=svg(e(60,70,55,7,'#95dcec')+
    p('M3 57C3 31 113 27 117 56V63C115 80 6 80 3 63Z','#93def8','#559ecb')+
    e(60,55,57,14,'#efffff','#559ecb')+
    [[60,14,-8,1],[38,30,-16,-1],[81,30,12,1],[26,49,-10,1],[94,49,8,-1],[60,55,5,1]]
    .map((a,i)=>fish(...a,i%2?'#47baff':'#428def')).join(''),120,80,2.6)
  function bg(goal){
    let sky=p('M0 0H375V667H0Z','#92e1ff','none')
    for(const [x,y] of [[65,102],[280,66],[187,144]])
      sky+=e(x,y,43,9,'#dcfaff')+e(x-7,y-7,19,14,'#dcfaff')
    sky+=p('M0 182L46 118L78 146L116 82L175 164L230 129L255 149L317 99L375 164V230H0Z','#f7ffff','none')+
      p('M46 118L37 171L78 146L54 180H0ZM116 82L109 151L130 139L148 177H184ZM317 99L304 154L327 142L358 180H218Z','#baeafa','none')+
      p('M0 166Q54 149 126 176T270 170Q330 145 375 162V667H0Z','#f5fdff','none')
    if(!goal) sky+=p('M98 196Q187 179 277 196Q354 401 396 667H-21Q21 401 98 196Z','#b0edfc','none')+
      p('M114 196Q187 185 261 196Q320 400 369 667H6Q55 400 114 196','#cdf7ff','none')
    else sky+=e(187,463,308,250,'#cff6ff')
    sky+=p('M0 307Q48 286 118 301T375 288V295Q269 317 120 305T0 314M0 503Q91 476 208 494T375 488V495Q299 516 207 501T0 512','#b5ebfa','none')
    for(const [x,y] of [[49,225],[315,259],[110,386],[271,457],[86,551],[300,608],[153,125],[244,81]])
      sky+=g(`translate(${x} ${y})`,p('M0 -11Q1 -1 8 0Q1 1 0 11Q-1 1 -8 0Q-1 -1 0 -11','white','none')+e(11,-8,2,2,'white'))
    const spots=goal?[72,149,226,303].map(x=>({x,y:425,w:80})):[]
    return svg(sky+spots.map(({x,y,w})=>e(x,y-4,w*.41,w*.074,'#86cbdf66')).join(''),375,667)
  }
  const art={'penguin/bg':bg(false),'penguin/bg_goal':bg(true),'penguin/sakana':pile}
  const hat=p('M21 29Q23 5 54 9Q77 10 80 30Z','#42c6b6')+e(57,10,8,7,'#fff6d9',ink)+
    p('M18 26Q47 18 81 26Q88 29 82 36Q49 29 18 36Q12 32 18 26Z','#89efcf')
  const bow=g('translate(69 24) rotate(16)',p('M0 0Q-22 -19 -17 6Q-16 14 0 5Q21 15 17 -7Q16 -14 0 0Z','#ffda35')+e(0,2,6,6,orange,ink))
  const scarf=p('M35 62L24 83Q29 90 40 88L49 65Z','#ff505d')+p('M17 56Q50 68 83 56Q91 63 82 70Q50 81 18 70Q11 64 17 56Z','#ff505d')
  function bird(id,pose){
    const happy=pose==='_a', slide=pose==='_s'
    const feet=pair(p('M46 98C31 90 15 104 23 109Q32 114 48 109Z',orange))
    const wings=pair(p(happy?'M23 77C1 72 -5 41 13 54L31 66':'M26 54C1 55 -6 89 12 83Q23 79 30 68',blue))
    const body=e(50,74,35,32,blue,ink)+(happy?e(50,79,27,25,'#fffdf3'):'')
    const head=e(50,42,39,32,blue,ink)
    const face=g(happy?'translate(0 0)':'translate(9 0)',
      p('M19 48C19 30 35 23 50 34C66 22 81 32 81 48C81 73 19 74 19 48Z','#fffdf7','none')+
      pair(e(31,54,7,4,'#ff9799')+(happy?p('M31 46Q36 36 41 46'):e(36,44,5,6,ink)+e(35,42,1.8,1.8,'white')))+
      p(happy?'M40 53Q50 45 60 53Q51 71 40 53Z':'M40 54Q49 45 60 54Q51 65 40 54Z',orange))
    const accessory=id==='boshi'?hat:id==='ribbon'?bow:''
    if(slide){
      const soles=pair(p('M33 85C22 91 17 111 27 112Q43 114 46 91Z',orange)+
        p('M27 104L29 100M34 105L35 101','none','#de762d'))
      const spread=pair(p('M32 43C18 45 1 61 2 74Q5 84 31 65Z',blue))
      const back=p('M50 29C13 29 19 80 50 99C81 80 87 29 50 29Z',blue)
      const profile=e(51,29,26,21,blue,ink)+
        p('M60 29Q69 11 77 28Q79 39 65 43Q57 40 60 29','#fffdf7','none')+
        p('M64 29Q67 22 70 28')+e(65,35,4,2.5,'#ff9799')+
        p('M74 26Q92 29 75 35Z',orange)
      const wrap=p('M37 48Q31 62 20 64L27 71Q41 66 46 50Z','#ff505d')+
        p('M27 39Q49 50 73 38Q79 43 72 49Q50 59 28 49Q23 46 27 39Z','#ff505d')
      return soles+spread+back+profile+(id==='mafura'?wrap:'')+
        g('translate(14 1) scale(.72 .65)',accessory)
    }
    return feet+wings+body+head+face+(id==='mafura'?scarf:'')+accessory+
      (happy?g('translate(50 85) scale(1.36)',fish(0,0,-9,1,'#47baff')):p('M24 73Q21 98 39 89Q45 85 37 74',blue))
  }
  for(const id of ['muji','mafura','boshi','ribbon'])
    for(const pose of ['','_s','_a']) art['penguin/'+id+pose]=svg(bird(id,pose))
  window.ART = Object.assign(window.ART || {}, art)
})()


(() => {
  const ink = '#293953', cream = '#fff8df', rose = '#ff918c'
  const svg = (body,w=120,h=140) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const p = (d,c='none',s=ink,l=3.8) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,b,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair = b => b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const star = (x,y,k,c,s) => at(x,y,p('M0-10L3-4L10-3L5 2L6 9L0 6L-6 9L-5 2L-10-3L-3-4Z',c,s,2),k)
  const palette = {
    usagi:['#fffaf1','#f65979'],kaeru:['#86df73','#258fc5'],kuma:['#ca8755','#18bda9'],
    neko:['#ffb650','#5686e3'],buta:['#ffb6b6','#9472db'],risu:['#e88c48','#e8514f'],inu:['#ffe1a4','#239eab']
  }
  function animal(id,pose) {
    const [fur,shirt] = palette[id], hold=pose==='_m', jump=pose==='_j', yay=pose==='_a'
    const frog=id==='kaeru', pig=id==='buta', cat=id==='neko', squirrel=id==='risu'
    const dark='#995235', blush=pig?'#ff7885':rose
    const ears = {
      usagi:p('M33 42C14 1 41-16 50 16L55 36Z',fur)+p('M40 36Q26 6 39 12Q45 16 47 34Z','#ffb1b8','none'),
      kuma:e(31,35,15,15,fur,ink)+e(31,35,8,8,'#81452e'),
      neko:p('M21 54L23 23Q24 17 30 20L52 35Z',fur)+p('M29 42L30 28L42 36Z',rose,'none'),
      buta:p('M43 35Q24 13 15 32L21 53Z','#f58b9e'),
      risu:p('M26 49Q16 29 28 14Q45 17 48 36Z',fur)+e(33,32,7,10,cream),
      inu:'',kaeru:''
    }
    let head = pair(ears[id])
    if(frog) {
      head+=p('M19 53C12 25 39 13 53 34H67C81 13 108 25 101 53C125 103 -5 103 19 53Z',fur)
      head+=pair(e(36,44,14,15,cream))+p('M18 65Q60 53 102 65C99 94 21 94 18 65Z','#e0f7a7','none')
    } else {
      head+=p('M18 60C18 17 102 17 102 60C113 105 7 105 18 60Z',fur)
      if(id==='inu') head+=pair(p('M35 34C26 15 6 45 10 65Q18 78 29 64Q39 45 35 34Z',dark))
      if(cat||squirrel) head+=p('M20 65Q35 58 49 68Q60 73 71 68Q85 60 100 65C101 95 19 95 20 65Z',cream,'none')
      if(squirrel) head+=pair(p('M39 35Q43 32 48 32L52 48Q43 47 39 35Z',dark,'none'))
      if(cat) head+=p('M48 35l2 6M60 33v10M72 35l-2 6','none','#c86b31',5)+pair(p('M25 67L11 65M26 73L14 78','none',ink,2.6))
      if(id==='kuma'||id==='inu') head+=e(60,70,21,15,cream)
    }
    const ex=frog?36:42, ey=frog?45:56
    const eye = yay ? p('M-7 2Q0-10 7 2','none',ink,4.4) :
      e(0,0,5,6.6,ink)+e(-1.5,-2.5,1.9,2,'white')
    let face=pair(at(ex,ey,eye)+e(frog?30:34,frog?62:68,7,4,blush))
    if(pig) face+=e(60,65,14,9,'#ff8799',ink)+pair(e(55,65,2,3,ink))
    else if(!frog) face+=p('M55 63Q60 60 65 63Q66 66 60 68Q54 66 55 63Z',cat?'#ed7677':ink,ink,2)
    const my=pig?77:frog?64:70
    face+=at(60,my,(jump||yay)?
      p('M-10 0Q0 3 10 0C10 17-10 17-10 0Z','#873c4b',ink,3)+e(0,8,5,2.6,'#ff8891'):
      p('M-8 0Q0 10 8 0','none',ink,3.3),pig?.67:1)
    head+=at(hold?(frog?4:7):0,0,face)
    let tail=''
    if(squirrel) tail=p('M49 121C0 129-11 63 24 66C46 68 39 99 24 90Q25 107 50 101Z',fur)+p('M12 81Q18 68 29 77','none','#ffc474',5)
    if(cat||id==='inu') tail=p('M42 118Q15 124 13 100Q15 89 24 96Q28 108 42 104Z',fur)
    const legs=jump?
      p('M40 109L27 104C13 99 11 119 24 124L43 132Q54 134 58 116Z',fur)+
      p('M64 114L68 132C73 145 103 134 96 122Q93 117 83 118L82 109Z',fur):
      pair(p('M40 110L38 123C24 128 31 138 40 138H51Q57 138 57 130V110Z',fur))
    const arm= d => p(d,'none',ink,21)+p(d,'none',fur,13.5)
    const arms=yay?pair(arm('M42 96Q23 96 11 73')):jump?pair(arm('M42 94L13 85')):
      hold?arm('M40 94L28 111')+arm('M80 94L108 75'):pair(arm('M41 94Q26 100 28 111'))
    const jersey=p('M38 85Q60 74 82 85L87 113Q60 124 33 113Z',shirt)+
      p('M37 109Q60 116 83 109','none','#ffffff',3)+star(60,100,.78,'#ffe154','none')
    const paw=hold?e(108,75,9.5,10,fur,ink)+p('M103 72q6-2 6 4','none',ink,2.6):''
    return svg(tail+legs+arms+jersey+at(hold?3:0,0,head)+paw)
  }
  function park(goal) {
    const cloud=p('M0 0C-18-1-12-22 5-21C9-49 48-52 54-25C82-34 96 0 75 0Z','#fffef1','none')
    const tree=p('M-8 0L-6-68H6L9 0Z','#b97e55','#775854',3)+
      p('M-31-92C-37-147 31-156 33-96C76-44 15-29 0-42C-32-26-70-62-31-92Z','#55b783','#418878',3)+
      p('M-29-92C-34-141 25-150 28-97Q49-54 5-67Q-46-45-29-92Z','#91d86b','none')+
      p('M-18-104Q-15-119-3-121','none','#cef08a',6)
    const flower=(x,y,k,c)=>at(x,y,p('M0 0V16M0 14L-8 8M0 11L8 5','none','#489e69',3)+
      Array.from({length:5},(_,i)=>e(6*Math.sin(i*1.257),-6*Math.cos(i*1.257),4.7,4.7,c)).join('')+e(0,0,4,4,'#ffb52d'),k)
    const colors=['#fffdf0','#ff91a7','#ffdf50','#ffa477']
    let b=p('M0 0H375V667H0Z','#a6e5fa','none')+
      e(241,99,42,42,'#fff2aa')+e(241,99,34,34,'#ffda61')+
      at(33,166,cloud,1.1)+at(254,138,cloud,.95)+at(125,78,cloud,.53)+
      p('M0 303Q70 251 159 318Q278 249 375 297V419H0Z','#80cfb0','none')+
      p('M0 303Q100 285 233 344Q320 300 375 320V440H0Z','#a8dc81','none')+
      at(14,370,tree,1.32)+at(69,359,tree,.8)+at(355,366,tree,1.45)+at(302,358,tree,.72)+
      p('M0 354Q186 332 375 354V667H0Z','#c2e88d','none')
    if(!goal) b+=p('M0 406C65 361 310 361 375 406V667H0Z','#ffe2ab','none')+
      p('M0 534Q188 568 375 534','none','#fff5d6',5)+
      [77,298].map(x=>e(x,504,29,5,'#9f714645')).join('')
    else b+=e(187,422,181,25,'#d9ef99')+[87,187,287].map(x=>e(x,425,34,5,'#568b6555')).join('')
    for(let i=0;i<16;i++){
      const x=7+i*24
      b+=flower(x,goal?360+Math.sin(i*4)*12:359+Math.cos(i*3)*4,.56,colors[i%4])
      if(goal){
        b+=flower(x,647-22*Math.sin(i*2),1.22,colors[(i+1)%4])
        b+=at(x,170+Math.sin(i*6.7)*56,p('M-2-6L3 5','none',colors[i%4],5))
      }
    }
    for(const x of [0,375]){
      const side=x? -1:1
      for(let i=0;i<9;i++){
        const u=x+side*(14+i*37%83),v=458+i*23
        if(goal) b+=flower(u,v,.78+i*.07,colors[i%4])
        else b+=e(x+side*(8+i*31%54),v,5+i%4,2.4,'#f4c986')
      }
    }
    if(goal) b+=star(100,238,1.3,'#ffdf46','#eea342')+star(273,225,1.6,'#ffdf46','#eea342')+star(168,180,.85,cream,'none')
    return svg(b,375,667)
  }
  const print = on => {
    const fill=on?'#ffac39':'#efd19c', edge=on?'#97572f':'#d5b47f'
    return svg(`<g stroke-width="1.4">${pairToes()}${p('M3 17Q3 14 8 11Q12 6 16 11Q21 14 21 17Q21 23 15 22Q12 21 9 22Q3 23 3 17Z',fill,edge,1.4)}${on?star(12,16,.55,'#fff459','#bd7725'):''}</g>`,24,24)
    function pairToes(){
      return [4,9.4,14.6,20].map((x,i)=>e(x,i===0||i===3?8:4.5,2.15,2.95,fill,edge)).join('')
    }
  }
  const animals={}
  for(const id of Object.keys(palette))
    for(const pose of ['','_j','_a','_m']) animals['nawa/'+id+pose]=animal(id,pose)
  window.ART = Object.assign(window.ART || {}, {
    'nawa/bg':park(false),'nawa/bg_goal':park(true),
    'nawa/ashi':print(true),'nawa/ashi_0':print(false), ...animals
  })
})();

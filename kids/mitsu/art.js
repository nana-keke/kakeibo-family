(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3.5) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g></svg>`
  const oval = (x,y,a,b,color,stroke='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}" stroke="${stroke}"/>`
  const pair = (body,w=100) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`
  const petals = (count,color) => Array.from({length:count},(_,i) =>
    `<g transform="rotate(${360*i/count} 40 40)">${oval(40,21,13,18,color,ink)}${oval(40,13,6,4,'#ffffff65')}</g>`).join('')
  const flower = (color,i) => svg(80,80,petals(i%2?8:6,color)+
    oval(40,40,16,16,'#ffc534',ink)+oval(40,38,13,12,'#ffdf51')+oval(35,34,5,3,'#fff5ab'),3)
  const meadow = goal => svg(375,667,`
    <path fill="#b9ebff" d="M0 0H375V667H0Z"/>
    <path fill="#def7ff" d="M0 320Q190 380 375 310V600H0Z"/>
    <path fill="#fff" d="M-10 154Q0 125 30 130C38 82 104 88 111 132Q150 128 155 154Z M242 268Q247 246 270 248C280 211 330 213 338 245Q370 238 385 268Z"/>
    <path fill="#bce5a0" d="M0 560Q74 521 166 547T375 530V667H0Z"/>
    <path fill="#95d982" d="M0 572Q135 541 375 572V667H0Z"/>
    ${Array.from({length:19},(_,i)=>{
      const x=i*21, y=580+i*31%84
      return `<path fill="#71bf73" d="M${x} ${y}q-10 -4 -10 -13q9 2 10 10q3 -14 13 -14q-1 12 -13 17Z"/>`+oval(x+6,y+4,4,3,i%2?'#fffad8':'#ffda91')
    }).join('')}
    ${goal? `<path fill="#88ce80" d="M0 0H170Q149 41 104 35Q92 75 53 62Q32 97 0 89Z M375 0H205Q227 46 268 36Q289 80 322 62Q351 101 375 86Z"/>
      ${[[149,142],[229,117],[65,211],[309,199],[103,393],[274,394]].map(([x,y])=>`<path fill="#ffbf32" d="M${x} ${y}l4 10 9 4 -9 4 -4 10 -4 -10 -9 -4 9 -4Z"/>`).join('')}` :
      `<path d="M390 54Q327 107 205 83" stroke="#875533" stroke-width="20"/><path d="M390 51Q327 104 205 80" stroke="#c48750" stroke-width="12"/>
      <path fill="#78c96d" d="M0 0H375V65Q350 87 322 61Q267 72 259 40Q204 63 176 26Q134 67 97 41Q70 81 0 68Z"/>
      <path fill="#60b863" d="M211 84Q168 82 162 49Q199 45 211 84M218 87Q182 124 154 99Q176 74 218 87Z"/>
      <path stroke="#845436" stroke-width="5" d="M270 93V124"/>
      ${oval(292,649,45,7,'#76bc71')}`}
  `,0)
  const wings = pair(`<path fill="#efffff" d="M30 37C6 36 -5 13 8 6Q24 -2 30 37Z"/><path stroke="#9fd8ed" d="M12 16L28 35"/>`,60)
  function bee(kind,happy) {
    const thin = kind==='noppo'
    const bow = kind==='ribbon'
    const face = happy?50:70
    const eyes = [face-12,face+12].map(x=>
      oval(x,45,5.3,6.6,ink)+oval(x-1.5,42.5,2,2,'white')+oval(x+1,48,1,1,'#a2bed7')).join('')
    const head = oval(face,47,26,25,'#ffdb57',ink)
    const body = happy ?
      `<g opacity=".84">${pair('<path fill="#ecffff" d="M34 56C-9 60 -3 3 18 15Q31 21 34 56Z"/><path stroke="#a6ddec" d="M13 30L30 51"/>')}</g>
      ${pair('<path stroke-width="6" d="M33 56L14 43M42 72L35 83"/>'+oval(13,42,5,5,ink))}
      <g transform="translate(50 0) scale(${thin?.8:1} 1) translate(-50 0)">
      ${oval(50,57,27,23,'#ffbd27',ink)}
      <path fill="${ink}" d="M25 60Q50 70 75 60L72 70Q50 79 28 70Z"/></g>${head}` :
      `<path stroke-width="6" d="M30 63L21 76M63 60L74 70"/>
      <path fill="${ink}" d="M16 44L3 49L17 56Z"/>
      <g transform="translate(40 49) scale(1 ${thin?.66:1})">
      ${oval(0,0,30,28,'#ffc32c',ink)}
      <path fill="${ink}" d="M-13 -25Q-24 0 -13 25L-4 27Q-15 0 -4 -27ZM6 -26Q-4 0 6 26L15 23Q6 0 15 -23Z"/></g>
      ${head}<path stroke-width="6" d="M42 64L36 78M57 63L61 74"/>`
    return svg(100,90,body+`
      <g transform="translate(${face-20} 0)">${pair('<path d="M12 24Q12 13 4 10"/>'+oval(4,9,4,4,ink),40)}
      ${bow?'<path fill="#ff658b" d="M20 17Q-4 -2 2 26Q7 31 20 21Q41 34 38 14Q36 6 20 17Z"/>'+oval(20,19,5,5,'#ff9eb2',ink):''}</g>
      ${eyes}${oval(face-18,54,5,3.5,'#ff9272')}${oval(face+18,54,5,3.5,'#ff9272')}
      <g transform="translate(${face} 55)">${happy?'<path fill="#dc5661" d="M-9 -1Q0 2 9 -1C8 13 -8 13 -9 -1Z"/>':'<path d="M-6 0Q0 8 6 0"/>'}</g>`)
  }
  const art = {
    'mitsu/bg':meadow(false), 'mitsu/bg_goal':meadow(true),
    'mitsu/hane':svg(60,40,`<g opacity=".8">${wings}</g>`,2.5),
    'mitsu/su':svg(110,120,`
      <path stroke="#865335" stroke-width="6" d="M55 0V24"/>
      ${oval(55,23,28,13,'#ffe281',ink)}
      ${[[16,29,94,51],[8,46,102,72],[4,66,106,92],[12,86,98,108],[26,102,84,118]].map(([l,t,r,b],i)=>
        `<path fill="${i%2?'#ffbf47':'#ffd66a'}" d="M${l} ${t+9}Q${l} ${t-4} 55 ${t}Q${r} ${t-4} ${r} ${t+9}Q${r} ${b} 55 ${b}Q${l} ${b} ${l} ${t+9}Z"/>`).join('')}
      ${oval(55,72,24,24,'#fff0a4',ink)}${oval(55,72,17,17,'#75412d',ink)}
      <path stroke="#fff3ae" d="M29 38l8 -1M20 57l5 -1"/> `),
    'mitsu/shizuku':svg(30,30,`<path fill="#ffb115" d="M15 2C12 8 4 12 4 18A11 10 0 0 0 26 18Q26 12 15 2Z"/>${oval(15,19,8,6,'#ffda34')}${oval(11,16,3,4,'#fffce6')}`,2.5),
    'mitsu/tsubo':svg(150,130,`
      <path fill="#aff4ff" fill-opacity=".18" d="M30 19H120V28Q141 32 141 58V96Q141 126 113 126H37Q9 126 9 96V58Q9 32 30 28Z"/>
      <path stroke="#76bfd1" stroke-width="3" d="M19 99Q19 117 38 117H112Q131 117 131 99"/>
      ${oval(75,16,57,13,'#cbf6ff',ink)}${oval(75,15,46,7,'#77bcd4')}
      
      <path stroke="white" stroke-width="6" d="M19 65V54Q19 44 28 41M19 76V79M36 13L51 10M132 85V99"/>
      <path stroke="#fff" d="M42 105H54"/> `,4)
  }
  for(const name of ['maru','noppo','ribbon']){
    art['mitsu/'+name]=bee(name,false)
    art['mitsu/'+name+'_a']=bee(name,true)
  }
  ;['#ff7990','#ba97fa','#fffdf1','#ff985d','#ff9ecf'].forEach((color,i)=>{
    art['mitsu/h'+i]=flower(color,i)
  })
  window.ART = Object.assign(window.ART || {},art)
})()


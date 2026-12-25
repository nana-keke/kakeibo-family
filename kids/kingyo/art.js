(() => {
  const ink='#293953', white='#fffdf5'
  const svg=(w,h,b,t=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`
  const p=(d,f='none',s=ink)=>`<path d="${d}" fill="${f}" stroke="${s}"/>`
  const e=(x,y,a,b,f,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const pair=b=>b+`<g transform="translate(120 0) scale(-1 1)">${b}</g>`
  const star=(x,y,k)=>at(x,y,p('M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11','#fffad6','none'),k)
  const red='#ff5041'
  function fish(c,fin,spot=false,dark=false){
    const both=b=>b+`<g transform="translate(0 44) scale(1 -1)">${b}</g>`
    return p('M31 22C21 8 12 4 3 4Q2 14 11 22Q2 30 3 40C12 40 21 36 31 22Z',fin)+
      both(p('M10 12L19 19','none',c)+p('M47 13Q43 1 31 2Q30 11 38 17Z',fin))+
      p('M23 22C32 17 35 6 51 6C63 6 70 13 70 22S63 38 51 38C35 38 32 27 23 22Z',c)+
      (spot?e(52,15,8,8,red)+e(40,26,6,5,red):'')+
      p('M36 21Q44 16 49 20Q45 24 36 23Z',fin,'none')+
      e(48,11,4,1.7,'#ffffffaa')+
      both(e(59,11,dark?8:5,dark?8:5,white,ink)+e(60,11,dark?5.6:3.7,dark?5.6:3.7,ink)+e(61,10,1.3,1.3,'white'))
  }
  const fishes={g_aka:fish(red,'#ff9361'),g_shiro:fish(white,'#ff7563',true),
    g_kuro:fish('#384678','#7484bd',false,true),g_kin:fish('#ffb71a','#ffdf55'),g_momo:fish('#ff73a1','#ffb4cb')}
  const poi=p('M78 88L93 79L108 135Q110 146 100 148Q92 149 89 140Z','#ff9063')+
    p('M94 114L100 136','none','#ffcc8c')+e(55,52,50,50,'#ffffff70',ink)+
    '<circle cx="55" cy="52" r="46" fill="#ffffff40" stroke="#ff834f" stroke-width="6"/>'+
    p('M21 32Q29 18 45 14','none','white')
  const owan=e(60,61,57,57,'#c6d8ed',ink)+e(60,58,56,55,white,ink)+
    e(60,58,48,47,'#57bfdc','#487699')+e(60,62,46,42,'#99edfa')+
    p('M21 53Q23 39 34 31M40 27L43 25M87 89L94 81','none','white')
  const fukuro=p('M35 24Q15 4 35 2Q55 4 35 24Z','none','#e33440')+
    p('M30 24L23 14L34 16L45 12L40 24C52 37 68 56 67 80Q35 95 3 80C2 58 18 36 30 24Z','#ffffffbe')+
    p('M14 49Q25 44 36 49T56 49Q65 65 65 79Q35 92 5 79Q5 64 14 49Z','#88e5f9','none')+
    at(15,48,fishes.g_aka,.42)+'<g transform="translate(54 65) scale(-.42 .42)">'+fishes.g_kin+'</g>'+
    p('M12 62L16 54M52 44L47 37','none','white')+p('M27 24L43 23L54 32M42 24L55 21','none','#ef3543')
  const flower=(x,y,k,c)=>at(x,y,p('M0-5C-7-14-14-3-7 1C-14 11-1 12 0 6C6 15 14 6 7 1C15-5 4-12 0-5Z',c,'none')+e(0,0,3,3,'#ffcc53'),k)
  function child(id,c,robe,belt,happy){
    const is=name=>id===name
    let ears='',mask='',face=c
    if(is('usagi')) ears=pair(p('M27 34C12-3 41-13 46 28Z',c)+e(33,18,4,11,'#ffacb2'))
    if(is('neko')) ears=pair(p('M15 43L16 10Q18 5 42 24Z',c)+p('M21 30L22 17L32 24Z','#ff9d8e','none'))
    if(is('kuma')||is('tanuki')) ears=pair(e(24,25,16,16,c,ink)+e(24,25,9,9,is('kuma')?'#f79676':'#654756'))
    if(is('tanuki')) mask=e(60,59,40,21,'#ffebcc')+pair(e(38,49,17,14,'#80555a')+e(40,49,11,10,'#fff2d0'))
    if(is('kuma')) mask=e(60,61,18,13,'#fff1c7')
    if(is('neko')) mask=pair(p('M17 56L26 57M18 64L26 62'))+p('M50 20L52 29M60 19V31M70 20L68 29','none','#da773f')
    if(is('penguin')) mask=p('M60 36C30 7 1 74 60 79C119 74 90 7 60 36Z',white,'none')
    if(is('hitsuji')){
      face='#ffdfb4'
      ears=pair(e(17,45,14,10,c,ink))
      mask=p('M18 40C5 32 16 17 27 19C26 7 42 4 48 10C54 0 68 0 74 11C85 4 97 11 96 21C112 21 111 39 101 41Q90 44 84 33Q72 42 61 32Q48 43 37 33Q29 45 18 40Z',white)
    }
    const eye=happy?p('M32 53Q40 40 48 53'):e(40,49,5.4,7,ink)+e(38.5,46.5,2,2,'white')
    const mouth=is('penguin')?p('M49 59Q60 49 71 59Q60 75 49 59Z','#ffb131'):
      e(60,56,4.6,3.3,ink)+(happy?p('M50 61Q60 64 70 61C68 76 52 76 50 61Z','#fb7276'):p('M52 63Q60 71 68 63'))
    return svg(120,140,
      e(60,133,46,6,'#73465242')+pair(e(41,131,14,7,c,ink))+
      p('M30 86L20 126Q60 135 100 126L90 86L76 72H43Z',robe)+
      p('M40 77L63 101M79 77L45 126','none',white)+
      pair(flower(35,119,.65,white)+flower(81,92,.5,white))+
      p('M27 98Q60 102 93 98L95 111Q60 115 25 111Z',belt)+
      p('M34 80L10 75L5 97L24 107L40 90',robe)+e(13,73,10,11,c,ink)+
      ears+e(60,50,46,33,face,ink)+mask+pair(eye+e(34,61,7,4,'#ff9488'))+mouth+
      (happy?p('M88 80Q106 86 98 105L76 105L70 83Z',robe)+e(68,80,11,9,c,ink):
        p('M86 80L110 75L115 97L96 107L80 90',robe)+e(107,73,10,11,c,ink)),3.3)
  }
  const lantern=(x,y,k)=>at(x,y,
    p('M0-44V-24')+p('M-10-27H10V27H-10Z',ink)+e(0,0,19,24,'#ff6151',ink)+
    p('M-17-9Q0-13 17-9L17 9Q0 13-17 9Z','#ffea97','none')+
    p('M-10-14L-6-17','none','#ffe1ab'),k)
  const wave=p('M0 0q7 7 14 0q7 7 14 0','none','#bbf6fc')
  const bg=svg(375,667,
    p('M0 0H375V667H0Z','#524a86','none')+
    Array.from({length:9},(_,i)=>at(i*43-6,0,p('M0-4H43V27Q21 50 0 27Z',i%2?'#fff1cd':'#ed5352'))).join('')+
    lantern(106,67,.9)+lantern(187,72,1.05)+lantern(268,67,.9)+star(149,75,.65)+star(227,58,.5)+
    p('M-5 104H380V670H-5Z','#f6bc76')+
    p('M0 535H375M0 604H375M0 663H375M15 548H83M160 586H219M192 619H265M12 643H57M309 554H359','none','#d89258')+
    '<rect x="21" y="101" width="333" height="433" rx="19" fill="#ffda91"/>'+
    '<rect x="35" y="114" width="305" height="407" rx="10" fill="#36b6d7"/>'+
    '<rect x="37" y="126" width="301" height="393" rx="8" fill="#79e4f5" stroke="none"/>'+
    p('M45 181V145Q45 135 55 135H124M135 135H145M330 474V500Q330 511 319 511H293','none','#deffff')+
    at(166,168,wave)+at(65,309,wave)+at(274,365,wave)+at(182,470,wave)+
    star(304,181,.8)+star(77,387,.7)+star(212,215,.5)+
    e(107,600,63,60,'#a855393d'))
  const burst=(x,y,k,c)=>at(x,y,Array.from({length:12},(_,i)=>
    `<g transform="rotate(${30*i})">${p('M0-11Q3-23 0-32','none',c)+e(0,-40,2.8,2.8,c)}</g>`).join(''),k)
  const stall=p('M-3 226H108V357H-3Z','#86567a')+
    p('M-3 243H94V303H-3Z','#ffca7d')+p('M-4 189H91L119 237H-4Z','#e96b6a')+
    p('M17 191H37L49 235H22ZM57 191H75L96 235H75Z','#ffe5aa','none')+
    lantern(73,268,.68)+lantern(29,268,.68)
  const goal=svg(375,667,
    p('M0 0H375V667H0Z','#605698','none')+
    p('M0 141Q88 113 178 140T375 126V400H0Z','#a877ad','none')+
    p('M0 209Q124 164 227 190T375 182V415H0Z','#ffac92','none')+
    burst(125,102,1.25,'#ffdb83')+burst(249,143,.94,'#ffbaba')+
    star(201,60,.83)+star(63,145,.75)+star(309,93,.63)+star(180,164,.6)+
    p('M0 313Q50 221 130 253Q176 197 229 251Q320 216 375 280V390H0Z','#545684')+
    stall+'<g transform="translate(375 0) scale(-1 1)">'+stall+'</g>'+
    p('M-4 365L147 315H228L379 365V670H-4Z','#f3b887')+
    p('M0 456L141 320H151L34 456ZM375 456L234 320H224L341 456Z','#ffda9e','none')+
    e(187,424,159,13,'#ba6c6355')+flower(62,504,1,'#ffe19d')+flower(308,476,.7,'#fff0be'))
  const parts={bg,bg_goal:goal,owan:svg(120,120,owan),poi:svg(110,150,poi),fukuro:svg(70,90,fukuro,2.6)}
  for(const [name,b] of Object.entries(fishes)) parts[name]=svg(72,44,b,2.6)
  for(const colors of [
    ['kuma','#ca8455','#468dd7','#ffd655'],['usagi','#fff6eb','#f57691','#ffdc66'],
    ['neko','#ffba67','#36b7ab','#ff7768'],['tanuki','#c4845e','#9376cf','#ffcd58'],
    ['penguin','#435784','#59c8df','#ff835a'],['hitsuji',white,'#ef7865','#70dfcc']
  ]) for(const happy of [false,true]) parts[colors[0]+(happy?'_a':'')]=child(...colors,happy)
  window.ART = Object.assign(window.ART || {},Object.fromEntries(
    Object.entries(parts).map(([key,value])=>['kingyo/'+key,value])))
})()


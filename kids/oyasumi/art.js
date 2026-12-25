(() => {
  const ink='#293953', cream='#fff9df', gold='#ffda58'
  const svg=(body,w=100,h=100,line=3.5)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p=(d,c='none',s=ink,l=3)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}"/>`
  const e=(x,y,a,b,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const r=(x,y,w,h,t,c,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${t}" fill="${c}" stroke="${s}"/>`
  const at=(x,y,b,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`
  const both=(b,w=100)=>b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`
  const star=(x,y,k,c=gold)=>at(x,y,p('M0-10L3-4 10-3 5 2 6 9 0 6-6 9-5 2-10-3-3-4Z',c,c,1.6),k)
  const sky=(goal)=>r(0,0,375,667,0,'#232955','none')+
    [0,1,2,3,4].map(i=>e(187,goal?150:78,(5-i)*46,(5-i)*43,'#a5baff12')).join('')+
    [[29,111,6],[85,72,4],[119,27,7],[264,47,5],[304,112,8],[238,103,3],[103,119,5],[352,85,3],[59,198,8],[123,239,5],[263,224,6],[325,174,4],[192,256,8]].map(([x,y,k])=>at(x,y,p('M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10',cream,'none'),k/8)).join('')+
    Array.from({length:52},(_,i)=>e((i*79+11)%375,(i*i*31+17)%301,1+i%2,1+i%2,'#c0d7ff')).join('')
  const grass=(x,y)=>at(x,y,p('M-8-5L-2 0 0-9M4 0L9-6','none','#76c6ac',2.6))
  const field=y=>at(0,y,p('M-4 0Q89-62 213-17T380-17V400H-4','#386c83','none')+
    p('M-4 10Q120 36 243-4T380 3V400H-4','#398c89','none')+
    p('M-4 75Q70 31 198 60T380 49V400H-4','#32767d','none'))
  const frame=at(-59,-53,r(-6,-5,130,117,19,'#757193')+r(-4,-3,126,112,17,'#ffe2ac')+
    r(0,0,118,106,14,ink)+r(-7,105,132,8,4,'#bdd6ed'))
  const pot=p('M-10-9Q-27-13-17-24Q-15-34-6-30C-5-48 16-45 13-29Q29-18 11-9Z','#54af92')+
    p('M-14-14H14L11 0H-11Z','#fa9278')+p('M-8-24l4 4 7-9','none','#bde89a')
  const bg=svg(sky(false)+field(581)+p('M156 583L89 667H286L219 583','#a897a0','none')+
    grass(58,630)+grass(305,649)+e(188,588,177,17,'#28586f')+
    r(30,160,315,430,12,'#a998ba')+r(36,167,301,410,8,'#cfb6c4','none')+
    [299,429,559].map(y=>r(26,y,323,9,4,'#817da5')).join('')+
    p('M18 164L46 135Q49 132 56 132H319Q326 132 329 135L357 164Z','#6475b9',ink,4)+
    Array.from({length:13},(_,i)=>p(`M${54+i*22} 138l${(i-6)*1.7} 21`,'none','#475489',3)).join('')+
    r(15,160,345,12,6,'#8ba3d7')+r(35,162,305,3,1,'#c9dcfc','none')+
    [235,365,495].map(y=>at(112,y,frame)+at(263,y,frame)).join('')+
    at(65,596,pot)+at(310,596,pot)+at(276,599,pot,.68),375,667,3)
  const goal=svg(sky(true)+both(at(0,260,p('M-10 0Q2-22 23-17C34-48 71-41 74-20Q99-21 105 0Z','#565e94','none')),375)+
    field(337)+e(187,420,169,22,'#286577')+
    [[24,453],[90,491],[48,550],[279,530],[326,465],[357,593],[16,638],[318,655]].map(([x,y])=>grass(x,y)+e(x-5,y-12,4,4,'#ffe599')).join(''),375,667)
  const eyes=(z,x=34,y=49)=>both(at(x,y,z?p('M-6-1Q0 6 6-1','none',ink,3.7):
    e(0,0,4.4,5.8,ink)+e(-1.3,-2,1.6,1.6,'white')))
  const moon=z=>svg(e(50,50,47,47,'#ffbd53',ink)+e(48,46,43,41,'#ffe77c')+
    p('M18 32Q23 19 36 16','none','#fffbc1',5)+e(76,26,5,5,'#ffd063')+e(84,35,3,3,'#ffd063')+
    both(e(23,59,9,5,'#ff9d77'))+eyes(z,32,46)+
    (z?p('M39 60Q50 75 61 60','none',ink,4):p('M41 59Q50 62 59 59C58 74 42 74 41 59Z','#ef7966')))
  const room=i=>{
    const dark=!i, curtain=['#394679','#f58471','#62c8b9','#b28ad0'][i]
    const decor=[
      e(23,22,17,17,'#fff29b19')+p('M23 0V20','none','#919cd3',2)+star(23,22,.8),
      r(83,10,23,21,3,cream,'#b76651')+e(94,20,6,6,'#ff9c5d'),
      e(22,21,12,12,cream,'#48858a')+p('M22 14V21L27 23'),
      r(81,23,30,5,2,'#be795a')+r(85,9,6,14,1,'#fb8480')+r(92,12,6,11,1,'#7ecabf')+star(104,17,.5)
    ][i]
    return svg(r(0,0,118,106,0,['#253261','#ffda8b','#ffecaf','#ffc89f'][i],'none')+
      (dark?'':p('M47 17L7 95H111L71 17','#fff7bd99','none')+p('M59 0V10')+
      e(59,17,6,6,cream,'#c78645')+p('M45 16Q47 6 59 6T73 16Z',curtain))+
      both(p('M-3-3H16Q16 25 6 46Q15 64 14 106H-3Z',curtain, dark?'#20294e':'#935e69',2)+
        p('M0 45L7 46','none',dark?'#7182ad':gold,4),118)+decor,118,106,2)
  }
  const bed=svg(r(3,16,94,22,4,'#b87861')+r(7,7,86,25,11,'#69b9db')+
    r(7,5,86,10,5,cream)+[22,50,78].map(x=>star(x,23,.48)).join('')+
    r(2,30,96,8,4,'#ecab79')+both(r(2,12,9,26,4,'#ffd39b')),100,40,2.7)
  const quilt=svg(p('M14 18Q17 6 35 6H275Q293 6 296 18L307 60Q310 75 292 75H18Q0 75 3 60Z','#547bc6',ink,4)+
    p('M9 57Q155 68 301 57L303 65Q303 72 290 72H20Q5 72 7 65Z','#405da4','none')+
    r(13,5,284,19,9,cream)+p('M24 18H286','none','#ffd2a4',3)+
    [34,74,114,155,196,236,276].map((x,i)=>star(x,i%2?50:40,i%2?.79:1,i%2?cream:gold)+e(x-17,i%2?35:55,3,3,'#a6e4ed')).join(''),310,78)
  const cap=p('M23 29Q30 2 52 4Q77 4 88 29L79 32Q74 23 67 25L62 31Z','#8087e6')+
    star(51,15,.55)+e(65,14,2.5,2.5,cream)+e(87,31,8,8,cream,ink)+
    p('M21 26Q43 14 72 24Q79 27 74 35Q47 26 25 37Q17 38 21 26Z',cream)
  const animals={
    kuma:'#d8945e',usagi:'#fffaf1',neko:'#ffb558',buta:'#ffb0ab',
    panda:'#fffdf6',penguin:'#5371a2',kaeru:'#8eda79',hitsuji:'#ffe6bc'
  }
  function child(id,z){
    const c=animals[id], paw=id==='panda'?ink:c
    const ear={
      kuma:e(23,28,14,14,c,ink)+e(23,28,8,8,'#ffbe99'),
      usagi:p('M25 35C7-1 33-11 40 29Z',c)+p('M29 12L33 26','none','#ffb5be',6),
      neko:p('M15 43L15 15Q16 10 22 14L43 29Z',c)+p('M21 34V21L32 29Z','#f48e7b','none'),
      buta:p('M18 44Q5 36 11 17Q30 15 36 30Z','#ef888b'),
      panda:e(23,26,15,15,ink),
      hitsuji:p('M27 41C-1 31 3 66 24 57Z','#e8ae83')
    }[id]||''
    const head=id==='kaeru'?p('M14 47C6 14 38 12 45 28H55C62 12 94 14 86 47C101 82-1 82 14 47Z',c):
      id==='hitsuji'?p('M16 54Q3 44 16 34Q12 21 29 21Q33 8 48 16Q62 6 70 20Q87 17 85 34Q99 40 87 54Q92 68 75 69Q68 82 51 75Q35 84 26 71Q9 71 16 54Z',cream)+e(50,51,30,22,c,ink):
      e(50,49,38,29,c,ink)
    const markings={
      panda:both(p('M25 46C31 29 48 41 41 52C33 64 19 58 25 46Z','#45516b','none')+e(35,48,7.7,8,cream)),
      penguin:p('M50 42C30 19 8 61 31 70Q50 80 69 70C92 61 70 19 50 42Z',cream,'none'),
      neko:both(p('M16 49l9 3-9 3M40 25l3 11 3-12','#d7783b','none'))+p('M47 22L50 37 54 22','#d7783b','none'),
      kuma:e(50,60,16,12,'#ffe4b7'),
      usagi:e(50,60,14,11,cream)
    }[id]||''
    const mouth=id==='buta'?e(50,60,13,9,'#ff838e',ink)+both(e(45,60,2,3,ink)):
      id==='penguin'?p('M39 59Q50 50 61 59Q50 73 39 59Z','#ffb63d'):
      id==='kaeru'?p('M34 55Q50 69 66 55',z?'none':'#ff9991'):
      z?e(50,56,4.5,3,ink)+p('M44 61Q50 67 56 61'):
      e(50,55,4.5,3,ink)+p('M43 60H57Q50 75 43 60Z','#ff8b80')
    const wave=p('M74 89Q72 78 81 66C82 52 98 52 98 65Q97 82 84 90Z',paw)+
      e(90,65,4,5,'#ffad9f')
    return svg(p('M21 103Q19 66 50 65Q81 66 79 103','#83d5cf')+
      both(ear)+head+markings+both(e(id==='hitsuji'?29:25,59,6,3.8,'#fa9293'))+
      (id==='kaeru'?eyes(z,29,41):eyes(z,35,47))+mouth+
      (z?at(0,0,cap,.94)+both(e(26,79,10,7,paw,ink)):e(22,79,10,8,paw,ink)+wave))
  }
  const art={bg,bg_goal:goal,tsuki:moon(false),tsuki_a:moon(true),beddo:bed,futon:quilt}
  for(let i=0;i<4;i++) art['heya_'+i]=room(i)
  for(const id of Object.keys(animals)){
    art[id]=child(id,false)
    art[id+'_z']=child(id,true)
  }
  window.ART = Object.assign(window.ART || {}, Object.fromEntries(
    Object.entries(art).map(([id,value])=>['oyasumi/'+id,value])))
})()

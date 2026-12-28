(()=>{
 const A={},ink='#293953'
 function add(id,w,h,b){
 A['wataame/'+id]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="#293953" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`
 }
 const e=(x,y,a,b,f,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}"/>`
 const r=(x,y,w,h,a,f,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" stroke="${s}"/>`
 const p=(d,f='none',s=ink)=>`<path d="${d}" fill="${f}" stroke="${s}"/>`
 const dot=(x,y,a,f)=>e(x,y,a,a,f,'none')
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const flower=(x,y)=>many(5,i=>dot(x+5*Math.cos(i*1.257),y+5*Math.sin(i*1.257),3.5,'white'))+dot(x,y,3,'#ffc34f')
 const plaza='<defs><linearGradient id="waSky" x2="0" y2="1"><stop stop-color="#897ed2"/><stop offset="1" stop-color="#ffbc99"/></linearGradient></defs>'+
 r(0,0,375,350,0,'url(#waSky)','none')+r(0,330,375,337,0,'#ffe1bb','none')+
 p('M0 285Q32 248 68 281Q130 229 184 293Q242 238 291 277Q340 239 375 272V330H0Z','#a09ac5','none')+
 p('M0 93Q187 186 375 93','none','#76669d')+
 many(7,i=>{
 const x=13+i*58,y=109+44*Math.sin(i*Math.PI/6)
 return dot(x,y,28,'#ffffff25')+r(x-8,y-20,16,40,4,'#856287','none')+r(x-14,y-15,28,30,12,i%2?'#ff9182':'#ffe28e','none')+e(x-5,y-4,3,7,'#fff7cb','none')
 })+many(8,i=>e(28+i*47,365+i%3*51,12,3,'#efc79f','none'))
 add('bg',375,667,plaza+many(9,i=>r(i*45-15,-24,45,106,22,i%2?'#fff3d6':'#ff707b','none')))
 add('bg_goal',375,667,plaza+many(16,i=>`<g transform="translate(${15+i*23} ${24+i*37%69}) rotate(${i*71})">${r(-4,-8,8,16,2,['#ffe477','#ff9194','#92eee0'][i%3],'none')}</g>`))
 ;['usagi','kuma','hitsuji','neko'].forEach((id,i)=>{
 const fur=['#fff8ef','#dc9864','#ffe3bb','#ffcc76'][i],cloth=['#ef668c','#48bcb4','#9c85dd','#599ee9'][i]
 const ears=many(2,j=>`<g transform="translate(${j?120:0} 0) scale(${j?-1:1} 1)">${[
 e(37,29,12,26,fur)+e(37,26,5,16,'#ffb5bb','none'),
 e(27,37,17,17,fur)+dot(27,37,9,'#ffcf99'),
 e(20,59,16,10,fur),
 p('M15 59L18 20Q20 14 42 34Z',fur)+p('M23 44L25 29L36 39Z','#ff9c91','none')
 ][i]}</g>`)
 const wool=i===2?e(60,59,56,47,'white')+many(12,j=>dot(60+42*Math.cos(j*Math.PI/6),59+33*Math.sin(j*Math.PI/6),14,'white')):''
 const head=ears+wool+e(60,62,i===2?42:51,i===2?34:42,fur)+
 (i===2?many(3,j=>dot(43+j*16,32,11,'white')):i===3?p('M50 24l2 10M62 23v13M74 25l-2 9','none','#df8846'):'')+
 many(2,j=>dot(40+j*40,60,7,ink)+dot(38+j*40,58,2,'white')+e(28+j*64,74,9,5,'#ff9696','none'))+
 (i===1?e(60,76,17,13,'#ffe8c6','none'):'')+e(60,70,4,2.7,ink,'none')
 const body=e(60,132,51,6,'#b378562b','none')+e(40,127,15,8,fur)+e(80,127,15,8,fur)+
 p('M37 82Q23 91 21 122Q60 132 99 122Q96 90 83 82Z',cloth)+p('M40 93L65 114M80 93L54 114','none','white')+r(28,108,64,12,4,'#ffcf52')+flower(78,114)
 for(const happy of [false,true]){
 const arm=happy?p('M82 98L94 70L115 80L104 111Z',cloth)+e(103,69,11,13,fur):e(99,104,11,14,fur)
 add(id+(happy?'_a':''),120,140,body+e(21,104,11,14,fur)+head+(happy?p('M51 76Q60 80 69 76Q60 98 51 76Z','#ff797b'):p('M52 77Q60 86 68 77'))+arm)
 }
 })
 add('kikai_oku',300,195,e(150,41,125,38,'#d1e5ed')+e(150,47,104,26,'#a2c3d6','none')+r(124,36,52,22,10,'#88a7bd')+e(150,36,26,10,'#fff')+e(150,36,11,4,'#718ca6','none'))
 add('kikai',300,195,e(150,186,132,7,'#bc816935','none')+r(44,80,212,109,20,'#ff7989')+r(55,100,190,78,15,'#fff1ce','none')+
 p('M25 41A125 38 0 0 0 275 41L252 86C232 121 68 121 48 86Z','#92daea')+
 p('M50 73Q79 91 119 92','none','white')+many(2,j=>dot(76+148*j,140,10,j?'#ff9976':'#55d7be')+dot(73+148*j,137,3,'white')))
 add('bou',14,150,r(2,2,10,146,5,'#ffda96'))
 ;['p','a','k'].forEach((id,i)=>{
 const color=['#ff88b8','#63cdfb','#ffd34d'][i],light=['#ffcee5','#baf2ff','#fff1ac'][i]
 add('wata_'+id,160,160,p('M44 29C54 0 99 0 111 24C139 18 155 46 146 65C166 84 154 115 134 118C130 146 100 156 82 146C55 165 26 147 25 124C1 117 0 83 15 70C1 49 23 22 44 29Z',color)+
 p('M22 84Q18 59 40 56Q38 33 65 34Q84 12 105 38Q132 34 134 60Q150 83 126 97Q125 125 94 123Q62 146 46 117Q21 116 22 84',light,'none')+
 p('M42 90C23 42 117 25 116 76C115 112 60 116 61 84Q64 65 86 73','none','#ffffff91')+e(46,43,12,6,'white','none')+dot(29,59,5,'white'))
 add('bin_'+id,66,84,e(33,79,28,4,'#ad704529','none')+p('M14 17H52V25Q62 29 62 40V68Q62 79 51 79H15Q4 79 4 68V40Q4 29 14 25Z','#effcff')+
 p('M9 46Q20 47 30 40T57 44V67Q57 74 50 74H16Q9 74 9 67Z',color,'none')+
 many(12,j=>`<g transform="translate(${16+j%4*11} ${49+Math.floor(j/4)*10+j%2*3}) rotate(${j*53})">${r(-3,-3,6,6,1,light,'none')}</g>`)+
 r(9,5,48,15,5,color)+p('M16 10H43M12 39L15 34','none','white')+p('M40 35L43 45L52 48L43 51L40 61L37 51L28 48L37 45Z','white','none'))
 })
 window.ART = Object.assign(window.ART || {},A)
})()

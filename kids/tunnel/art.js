(()=>{
const ink='#293953', gold='#ffd448', cream='#fff3d7', brown='#905842'
const p=(d,f='none')=>`<path d="${d}" fill="${f}"/>`
const e=(x,y,a,b,f,s=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke-width="${s}"/>`
const g=(x,y,k,v)=>`<g transform="translate(${x} ${y}) scale(${k})">${v}</g>`
const pair=fn=>[-1,1].map(fn).join('')
const face=pair(i=>e(i*16,0,5,7,ink)+e(i*16-1,-2,1.7,2,'white')+e(i*26,10,7,4,'#ff998d'))+p('M-8 12 Q0 24 8 12')
const mole=e(0,0,41,34,brown,4)+e(0,6,35,26,cream)+face+e(0,5,7,5,'#ed7871',2)+p('M-39 -17 Q-36 -52 0 -52 Q35 -52 38 -17Z',gold)+p('M-44 -17H44M-7 -49V-29')+e(6,-35,10,10,'white',3)+e(5,-36,6,6,'#fff193')
const art={}
function add(key,w,h,v){
 art['tunnel/'+key]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${h===667?'preserveAspectRatio="xMidYMax slice"':''} fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${v}</svg>`
}
const sky='<g stroke="none">'+p('M0 0H375V667H0Z','#96def9')+e(275,77,35,35,'#fff39b')+[[80,88],[206,126],[338,107]].map(([x,y])=>g(x,y,1,e(0,0,33,10,'white')+e(-5,-9,17,14,'white'))).join('')+p('M0 165C76 165 86 44 166 108S300 165 375 165V667H0Z','#70bf99')+p('M0 184C110 184 222 112 305 162Q340 184 375 184V667H0Z','#a6da69')+'</g>'
add('bg',375,667,sky+'<g stroke="none">'+p('M0 200H375V667H0Z','#ce8957')+p('M0 200H375V231Q330 231 290 239T180 234T80 232Q40 231 0 231Z','#eaa669')+'</g><g stroke="#b5754b" stroke-width="3">'+p('M88 201Q86 246 110 259L115 281M96 245L74 267M296 201L280 245L294 264')+[[49,309],[185,256],[308,539],[81,552],[226,319],[26,626]].map(([x,y])=>e(x,y,10,6,'#da9863',2)).join('')+p('M208 284c-4 -12 -19 2 -5 9c19 9 29 -21 7 -27q-25 -5 -27 22')+'</g>')
add('ana',375,170,'<g stroke="none">'+p('M0 0H375V170H0Z','#784635')+p('M0 142H375V170H0Z','#ac6944')+'</g>'+[0,125,250].map(x=>g(x,0,1,'<path d="M10 146V54Q10 10 55 10H70Q115 10 115 54V146" stroke="#c28a5b" stroke-width="13"/>'+e(62,31,17,17,'#ffd679')+e(62,31,10,11,'#fff9bf',3)+p('M45 24Q62 4 79 24Z','#75969b')+p('M35 145L22 169M98 145L85 169'))).join('')+p('M0 149H375M0 165H375'))
add('kikai',160,170,p('M125 64H154V138H125Z','#7294ae')+p('M6 115V75C6 -19 144 -19 144 75V120Q144 143 119 143H34Q6 143 6 115Z',gold)+e(75,64,56,55,'#517182',5)+g(75,72,.98,mole)+p('M9 105H141V126H9Z','#ff933c')+p('M29 121H126A22 22 0 0 1 126 165H29A22 22 0 0 1 29 121Z','#48576b')+[31,77,123].map(x=>e(x,143,16,16,'#abc9d5',3)+e(x,143,6,6,gold)).join(''))
add('drill',60,120,p('M2 10Q4 5 10 10L57 60L10 110Q4 115 2 110Z','#adc8de')+p('M6 19L42 58L7 40Z','#edfbff')+p('M4 78Q19 58 21 22M19 98Q35 76 36 38M39 78Q45 66 46 49'))
const rock=p('M5 86L13 39Q15 29 25 23L53 9Q63 5 73 12L95 32Q100 36 101 49L107 91Q106 115 84 115H27Q3 114 5 86Z','#a5a3b2')+p('M16 43L31 28L61 15L85 34L48 29Z','#d6d3dc')+p('M26 64Q34 71 42 64M68 64Q76 71 84 64')+e(55,81,6,7,ink)+pair(i=>e(55+i*28,77,7,4,'#f5a499'))
;['iwa','iwa_1','iwa_2'].forEach((key,i)=>add(key,110,120,rock+(i?p('M53 10L42 36L59 38L52 55M105 89L81 87L85 99L67 114'):'')+(i===2?p('M7 81L33 89L23 98L36 115M98 39L75 46L80 55'):'')))
add('kakera',30,30,p('M3 17L11 3L25 8L27 23L12 27Z','#ada5b4'))
add('houseki',60,60,p('M3 23L15 8H45L57 23L30 55Z','#50e3e6')+p('M5 23H55M30 54L19 23L30 9L41 23L30 54'))
add('kaseki',60,60,p('M55 52Q40 47 30 54C-3 61 -7 6 28 4C56 2 54 31 55 52Z','#ffbf83')+p('M54 51C27 50 7 43 16 23C24 7 47 21 36 33Q27 40 25 29M15 31L5 32M22 17L17 8M38 20L46 13'))
add('kinka',60,60,e(30,30,27,27,gold,4)+e(30,30,20,20,'#ffb532',2)+p('M30 14Q34 26 45 30Q34 34 30 46Q26 34 15 30Q26 26 30 14Z',cream))
add('bg_goal',375,667,sky+'<g stroke="none">'+p('M0 204Q116 151 228 224T375 215V667H0Z','#cbec88')+p('M0 237V129Q75 30 141 145L162 237Z','#599d76')+p('M18 236V177A59 59 0 0 1 136 177V236Z','#abb8bd')+p('M31 236V178A46 46 0 0 1 123 178V236Z','#435369')+p('M45 220L375 283V334L45 250Z','#dcb689')+p('M43 226L375 295M43 243L375 317','#fff')+'</g><path d="M43 226L375 295M43 243L375 317" stroke="#858486"/>'+[85,187,290].map(x=>e(x,421,43,7,'#a7d473')).join('')+[[51,489],[311,515],[95,302],[245,365],[40,602],[328,639]].map(([x,y])=>g(x,y,1,p('M-9 4L-13 -4M-3 4L0 -6'))).join('').replaceAll('<g transform','<g stroke="#92c969" transform'))
function child(type){
 const rabbit=type==='usagi',m=type==='mogura',c=m?brown:rabbit?'#fffaf0':'#ff9747'
 const ears=rabbit?pair(i=>e(i*19,-32,12,29,c,4)+e(i*19,-37,5,17,'#ffb1ac')):m?'':p('M-41 -6L-37 -48L-10 -28H10L37 -48L41 -6Z',c)
 return pair(i=>e(i*19,55,15,8,c,4)+e(i*41,26,14,13,c,4))+e(0,34,33,24,c,4)+e(0,39,21,16,cream)+ears+(m?mole:e(0,0,44,33,c,4)+(rabbit?'':p('M-41 5Q-16 4 0 16Q16 4 41 5Q30 31 0 31Q-30 31 -41 5Z',cream))+face+e(0,5,4,3,rabbit?'#ef797d':ink))
}
const animals=['usagi','mogura','kitsune']
animals.forEach(a=>add(a,120,130,g(60,63,1,child(a))))
add('densha',260,110,[41,102,164,223].map(x=>e(x,93,12,11,'#687790',4)).join('')+p('M6 75V24Q6 9 23 9H204Q231 9 241 33L256 67V80Q256 93 241 93H23Q6 93 6 75Z','#f45f54')+p('M7 65H254V81H7Z',cream)+animals.map((a,i)=>g(40+i*62,39,1,p('M-27 22V-12Q-27 -20 -19 -20H19Q27 -20 27 -12V22Z','#c7f4ff')+g(0,3,.41,child(a)))).join('')+p('M201 60V20Q223 18 232 38L242 60Z','#abebfa')+e(238,74,9,7,gold,3))
window.ART=Object.assign(window.ART||{},art)
})()


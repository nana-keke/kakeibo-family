(()=>{
 const ink='#293953', white='#fffdf4', pink='#ff9296'
 const svg=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`
 const e=(x,y,a,b,c,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
 const p=(c,d,s=ink)=>`<path fill="${c}" d="${d}" stroke="${s}"/>`
 const pair=f=>f(-1)+f(1)
 const flower=(x,y,c)=>Array.from({length:8},(_,i)=>`<g transform="rotate(${45*i} ${x} ${y})">${e(x,y-10,7,10,c,'none')}</g>`).join('')+e(x,y,9,9,'#ffda56','none')
 const sky=p('#91e2ff','M0 0H375V667H0Z','none')+p('#c6f4ff','M0 320Q180 430 375 300V667H0Z','none')+
 [[20,115],[330,285],[25,465],[240,50]].map(([x,y])=>`<g transform="translate(${x} ${y})" opacity=".65">${p('white','M-85 0Q-86 -26 -48 -23C-43 -67 20 -72 28 -32Q70 -41 79 0Q0 16 -85 0','none')}</g>`).join('')+
 p('#48cedf','M0 560H375V667H0Z','none')
 const art={
 'para/bg':svg(375,667,sky+p('none','M12 578q12 6 24 0M142 584q12 6 24 0M290 572q14 6 28 0M110 650h30','#aaffff')),
 'para/bg_goal':svg(375,667,sky.replace('560','245')+p('#ffe5ac','M0 358Q156 282 375 339V667H0Z','none')+
 [83,187,291].map(x=>e(x,422,39,7,'#efc789','none')).join('')+
 pair(i=>'<g transform="translate('+(187.5+i*158)+' 350) scale('+(-i)+' 1)">'+
 p('#ba8054','M-6 0Q-7 -32 5 -63L12 -61Q3 -30 7 0Z')+
 p('#60cd83','M8 -62Q-13 -86 -27 -51L-4 -58Q-18 -48 -13 -32L8 -55Q24 -32 35 -35Q31 -53 20 -58L42 -51Q36 -80 13 -67Q5 -91 -13 -82Z')+'</g>')+
 pair(i=>'<g transform="translate('+(187.5+i*143)+' 477)">'+
 p('#ffaba0','M-5 5L-11 -3Q-10 -9 -5 -7Q0 -14 5 -7Q11 -9 11 -3L5 5Z','#bd705e')+
 p('none','M-4 -5L-1 2M4 -5L1 2','#bd705e')+'</g>')),
 'para/shima':svg(104,90,e(52,59,50,27,'#edaf65')+e(52,48,50,28,'#ffe5a1')+
 p('#b47c50','M10 39L16 13L21 14L19 40Z')+p('#63cf80','M17 11Q5 3 2 20L15 16Q9 22 10 28L19 17L32 24Q33 14 23 12L32 9Q25 1 17 11Z')+
 '<g transform="translate(52 32) scale(1.48 .85)">'+e(0,0,21,21,'#ff878c','#db656a')+flower(0,0,white)+'</g>'),
 'para/hoshi':svg(40,40,p('#ffdf47','M16 6Q20 -2 24 6L28 13L35 14Q42 15 36 22L31 27L32 34Q33 41 25 37L20 34L13 37Q6 40 8 31L9 26L4 21Q-2 14 7 14L13 13Z','#cd7525')+pair(i=>e(20+i*5,21,2,2.6,ink,'none'))+p('none','M17 26q3 4 6 0')),
 'para/tori':svg(50,40,p('#ffb643','M36 13L48 18L36 22Z')+p('#ffeded','M3 14L16 19C25 -7 50 10 37 27Q16 46 3 14Z')+p('#ff919b','M26 23Q17 9 7 9Q8 29 26 23Z')+e(32,15,2,2,ink,'none'))
 }
 ;['#ff626c','#509fff','#ffd444','#42d49b'].forEach((c,i)=>{
 art['para/kasa'+i]=svg(130,130,p('none','M3 67L52 126L44 67M127 67L78 126L86 67')+
 p(c,'M2 69C3 -17 127 -17 128 69Q107 57 86 69Q65 57 44 69Q23 57 2 69Z')+
 p(white,'M23 64Q27 14 65 5Q41 21 44 69Q34 64 23 64M107 64Q103 14 65 5Q89 21 86 69Q96 64 107 64')+e(65,30,6,9,white,'none'))
 })
 function animal(n,a){
 const fur=['#ee904a','#527ab2','#bf8057','#fff7ef'][n],trim=['#59e3cb','#ffbd47','#88dfff','#ff86ae'][n]
 const ears=pair(i=>{
 const x=40+i*16
 if(n===1)return ''
 if(n===3)return e(x,20,8,18,fur)+e(x,19,4,12,pink,'none')
 return e(x,31,10,11,fur)+e(x,31,5,6,pink,'none')
 })
 const arms=pair(i=>`<g transform="translate(${40+i*25} 52) rotate(${i*(a?36:10)})">${e(0,-18,7,a?21:24,fur)}</g>`)
 const legs=pair(i=>e(40+i*14,88,a?11:9,7,n===1?'#ffb541':fur))
 return svg(80,100,(n===0?p(fur,'M56 82C92 74 77 35 62 50Q50 60 56 82Z'):'')+arms+legs+ears+
 e(40,66,24,23,fur)+e(40,72,16,14,white,'none')+e(40,48,31,27,fur)+
 e(40,57,26,16,white,'none')+
 pair(i=>e(40+i*14,46,15,14,trim)+e(40+i*14,46,11,10,'#effeff','none')+e(40+i*14,46,5,6,ink,'none')+e(38+i*14,44,1.8,1.8,'white','none')+e(40+i*20,62,5,3,pink,'none'))+
 (n===1?p('#ffc044','M33 60Q40 55 47 60L40 66Z'):e(40,58,3,2,ink,'none')+p(a?pink:'none',a?'M33 62H47Q40 77 33 62Z':'M35 62Q40 69 45 62'))+
 (a?'':pair(i=>e(40+i*18,14,7,7,fur))))
 }
 ;['risu','penguin','kuma','usagi'].forEach((id,n)=>{
 art['para/'+id]=animal(n,false)
 art['para/'+id+'_a']=animal(n,true)
 })
 window.ART=Object.assign(window.ART||{},art)
})()

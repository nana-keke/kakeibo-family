(() => {
  const ink = '#293953'
  const svg = (body,w=190,h=220) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const p = (d,c='none',s=ink) => `<path d="${d}" fill="${c}" stroke="${s}"/>`
  const e = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const at = (x,y,body,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
  const pair = body => body + `<g transform="translate(190 0) scale(-1 1)">${body}</g>`
  const star = p('M0 -12 L4 -5 12 -3 6 3 7 11 0 7 -8 11 -6 2 -12 -4 -4 -5Z','#ffdf75')
  const flower = color => p('M-5 -8 C-4 -20 10 -17 8 -6 C20 -7 18 8 8 7 C10 19 -5 18 -5 8 C-16 15 -21 0 -10 -2 C-21 -11 -9 -17 -5 -8Z',color)+e(0,0,5,5,'#ffdc62',ink)
  const hat = p('M43 51 Q54 8 92 6 Q106 5 118 18 Q97 15 134 51Z','#9865d9')+
    p('M49 35 Q84 29 124 35 L134 51 H43Z','#ffad42')+
    e(88,52,69,12,'#ae84eb',ink)+at(77,37,star,.92)+
    p('M33 51 Q43 48 53 48','none','#ead8ff')+
    pair(p('M93 162 Q56 132 60 165 Q55 198 94 174Z','#ff665e')+p('M76 165 L86 168'))+e(95,168,11,12,'#ffbf48',ink)
  const glasses = pair(p('M17 96 L34 101')+e(63,103,29,28,'none',ink)+p('M42 96 Q44 89 51 86','none','#78d9dd'))+
    p('M92 102 Q95 99 98 102')+
    p('M119 166 Q119 192 144 202 L164 181 Q144 171 143 153Z','#ff7957')+
    p('M134 192 L149 175 M142 200 L158 182','none','#ffdc72')+
    p('M34 145 Q94 163 155 145 Q167 157 154 172 Q90 190 33 169 Q24 154 34 145Z','#ff8159')+
    p('M54 153 L51 171 M75 157 L73 175 M98 159 V176 M121 157 L124 174 M143 153 L146 170','none','#ffdf78')
  const crown = pair(p('M91 47 Q52 12 25 30 Q34 60 91 47Z','#67ce92')+at(39,53,flower('#ffce5b'),.82)+at(65,39,flower('#fa7999'),1.04))+
    at(95,32,flower('#fff4ea'),1.2)+
    pair(p('M38 146 Q55 169 95 176')+[[45,154],[59,164],[76,171]].map(([x,y])=>e(x,y,7,7,'#55d8cb',ink)).join(''))+at(95,177,flower('#ff85ab'))
  const tops = [
    'M165 121 C173 56 139 26 95 26 S17 56 25 121',
    'M165 121 C154 84 159 26 95 26 S36 84 25 121',
    'M165 121 Q169 86 151 65 Q159 18 143 27 L121 38 Q95 30 69 38 L47 27 Q31 18 39 65 Q21 86 25 121'
  ]
  const ghost = (i,happy) => {
    const arm = happy?'C-1 82 3 153 32 157':'C1 115 9 172 32 156'
    return p(tops[i]+' '+arm+' Q36 174 24 192 C12 214 40 217 55 205 Q68 194 80 206 Q95 218 110 206 Q122 194 135 205 C150 217 178 214 166 192 Q154 174 158 157 '+(happy?'C187 153 191 82 165 121':'C181 172 189 115 165 121')+'Z','#fffdf7')+
      p('M30 198 Q45 195 50 178 Q70 204 96 191 Q131 200 150 175 L163 197 Q167 216 135 202 Q123 191 109 203 Q95 216 80 203 Q66 191 54 202 Q36 216 30 198','#d9edfa','none')+
      pair(e(45,134,13,7,'#ffacaa')+e(40,132,3,2,'#ffe3d4')+
        (happy?p('M53 106 Q63 87 73 106'):e(63,103,10,13,ink)+e(60,98,3.7,4,'white')))+
      (happy?p('M84 122 Q95 125 106 122 C104 143 86 143 84 122Z','#da5264')+p('M89 134 Q95 130 101 134 Q95 139 89 134','#ffac97','none'):p('M86 122 Q95 134 104 122'))+
      pair(e(48,185,3,3,'#badbec')+e(54,178,2,2,'#badbec'))
  }
  const windowPane = p('M-15 228 V114 A64 64 0 0 1 113 114 V228Z','#a08071')+
    p('M-5 218 V114 A54 54 0 0 1 103 114 V218Z','#555caa')+
    p('M84 86 A27 27 0 1 0 91 123 Q57 124 84 86','#ffe59a','none')+
    at(32,99,star,.53)+at(79,179,star,.65)+at(20,192,star,.38)+
    p('M49 58 V218 M0 144 H103','none','#ab917f')+
    p('M-8 224 H122 V236 H-8Z','#b58c75')
  const shelf = p('M268 84 H388 V96 H268Z M278 96 V110 Q278 122 290 122 H388 V96Z M277 210 H390 V222 H277Z','#906e63')+
    [0,1,2].map(i=>at(300+i*32,207,p('M-11 -32 Q-16 -29 -15 -7 Q-15 0 -8 0 H8 Q15 0 15 -7 Q16 -29 11 -32Z',['#8ebbb5','#dda67b','#8ebbb5'][i])+p('M-12 -32 V-40 H12 V-32Z','#ac7965')+e(0,-16,7,6,'#f0d7a7'))).join('')+
    p('M291 80 Q288 54 317 51 V44 H327 V51 Q356 54 353 80Z M285 82 H359','#6aa6a4')
  const flour = (x,y,k) => at(x,y,p('M-48 0 Q-45 -6 -30 -6 Q-24 -16 -13 -12 Q0 -33 17 -12 Q29 -14 34 -6 Q58 -4 48 1 Q12 8 -48 0','#fffaf0','none')+e(-54,-8,4,3,'white')+e(40,-15,3,3,'white'),k)
  const kitchen = goal => svg(
    p('M0 0 H375 V667 H0Z','#38666e','none')+
    [0,1,2,3,4,5,6,7].map(i=>p(`M${i*50} 0 v520`,'none','#396971')).join('')+
    p('M0 0 H375 V21 H0Z M0 499 H375 V522 H0Z','#345461')+
    p('M0 520 H375 V667 H0Z','#af7967','none')+
    p('M0 558 H375 M0 617 H375 M88 520 L22 667 M286 520 L353 667 M188 520 V667','none','#935f57')+
    '<g opacity=".68">'+windowPane+shelf+
    p('M-10 392 H62 V506 H-10 M315 392 H390 V506 H315Z','#487d80')+
    p('M-6 377 H67 V393 H-6 M309 377 H390 V393 H309Z','#ae8269')+
    e(45,418,5,5,'#efba72')+e(331,418,5,5,'#efba72')+
    p('M318 374 Q318 359 330 354 L324 341 H361 L355 354 Q369 359 367 374Z','#d7b896')+
    p('M341 342 Q342 312 355 302 Q371 299 362 314 L349 342Z','#c79871')+'</g>'+
    [96,112,130,155].map((r,i)=>e(188,62,r,r,'#ffd07c').replace('<ellipse','<ellipse opacity=".045"')).join('')+
    p('M187 0 V32 M176 42 V29 H198 V42','#ce8e51')+
    e(187,72,18,19,'#fff2a6',ink)+p('M141 69 Q153 35 187 37 Q221 35 233 69Z','#ffaf51')+
    p('M161 54 Q167 47 177 46','none','#ffe79e')+
    (goal?flour(44,377,.54)+flour(342,377,.62)+flour(95,541,1.6)+flour(285,572,1.8)+flour(175,638,2)+
      Array.from({length:86},(_,i)=>e(15+i*67%345,226+i*43%403,1+i%3,1+i%3,'#fffbea')).join(''):''),
    375,667)
  const sieve = svg(p('M64 28 L93 23 Q103 23 101 34 Q100 39 92 39 L64 41Z','#f69150')+
    p('M79 31 L94 29','none','#ffd594')+
    p('M5 17 H70 V54 C70 67 5 67 5 54Z','#99c8d7')+
    p('M8 43 Q37 53 67 43 V54 Q38 68 8 54Z','#dfedf0','none')+
    [14,23,32,41,50,59].map(x=>p(`M${x} 48 l4 10`,'none','#7faabc')).join('')+
    p('M5 40 Q37 53 70 40 M5 54 Q37 67 70 54 V58 C70 69 5 69 5 58Z','#74a8be')+
    e(37.5,17,34,12,'#eefaff',ink)+p('M9 18 Q14 10 23 12 Q35 -5 49 11 Q60 9 66 18 Q38 32 9 18','white','none')+
    p('M15 30 V36','none','white'),104,70)
  const art = {'toumei/bg':kitchen(false),'toumei/bg_goal':kitchen(true),'toumei/furui':sieve}
  ;['boushi','megane','hana'].forEach((name,i)=>{
    const key = 'toumei/'+name
    const accessory = [hat,glasses,crown][i]
    art[key] = svg(ghost(i,false))
    art[key+'_a'] = svg(ghost(i,true)+accessory)
    art[key+'_b'] = svg(accessory)
  })
  window.ART = Object.assign(window.ART || {},art)
})()

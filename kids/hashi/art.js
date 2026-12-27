(() => {
  const ink = '#293953'
  const svg = (body,w=90,h=100,line=3.2) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const oval = (x,y,r,s,c) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${s}" fill="${c}"/>`
  const soft = body => `<g stroke="none">${body}</g>`
  const at = (x,y,b,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`
  const pair = b => b + `<g transform="translate(90 0) scale(-1 1)">${b}</g>`
  const cloud = path('M0 19Q0 7 15 9C18 -5 40 -6 45 8Q63 4 65 19Z','#fffefa')
  const flower = (x,y,c) => at(x,y,Array.from({length:5},(_,i)=>
    `<g transform="rotate(${72*i})">${oval(0,-4,3,4,c)}</g>`).join('')+oval(0,0,3,3,'#ffcb48'))
  const sky = soft(path('M0 0H375V667H0Z','#a8e7fa')+oval(242,102,38,38,'#fff096')+
    at(46,123,cloud,1.3)+at(265,140,cloud)+at(141,62,cloud,.7)+
    path('M0 299C70 299 74 200 145 200S257 299 375 299V667H0Z','#83d7c1')+
    path('M0 250C92 250 149 352 223 285S326 250 375 250V667H0Z','#bbeb92'))
  const goal = soft(path('M0 390Q188 318 375 390V667H0Z','#a5df68')+
    path('M0 454Q180 397 375 454V667H0Z','#d4ed89')+
    [82,187,293].map(x=>oval(x,425,34,6,'#85cc61')).join('')+
    flower(52,472,'white')+flower(310,515,'#ff9283')+flower(280,458,'white')+
    Array.from({length:9},(_,i)=>at(48+i*34,70+177*(48+i*34)*(327-i*34)/375**2,
      path('M0 0L13 28L26 0Z',['#ff7773','#ffcf42','#37bfac'][i%3]))).join(''))+
    path('M0 70Q187 158.5 375 70').replace('<path','<path stroke="#756657" stroke-width="2"')
  const art = {
    'hashi/bg':svg(sky+soft(path('M0 600H375V667H0Z','#51ccea')+
      path('M0 600H375V607H0Z','#ddfcff'))+
      '<g stroke="#b5f8ff" stroke-width="4">'+path('M118 620h19m85 23h24m-9 -25h12m-135 38h15')+'</g>',375,667),
    'hashi/bg_goal':svg(sky+goal,375,667),
    'hashi/kishi':svg(path('M2 15H108V265H2Z','#df9860')+
      soft(path('M4 27H106V55Q93 67 80 57T49 60T4 56Z','#c87b50')+
      [78,130,182,234].map(y=>at(0,y,oval(23,0,9,5,'#f7be7e')+oval(39,-6,4,3,'#f7be7e')+oval(81,18,8,5,'#bf754b'))).join(''))+
      path('M2 6H108V30Q100 47 87 32Q75 55 60 34Q44 49 34 31Q13 48 2 30Z','#82d658')+
      soft(path('M4 8H106V16H4Z','#ccf477')+flower(73,22,'white'))+
      '<g stroke="#439c53">'+path('M18 20l-3 -5m8 5l3 -4M91 21l3 -5')+'</g>',110,260,3),
    'hashi/ita':svg(path('M1 1H13V209H1Z','#ffbf60')+
      '<g stroke="#ce793c" stroke-width="1.3">'+path('M4 7v37q5 15 0 30v44m6 -99v45m0 24v61q-5 12 0 29v26M4 141v48')+'</g>'+
      [9,58,104,164,202].map(y=>soft(oval(7,y,1.8,1.8,ink))).join(''),14,210,2),
    'hashi/sakana':svg(path('M19 19Q13 10 3 9Q7 20 3 31Q12 30 19 23C34 50 59 33 58 20S32 -6 19 19Z','#ff9273')+
      soft(oval(36,27,13,6,'#ffd795')+oval(43,16,3,3,ink))+path('M42 23q4 6 9 0M32 17q-11 2 -3 8l5 -3','#ffce57'),60,40,2.6)
  }

  function child(id,joy) {
    const rabbit = id==='usagi', chick = id==='hiyoko', raccoon = id==='tanuki'
    const fur = {risu:'#ed914d',usagi:'#fff9ed',tanuki:'#bd805c',hiyoko:'#ffda4e'}[id]
    const dark = raccoon?'#674944':'#ba6038'
    const x = joy?45:52
    const tail = rabbit ? oval(20,79,9,9,'white') : chick ? '' :
      raccoon ? path('M33 89C0 94 0 50 14 51Q24 51 26 70Z',dark)+soft(path('M8 69L23 62L26 70L12 78Z',fur)) :
      path('M39 87C-3 102 -7 33 17 36C35 38 27 66 15 57Q15 74 37 68Z',fur)+
      '<g stroke="#ffce85">'+path('M12 46Q21 41 21 51')+'</g>'
    const feet = joy ? pair(oval(32,89,10,6,fur)) :
      path('M31 80Q17 87 28 93Q36 96 43 84Z',fur)+oval(61,89,11,6,fur)
    const arms = joy ? pair(path('M29 70Q6 50 6 63Q7 76 26 81Z',fur)) :
      path('M60 70Q87 59 81 74Q77 81 61 82Z',fur)
    const pack = joy ? pair(oval(24,71,8,12,'#28bda9')) :
      path('M35 59Q15 51 15 69V80Q15 86 35 85Z','#29bda9')+path('M16 70Q26 75 32 68')+soft(oval(23,74,3,3,'#ffe366'))
    const ears = rabbit ? pair(oval(32,24,9,22,fur)+soft(oval(32,24,4,16,'#ffb6b1'))) :
      chick ? path('M37 31Q27 13 42 22Q55 7 55 29',fur) :
      pair(oval(23,29,11,12,raccoon?dark:fur)+soft(oval(23,29,6,7,'#ffb19b')))
    const face = at(x,49,
      soft(oval(0,7,24,13,'#fff6de')+
        (raccoon?oval(-13,-3,12,10,dark)+oval(13,-3,12,10,dark):'')+
        [-13,13].map(a=>oval(a,6,6,3.6,'#ff9392')+
          (joy?'':oval(a,-4,4,5,ink)+oval(a-1,-6,1.5,1.5,'white'))).join(''))+
      (joy?path('M-19 -2q6 -10 12 0M7 -2q6 -10 12 0'):'')+
      (chick?path('M-9 3Q0 -6 10 3Q0 17 -9 3Z','#ff903e'):
        soft(oval(0,0,4,3,ink))+(joy?path('M-7 5H7Q0 21 -7 5Z','#ff8080'):path('M-6 5Q0 12 6 5'))))
    return svg((joy?'':tail)+feet+pack+arms+oval(joy?45:48,73,23,18,fur)+
      soft(oval(joy?45:53,78,14,10,'#fff4d6'))+
      (joy?pair(path('M28 64L32 77').replace('<path','<path stroke="#168f89" stroke-width="5"')):
        path('M36 64Q26 82 46 83', '#35c6b1')+oval(44,76,10,7,fur))+
      at(x-45,0,ears)+oval(x,47,33,24,fur)+face)
  }
  for (const id of ['risu','usagi','tanuki','hiyoko']) {
    art['hashi/'+id] = child(id,false)
    art['hashi/'+id+'_a'] = child(id,true)
  }
  window.ART = Object.assign(window.ART || {},art)
})()


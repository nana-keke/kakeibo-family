(() => {
  const ink = '#293953'
  const art = {}
  function add(name, body, w=120, h=140, line=4) {
    const fit = w===375 ? ' preserveAspectRatio="xMidYMax slice"' : ''
    art['hebi/'+name] = `<svg viewBox="0 0 ${w} ${h}"${fit} xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  }
  const oval = (x,y,a,b,color,stroke='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}" stroke="${stroke}"/>`
  const path = (d,color='none',stroke=ink) => `<path d="${d}" fill="${color}" stroke="${stroke}"/>`
  const pair = body => body + `<g transform="translate(120 0) scale(-1 1)">${body}</g>`
  const eye = (x,y) => oval(x,y,8,9,ink)+oval(x-2,y-3,3,3,'white')
  const cheek = (x,y) => oval(x,y,8,5,'#ff9294')
  const meadow = oval(180,330,560,640,'#c1ed98') +
    oval(201,333,174,264,'#ccf3a2') +
    [[15,57,46],[85,8,48],[153,5,35],[242,4,55],[328,29,53],[378,73,46],
     [-9,125,39],[385,257,41],[-12,365,43],[388,479,42],[-6,604,38],[368,674,46]]
    .map(([x,y,r])=>oval(x,y+6,r,r,'#90d780')+oval(x,y,r,r,'#76cf89')+
      oval(x-7,y-7,r*.82,r*.79,'#96df87')+oval(x-15,y-16,8,5,'#b9eba0')).join('') +
    [[70,130],[314,312],[98,519],[251,105],[56,391],[235,579],[166,251],[320,622]]
    .map(([x,y])=>`<g transform="translate(${x} ${y})" opacity=".68">${[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${oval(0,-5,3.4,4,'#fffde5')}</g>`).join('')}${oval(0,0,3,3,'#ffcd65')}</g>`).join('') +
    [[114,177],[264,502],[43,280],[215,354],[156,643],[294,143],[118,329],[59,560],[244,232]]
    .map(([x,y])=>`<g transform="translate(${x} ${y})">${path('M0 0Q-9 -2 -9 -9Q-2 -8 0 0Q2 -11 8 -12Q9 -5 0 0','#a7df85','none')}${oval(12,4,5,3,'#b4db9e')}</g>`).join('')
  add('bg',meadow,375,667)
  add('bg_goal',meadow+[[83,422,34],[187,421,53],[291,422,34]].map(([x,y,r])=>oval(x,y,r,7,'#a1da80')).join(''),375,667)

  const laugh = path('M47 66Q60 70 73 66C72 89 48 89 47 66Z','#9f4153') +
    path('M53 77Q60 72 67 77Q60 85 53 77','#ff9996','none')
  const happy = pair(path('M26 57Q33 43 41 57')+cheek(27,69))+laugh
  const colors = {
    midori:['#68d77a','#d9fa91'], momo:['#ff91b2','#ffe1ac'],
    ao:['#65c9f5','#baf6ee'], kiiro:['#ffca41','#fff49d']
  }
  for (const [id,[coat,spot]] of Object.entries(colors)) {
    add(id+'_do',oval(25,25,23.7,23.7,coat,ink)+oval(25,25,11,11,spot),50,50,2.4)
    const head = oval(40,40,38,37,coat,ink)+oval(20,40,7,10,spot)+
      oval(26,15,6,3,'#ffffff') + [23,57].map(y=>cheek(34,y)+eye(47,y)).join('')
    add(id,head+path('M59 30Q70 40 59 50'),80,80,3.5)
    add(id+'_p',head+path('M73 23C51 24 51 56 73 57Q81 40 73 23Z','#873c52')+
      path('M64 50Q64 38 75 39L74 53Q68 53 64 50','#ff9195','none'),80,80,3.5)
    const coil = oval(60,117,55,17,coat,ink)+
      path('M20 120Q54 131 99 117Q89 132 52 131Q29 130 20 120',spot,'none')+
      oval(60,102,46,16,coat,ink)+oval(60,91,20,21,spot,ink)
    add(id+'_a',coil+oval(60,53,53,43,coat,ink)+pair(oval(42,25,5,6,spot))+
      oval(60,21,6,8,spot)+happy)
  }

  const feet = color => pair(oval(38,125,17,9,color,ink))
  const belly = color => oval(60,99,36,31,color,ink)+oval(60,108,23,18,'#fff3cd')
  const arms = color => pair(path('M33 108C6 104 -4 66 14 71Q20 73 31 86',color))
  const frog = '#77dc87', chick = '#ffdb54', mouse = '#b9b4d4'
  add('kaeru',feet(frog)+belly(frog)+arms(frog)+
    path('M12 64Q11 49 18 42C11 9 49 7 52 29Q60 27 68 29C71 7 109 9 102 42C132 106 10 109 12 64Z',frog)+
    pair(oval(35,35,13,14,'#ffffef')+eye(35,35)+cheek(27,62))+laugh)
  add('hiyoko',feet('#ff9b39')+belly(chick)+arms(chick)+
    path('M51 27C34 6 56 2 62 20C75 4 85 20 70 27C128 39 120 101 60 98C0 101 -8 39 51 27Z',chick)+
    pair(eye(38,55)+cheek(28,70))+path('M44 68Q60 54 76 68Q60 91 44 68Z','#ff9937'))
  add('nezumi',feet(mouse)+belly(mouse)+arms(mouse)+
    pair(oval(27,32,24,24,mouse,ink)+oval(27,32,15,15,'#ffa9b6'))+
    oval(60,61,45,37,mouse,ink)+happy+oval(60,61,6,4,ink))
  add('tentou',feet(ink)+pair(path('M40 39L28 17M34 101Q12 98 10 74')+oval(27,15,6,6,ink)+oval(10,73,6,7,ink))+
    oval(60,99,42,34,'#ff5654',ink)+path('M60 93V131')+
    pair(oval(37,109,9,9,ink))+oval(60,58,43,36,ink,ink)+oval(60,63,37,29,'#ffdfb5')+happy)

  const leaf = path('M29 15Q31 0 51 4Q46 20 29 15Z','#67cb59')
  const shine = path('M12 30Q13 24 19 22','none','#fff9dc')
  const fruit = (name,body) => add(name,body,60,60,3)
  fruit('ringo',path('M30 18Q30 9 25 4')+leaf+
    path('M30 16C-8 2 -1 64 30 56C61 64 68 2 30 16Z','#ff5359')+shine)
  fruit('mikan',oval(30,34,27,23,'#ffa824',ink)+leaf+shine+oval(42,44,2,2,'#f68521')+oval(47,39,2,2,'#f68521'))
  fruit('ichigo',path('M30 58C21 58 -14 13 30 11C74 13 39 58 30 58Z','#ff4866')+
    path('M30 9Q17 1 10 8L20 13L12 20L26 17L30 25L35 17L49 20L41 12L49 7Q39 2 30 9Z','#72d353')+
    [[16,28],[30,32],[44,28],[23,39],[37,39],[30,48]].map(([x,y])=>oval(x,y,1.7,2.5,'#ffe891')).join(''))
  const grape = (x,y) => oval(x,y,10,10,'#a476eb',ink)+oval(x-3,y-4,3,2,'#e3ccff')
  fruit('budou',path('M25 18L32 3')+leaf+grape(30,48)+grape(21,35)+grape(39,35)+grape(13,21)+grape(47,21)+grape(30,20))
  fruit('sakura',path('M15 40Q32 21 34 5Q47 19 45 42','none','#478645')+
    path('M34 6Q15 -3 7 10Q23 20 34 6Z','#70d454')+
    [16,44].map(x=>oval(x,43,13,13,'#f73958',ink)+oval(x-4,39,4,3,'#ffcecb')).join(''))
  window.ART = Object.assign(window.ART || {}, art)
})()


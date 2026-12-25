(() => {
  const ink = '#293953', cream = '#fff8de', gold = '#ffda52'
  const svg = (body,w=120,h=140,line=4) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`
  const path = (d,c='none',stroke=ink,width=4) =>
    `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${width}"/>`
  const paint = (d,c) => path(d,c,'none')
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`
  const pair = (s,w=120) => s + `<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`
  const at = (x,y,k,s) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`
  const glint = (x,y,k,c=cream) => at(x,y,k,paint('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z',c))
  const star = 'M17 5Q20-1 23 5L27 12L35 13Q41 14 37 19L31 25L32 33Q33 39 27 36L20 32L13 36Q7 39 8 33L9 25L3 19Q-1 14 5 13L13 12Z'
  const lit = svg(path(star,gold,'#fff8af',2.4) +
    paint('M9 30L20 26L31 30L31 35L20 30L9 35Z','#ffb739') +
    pair(oval(14,19,1.85,2.55,ink)+oval(11,23,2.6,1.6,'#ff9572'),40) +
    path('M17 23Q20 27 23 23','none',ink,2),40,40)
  const trace = svg(path(star,'#5265a6','#99b5ed',2.3),40,40)

  // 幕は星の列の外側で束ねる。
  const curtains = pair(
    path('M-6-5H85Q70 47 42 96Q32 136 20 186Q50 244 48 354Q21 373-6 360Z','#8151b7','#433877',3) +
    paint('M0 0H47Q45 69 14 172Q25 62 0 0M12 199Q32 257 26 345L4 349Z','#613e9a') +
    path('M65 4Q53 60 35 91M26 117L22 135M28 232Q38 276 37 307','none','#b17cdc',6) +
    path('M-5 173L23 180Q31 186 22 195L-5 201Z',gold,'#673f76',3) +
    path('M21 191Q38 202 34 219','none',gold,3) +
    path('M34 212Q25 215 25 232Q34 237 44 231Q43 215 34 212Z','#ffb749','#653f75',2.5),375)
  const sky = goal => {
    const y = goal ? 354 : 273
    return paint('M0 0H375V667H0Z','#282d6b') +
      oval(187,326,308,260,'#343f86') + oval(188,351,289,222,'#4356a1') +
      oval(188,372,271,176,'#6373bd') +
      at(0,y,1,paint('M0-66Q46-84 71-43Q107-55 123-18Q156-40 183-13Q211-49 249-27Q262-61 299-48Q327-94 375-72V20H0Z','#9796dc') +
        paint('M0-29Q49-51 84-9Q121-18 135 7H230Q253-24 283-13Q323-58 375-35V30H0Z','#c2b2eb') +
        paint('M0 0H375V420H0Z','#935481') +
        paint('M0 3H375V59Q188 125 0 59Z','#f18b99') +
        oval(187,49,176,40,'#ffc29e')) + curtains
  }
  const dots = [[104,26],[165,78],[258,31],[297,69],[78,128],[128,157],[233,174],[300,203],[53,236],[171,227],[208,204],[325,254],[143,191],[272,219]]
    .map(([x,y],i)=>oval(x,y,1.6,1.6,i%2?'#ffdca2':'#bfe6ff')).join('')
  const shadow = (x,y,r) => oval(x,y,r,5,'#a93954')
  const bg = svg(sky(false)+dots+glint(187,160,.85)+glint(94,201,.6)+glint(266,185,.55)+glint(166,207,.4)+
    paint('M0 356H375V667H0Z','#553c80') +
    pair(paint('M0 356H59L21 667H0Z','#7751a0'),375) +
    oval(187,627,175,19,'#403468') +
    path('M30 353Q30 333 50 333H325Q345 333 345 353V604Q345 625 324 625H51Q30 625 30 604Z','#c43652') +
    path('M30 352Q30 332 49 332H326Q345 332 345 352V596Q345 613 325 613H50Q30 613 30 596Z','#ef5060') +
    paint('M33 350Q34 335 50 335H325Q340 335 342 350Z','#ff8981') +
    shadow(110,344,28)+shadow(264,344,28) +
    path('M43 357H332','none','#ffb08d',3) +
    path('M42 600V377Q42 372 48 372H327Q333 372 333 377V600Z',ink) +
    pair(path('M139 365H169','none',gold,2.5),375)+glint(187.5,365,.65,gold),375,667)

  const moon = path('M214 58C134 23 79 128 136 189C185 240 268 203 273 137C232 188 145 120 214 58Z','#ffda59','#fff5b6',5) +
    path('M132 118Q136 86 164 74','none','#fff5ae',7) +
    path('M143 147Q150 155 157 147M165 166Q171 173 176 165','none',ink,3.5) +
    oval(140,162,9,5,'#ff9c73') + glint(236,103,1.45,gold)
  const stars = [[101,50,7],[143,25,4],[245,34,5],[281,66,9],[82,92,4],[60,143,8],[92,173,5],[306,122,5],[304,179,8],[64,233,5],[115,219,9],[157,250,5],[207,231,7],[258,209,5],[302,254,6],[187,289,8],[241,267,4],[76,275,4]]
    .map(([x,y,r],i)=> i%3 ? glint(x,y,r/8,i%2?cream:'#ffda6b') : at(x-r,y-r,r/20,paint(star,gold))).join('')
  const grand = at(187.5,425,1,
    oval(0,-2,41,5,'#bc5a70') +
    pair(path('M-31-35L-28-5Q-25 1-21-5L-18-35Z','#a02e52',ink,3)+oval(-25,-5,4,3,gold,ink),0) +
    path('M-23-46V-85','none',ink,4) +
    path('M-36-89Q-35-97-26-92L35-61Q41-57 35-51L-34-83Z','#ff5962',ink,3.5) +
    path('M-35-59Q-32-67-21-65Q-10-56 6-58Q28-62 36-54V-31H-35Z','#ed465a',ink,3.5) +
    path('M-35-48H35L38-34H-38Z',cream,ink,3) +
    Array.from({length:10},(_,i)=>path(`M${i*6-27}-48v8`,'none',ink,3)).join('') +
    path('M-38-33H38V-27H-38Z','#ff8081',ink,3))
  const goalBg = svg(sky(true)+dots+stars+moon+
    paint('M0 441Q188 465 375 441V667H0Z','#6a438c') +
    path('M0 442Q188 466 375 442','none',gold,5) +
    pair(paint('M0 451Q46 522 96 455Q60 560 0 544Z','#9156ac')+glint(68,492,.7),375) +
    oval(96,424,35,6,'#c56479')+oval(279,424,35,6,'#c56479')+grand,375,667)

  const faces = {
    neko: ['#ffb45f','#249fba',
      path('M16 51L15 17Q16 8 24 13L45 27Q60 23 75 27L96 13Q104 8 105 17L104 51Q120 91 60 92Q0 91 16 51Z','#ffb45f') +
      pair(paint('M23 23L37 33L23 42Z','#ff877c')+paint('M43 30L49 29L48 41Q42 40 43 30Z','#d97641')) +
      paint('M56 28H64L62 42Q60 47 58 42Z','#d97641') +
      oval(60,73,26,16,cream)+pair(path('M22 68L8 66M23 75L11 79','none',ink,3))],
    usagi: ['#fff4ef','#eb517a',
      path('M34 39C6-8 48-10 51 35Q60 33 69 35C72-10 114-8 86 39C119 56 108 94 60 93C12 94 1 56 34 39Z','#fff4ef') +
      pair(paint('M36 14Q43 8 45 36L40 37Q31 21 36 14Z','#ffacb1'))],
    kuma: ['#c98a57','#43c5b3',
      pair(oval(29,31,18,18,'#c98a57',ink)+oval(29,31,10,10,'#935847')) +
      oval(60,57,47,37,'#c98a57',ink)+oval(60,72,23,18,'#ffe4b6')],
    tori: ['#ffdb54','#4d94dc',
      path('M49 25C27 8 48 2 58 18C65-4 89 10 69 25C116 30 127 94 60 94C-7 94 4 30 49 25Z','#ffdb54') +
      paint('M21 73Q34 77 45 67Q60 57 75 67Q86 77 99 73Q90 91 60 91Q30 91 21 73Z',cream)],
    kaeru: ['#79d58c','#ff735a',
      path('M17 49C8 15 39 7 53 29Q60 27 67 29C81 7 112 15 103 49C126 81 92 94 60 94C28 94-6 81 17 49Z','#79d58c') +
      pair(oval(35,41,15,16,cream)) +
      paint('M16 69Q60 53 104 69Q99 91 60 91Q21 91 16 69Z','#ddf6a6')],
    kitsune: ['#f88a41','#9552bd',
      path('M19 48L12 13Q11 5 20 9L46 28Q60 25 74 28L100 9Q109 5 108 13L101 48L112 66Q103 87 60 95Q17 87 8 66Z','#f88a41') +
      pair(paint('M21 19L38 32L26 42Z','#994e44')) +
      paint('M11 66Q36 59 60 71Q84 59 109 66Q98 86 60 92Q22 86 11 66Z',cream)]
  }
  function singer(id,sing) {
    const [fur,tie,head] = faces[id]
    const bird = id==='tori', frog = id==='kaeru'
    const x = frog?35:39, y = frog?41:56
    const feet = pair(oval(43,130,14,7,bird?'#ff943a':fur,ink))
    const arms = pair(path(sing
      ? 'M43 100Q31 99 20 87C9 76-2 89 8 102Q17 115 39 116Z'
      : 'M40 96Q21 101 23 116Q27 127 37 118L47 105Z',fur))
    const jacket = path('M40 83Q60 76 80 83Q94 101 87 125Q60 133 33 125Q26 101 40 83Z',tie) +
      paint('M42 93L60 124L78 93Z',cream)+oval(60,111,2.4,2.4,ink)
    const bow = pair(path('M60 99Q39 81 41 98Q39 114 60 99Z',gold,ink,3)) +
      oval(60,99,5,5,'#ff9a42',ink)
    const eyes = pair((sing
      ? path(`M${x-7} ${y+2}q7-13 14 0`,'none',ink,4.5)
      : oval(x,y,5.2,7,ink)+oval(x-1.4,y-2.5,1.8,2,'white')) +
      oval(frog?28:30,frog?62:69,8,4.6,'#ff9290'))
    const nose = bird || frog ? '' : oval(60,65,id==='kuma'?7:5,3.8,ink)
    const mouth = sing
      ? path('M49 72Q60 69 71 72C71 93 49 93 49 72Z','#852f49',ink,3) +
        paint('M53 81Q60 76 67 81Q60 91 53 81Z','#ff8c90')
      : path(frog?'M42 71Q60 84 78 71':'M52 73Q60 81 68 73','none',ink,3.2)
    const beak = bird ? path(sing?'M46 71Q60 53 74 71Q60 99 46 71Z':'M46 70Q60 54 74 70Q60 82 46 70Z','#ff9636',ink,3) : ''
    return svg(feet+arms+jacket+head+eyes+nose+beak+(bird&&!sing?'':mouth)+bow)
  }
  const cast = {}
  for (const id of Object.keys(faces)) {
    cast['piano/'+id] = singer(id,false)
    cast['piano/'+id+'_a'] = singer(id,true)
  }
  window.ART = Object.assign(window.ART || {}, {
    'piano/bg':bg, 'piano/bg_goal':goalBg,
    'piano/hoshi':lit, 'piano/hoshi_0':trace, ...cast
  })
})()


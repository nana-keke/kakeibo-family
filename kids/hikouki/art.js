(() => {
  const ink = '#293953'
  const svg = (w,h,body,line=3) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
  const path = (d,c='none') => `<path d="${d}" fill="${c}"/>`
  const soft = body => `<g stroke="none">${body}</g>`
  const pair = (x,body) => body + `<g transform="translate(${2*x} 0) scale(-1 1)">${body}</g>`
  const cloud = path('M25 53C-6 53 1 19 25 23C32 1 65-4 77 19C91 11 103 21 102 31C123 31 122 53 102 53Z','#d4f2ff')+
    path('M24 47C3 46 5 24 28 26C38 1 66 2 75 24Q94 13 100 34Q121 36 109 46Z','#fff')
  const palm = `<g stroke="#ac774d" stroke-width="2">
    ${path('M-10 0Q6-42 0-90L8-90Q18-40 7 0Z','#e9a567')}
    ${path('M0-21l10 2M4-41l9 1M5-62l7 1')}
    <g stroke="#258d79">
    ${path('M4-86Q-31-99-55-69Q-54-111-5-100Q-27-128-52-114Q-24-147 5-106Q34-143 59-111Q28-123 16-98Q59-108 62-66Q40-92 14-86Q44-72 30-43Q23-71 4-81Q-20-73-27-47Q-33-78 4-86Z','#58cf85')}
    </g>${oval(-4,-86,9,9,'#c37b45')}${oval(11,-83,9,9,'#dc9453')}</g>`
  function beach(goal) {
    const y = goal ? 270 : 562
    return svg(375,667,soft(`
      <rect width="375" height="667" fill="#88dcff"/>
      ${Array.from({length:22},(_,i)=>`<rect y="${y*i/22}" width="375" height="${y/22+1}" fill="#fffce3" opacity="${i*.023}"/>`).join('')}
      ${goal ? `<g transform="translate(48 142) scale(.67)">${cloud}</g><g transform="translate(222 95) scale(.85)">${cloud}</g>` : `<g transform="translate(-20 303) scale(.48)">${cloud}</g><g transform="translate(312 401) scale(.55)">${cloud}</g>`}
      <g transform="translate(0 ${y})">
      <rect width="375" height="397" fill="#41cce0"/>
      ${path('M0 2H375V41Q206 12 0 50Z','#50bde7')}
      <path d="M16 15h36m8 0h9m103 10h47m84-14h53M25 39h64m148 2h30" stroke="#bcf8f8" stroke-width="4"/>
      <g transform="${goal?'translate(0 0)':'translate(116 42) scale(.38)'}">
      ${oval(188,90,238,37,'#e4ffff')}
      ${path('M-48 98Q-8 37 182 44Q363 40 424 101L424 401H-48Z','#ffe399')}
      ${path('M-30 87Q73 33 253 49Q356 55 406 89Q225 48-30 87Z','#fff3c4')}
      <g transform="translate(314 60) rotate(13)">${palm}</g>
      <g transform="translate(57 63) scale(-.68 .68)">${palm}</g>
      ${goal?oval(215,123,112,10,'#efc579')+oval(84,151,47,7,'#efc579'):''}
      <path d="M23 181h19m11 8h6m220-28h21m7-8h7M118 241h22m-54 61h9m200 21h21" stroke="#f4c271" stroke-width="6"/>
      </g></g>`),0)
  }
  const art = {
    'hikouki/bg':beach(false),
    'hikouki/bg_goal':beach(true),
    'hikouki/kumo':svg(120,60,soft(cloud),0),
    'hikouki/puro':svg(20,70,
      path('M10 35C-14-9 29-9 10 35C34 79-9 79 10 35Z','#fff6db')+
      oval(10,35,8,8,'#ffb637'),2.6)
  }
  // 左右の端の雲玉は中央で接する。
  const colors = ['#ffadbe','#ffca94','#ffe68b','#a0ebc4','#95ddff','#c5bcff','#ffbde4']
  for (const side of [-1,1]) {
    const puffs = Array.from({length:13},(_,i)=>{
      const t = i*Math.PI/12
      return [55+side*39*Math.sin(t),85-69*Math.cos(t),i%2?13:15,colors[Math.floor(i/2)]]
    })
    const layer = (extra,fill) => puffs.map(([x,y,r,c])=>oval(x,y,r+extra,r+extra,fill||c)).join('')
    const body = layer(1,'#699ac4')+layer(-1)+layer(-5,'#fff')+
      puffs.map(([x,y,r,c])=>oval(x-2,y-3,r-7,r-7,c)).join('')
    art['hikouki/'+(side<0?'wa_oku':'wa_mae')] = svg(110,170,
      `<svg x="${side<0?0:55}" width="55" height="170" viewBox="${side<0?0:55} 0 55 170" overflow="hidden">${soft(body)}</svg>`,0)
  }

  function head(type,fur) {
    const ears = {
      aka:pair(50,path('M27 15C11 7 1 37 9 48Q18 58 29 31Z','#ad603e')),
      ao:pair(50,path('M16 32L17 9Q18 3 24 6L42 17Z',fur)+soft(path('M22 22L22 12L33 19Z','#ffafa1'))),
      ki:path('M42 18Q32 1 49 10Q64-3 59 19Z',fur)
    }
    return ears[type]+oval(50,44,35,32,fur)+
      soft(oval(50,58,23,15,type==='ki'?'#fff3aa':'#fff7df')+
        pair(50,oval(26,53,7,4.5,'#ff928d')+oval(36,42,5.5,7,ink)+oval(34.5,40,2,2,'white')))+
      (type==='ki'?path('M40 52Q50 42 60 52Q50 72 40 52Z','#ff963c'):
        oval(50,51,4,2.8,ink)+path('M41 56Q50 62 59 56Q51 74 41 56Z','#ff8585'))
  }
  for (const [id,paint,dark,fur] of [
    ['aka','#ff6062','#d63855','#ffbf78'],
    ['ao','#459eff','#3666bf','#b7cdeb'],
    ['ki','#ffcf37','#ed902c','#ffe45a']
  ]) {
    const face = head(id,fur)
    const foot = id==='ki'?'#ff993e':fur
    art['hikouki/'+id+'_a'] = svg(100,120,
      pair(50,oval(32,105,14,9,foot)+path('M35 75C11 42-5 62 11 78Q20 88 31 89Z',fur))+
      oval(50,84,28,24,fur)+soft(oval(50,91,17,13,'#fff6d9'))+
      path('M26 68Q50 81 74 68L69 80Q50 89 31 80Z',paint)+face,4)
    const wheel = x => path(`M${x} 72v15`)+oval(x,87,9,9,ink)+soft(oval(x,87,4,4,'#c4d9eb'))
    art['hikouki/'+id] = svg(150,100,
      wheel(60)+wheel(114)+
      path('M53 45L29 19Q20 10 11 15Q6 18 11 29L20 53Z',paint)+
      path('M63 51V34C63-5 125-6 125 44V52Z','#b4eeff')+
      soft(path('M71 31Q75 13 95 12Q80 20 79 31Z','white'))+
      `<g transform="translate(66 6) scale(.58)" stroke-width="4">${face}</g>`+
      path('M12 44Q49 48 72 40C104 33 141 30 142 54C143 79 107 82 76 77Q33 70 12 56Z',paint)+
      soft(path('M23 55Q82 75 139 57Q131 85 65 74Q38 68 23 55Z',dark)+
        path('M32 50Q76 48 115 41Q88 56 32 55Z','#fff8df'))+
      path('M121 36Q113 55 124 74Q142 68 142 54Q142 41 121 36Z','#fff4da')+
      path('M30 47Q9 39 4 47Q0 58 30 54Z',paint)+
      path('M104 60Q99 54 80 57L48 70C33 80 57 85 73 80L100 69Q108 66 104 60Z',paint)+
      soft(path('M54 73L84 61L93 61L65 74Z','#fff4ce')+oval(130,45,4,2,'white')))
  }
  window.ART = Object.assign(window.ART || {}, art)
})()


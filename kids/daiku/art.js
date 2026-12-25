(() => {
  const ink = '#293953', cream = '#fff8df';
  const svg = (w,h,body,line=3.6) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${h===667?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const p = (d,c='none',s=ink,w=3.6) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const fill = (d,c) => p(d,c,'none');
  const oval = (x,y,a,b,c,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,k,b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
  const pair = (b,w=120) => b+`<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const flower = (x,y,k,c) => at(x,y,k,
    fill('M-5-5C-7-15 7-15 5-5C15-9 16 5 7 4C13 13 0 16 0 8C-3 16-15 10-7 4C-17 4-14-10-5-5Z',c)+oval(0,0,4,4,'#ffb22d'));
  const cloud = fill('M0 0C-23 0-16-26 3-24C7-54 47-58 54-29C69-37 82-26 82-17C104-18 106 0 89 0Z','#fffef1');
  const yard = goal => svg(375,667,
    fill('M0 0H375V334H0Z','#94e1f9')+
    at(18,155,.93,cloud)+at(258,118,1.12,cloud)+at(144,63,.48,cloud)+
    fill('M0 231Q25 191 59 220Q80 217 94 242Q116 222 142 241Q169 200 204 228Q242 207 258 235Q279 211 304 220Q343 175 375 212V350H0Z','#a3db73')+
    fill('M0 264Q29 241 52 263Q93 246 113 275Q144 242 177 262Q223 236 256 265Q285 240 324 258Q353 226 375 250V352H0Z','#68bc83')+
    p('M-3 296H378V310H-3','#e8b97d','#ad825f',2)+
    Array.from({length:12},(_,i)=>at(7+i*33,332,1,
      p('M-11 2V-45L0-55L11-45V2Z','#ffedbc','#c59064',2)+oval(0,-29,2,2,'#c69264'))).join('')+
    fill('M0 330H375V667H0Z','#b7e780')+
    fill('M0 330H375V348Q318 339 269 347T149 345T0 349Z','#90d576')+
    p('M12 375l-4-7m10 7 5-9M317 396l-5-7m12 6 5-10M62 448l-5-8m12 7 6-9M282 475l-4-7m10 6 5-8M107 359l-4-5m10 5 3-6','none','#76c670',4)+
    flower(30,416,.83,'#fffdf4')+flower(351,368,.9,'#fffdf4')+
    (goal ? pair(
      fill('M0 477Q12 438 32 462Q34 427 57 450Q66 424 86 455Q113 449 112 490L0 542Z','#77cc77')+
      flower(17,464,1.3,cream)+flower(47,448,1.12,'#ff8490')+flower(82,464,1.45,cream)+
      flower(49,490,.87,'#ff90b1')+flower(105,502,.93,'#fff7a2')+flower(24,581,1.7,cream)+
      flower(65,642,1.25,'#ff94a3')+flower(34,255,1.1,cream)+flower(65,271,.73,'#ff929f')+
      flower(11,242,.77,'#ffb6bb'),375) : ''));

  const bench = svg(375,167,
    p('M-6 2H381V171H-6Z','#f2b578')+
    p('M-5 5H380M-5 113H380','none','#ffdc97',5)+
    p('M-5 109H380M-5 151H380','none','#cc895f',3)+
    p('M-4 30Q24 26 48 30M313 84Q342 79 382 83M-9 91Q37 96 94 88M256 130Q298 126 325 132T389 130M9 137H53','none','#db9765',3)+
    oval(187,63,145,7,'#df9862'));
  const bone = p('M-23-8C-31-22-47-10-38 0C-48 10-31 23-23 8H23C31 23 48 10 38 0C47-10 31-22 23-8Z',cream);
  const plank = (top,edge,grain,sign=false) => svg(290,48,
    p('M2 12Q2 4 11 3H279Q288 4 288 12V39Q288 46 280 46H10Q2 46 2 39Z',edge)+
    p('M2 10Q2 2 10 2H280Q288 2 288 10V28Q288 35 280 35H10Q2 35 2 28Z',top)+
    p('M10 8H278','none',sign?'#fff7aa':'#fff0c2',3)+
    p('M13 24Q35 25 48 19T86 17M66 28Q80 23 102 25M199 16Q221 14 242 19T277 19M250 28H270','none',grain,2.6)+
    oval(56,24,7,3,grain)+(sign?at(145,19,.76,bone):''));
  const nail = svg(30,80,
    p('M9 8H21V63Q21 69 15 78Q9 69 9 63Z','#94b3cc',ink,3)+
    p('M13 16V60','none','#edffff',3)+
    p('M2 7Q2 2 8 2H22Q28 2 28 7Q28 12 22 12H8Q2 12 2 7Z','#c8e6f3',ink,3)+
    p('M8 6H18','none','#fff',2));
  const hammer = svg(140,110,
    p('M43 31L96 34L95 59L43 56Z','#edaa56',ink,4.5)+
    p('M57 38L85 40','none','#ffdf93',4)+
    p('M87 31L123 33Q132 34 132 43V53Q132 63 122 63L85 61Z','#fa5950',ink,4.5)+
    p('M98 36L97 57M110 37L109 58M122 38L121 58','none','#c73442',4)+
    p('M93 38L122 40','none','#ffaaa0',4)+
    p('M8 17Q8 12 13 12H47Q52 12 52 17V69Q52 74 47 74H13Q8 74 8 69Z','#6391bf',ink,4.5)+
    fill('M11 18Q11 15 14 15H39V71H14Q11 71 11 68Z','#9cd3eb')+
    p('M17 60V23Q17 20 20 20H32','none','#efffff',4));
  const house = step => svg(200,200,
    oval(100,190,98,10,'#79bd69')+
    p('M13 181L35 155H165L187 181V191Q187 196 181 196H19Q13 196 13 191Z','#cc8050')+
    p('M13 181L35 155H165L187 181Z','#ffcb7e')+
    pair(p('M26 180V88H41V180Z','#eaa359')+p('M31 102V170','none','#ffda8c',3),200)+
    p('M26 95V81H174V95Z','#f6b86c')+
    p('M15 82L100 16L185 82L175 94L100 36L25 94Z','#ffca75')+
    (step>=1 ?
      p('M24 181V85L100 27L176 85V181Z','#ffcb78')+
      p('M29 102H170M29 129H170M29 156H170M51 75H149','none','#de9250',3)+
      p('M29 106H170M29 133H170M29 160H170','none','#ffe49f',3)+
      p('M57 181V136A43 43 0 0 1 143 136V181Z','#ffebad')+
      p('M66 181V136A34 34 0 0 1 134 136V181Z','#70433c')+
      fill('M68 142V136A32 32 0 0 1 132 136V142Q101 106 68 142Z','#51353a')+
      pair(oval(37,115,3,3,'#b16e46')+oval(37,169,3,3,'#b16e46'),200) : '')+
    (step>=2 ?
      p('M6 80L91 12Q100 5 109 12L194 80Q201 86 194 94L190 99Q185 105 177 99L100 38L23 99Q15 105 10 99L5 93Q0 86 6 80Z','#e83d47',ink,4.5)+
      p('M7 84L94 15Q100 10 106 15L193 84L187 91L100 23L13 91Z','#ff6756','none')+
      p('M18 81L95 20M109 22L133 41','none','#ffb297',5) : '')+
    (step>=3 ?
      p('M147 52V7','none',ink,6)+
      p('M147 9Q157 2 171 8T195 8L190 22L195 33Q183 40 172 34T147 34Z','#23c9be')+
      oval(147,7,5,5,'#ffcd39',ink)+
      fill('M169 12L172 18L179 19L174 24L175 30L169 27L163 30L164 23L159 18L166 18Z','#fff59c')+
      at(100,74,.86,bone) : ''));

  function dog(kind,pose) {
    const up=pose==='a', pug=kind==='pug', spot=kind==='dalmatian', curl=kind==='poodle', shiba=kind==='shiba';
    const coat=shiba?'#f49a42':pug?'#efc481':spot?'#fffdfa':'#be7143';
    const dark=pug?'#65473f':spot?'#38445b':curl?'#91492f':'#d85440';
    const bib=spot?'#fffdfa':curl?'#ffe0ad':cream;
    const body = oval(60,124,52,6,'#78b967')+
      p('M29 112C2 119 0 85 18 84C35 82 32 102 20 99Q21 105 31 102Z',coat)+
      pair(oval(36,112,14,13,coat,ink))+
      p('M32 111Q30 93 42 68H78Q90 93 88 111Q84 124 60 124T32 111Z',coat)+
      oval(60,99,17,20,bib)+
      (spot?oval(80,104,6,8,dark)+oval(37,93,5,4,dark):'')+
      (up ? pair(
        p('M43 89Q33 92 24 80C17 67 1 76 7 89Q16 107 37 107',coat)+
        oval(16,84,6,5,'#f69a8b')+oval(11,79,2,2,'#f69a8b')+oval(18,77,2,2,'#f69a8b')+
        p('M34 125Q27 125 29 119Q31 111 44 112Q55 112 55 121Q55 126 49 126Z',bib)) :
        pair(p('M37 97L36 113Q27 126 42 126H50Q57 125 54 114L53 104',coat)+
          fill('M37 117Q45 113 52 117Q55 124 49 124H41Q33 124 37 117Z',bib)+
          p('M43 125V121','none',ink,2.5)))+
      p(up?'M35 72Q60 78 85 72L83 82Q60 89 37 82Z':'M34 84Q60 90 86 84L83 94Q60 101 37 94Z','#19bcb9')+
      oval(60,up?87:99,6,6,'#ffda46',ink);
    const ears = shiba ? pair(
      p('M15 44Q11 20 18 6Q23-3 43 22L46 31Z',coat)+
      fill('M20 32Q18 20 22 13L34 26Z','#ffad94')) :
      pair(p(curl?'M34 25Q12 15 9 36Q-1 44 6 56Q0 74 17 75Q34 82 36 61Z':
        'M40 22Q23 9 7 30Q1 37 7 49L12 61Q19 71 29 54Z',dark));
    const head = ears+
      p('M18 48C18 25 35 14 60 14S102 25 102 48Q112 78 79 84Q60 89 41 84Q8 78 18 48Z',coat)+
      (curl ? p('M25 36C12 26 24 12 35 14Q42 1 55 8C65-3 80 4 81 13C98 8 108 30 94 36Q85 41 78 35Q65 44 55 36Q43 43 36 36Q29 40 25 36Z',coat)+
        p('M36 24Q37 18 44 19M57 16Q62 11 68 15','none','#edab72',4) : '')+
      (spot ? oval(82,44,16,17,dark)+oval(38,30,7,6,dark)+oval(51,23,4,3,dark) : '')+
      (shiba ? fill('M19 55Q31 51 43 61Q61 52 78 61Q92 52 101 55Q104 82 60 84Q17 82 19 55Z',bib)+
        pair(oval(41,35,6,3.5,cream)) : '')+
      (pug? p('M50 31Q60 26 70 31M55 36Q60 33 65 36','none','#ac7249',2.6)+
        pair(oval(39,49,14,13,'#ac754f')) : '')+
      oval(63,66,23,16,pug?dark:bib)+
      pair(oval(30,61,7,4,'#ff9389'))+
      (up ? pair(p('M32 49Q40 37 48 49','none',ink,4.6)) :
        [41,83].map(x=>oval(x,48,9,10,'#fff')+oval(x+1.5,46.5,7.5,8.5,ink)+oval(x+4,43,2.7,2.7,'white')).join(''))+
      (pose ? p('M51 65Q63 68 75 65Q74 81 63 81Q52 81 51 65Z','#75333c',ink,3)+
        fill('M55 73Q63 68 71 73Q63 85 55 73Z','#ff8190') :
        p('M63 62V66Q56 75 50 67M63 66Q70 75 76 67','none',pug?cream:ink,3))+
      fill('M55 58C55 52 71 52 71 58Q63 70 55 58Z',ink)+oval(61,57,3,1.4,'#abc4d2');
    return svg(120,130,body+at(up?5:0,up?0:9,up?.92:1,head));
  }

  const dogs = {};
  for (const id of ['shiba','pug','dalmatian','poodle']) {
    for (const pose of ['','b','a']) dogs['daiku/'+id+(pose?'_'+pose:'')] = dog(id,pose);
  }
  window.ART = Object.assign(window.ART || {}, {
    'daiku/bg': yard(false), 'daiku/bg_goal': yard(true), 'daiku/dai': bench,
    'daiku/ie_0': house(0), 'daiku/ie_1': house(1),
    'daiku/ie_2': house(2), 'daiku/ie_3': house(3),
    'daiku/ita_kabe': plank('#ffda90','#d68b4c','#e8ad5b'),
    'daiku/ita_yane': plank('#ff6558','#c23e43','#e14240'),
    'daiku/ita_kanban': plank('#ffdb42','#ed9f23','#f8b724',true),
    'daiku/kugi': nail, 'daiku/kanazuchi': hammer, ...dogs
  });
})();

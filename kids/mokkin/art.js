(() => {
  const ink = '#293953', cream = '#fff8e6';
  const svg = (body,w=40,h=40,line=2.7) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}><g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const oval = (x,y,a,b,c,s='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}"/>`;
  const pair = (b,w=120) => b + `<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  const at = (x,y,b,k=1,r=0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
  const bloom = (c='#ff8298') => `<g stroke-width="2.6" stroke="${ink}">
    <path fill="${c}" d="M-7-9C-6-21 6-21 7-9C19-12 22 1 11 4C18 15 5 22 0 11C-6 22-18 15-11 4C-22 1-19-12-7-9Z"/>
    ${oval(0,0,6.5,6.5,'#ffdb42',ink)}${oval(-2,-2,2,1.6,cream)}
    <path stroke="#fff" fill="none" d="M-3-11q0-3 3-3"/></g>`;
  const art = {
    'mokkin/hana': svg(at(20,20,bloom())),
    'mokkin/tsubomi': svg(`
      <path fill="#ff90a9" d="M20 5C7 10 5 27 20 30C35 27 33 10 20 5Z"/>
      <path fill="none" stroke="#ffebd8" d="M15 17l2-4"/>
      <path fill="#78da69" d="M20 34Q6 34 5 22Q15 21 20 29Q25 21 35 22Q34 34 20 34Z"/>`)
  };
  ['#ff647d','#ffcf38','#69dffa'].forEach((c,i) => {
    art['mokkin/onpu_'+(i+1)] = svg(`
      <path fill="${c}" d="M17 25V6Q17 2 21 3C23 10 37 8 34 22Q28 16 23 16V29C22 39 5 40 5 32Q5 24 17 25Z"/>
      <path fill="none" stroke="white" d="M10 31l3-2"/>`);
  });

  // 足と頭の位置は固定し、手と表情だけを切り替える。
  const faces = {
    kuma: ['#cd844e','#ffdda0',
      pair(oval(27,32,16,16,'#cd844e',ink)+oval(27,32,9,9,'#87483e')),
      oval(60,60,45,38,'#cd844e',ink),
      oval(60,74,20,17,'#ffdda0')+oval(60,65,7,5,ink)],
    usagi: ['#fffaf1','#ffd5d5',
      pair(`<path fill="#fffaf1" d="M33 48C8-4 43-14 49 39Z"/>
        <path fill="#ffaebe" stroke="none" d="M36 40C21 5 38 2 42 40Z"/>`),
      oval(60,65,44,34,'#fffaf1',ink),
      oval(60,66,4.5,3.5,'#ba5363')],
    neko: ['#ffbb53',cream,'',
      `<path fill="#ffbb53" d="M16 56L19 19Q20 13 26 17L46 30Q60 26 74 30L94 17Q100 13 101 19L104 56C116 113 4 113 16 56Z"/>
      ${pair('<path stroke="none" fill="#ff8982" d="M25 42L26 26L39 35Z"/><path d="M22 69L10 66M22 75L11 79" stroke-width="3"/>')}
      <path stroke="#ce7135" d="M50 33l2 7M60 32v11M70 33l-2 7"/>`,
      oval(60,75,19,14,cream)+oval(60,66,5,3.5,ink)],
    kaeru: ['#79d972','#e7ffa3','',
      `<path fill="#79d972" d="M16 56Q19 50 24 47C16 14 53 10 56 36H64C67 10 104 14 96 47C126 76 90 99 60 99S-7 76 16 56Z"/>
      ${pair(oval(40,39,12,13,'#fff'))}`,
      pair(oval(56,60,1.7,2.2,'#377450'))],
    hiyoko: ['#ffda43','#fff39d','',
      `<path fill="#ffda43" d="M52 30Q37 14 58 22Q64 6 70 18L66 29C115 34 125 99 60 99C-5 99 5 37 52 30Z"/>`,
      '<path fill="#ff963c" d="M45 69Q60 51 75 69Q60 91 45 69Z"/>'],
    buta: ['#ffadb9','#ffe1d9','',
      oval(60,62,45,37,'#ffadb9',ink)+pair(`<path fill="#f6899a" d="M42 29Q22 16 13 32Q12 39 23 49Z"/>`),
      oval(60,68,15,10,'#ff7d91',ink)+pair(oval(54,68,2.5,4,ink))],
    panda: ['#fffdf5','#fffdf5',
      pair(oval(27,33,16,16,ink,ink)),
      oval(60,61,46,38,'#fffdf5',ink)+pair(at(39,57,oval(0,0,13,16,ink),1,30)),
      oval(60,66,6,4,ink)]
  };
  function animal(id,dance) {
    const [fur,belly,ears,head,nose] = faces[id];
    const panda = id==='panda', chick = id==='hiyoko', pig = id==='buta';
    const limb = panda ? ink : fur;
    const eye = panda ? '#fff' : ink;
    const eyes = pair(at(id==='kaeru'?40:39,id==='kaeru'?39:56,dance
      ? `<path fill="none" stroke="${eye}" d="M-6 3Q0-9 6 3"/>`
      : oval(0,0,5.6,7,eye)+oval(-1.6,-2.5,2,2,panda?ink:'#fff')));
    const mouth = chick ? (dance?oval(60,69,8,3,ink):'<path d="M48 69H72" stroke-width="3"/>')
      : at(60,pig?82:74,dance
        ? '<path d="M-10 0Q0 3 10 0C9 16-9 16-10 0Z" fill="#ff677d" stroke-width="3.6"/>'
        : '<path d="M-8 0Q0 10 8 0" fill="none"/>',pig ? .72 : 1);
    return svg(`
      ${pair(`<path fill="${limb}" d="${dance?'M43 97C30 99 22 77 11 83S12 115 39 116Z':'M40 89C19 93 13 118 24 119Q31 120 42 105Z'}"/>`)}
      ${oval(60,104,30,28,fur,ink)}${oval(60,112,19,16,belly)}
      ${pair(oval(41,128,14,9,chick?'#ff9d36':limb,ink))}
      <path fill="${['kuma','kaeru','panda'].includes(id)?'#ff635f':'#36c4c7'}" d="M34 91Q60 100 86 91L65 109Q60 114 55 109Z" stroke-width="3.5"/>
      ${ears}${head}${nose}${eyes}
      ${pair(oval(30,73,7.5,4.5,pig?'#f36982':'#ff9688'))}${mouth}`,120,140,4.6);
  }
  for (const id of Object.keys(faces)) {
    art['mokkin/'+id] = animal(id,false);
    art['mokkin/'+id+'_a'] = animal(id,true);
  }

  const leaf = '<path fill="#c4ec81" d="M0 0Q-12-2-12-12Q0-12 0 0M2 0Q3-10 13-9Q12 1 2 0"/>';
  const grass = '<path fill="none" stroke="#64b76c" stroke-width="4" d="M-7-5L-3 0M4 0L9-8"/>';
  const side = `
    <path fill="#ad7050" stroke="#705044" d="M-9 282Q27 236 13 137L45 124Q33 182 61 169L70 183Q32 199 55 273Z"/>
    <path fill="none" stroke="#da9561" stroke-width="7" d="M25 190Q28 223 18 246"/>
    <path fill="#459d70" stroke="#336f62" d="M-8 8Q45-6 62 51Q108 37 123 80Q168 71 179 111Q206 133 176 157Q189 204 143 204Q116 227 88 200Q47 231 27 201L-8 207Z"/>
    <path fill="#80cc68" d="M-6 10Q45-1 60 56Q106 41 120 85Q164 75 177 115Q198 139 166 150Q178 193 137 192Q107 211 90 187Q43 219 28 183L-6 190Z"/>
    <path fill="#afe471" d="M-5 11Q42 2 59 58Q104 42 118 87Q154 77 169 107Q150 96 132 115Q105 93 83 121Q58 87 27 117Q15 96-5 107Z"/>
    ${at(81,89,leaf,.84,20)}${at(127,147,leaf,.8,-20)}${at(35,154,leaf,1,12)}
    <path fill="#4baa78" stroke="#347764" d="M-7 233Q9 207 33 229Q53 204 73 237Q112 225 121 274H-7Z"/>
    ${at(26,252,leaf)}
  `;
  const stand = `
    <path fill="#77ad61" d="M23 360L354 412V530L23 594Z"/>
    <path fill="#b97147" stroke="#624539" stroke-width="4" d="M31 351L344 402V524L31 576Z"/>
    <path fill="#edab61" stroke="#624539" stroke-width="4" d="M31 343L344 394V516L31 568Z"/>
    ${[0,1].map(i=>`<g transform="${i?'translate(0 920) scale(1 -1)':'translate(0 0)'}">
      <path fill="#ffc977" stroke="#624539" stroke-width="4" d="M26 368L349 413Q356 414 355 421L354 430Q353 435 346 434L23 389Q16 388 18 379L19 373Q20 368 26 368Z"/>
      <path fill="none" stroke="#ffe6a4" stroke-width="4" d="M26 374L348 419"/>
      ${oval(30,380,4,4,'#976141')}${oval(343,424,4,4,'#976141')}
    </g>`).join('')}`;
  function forest(goal) {
    const y = goal ? 425 : 315;
    const xs = goal ? [74,150,225,301] : [73,149,226,302];
    return svg(`<g stroke="none">
      <path fill="#99e1fa" d="M0 0H375V667H0Z"/>
      ${oval(188,55,31,31,'#fff4aa')}${oval(188,55,24,24,'#ffda59')}
      <path fill="#fffef2" d="M73 67Q72 49 93 51C99 24 134 26 138 50Q164 47 166 67ZM211 83Q213 68 229 68C236 44 266 42 274 65Q294 61 303 83Z"/>
      <path fill="#c7f3db" d="M0 190Q70 129 146 191Q259 118 375 197V320H0Z"/>
      <path fill="#a3df80" d="M0 250Q185 199 375 250V667H0Z"/>
      ${pair(side,375)}
      ${goal ? pair([[58,120],[92,160],[52,190],[112,112],[140,178],[160,128],[33,78],[86,213],[32,242]].map(([x,y],i)=>at(x,y,bloom(['#ff8298','#fff8ea','#ffc452'][i%3]),.88,i*19)).join(''),375) : ''}
      ${goal?pair(at(32,326,leaf,2)+at(43,309,bloom('#fff2c9'),1.1)+at(92,288,bloom(),.8)+at(135,319,grass)+at(163,256,grass),375):''}
      <g transform="translate(0 ${y})">
        ${oval(188,14,182,36,'#80c36d')}
        <path fill="#cd8051" stroke="#795141" d="M8-9H367V7C367 54 8 54 8 7Z"/>
        <path fill="none" stroke="#995f45" d="M48 15v13M110 24v14M188 27v14M265 24v14M327 15v13"/>
        ${oval(187.5,-9,179.5,35,'#ffda91','#795141')}
        <path fill="none" stroke="#efb46c" d="M53-28H322M12-9H363M49 12H326"/>
        ${xs.map(x=>oval(x,-1,24,5,'#de995b')).join('')}
      </g>
      ${goal?'':stand}
      <path fill="#84d577" d="M0 588Q51 584 118 613T269 590Q327 562 375 566V667H0Z"/>
      <path fill="#65be76" d="M0 625Q75 600 176 654Q323 595 375 617V667H0Z"/>
      ${pair(at(51,611,grass)+at(118,642,grass)+at(20,565,grass)+at(80,657,leaf,1.6,14)+at(30,646,leaf,1.9,-23),375)}
      ${goal?pair(at(26,510,bloom('#ffb052'),1.3)+at(57,541,bloom(),.85)+at(43,636,bloom('#fff9df'),1.25),375):''}
    </g>`,375,667,3);
  }
  art['mokkin/bg'] = forest(false);
  art['mokkin/bg_goal'] = forest(true);
  window.ART = Object.assign(window.ART || {}, art);
})();

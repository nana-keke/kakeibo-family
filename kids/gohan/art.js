(() => {
  const ink = '#293953', green = '#52d493', red = '#f44840';
  const svg = (body, w=100, h=100, line=3.2) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375 ? ' preserveAspectRatio="xMidYMax slice"' : ''} xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const at = (x,y,body,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const pair = part => part + `<g transform="translate(200 0) scale(-1 1)">${part}</g>`;
  const oval = (x,y,rx,ry,c,stroke='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${stroke}"/>`;
  const eye = (x,y) => oval(x,y,4.5,5.6,ink) + oval(x-1.3,y-2,1.5,1.5,'white');

  const cloud = '<path fill="#fffef5" d="M0 0Q-15-1-12-12Q-10-21 3-20C6-45 41-48 46-25Q67-31 71-13Q87-11 83-3Q81 0 73 0Z"/>';
  const tree = `
    <path fill="#bd8054" stroke="#486550" d="M-11 0Q-5-15-7-39L-29-64L-24-69L-5-54L1-82L7-58L24-70L28-64L7-40Q6-12 12 0Z"/>
    <path fill="#369e72" stroke="#347b65" d="M-41-74Q-52-103-27-108C-18-139 22-137 30-106Q54-99 41-74C59-50 24-35 4-47Q-13-40-21-47C-47-42-58-63-41-74Z"/>
    <path fill="#64c77b" stroke="none" d="M-40-77Q-49-102-25-106C-17-136 22-134 28-104Q51-98 39-76Q26-62 9-75Q-4-61-22-76Q-32-71-40-77Z"/>
    <path stroke="#ace889" fill="none" stroke-width="5" d="M-18-106Q-14-119 1-120M-35-91Q-35-96-29-97"/>`;
  const tuft = '<path fill="none" stroke-width="3.5" d="M-6 0l-4-6M1-2l2-8M7 0l4-4"/>';
  const bg = svg(`
    <g stroke="none">
      <path fill="#88dafe" d="M0 0H375V270H0Z"/>
      <path fill="#afeaff" d="M0 110Q166 49 375 90V260H0Z"/>
      ${oval(127,65,47,47,'#fff8c4','none').replace('<ellipse','<ellipse opacity=".32"')}
      ${oval(127,65,31,31,'#ffda60')}${oval(125,62,28,27,'#fff396')}
      ${at(236,87,cloud)}${at(34,121,cloud,.74)}
      <path fill="#88ccbb" d="M0 175Q77 119 158 170Q280 90 375 147V268H0Z"/>
      <path fill="#62bb96" d="M0 169Q110 141 213 207Q295 157 375 174V270H0Z"/>
      <path fill="#afe37f" d="M0 232Q172 210 375 230V667H0Z"/>
    </g>
    ${at(76,228,tree,.69)}${at(304,221,tree,.62)}${at(12,244,tree,1.11)}${at(364,239,tree,1.03)}
    <g stroke="none">
      <path fill="#73c86c" d="M0 207Q23 185 43 215Q61 200 77 222Q105 204 121 229L0 251ZM375 198Q352 186 335 213Q311 192 302 218Q272 202 247 226L375 247Z"/>
      <path fill="#89d775" d="M0 286Q110 307 247 274Q314 259 375 274V490H0Z"/>
      <path fill="#6cc788" d="M0 358Q160 392 375 344V667H0Z"/>
      <path fill="#ffe4a6" d="M0 479Q114 417 254 442Q324 456 375 440V667H0Z"/>
      <path fill="#f6cf8c" d="M0 627Q134 595 375 619V667H0Z"/>
    </g>
    <g stroke="#5cb365">${at(110,248,tuft,.7)}${at(258,241,tuft,.6)}${at(167,311,tuft,.85)}${at(216,333,tuft)}</g>
    <path fill="none" stroke="#efc27d" stroke-width="5" d="M40 493h10m8 6h4m220-28h9m6 6h13M15 581h11m317-67h15"/>
  `,375,667,2.7);

  const post = `
    <path fill="#c98552" d="M-13 0V-68Q-13-79 0-79T13-68V0Z"/>
    <path fill="#eca768" stroke="none" d="M-11-2V-68Q-10-79 4-77V-2Z"/>
    <path fill="none" stroke="#ffda91" d="M-7-63v-5q0-5 5-5"/>
    ${oval(0,-51,3,3,ink)}${oval(0,-15,3,3,ink)}`;
  const rail = y => at(0,y,`
    <path fill="#e7a062" d="M-4 0H379V16H-4Z"/>
    <path stroke="#ffd48c" d="M-4 4H379"/>`);
  const leaves = `<path fill="#379e68" stroke="#296c56" d="M-31 0Q-51-26-23-15Q-27-45-7-21Q3-56 12-20Q45-43 29-11Q55-19 39 0Z"/>
    <path fill="none" stroke="#99e577" d="M-17-12l5 7M3-17v9M22-10l-5 6"/>`;
  const saku = svg(`
    ${oval(190,417,210,10,'#4bac78')}
    ${rail(357)}${rail(393)}
    ${[28,134,241,347].map(x=>at(x,416,post)).join('')}
    ${at(23,427,leaves)}${at(348,424,leaves,1.15)}
    <g stroke="#b3ec83">${at(122,420,tuft)}${at(253,421,tuft,.9)}${at(83,443,tuft)}</g>
    ${[ [40,407],[61,417],[327,410] ].map(([x,y])=>at(x,y,
      [0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${oval(0,-6,4.5,5,'#fffef0')}</g>`).join('')+oval(0,0,4,4,'#ffc539'))).join('')}
  `,375,667,3);

  // 天板の奥側に小皿を二つ、手前中央に大皿。
  const plate = (x,y,s) => at(x,y,`
    ${oval(3,5,54,17,'#d18b50')}
    ${oval(0,2,54,17,'#74bed9',ink)}
    ${oval(0,-2,54,17,'#fffdf1',ink)}
    ${oval(0,-2,43,12,'#daf5fa')}${oval(1,0,29,6,'#a7d9de')}`,s);
  const dai = svg(`
    ${oval(171,117,148,12,'#dba869')}
    ${[36,260].map(x=>at(x,0,'<rect y="68" width="38" height="51" rx="6" fill="#ae6444"/><path fill="#d98951" stroke="none" d="M2 94h23v23H6q-4 0-4-4Z"/>')).join('')}
    <rect x="3" y="50" width="328" height="39" rx="10" fill="#c97846"/>
    <path fill="#eda15b" stroke="none" d="M5 66H329V76H5Z"/>
    <path fill="#ffcd80" d="M26 3H308Q316 3 319 13L331 54Q334 66 321 66H13Q0 66 3 54L15 13Q18 3 26 3Z"/>
    <path stroke="#e79f56" fill="none" d="M12 29H322M7 49H327"/>
    <path stroke="#fff0b6" fill="none" stroke-width="4" d="M9 54L20 15Q22 8 29 8H304"/>
    ${plate(63.5,41,.67)}${plate(270.5,41,.67)}${plate(167,53,1)}
    ${oval(23,77,2.6,2.6,ink)}${oval(311,77,2.6,2.6,ink)}
  `,334,130);

  // 顔の基準は口の中心。もぐもぐの時だけ、ほおを外側へふくらませる。
  const face = (pose, y, dx, dy, cheek, light=false) => {
    const full = pose === '_mogu';
    const eyes = full
      ? `<path stroke="${light?'white':ink}" fill="none" stroke-width="5.5" d="M-9 2Q0-10 9 2"/>`
      : `${light ? oval(0,0,11,13,'white') : ''}${oval(0,0,8,10,ink)}
         ${oval(-2.5,-3.5,2.8,2.8,'white')}${oval(3,4,1.4,1.4,'white')}`;
    return pair(at(100-dx,y-dy,eyes) +
      at(100-cheek,y-9,full
        ? `${oval(0,0,18,14,'#ff9b90')}<path d="M-15-14Q-28 0-15 14" fill="none" stroke-width="4"/>`
        : oval(0,0,11,6,'#ff9689'))) +
      at(100,y,pose==='_a' ? `
        <path fill="#792f44" d="M-29-5C-29-26 29-26 29-5Q28 20 0 20T-29-5Z"/>
        <path fill="#ff8288" stroke="none" d="M-21 9Q-4-3 21 9Q15 18 0 18T-21 9Z"/>`
        : full ? '<path fill="none" d="M-11-2Q-6 8 0 1Q7 8 12-2"/>'
        : '<path fill="none" d="M-17-3Q0 15 17-3"/>');
  };
  const body = (fur,belly,foot,wide=1) => `
    <g transform="translate(100 0) scale(${wide} 1) translate(-100 0)">
      <path fill="${fur}" d="M38 230Q30 153 100 152T162 230Q162 254 100 254T38 230Z"/>
      ${oval(100,213,39,34,belly)}
      ${pair(`<path fill="${fur}" d="M62 192Q46 208 46 239Q45 257 70 256Q92 256 90 240L87 219"/>
        <path fill="${foot}" stroke="none" d="M50 246Q55 232 61 245Q67 228 74 245Q81 233 86 246Q81 254 68 253Q54 254 50 246Z"/>`)}
    </g>`;
  const snout = (y,c) => at(100,y,`
    <path fill="${c}" d="M-13-4Q-14-11 0-11T13-4Q12 0 4 5Q0 8-4 5Q-12 0-13-4Z"/>
    ${oval(-4,-6,4,1.8,'#ffffff80')}`);
  const animals = {
    zou: pose => `
      ${body('#91bff0','#c8e6ff','#e6f5ff',1.07)}
      ${pair(`<path fill="#82afe1" d="M63 74C32 34 3 52 4 102S19 179 55 158Z"/>
        <path fill="#efacc4" stroke="none" d="M50 89Q14 45 15 105Q18 164 48 146Z"/>`)}
      <path fill="#a4d5fa" d="M34 114Q31 48 88 43L79 32Q93 29 103 39Q109 30 121 32L116 44Q169 53 166 117C178 160 154 191 100 191S22 160 34 114Z"/>
      <path fill="#80b6e7" stroke="none" d="M41 157Q97 205 161 152Q150 188 100 188Q56 188 41 157Z"/>
      <path stroke="#d8f5ff" stroke-width="7" fill="none" d="M51 86Q55 70 72 64"/>
      ${face(pose,161,34,58,48)}
      ${pose==='_a' ? `
        <path fill="#a4d5fa" d="M82 119Q84 134 101 132C123 129 113 98 120 80Q127 65 112 61C94 57 85 89 82 119Z"/>
        <path fill="none" stroke="#6499ce" stroke-width="4" d="M94 94l13 3M92 107l13 2"/>
        ${oval(111,72,14,10,'#85bce9',ink)}
        ${oval(106,72,3,4,'#456693')}${oval(116,72,3,4,'#456693')}`
        : `<path fill="#a4d5fa" d="M82 112C86 128 78 149 99 149S115 128 118 112"/>
        <path fill="none" stroke="#6499ce" stroke-width="4" d="M93 118q7 3 14 0M94 128q6 2 12 0"/>
        ${oval(94,141,3,3.5,'#527da8')}${oval(105,141,3,3.5,'#527da8')}`}`,
    kirin: pose => `
      ${body('#ffc549','#ffedac','#975433',.87)}
      <path fill="#ad5d35" d="M117 99Q143 109 131 123Q147 135 132 146Q149 157 136 169Q153 182 139 193L115 190Z"/>
      <path fill="#ffce55" d="M62 205Q80 159 77 99H123Q120 159 138 205"/>
      <path fill="#b96632" stroke="none" d="M79 124Q103 118 96 136Q91 145 79 140ZM121 139Q99 133 105 152Q111 160 123 155ZM76 155Q99 149 93 168Q89 177 74 172ZM126 173Q102 166 108 185Q114 194 131 188ZM70 186Q93 179 94 195Q87 210 65 202Z"/>
      <g transform="translate(22 0) scale(.78)" stroke-width="5.6">
      ${pair(`<path fill="#ffc54a" d="M73 64L60 20L74 15L90 52ZM55 52Q8 24 10 43Q12 83 53 77Z"/>
        ${oval(65,16,13,12,'#ae5c32',ink)}
        <path fill="#f49265" stroke="none" d="M44 62L21 49Q26 69 44 68Z"/>`)}
      <path fill="#ffd355" d="M36 104Q30 39 89 38L80 28Q97 24 105 36L118 29L116 40Q170 44 164 104Z"/>
      ${pair('<path stroke="none" fill="#bd6934" d="M45 71Q50 53 68 49Q78 63 64 70Q55 73 45 71Z"/>')}
      <path fill="#ffecb2" d="M29 116Q29 86 100 91Q171 86 171 116Q171 150 100 150T29 116Z"/>
      ${pair(oval(69,102,5,4,'#985535'))}
      ${face(pose,119,29,41,50)}</g>`,
    lion: pose => `
      ${body('#ffbf48','#ffe6a6','#ffe6a6')}
      <path fill="#dc6631" d="M100 34Q134 14 149 49Q185 45 184 83Q209 104 187 130Q203 166 167 177Q159 212 124 201Q100 226 76 201Q41 212 33 177Q-3 166 13 130Q-9 104 16 83Q15 45 51 49Q66 14 100 34Z"/>
      <path fill="none" stroke="#ff9950" stroke-width="8" d="M24 79Q25 58 45 58M62 48Q72 30 91 41"/>
      ${pair(oval(48,84,23,22,'#ffca50',ink)+oval(48,84,13,13,'#ed8956'))}
      <path fill="#ffce55" d="M33 132Q33 70 83 68L74 55Q92 54 102 65L118 55L116 68Q168 75 167 132Q167 183 100 187Q33 183 33 132Z"/>
      ${oval(100,154,45,28,'#fff0bd')}
      ${snout(130,'#784233')}${face(pose,157,31,43,49)}
      ${pair('<path fill="none" stroke-width="3" d="M49 151l-18 3M53 159l-15 7"/>')}`,
    kaba: pose => `
      ${body('#a893dc','#d8cafa','#f1e1ff',1.16)}
      ${pair(oval(42,68,18,19,'#b29dea',ink)+oval(42,68,9,10,'#ec9fc2'))}
      <path fill="#bba6ed" d="M23 141Q16 107 35 88Q44 47 83 65Q100 62 117 65Q156 47 165 88Q184 107 177 141Z"/>
      <path fill="#d8bbee" d="M9 152Q7 103 54 108Q100 117 146 108Q193 103 191 152Q190 204 100 203T9 152Z"/>
      <path stroke="#f3ddff" stroke-width="7" fill="none" d="M23 139Q26 122 42 121"/>
      ${pair(oval(61,129,8,6,'#805e9e')+'<path fill="#fffdf3" stroke-width="4" d="M48 178H67V191Q57 200 48 191Z"/>')}
      ${face(pose,163,35,73,62)}`,
    panda: pose => `
      ${body('#36435b','#fffefa','#61718b',.86)}
      ${pair(oval(51,103,23,24,'#37435b',ink)+oval(51,103,12,13,'#67718a'))}
      <path fill="#fffef6" d="M37 143Q41 92 100 92T163 143C182 188 148 204 100 204S18 188 37 143Z"/>
      <path fill="#dce7ed" stroke="none" d="M37 173Q50 195 100 195T163 173Q153 202 100 201T37 173Z"/>
      ${pair('<ellipse transform="rotate(32 68 138)" cx="68" cy="138" rx="18" ry="23" fill="#35425a" stroke="none"/>')}
      ${snout(146,ink)}${face(pose,173,30,38,47,true)}`,
  };

  const portraits = {};
  // 足元を固定して、影も体格に合わせる。キリンは頭だけ縮める。
  const sizes = { zou:.91, kirin:1, lion:.83, kaba:.96, panda:.83 };
  for (const [name, draw] of Object.entries(animals)) {
    const s = sizes[name];
    for (const pose of ['', '_a', '_mogu']) {
      portraits['gohan/'+name+pose] = svg(
        at(100*(1-s),260*(1-s),oval(103,249,name==='kirin'?62:74,11,'#32765b55') + draw(pose),s),
        200,260,4.8/s);
    }
  }
  window.ART = Object.assign(window.ART || {}, {
    'gohan/bg': bg, 'gohan/saku': saku, 'gohan/dai': dai, ...portraits,
    'gohan/ninjin': svg(`
      <path fill="${green}" d="M55 37C42 21 45 7 54 8q7 0 9 14C66 6 76 0 82 6q6 6-7 20c15-7 23-2 20 6q-3 10-30 13Z"/>
      <path d="M62 38l10-13" stroke="#20986e"/>
      <path fill="#ff8936" d="M8 85C17 64 30 38 43 31C60 22 83 44 73 60C64 74 35 87 15 94Q4 97 8 85Z"/>
      <path fill="#f5682b" stroke="none" d="M14 92Q59 70 73 50C75 67 43 82 14 92Z"/>
      <path d="M39 35l9 9M25 54l6 6m28 10-7-7M36 83l-5-5" stroke-width="2.8"/>
      <path d="M37 47l-5 7m-9 14-4 8" stroke="#ffda8a" stroke-width="4"/>`),

    'gohan/banana': svg(`
      <path fill="#ffdb46" d="M60 17l-3-9 12-3 3 12c4 9 17 12 20 28C99 77 59 104 16 83L5 76l4-9 11 1C48 67 69 41 60 17Z"/>
      <path fill="#ffb932" stroke="none" d="M15 78C49 89 88 65 86 36C106 69 57 101 15 78Z"/>
      <path d="M22 74C51 75 75 52 72 29" fill="none" stroke="#fff6ae" stroke-width="5"/>
      <path fill="#a9d765" d="M61 20L57 8l12-3 3 12Z"/>
      <path fill="#925742" d="M5 76l4-9 7 1-3 13Z"/>`),

    'gohan/sakana': svg(`
      <path fill="#398ed5" d="M26 33Q36 13 59 17l-4 16M31 69q14 17 28 12l-6-14"/>
      <path fill="#45b9e6" d="M66 48Q78 32 92 28q5-1 3 5l-6 17 6 17q2 6-4 4Q78 67 66 53Z"/>
      <path d="M78 47l6-5m-6 11 6 5" stroke="#217fbd" stroke-width="2.6"/>
      <path fill="#55c9eb" d="M5 50C15 21 53 15 75 50C53 85 15 79 5 50Z"/>
      <path fill="#c6f5f2" stroke="none" d="M9 54Q40 69 71 52C52 79 21 78 9 54Z"/>
      <path d="M35 37q9 13 0 26" fill="none" stroke-width="2.6"/>
      <path fill="#398ed5" d="M46 50q19-13 14 1-4 12-14-1Z" stroke-width="2.5"/>
      ${eye(22,45)}
      <path d="M7 54q6 4 10-1" fill="none" stroke-width="2.6"/>
      <path d="M39 32q6 0 11 3" stroke="#baf6ff" stroke-width="4"/>`),
    'gohan/ringo': svg(`
      <path fill="${red}" d="M50 28C19 11 0 40 11 70C17 87 29 100 44 93Q50 90 56 93C71 100 83 87 89 70C100 40 81 11 50 28Z"/>
      <path fill="#d82d42" stroke="none" d="M24 88Q33 92 44 86Q51 83 59 87C73 91 86 70 90 53C91 72 75 99 57 91Q50 88 43 91Q33 96 24 88Z"/>
      <path d="M41 32q9 5 18 0" fill="none" stroke-width="2.6"/>
      <path d="M50 33Q51 15 41 7" fill="none" stroke-width="6"/>
      <path fill="${green}" d="M50 22Q54 1 80 5Q73 25 50 22Z"/>
      <path d="M21 50q1-10 10-13" fill="none" stroke="#ffd6b9" stroke-width="6"/>
      <circle cx="21" cy="60" r="2.7" stroke="none" fill="#ffd6b9"/>`),

    'gohan/suika': svg(`
      <path fill="#48bd78" d="M46 10Q50 5 54 10L96 60Q87 93 50 93T4 60Z"/>
      <path fill="#ddf4a2" stroke="none" d="M7 59L50 10L93 59Q82 83 50 83T7 59Z"/>
      <path fill="#ff5353" stroke="none" d="M9 56L49 10Q50 9 51 10L91 56Q79 77 50 77T9 56Z"/>
      <path stroke="#ffa99a" stroke-width="5" d="M27 45L41 28"/>
      <path fill="none" stroke="#22855c" d="M23 78l3-3m22 14v-4m26-2-3-4"/>
      ${[[32,57],[50,40],[68,57],[50,64]].map(([x,y])=>oval(x,y,2.6,4,ink)).join('')}`),
    'gohan/pan': svg(`
      <path fill="#c57336" d="M14 45C-3 28 13 7 35 7H67C92 7 103 30 87 45V83Q87 93 76 93H24Q14 93 14 83Z"/>
      <path fill="#ffa94d" d="M14 45C-3 28 13 7 35 7H56C81 7 94 29 77 45V83Q77 93 66 93H24Q14 93 14 83Z"/>
      <path fill="#fff1bc" stroke="none" d="M21 42C5 25 24 13 37 14H54C74 14 83 31 70 42V81Q70 86 64 86H27Q21 86 21 81Z"/>
      <path fill="none" stroke="#fffdf0" stroke-width="5" d="M19 30Q20 20 34 18H44"/>
      ${oval(34,47,4,3,'#ffda89')}${oval(55,64,5,4,'#ffda89')}${oval(39,71,2.5,2.5,'#ffda89')}`),
  });
})();

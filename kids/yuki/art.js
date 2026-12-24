(() => {
  const ink = '#293953';
  const svg = (body,w=100,h=100,line=3.6) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''}>
    <g stroke="${ink}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g></svg>`;
  const oval = (x,y,a,b,color,stroke='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}" stroke="${stroke}"/>`;
  const at = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const both = (body,w=120) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const glint = (x,y,s) => at(x,y,s,'<path fill="#fff" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z"/>');
  const cloud = '<path fill="#fffef2" d="M0 0Q-8-9 10-10C14-32 41-33 47-15Q64-20 68-7Q81-6 79 0Z"/>';
  const pine = (x,y,s) => at(x,y,s,`
    ${oval(0,0,36,5,'#badff3')}
    <g stroke="#5285a1" stroke-width="2.7">
      <path fill="#bd9177" d="M-6-25H6L8 0H-8Z"/>
      <path fill="#56b5ac" d="M0-91L-34-26Q-39-14-17-15Q0-6 17-15Q39-14 34-26Z"/>
      <path fill="#ecfcff" d="M0-87Q-15-61-35-36C-43-23-29-19-20-25Q-12-16 0-24Q14-15 22-25C35-18 42-28 34-38Z"/>
      <path fill="#72cbc0" d="M0-98L-26-55Q-31-44-13-45Q0-36 13-45Q31-44 26-55Z"/>
      <path fill="#fff" d="M-8-99Q0-112 8-99L27-65C33-53 22-49 13-54Q1-45-10-54C-24-46-34-55-26-67Z"/>
    </g>`);
  const bg = svg(`<g stroke="none">
    <path fill="#8cdfff" d="M0 0H375V667H0Z"/>
    <path fill="#bdefff" d="M0 113Q174 57 375 105V280H0Z"/>
    ${oval(252,58,43,43,'#bdeee4')}${oval(252,58,32,32,'#fff4af')}
    ${oval(252,58,24,24,'#ffd059')}${oval(249,55,22,22,'#fff28a')}
    ${at(56,81,.94,cloud)}${at(307,114,.78,cloud)}${at(160,121,.53,cloud)}
    <path fill="#ebfaff" d="M0 154Q61 112 149 168L220 206H0Z"/>
    <path fill="#b0dbf2" d="M0 168Q61 126 152 182L218 218H0Z"/>
    <path fill="#fff" d="M0 237Q94 208 191 163T375 149V307H0Z"/>
    <path fill="#d0edfc" d="M0 245Q94 218 202 172T375 161V310H0Z"/>
    ${pine(92,196,.44)}${pine(118,193,.32)}${pine(276,197,.54)}${pine(251,202,.36)}
    <path fill="#fff" d="M0 187Q72 157 192 205Q313 176 375 201V667H0Z"/>
    <path fill="#e3f5ff" d="M0 206Q85 169 211 215Q329 189 375 215V667H0Z"/>
    ${pine(46,225,.81)}${pine(7,244,1.09)}${pine(354,233,1.13)}${pine(308,253,.76)}
    <path fill="#fafdff" d="M0 243Q95 223 206 249Q317 263 375 238V667H0Z"/>
    <path fill="#e5f6ff" d="M0 265Q103 234 208 265Q305 276 375 254V667H0Z"/>
    <path fill="#f7fcff" d="M0 309Q105 326 227 295Q318 273 375 286V667H0Z"/>
    <defs>
      <linearGradient id="yuki-snow" gradientUnits="userSpaceOnUse" x1="0" y1="430" x2="0" y2="667">
        <stop stop-color="#eaf7ff"/>
        <stop offset="38%" stop-color="#cfe6f6"/>
        <stop offset="100%" stop-color="#b9d9ee"/>
      </linearGradient>
    </defs>
    <path fill="url(#yuki-snow)" d="M0 333Q110 351 229 314Q311 293 375 302V667H0Z"/>
    ${oval(88,299,26,4,'#b6d9ef')}${oval(78,413,33,6,'#b6d9ef')}${oval(298,413,33,6,'#b6d9ef')}
    <path fill="#d6efff" d="M0 470Q54 478 100 462Q43 473 0 456ZM375 533Q324 545 273 533Q320 554 375 547ZM0 596Q30 606 72 603Q31 614 0 608Z"/>
    <path fill="#cfe6f6" d="M0 638Q52 612 143 654Q273 666 375 622V667H0Z"/>
    <path fill="#b9d9ee" d="M0 654Q53 626 160 667H0ZM236 667Q334 645 375 638V667Z"/>
    ${glint(135,218,.76)}${glint(269,268,.92)}${glint(39,309,.65)}${glint(311,453,.95)}
    ${glint(56,522,1.16)}${glint(322,602,.81)}${glint(105,614,.6)}
    <path stroke="#c1e3f8" stroke-width="4" d="M16 278h14m7 0h2M266 227h9M324 313h14m6 0h3M84 445h11M29 492h14m6 0h3M285 500h10M30 575h6M249 624h12m6 0h3"/>
  </g>`,375,667);

  const dama = svg(`
    <circle cx="50" cy="50" r="48.4" fill="#b4ddf8" stroke-width="3.2"/>
    ${oval(49,45,45.5,42,'#def4ff')}${oval(48,41,43,38,'#fff')}
    <path stroke="#e2f6ff" stroke-width="5" d="M15 36Q18 24 30 18M38 14l2-.5"/>`);
  const moyou = svg(`<g stroke="none" fill="#90c9ec" opacity=".42">
    <path d="M14 54q5-7 11-2q-1 6-8 6q-4 0-3-4M56 17q4-6 12 0q2 5-4 5q-9 0-8-5M67 72q4-8 12-6q3 4-5 9q-8 3-7-3"/>
    <circle cx="33" cy="31" r="3"/><circle cx="81" cy="40" r="3.6"/><circle cx="34" cy="78" r="4"/>
    <circle cx="47" cy="57" r="2.8"/><circle cx="60" cy="43" r="2"/><circle cx="26" cy="63" r="2"/>
  </g>`);
  const kao = svg(`
    ${both(oval(29,45,5.3,6.8,ink)+oval(27.6,42.7,1.8,2,'#fff')+oval(19,60,8,5,'#ff9d98'),100)}
    <path fill="#753b4f" stroke-width="3" d="M37 68Q50 71 63 68C60 84 40 84 37 68Z"/>
    <path fill="#ff838d" stroke="none" d="M42 74Q50 71 58 74Q50 82 42 74Z"/>`);
  const botan = svg([40,57,74].map(y=>at(50,y,1,`
    ${oval(0,0,5.7,5.7,'#42567e',ink)}${oval(-1.5,-2,1.7,1.3,'#abbfdc')}`)).join(''),100,100,2.1);
  const ude = svg(`
    <path fill="#ae6c43" d="M3 39L32 21L33 7Q36 0 41 6L42 17L52 10Q59 9 57 17L44 27L53 29Q59 34 52 38L34 33L9 48Q2 48 3 39Z"/>
    <path stroke="#e9a16a" stroke-width="3" d="M10 40L32 26"/>`,60,50,4);

  const bucket = svg(`
    <path fill="#ff6055" d="M18 73L25 16C26 4 74 4 75 16L82 73Z"/>
    <path fill="#db4051" stroke="none" d="M65 17L73 16L80 72H62Z"/>
    ${oval(50,15,25,7,'#ff9781',ink)}
    <path stroke="#ffb29b" stroke-width="6" d="M34 30l-2 15"/>
    <path stroke="#86424b" d="M20 41C-17 89 117 89 80 41"/>
    ${both(oval(21,41,6,6,'#ffdb54',ink),100)}
    <path fill="#ff7960" d="M14 70Q50 76 86 70C94 69 95 82 86 83Q50 90 14 83C5 82 6 69 14 70Z"/>`,100,90,4.5);
  const silk = svg(`
    <path fill="#41496c" d="M22 69L16 16Q15 6 26 6H74Q85 6 84 16L78 69Z"/>
    <path fill="#606d96" stroke="none" d="M24 11H41L43 52H28Z"/>
    <path fill="#ff5065" d="M20 46Q50 50 80 46L78 67H22Z"/>
    ${oval(50,72,46,12,'#525c83',ink)}
    <path fill="#ffdb49" d="M65 41l4 8 9 1-7 7 2 9-8-5-8 5 2-9-7-7 9-1Z" stroke-width="3"/>`,100,90,4.5);
  const knit = svg(`
    ${oval(50,16,13,13,'#fff6cb',ink)}
    <path fill="#25c2b5" d="M10 66Q11 26 50 24Q89 26 90 66Z"/>
    <path stroke="#148d98" d="M33 61Q32 39 44 27M67 61Q68 39 56 27"/>
    <path stroke="#fff6d1" stroke-width="6" d="M17 46l10 7 11-9 12 9 12-9 11 9 10-7"/>
    <rect x="5" y="60" width="90" height="25" rx="10" fill="#ffd348"/>
    <path stroke="#ea902f" stroke-width="4" d="M19 68v10M31 68v10M43 68v10M55 68v10M67 68v10M79 68v10"/>`,100,90,4.5);
  const hana = svg(`
    <path fill="#ff9226" d="M15 5C23 3 48 11 56 17Q61 21 54 24L19 35C0 40-3 9 15 5Z"/>
    <path stroke="#dc5d23" d="M23 7l-2 7M34 29l-2-6"/>
    <path stroke="#ffe380" d="M10 15q2-5 7-4"/>`,60,40,3.8);
  const mafura = svg(`
    <path stroke-width="5" stroke="#a93451" d="M96 59l1 7M104 58l2 7M112 55l3 7"/>
    <path fill="#ff5264" d="M79 23Q93 38 91 57Q104 64 119 53Q115 30 100 18Z"/>
    <path stroke="#ffda54" stroke-width="7" d="M95 48l18-6"/>
    <path fill="#ff5463" d="M17 6C36 15 91 15 110 6C123 1 128 25 116 30Q65 47 14 30C2 26 4 1 17 6Z"/>
    <path stroke="#ffda54" stroke-width="8" d="M28 13l-4 17M49 15l-2 20M71 16l1 19M96 14l4 17"/>
    <path stroke="#ff9a8d" stroke-width="3" d="M14 13l-1 6"/>`,130,70,4.2);

  // 顔の輪郭と耳は動物ごとに描き分け、足、襟元、目の高さは共通。
  const animals = {
    shirokuma: {
      fur:'#fffdf6', belly:'#e1f3ff', scarf:'#ee495b', stripe:'#ffce4d',
      ears:both(oval(25,34,16,16,'#fffdf6',ink)+oval(25,34,9,9,'#ffbcae')),
      head:oval(60,62,48,39,'#fffdf6',ink),
      muzzle:oval(60,77,20,14,'#e2f1fa'),
    },
    penguin: {
      fur:'#405885', belly:'#fffdf3', feet:'#ffa731', scarf:'#37c6b0', stripe:'#fff29a',
      head:`<path fill="#405885" d="M13 67Q13 21 60 20Q107 21 107 67C107 112 13 112 13 67Z"/>
        <path stroke="none" fill="#fffdf3" d="M23 66C23 39 47 34 60 51C73 34 97 39 97 66C97 104 23 104 23 66Z"/>`,
      hat:`<path fill="#ffb933" d="M19 37Q26 9 60 11Q94 9 101 37Z"/>
        ${oval(60,11,9,8,'#ff7653',ink)}
        <rect x="14" y="29" width="92" height="15" rx="7" fill="#ff8054"/>
        <path stroke="#ffe19a" d="M31 35h15"/>`,
    },
    kitsune: {
      fur:'#ff983e', belly:'#fff3d9', feet:'#9f503b', scarf:'#4598e9', stripe:'#abf4ff',
      ears:both(`<path fill="#ff983e" d="M15 54Q7 31 14 10Q19 1 48 31Z"/>
        <path fill="#ffb49b" stroke="none" d="M21 40L19 18L37 32Z"/>`),
      head:`<path fill="#ff983e" d="M10 64C15 36 32 25 60 25S105 36 110 64C118 81 88 99 60 99S2 81 10 64Z"/>
        <path fill="#fff4d9" stroke="none" d="M12 67Q34 64 60 76Q86 64 108 67C111 82 83 96 60 96S9 82 12 67Z"/>
        <path stroke="#c86133" d="M51 34l3 7M69 34l-3 7"/>`,
    },
    usagi: {
      fur:'#ffede8', belly:'#fff', scarf:'#ab76dc', stripe:'#ffe096',
      ears:both(`<path fill="#ffede8" d="M30 51C-1 0 40-20 50 42Z"/>
        <path stroke="#ff9fae" stroke-width="8" d="M30 16l9 24"/>`),
      head:oval(60,68,46,33,'#ffede8',ink),
      hat:both(oval(17,62,11,16,'#ffbb35',ink)+oval(15,60,4,8,'#ffe684')),
    },
    shika: {
      fur:'#ce8855', belly:'#ffe5bc', feet:'#925637', scarf:'#f94778', stripe:'#ffdc65',
      ears:both(`<path fill="#ce8855" d="M31 54Q9 56 5 32Q23 27 38 40Z"/>
        <path stroke="#80503b" stroke-width="9" d="M44 36Q27 23 34 7M35 24Q25 24 20 14"/>
        <path stroke="#efb473" stroke-width="4" d="M44 36Q27 23 34 7M35 24Q25 24 20 14"/>`),
      head:`${oval(60,64,43,37,'#ce8855',ink)}
        ${both(oval(42,43,4,3,'#ffeabc')+oval(32,49,3,2.5,'#ffeabc'))}`,
      muzzle:oval(60,79,23,15,'#ffe5bc')
    }
  };
  function animal(id,happy) {
    const {fur,belly,feet=fur,scarf,stripe,ears='',head,hat='',muzzle=''} = animals[id];
    const eyes = happy
      ? '<path stroke-width="5.5" d="M32 63q7-13 14 0"/>'
      : oval(39,60,5,6.5,ink)+oval(37.7,58,1.7,2,'white');
    const mouth = id==='penguin'
      ? `<path fill="#ffb331" d="M47 73Q60 60 73 73Q60 ${happy?100:92} 47 73Z"/>
         <path stroke-width="2.7" d="M49 74Q60 78 71 74"/>`
      : `<path fill="#ff7981" stroke-width="3.3" d="M49 78Q60 82 71 78Q60 ${happy?105:99} 49 78Z"/>
         ${id==='usagi'?oval(60,71,4,3,'#b56063'):
           '<path stroke="none" fill="'+ink+'" d="M52 70C51 64 69 64 68 70Q60 81 52 70Z"/>'}`;
    const arm = happy
      ? `<path fill="${fur}" d="M34 101Q23 96 20 84C17 73 2 77 3 90Q5 112 28 118Q42 115 34 101Z"/>`
      : `<path fill="${fur}" d="M27 104C10 101 11 120 28 126C42 134 50 119 41 113Z"/>`;
    return svg(`
      ${both(oval(39,137,16,10,feet,ink))}
      ${oval(60,113,35,27,fur,ink)}
      ${oval(60,117,21,20,belly)}
      <path fill="${scarf}" d="M73 102L90 100L98 130L80 134Z"/>
      <path stroke="${stripe}" stroke-width="6" d="M81 125l12-3"/>
      <path fill="${scarf}" d="M27 87Q60 96 93 87C104 86 104 102 94 105Q60 116 26 105C16 102 16 86 27 87Z"/>
      <path stroke="${stripe}" stroke-width="7" d="M40 98l-2 8M60 99v9M80 98l2 8"/>
      ${ears}${head}${hat}${muzzle}
      ${both(eyes+oval(30,72,8,4.5,'#ff988d'))}
      ${mouth}${both(arm)}`,120,150,4.6);
  }

  const friends = {};
  for (const id of Object.keys(animals)) {
    friends['yuki/'+id] = animal(id,false);
    friends['yuki/'+id+'_a'] = animal(id,true);
  }
  window.ART = Object.assign(window.ART || {}, {
    'yuki/bg':bg, 'yuki/dama':dama, 'yuki/moyou':moyou,
    'yuki/boushi_1':bucket, 'yuki/boushi_2':silk, 'yuki/boushi_3':knit,
    'yuki/hana':hana, 'yuki/mafura':mafura,
    'yuki/kao':kao, 'yuki/botan':botan, 'yuki/ude':ude,
    ...friends
  });
})();

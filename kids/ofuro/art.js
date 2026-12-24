(() => {
  const ink = '#293953';
  const svg = (body, w=100, h=100, line=3.5) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const oval = (x,y,rx,ry,c,s='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,body,k=1) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
  const pair = (body,w=200) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const steam = `<path fill="white" opacity=".55" d="M0 0C-35-37 21-47-1-88C37-57-16-34 0 0Z"/>`;
  const tiles = Array.from({length:5},(_,j) => Array.from({length:5},(_,i) =>
    at(i*76-1,j*72-15,`
      <rect width="73" height="69" rx="7" fill="${['#9ce2e5','#ace9e7','#a4e6e9'][(j*2+i)%3]}"/>
      <path d="M6 24V12Q6 6 13 6H33" stroke="#ddfafa" fill="none" stroke-width="3"/>`)).join('')).join('');
  const windowPane = `
    <rect x="78" y="15" width="139" height="88" rx="15" fill="#74c3cb"/>
    <rect x="78" y="10" width="139" height="88" rx="15" fill="#fff9da" stroke="#5695aa" stroke-width="3"/>
    <rect x="87" y="19" width="121" height="70" rx="8" fill="#76cbf4"/>
    ${oval(121,46,23,23,'#a6e3ee')}${oval(121,46,16,16,'#ffef91')}
    <path fill="#ffffef" d="M158 59Q154 50 166 49C168 30 191 32 193 47Q205 46 206 59Z"/>
    <path fill="#83d1ba" d="M87 76Q109 60 143 74Q180 56 208 69V80Q208 89 200 89H95Q87 89 87 81Z"/>
    <path stroke="#fff9da" stroke-width="7" d="M148 18V91"/>
    <rect x="70" y="91" width="155" height="12" rx="6" fill="#fff3cd" stroke="#5695aa" stroke-width="3"/>`;
  const shelf = `<g stroke="#568da1" stroke-width="2.8">
    <path fill="none" stroke-width="5" d="M275 105V92H260"/>
    <rect x="266" y="100" width="18" height="14" rx="4" fill="#fff7df"/>
    <rect x="257" y="110" width="36" height="49" rx="12" fill="#ffac9d"/>
    <path fill="#ffe0bf" stroke="none" d="M261 126H289V145H261Z"/>
    ${oval(275,135,6,6,'#fffef1')}
    <rect x="300" y="137" width="39" height="19" rx="9" fill="#fff6be"/>
    <path fill="#fffef0" d="M296 149H345Q343 159 336 159H305Q297 158 296 149Z"/>
    <rect x="244" y="156" width="142" height="12" rx="6" fill="#ffda9e"/>
  </g>`;
  // The back lip and water sit behind the bather. The front lip continues in oke.
  const back = at(47.5,260,`
    ${oval(140,45,135,39,'#ffda92',ink)}
    ${oval(140,45,123,30,'#b96842',ink)}
    <path fill="#72dce3" d="M17 45C35 15 245 15 263 45C263 85 17 85 17 45Z"/>
    <path fill="none" stroke="#dcffff" d="M32 45q9-6 23-7M232 39l10 3"/>`);
  const bg = svg(`<g stroke="none">
    <path fill="#dcf9f4" d="M0 0H375V345H0Z"/>
    ${tiles}${windowPane}${shelf}
    <path fill="#68c1ca" d="M0 328H375V354H0Z"/>
    <path fill="#8edcdb" d="M0 332H375V347H0Z"/>
    <path fill="#ffe1be" d="M0 354H375V667H0Z"/>
    <path fill="none" stroke="#f5c6a5" stroke-width="3" d="M0 389H375M0 442H375M0 513H375M0 607H375M89 354L-54 667M155 354L107 667M220 354L268 667M286 354L429 667"/>
    <path stroke="#fff1d4" stroke-width="5" d="M23 452h40m-49 0h1M302 528h32M14 618h59m10 0h4M293 400h26"/>
    ${at(55,267,steam,1.28)}${at(86,233,steam,.85)}${at(303,274,steam,1.07)}${at(333,259,steam,.69)}
    ${oval(187.5,403,139,24,'#edb589')}${oval(187.5,405,116,19,'#d99974')}
  </g>${back}`,375,667);
  const oke = svg(`
    <path fill="#eda254" d="M9 48Q140 91 271 48L254 132C246 173 34 173 26 132Z"/>
    <path fill="#c97841" stroke="none" d="M13 58H267L253 132Q248 146 209 153L219 85Q114 109 20 86Z"/>
    <path fill="#ffbd6c" stroke="none" d="M65 85L72 150Q49 145 42 140L31 76ZM121 93H157L156 157H123Z"/>
    ${pair(`<path stroke="#975035" stroke-width="2.8" fill="none" d="M38 68L50 148M76 79L83 156M118 84L120 160M56 98l2 13m38 21 1 12m-2-37v8"/>`,280)}
    <path fill="#7799ae" d="M17 98C42 138 238 138 263 98L260 114C227 154 53 154 20 114Z"/>
    <path stroke="#c7e0df" fill="none" d="M38 117Q85 136 157 132"/>
    ${pair(oval(62,128,2.6,2.6,ink),280)}
    <path fill="#65d6e2" stroke="none" d="M17 45Q45 36 74 46Q97 55 120 49T167 50Q190 55 215 45Q240 38 263 45C263 85 17 85 17 45Z"/>
    <path fill="none" stroke="#e3ffff" stroke-width="4" d="M72 45Q94 56 120 49T167 50Q190 55 213 45M49 54l9 2M95 62q22 4 40 3M202 60l16-3"/>
    <path fill="#e99346" d="M5 45C5 97 275 97 275 45V56C275 108 5 108 5 56Z"/>
    <path fill="#ffda92" d="M5 45C5 97 275 97 275 45H263C263 85 17 85 17 45Z"/>
    <path stroke="#fff2bd" fill="none" d="M23 58Q43 70 82 74M93 76l10 1"/>
  `,280,165,4);

  const animals = {
    buta: { fur:'#ffabae', belly:'#ffdad0',
      ears: pair(`<path fill="#ff949e" d="M29 68Q7 32 20 12Q32-1 68 31Z"/>
        <path fill="#ed677f" stroke="none" d="M31 49Q20 9 49 30Z"/>`),
      nose: `${oval(100,108,24,16,'#ff788f',ink)}${pair(oval(91,108,3.6,6,ink))}` },
    inu: { fur:'#ffcf80', belly:'#fff3d6',
      ears: '', trim: `
        <path fill="#fff3d6" stroke="none" d="M100 48C80 49 95 89 71 96C35 109 64 146 100 146S165 109 129 96C105 89 120 49 100 48Z"/>
        ${pair(`<path fill="#b86a40" d="M51 30C28 13 4 57 5 89C5 114 32 115 39 91Q55 52 51 30Z"/>
        <path fill="none" stroke="#eb9d62" stroke-width="5" d="M18 72Q21 56 30 47"/>`)}`,
      nose: `<path fill="${ink}" d="M87 104C87 96 113 96 113 104Q111 113 100 115Q89 113 87 104Z"/>
        ${oval(96,103,4,2,'#a6abb5')}` },
    kuma: { fur:'#c98150', belly:'#ffdda0',
      ears: pair(oval(39,36,28,28,'#c98150',ink)+oval(39,36,15,15,'#ffbf88',ink)),
      nose: `${oval(100,117,34,26,'#ffdda0')}
        <path fill="${ink}" d="M88 103C88 96 112 96 112 103Q110 112 100 113Q90 112 88 103Z"/>
        ${oval(96,102,3,1.8,'#a6abb5')}` },
    penguin: { fur:'#507db5', belly:'#fffdf3',
      ears: '', trim: `
        <path fill="#507db5" d="M80 26Q73 14 61 12Q76 5 91 15Q97 5 112 5L106 17Q118 12 129 18L121 24"/>
        <path fill="#fffdf3" stroke="none" d="M100 66C66 18 28 70 30 104C32 160 168 160 170 104C172 70 134 18 100 66Z"/>`,
      nose: `<path fill="#ffb42c" d="M79 108Q100 86 121 108Q119 119 100 123Q81 119 79 108Z"/>` },
  };
  function animal(id, up) {
    const {fur,belly,ears,trim='',nose} = animals[id];
    const eye = up ? '<path fill="none" d="M56 90Q65 76 74 90"/>'
      : oval(65,87,6.6,8.5,ink)+oval(63,84,2.4,2.4,'white')+oval(67,90,1.2,1.2,'white');
    const arms = up
      ? `<path fill="${fur}" d="M57 152C36 135 40 112 20 114C-9 117 6 176 51 191"/>
         <path fill="none" stroke="${belly}" stroke-width="5" d="M15 135q-1-8 5-10"/>`
      : `<path fill="${fur}" d="M57 146Q19 153 15 187C11 217 49 219 54 191L59 176"/>
         <path fill="none" stroke="${belly}" stroke-width="5" d="M25 187q1-8 6-13"/>`;
    return svg(`
      <path fill="${fur}" d="M100 124C51 124 31 167 34 226Q35 257 100 257Q165 257 166 226C169 167 149 124 100 124Z"/>
      ${oval(100,207,46,47,belly)}
      ${pair(arms)}${ears}
      <path fill="${fur}" d="M100 19C51 19 21 51 20 96C17 135 54 150 100 150S183 135 180 96C179 51 149 19 100 19Z"/>
      ${trim}
      <path opacity=".66" stroke="${belly}" stroke-width="5" fill="none" d="M55 47Q61 39 71 36M81 33l2-.5"/>
      ${pair(eye+oval(49,105,11,6,'#ff8b83'))}
      ${nose}
      <path d="M88 129Q100 ${up?144:146} 112 129" fill="none"/>
    `,200,260,4.5);
  }

  const sponge = svg(`
    <g transform="rotate(-12 50 50)">
      <path fill="#f79a24" d="M6 37H94V65C94 83 72 88 58 81Q50 77 42 81C25 89 6 80 6 65Z"/>
      <path fill="#ffdb37" d="M6 39C6 19 24 10 42 18Q50 22 58 18C78 10 94 21 94 39C94 59 79 69 59 62Q50 58 41 62C22 70 6 59 6 39Z"/>
      <path fill="none" stroke="#fff9ac" stroke-width="5" d="M14 37Q16 23 30 23M65 24l5-1"/>
      ${[[27,41,5],[42,30,3],[48,50,4],[64,38,6],[80,45,3],[24,70,3],[69,73,3]].map(([x,y,r])=>
        oval(x,y,r,r,'#df8126')+oval(x,y+1.5,r,r*.78,'#ffb82c')).join('')}
    </g>`);
  const shower = svg(`
    <path fill="#89c8ed" d="M47 19Q65 19 72 36L95 81Q99 91 89 95Q79 99 74 89L53 46Q50 40 41 41Z"/>
    <path stroke="#e0faff" stroke-width="4" fill="none" d="M66 37L86 78"/>
    <path fill="#42c9c8" d="M61 64L79 54L85 66L67 76Z"/>
    <path fill="#85c9f5" d="M7 44C7-2 58-5 62 36L63 48Z"/>
    <path stroke="#efffff" stroke-width="5" fill="none" d="M17 29Q20 18 32 16"/>
    <rect x="4" y="36" width="61" height="21" rx="9" fill="#49d8d2"/>
    ${oval(34.5,54,30,12,'#edfcff',ink)}
    ${[[-18,0],[-9,-4],[0,0],[9,-4],[18,0],[-9,4],[9,4]].map(([x,y])=>oval(34.5+x,54+y,2.6,1.9,'#346291')).join('')}
  `);
  const ahiru = svg(`
    ${oval(48,87,43,8,'#e6a878')}
    <path fill="#ffda33" d="M39 48C22 13 69 0 79 29Q83 43 75 54C99 83 63 93 31 86Q3 81 5 45Q19 58 39 48Z"/>
    <path fill="#ffac30" d="M72 40Q81 42 91 38Q103 45 88 52Q73 57 67 48Z"/>
    ${oval(62,34,5,6,ink)}${oval(61,32,1.8,1.8,'white')}${oval(54,46,7,4,'#ff917a')}
    <path fill="#ffbf27" stroke="#cc7827" d="M24 60Q31 65 43 59C65 53 65 76 46 77Q29 78 24 60Z"/>
    <path fill="none" stroke="#fff9ad" stroke-width="5" d="M43 31q2-7 9-9"/>
  `,100,100,4.5);
  const flash = '<path fill="#ffdd39" d="M0-42Q6-8 33 0Q6 8 0 42Q-6 8-33 0Q-6-8 0-42Z"/><path fill="#fff" stroke="none" d="M0-25Q4-4 19 0Q4 4 0 25Q-4 4-19 0Q-4-4 0-25Z"/>';
  window.ART = Object.assign(window.ART || {}, {
    'ofuro/bg': bg, 'ofuro/oke': oke,
    'ofuro/buta': animal('buta',false), 'ofuro/buta_a': animal('buta',true),
    'ofuro/inu': animal('inu',false), 'ofuro/inu_a': animal('inu',true),
    'ofuro/kuma': animal('kuma',false), 'ofuro/kuma_a': animal('kuma',true),
    'ofuro/penguin': animal('penguin',false), 'ofuro/penguin_a': animal('penguin',true),
    'ofuro/sponge': sponge, 'ofuro/shower': shower, 'ofuro/ahiru': ahiru,
    'ofuro/pika': svg(at(37,53,flash)+at(80,23,flash,.47)+at(78,79,flash,.39)),
  });
})();


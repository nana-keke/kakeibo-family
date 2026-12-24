(() => {
  const ink = '#293953';
  const svg = body => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const eye = (x,y) => `<g stroke="none" transform="translate(${x} ${y})">
    <ellipse rx="4.5" ry="5.6" fill="${ink}"/>
    <circle cx="-1.3" cy="-2" r="1.5" fill="white"/></g>`;
  const face = (x,y) => `<g transform="translate(50 ${y})">
    ${eye(-x,0)}${eye(x,0)}
    <g fill="#ff9c91" stroke="none">
      <ellipse cx="-${x+6}" cy="10" rx="6" ry="3.5"/>
      <ellipse cx="${x+6}" cy="10" rx="6" ry="3.5"/>
    </g></g>`;
  const muzzle = y => `<g transform="translate(50 ${y})">
    <path fill="#f58b87" stroke-width="2.5" d="M-4 0Q-6-4 0-4T4 0L0 4Z"/>
    <path fill="none" stroke-width="2.8" d="M0 4c0 6-7 8-10 3m10-3c0 6 7 8 10 3"/></g>`;

  const sheet = (size, body) => `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    <g stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const repeat = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join('');
  const turn = (angle, body) => `<g transform="rotate(${angle} 100 100)">${body}</g>`;
  const spots = points => points.map(([x,y,w,h,a=0]) =>
    `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${a} ${x} ${y})"/>`).join('');

  const happy = (x,y) => `<g transform="translate(50 ${y})">
    <path d="M${-x-5} 2q5-10 10 0M${x-5} 2q5-10 10 0" stroke-width="3.8" fill="none"/>
    <g fill="#ff9c91" stroke="none">${spots([[-x-6,10,6,3.5],[x+6,10,6,3.5]])}</g></g>`;
  const mouth = y => `<g transform="translate(50 ${y})">
    <path fill="#752e3a" stroke-width="2.7" d="M-13-4C-13-11 13-11 13-4Q12 9 0 9T-13-4Z"/>
    <path fill="#ff8884" stroke="none" d="M-9 3Q0-3 9 3Q6 8 0 8T-9 3Z"/></g>`;
  const nose = y => `<path transform="translate(50 ${y})" fill="#f58b87" stroke-width="2.5" d="M-4 0Q-6-4 0-4T4 0L0 4Z"/>`;

  const usagi = eating => svg(`
      <path fill="#fffdf7" d="M26 43C14 14 25 0 34 5Q44 10 45 36H55Q56 10 66 5C75 0 86 14 74 43Q90 54 87 73Q83 95 50 95T13 73Q10 54 26 43Z"/>
      <g fill="#ffb4b4" stroke="none">
        <ellipse cx="33" cy="25" rx="5" ry="14" transform="rotate(-10 33 25)"/>
        <ellipse cx="67" cy="25" rx="5" ry="14" transform="rotate(10 67 25)"/>
      </g>
      ${(eating ? happy : face)(16,62)}${eating ? nose(70) + mouth(82) : muzzle(70)}`);

  const saru = eating => svg(`
      <g fill="#bb744e">
        <circle cx="19" cy="56" r="15"/><circle cx="81" cy="56" r="15"/>
        <path fill="#ffbd93" stroke="none" d="M21 48a8 8 0 1 0 0 16Zm58 0a8 8 0 1 1 0 16Z"/>
        <path d="M15 54Q13 25 41 19L36 10Q49 9 55 18L65 12 63 21Q87 29 85 54Q88 92 50 92T15 54Z"/>
      </g>
      <path fill="#ffe2ae" stroke-width="2.6" d="M50 40C33 24 14 45 26 62C14 78 33 92 50 92S86 78 74 62C86 45 67 24 50 40Z"/>
      ${(eating ? happy : face)(13,53)}
      <path d="M47 63h.5m5 0h.5" stroke-width="4"/>
      ${eating ? mouth(77) : '<path d="M39 73q11 12 22 0" fill="none"/>'}`);

  const neko = eating => svg(`
      <path fill="#ffbf51" d="M13 45L15 15q1-7 7-3l18 14q10-2 20 0l18-14q6-4 7 3l2 30C102 73 78 91 50 91S-2 73 13 45Z"/>
      <path fill="#ff9c91" stroke="none" d="M21 21l12 10-13 7Zm58 0L67 31l13 7Z"/>
      <path d="M40 30l2 6m8-7v10m10-9-2 6" stroke="#d67b33" stroke-width="5"/>
      <path fill="#fff5d9" stroke="none" d="M18 76Q25 61 40 64Q50 57 60 64Q75 61 82 76Q71 90 50 89T18 76Z"/>
      ${(eating ? happy : face)(17,53)}${eating ? nose(64) + mouth(76) : muzzle(64)}
      <path d="M18 60L5 57m14 11L6 72m76-12 13-3M81 68l13 4" stroke-width="2.8"/>`);
  const flame = `
      <path fill="#ff7024" stroke="#dc3926" stroke-width="4" d="M50 98
        C20 98 5 80 8 59C10 46 20 42 19 30Q19 25 24 28Q34 34 34 46
        C48 35 36 20 49 5Q54 0 56 7C59 22 79 28 72 50
        Q81 46 82 38Q83 33 87 38C104 69 84 98 50 98Z"/>
      <path fill="#ffdb38" stroke="none" d="M50 94C28 94 18 76 25 58Q26 54 29 58Q34 66 39 65
        C36 49 53 46 52 30Q52 25 56 30C71 47 57 55 65 66Q72 65 76 55Q78 51 80 57C86 78 70 94 50 94Z"/>
      <path fill="#fff6ab" stroke="none" d="M50 93C37 93 34 82 43 73Q48 68 49 61Q50 58 53 62C57 70 66 75 63 84Q60 93 50 93Z"/>`;
  const fire = svg(flame);
  const kernel = (x,y,a) => `<g transform="translate(${x} ${y}) rotate(${a})">
    <path fill="#ffb315" d="M-14-8Q-14-15 0-15T14-8L11 8Q10 14 0 14T-11 8Z"/>
    <path fill="#ffe83c" stroke="none" d="M-12-8Q-11-13 0-13T12-8L10 1Q7 8-8 6Z"/>
    <path stroke="#fffbc0" stroke-width="4" fill="none" d="M-7-6q1-3 8-3"/></g>`;

  window.ART = Object.assign(window.ART || {}, {
    'pizza/usagi': usagi(false),
    'pizza/saru': saru(false),
    'pizza/neko': neko(false),
    'pizza/usagi_a': usagi(true),
    'pizza/saru_a': saru(true),
    'pizza/neko_a': neko(true),

    'pizza/bg': `<svg viewBox="0 0 375 667" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <path fill="#ffedce" d="M0 0H375V160H0Z"/>
      <rect x="43" y="-16" width="289" height="153" rx="13" fill="#c1edf4" stroke="#edbd91" stroke-width="9"/>
      <path fill="#fffdf3" d="M48 76q12-17 25-12q14-34 39-5q20-2 22 17ZM230 50q9-15 24-12q19-31 42-2q15-3 20 14Z"/>
      <path stroke="#fffaf0" stroke-width="8" d="M141 0V136M234 0V136M47 90H328"/>
      <rect x="32" y="130" width="311" height="12" rx="6" fill="#e9b584"/>
      ${repeat(9,i=>`<path transform="translate(${i*42-2} 0)" fill="${i%2?'#fff9e3':'#f69880'}" d="M0 0H42V19a21 16 0 0 1-42 0Z"/>`)}
      <path fill="#ce8857" d="M0 151H375V667H0Z"/>
      <path fill="#ffdcaa" d="M0 155H375V667H0Z"/>
      <path stroke="#ffedc6" stroke-width="5" d="M0 158H375"/>
      ${repeat(5,i=>`<g transform="translate(0 ${253+i*104})" fill="none" stroke-width="2">
        <path stroke="#f3c794" d="M0 0H375"/><path stroke="#ffe9bf" d="M0 2H375"/>
        <path stroke="#f8cf9e" stroke-linecap="round" d="M-5-24q40-6 68-3m235-42q40 4 85-2"/></g>`)}
    </svg>`,

    'pizza/kiji': sheet(200,`
      <circle cx="100" cy="100" r="96" fill="#edaa58" stroke="#98512f" stroke-width="2.6"/>
      <circle cx="100" cy="97" r="92.5" fill="#ffda8b"/>
      <circle cx="100" cy="100" r="82" fill="#efb76a"/>
      <circle cx="100" cy="102" r="80" fill="#ffebba"/>
      <path fill="none" stroke="#fff1ba" stroke-width="5" d="M19 68Q27 45 49 29M61 21Q81 11 104 12M142 23Q154 29 162 38"/>
      <g fill="#e7a559">${spots([[16,84,2,3],[29,151,3,2,44],[47,170,2,2],[125,186,4,2,-18],[182,130,2,3],[176,56,2,3,-30],[124,15,3,2],[40,39,2,2]])}</g>
      <g fill="#f7ce91">${spots([[62,61,4,3],[68,67,2,2],[130,123,5,3,-20],[141,118,2,2],[74,147,3,2],[119,44,3,2]])}</g>`),

    'pizza/sauce': sheet(200,`
      <path fill="#ef4831" stroke="#ca3626" stroke-width="2" d="M100 20C119 17 132 27 145 32S163 52 170 62S177 86 180 98S173 125 171 134S150 159 142 166S112 182 96 179S67 176 54 165S30 146 28 133S17 113 20 94S25 68 33 55S55 30 68 29S84 19 100 20Z"/>
      <g fill="none" stroke="#ff7850" stroke-width="6">
        <path d="M33 80C49 24 129 10 161 72M164 117C153 166 85 188 46 137M60 115C36 65 126 32 141 90S65 135 86 99"/>
      </g><g fill="#c93224">${spots([[50,89,4,3],[70,43,5,3,-25],[127,49,4,3],[156,98,5,4],[96,151,6,3],[55,134,3,3],[109,91,7,4,35]])}</g>`),

    'pizza/cheese': sheet(200,`
      <path fill="#ffdf60" stroke="#ffb52f" stroke-width="1.7" fill-rule="evenodd" d="M99 24C120 17 121 36 135 34S144 55 158 55S165 77 173 86S167 107 174 116S157 133 157 144S133 149 129 163S109 168 101 175S83 162 70 166S56 146 43 145S39 125 28 120S34 99 25 89S42 72 40 60S61 55 65 40S87 36 99 24Z
        M62 65c-8-7-14 7-5 9s11-4 5-9ZM131 82c9-4 12 7 5 9s-12-5-5-9ZM82 139c-3-8 12-10 11-3s-9 9-11 3ZM147 120c-5-5-10 3-5 6s10-1 5-6ZM95 49c-3-5-11 0-6 5s9 0 6-5Z"/>
      <g fill="#fff3a0">${spots([[54,100,16,8,-40],[81,84,11,6,23],[119,54,14,7,30],[111,121,15,9,-30],[72,119,9,6],[115,151,8,5],[149,72,8,4,50],[101,102,5,4]])}</g>
      <path stroke="#fff7bf" stroke-width="4" fill="none" d="M68 52q2-10 11-10M101 37q6-6 13-2M37 111q0 5 6 6M53 135l7 5M153 99q6 2 5 9"/>`),

    'pizza/yakime': sheet(200,`
      <circle cx="100" cy="100" r="88" stroke="#ed7917" stroke-width="15" fill="none" opacity=".54"/>
      <g opacity=".74" fill="#ac4818">
        ${[3,29,66,91,124,150,184,212,231,265,301,334].map((a,i)=>turn(a,
          spots([[100,12,i%3*2+5,2.8,i%2?5:-5],[111,14,2,1.6],[94,9,2,1.2]]))).join('')}
      </g>
      <g opacity=".67">${[[51,85,6],[84,59,5],[110,42,7],[147,64,4],[118,88,5],[80,107,8],[48,121,4],[70,145,6],[111,153,5],[134,124,7],[154,103,4],[101,121,3]].map(([x,y,r])=>
        `<g transform="translate(${x} ${y}) scale(${r/6})"><ellipse rx="8" ry="6" fill="#ff9c19"/>
          <path fill="#c85614" d="M-5 0Q-4-5 2-4T5 2Q-1 6-5 0Z"/><circle cx="8" cy="-6" r="2" fill="#df6710"/></g>`).join('')}</g>`),

    'pizza/cut': sheet(200,repeat(6,i=>turn(i*60,`
      <path stroke="#883c20" stroke-width="2.7" d="M100 100V4"/>
      <path stroke="#fff2b8" stroke-width="1.2" d="M102 96V6"/>`))),

    'pizza/tomato': svg(`
      <circle cx="50" cy="50" r="45" fill="#f53636" stroke="#972037" stroke-width="4"/>
      <circle cx="50" cy="50" r="36" fill="#ff9980" stroke="none"/>
      ${repeat(3,i=>`<g transform="rotate(${120*i} 50 50)" stroke="none">
        <path fill="#cf2133" d="M26 33Q24 28 34 23Q50 15 66 23Q76 28 74 33L57 43Q50 38 43 43Z"/>
        <path stroke="#ffe28d" stroke-width="5" d="M38 30l3 3m9-6v4m12-1-3 3"/></g>`)}
      <circle cx="50" cy="50" r="8" stroke="none" fill="#ffdd9b"/>
      <path d="M15 36Q19 24 31 17" fill="none" stroke="#fff3db" stroke-width="4"/>`),

    'pizza/piman': svg(`
      <path fill="#57c943" stroke="#11663e" stroke-width="4" fill-rule="evenodd" d="M50 13C76-6 105 28 87 51C104 77 72 104 50 87C23 105-4 74 13 51C-5 27 25-5 50 13Z
        M50 32C36 14 14 32 32 50C15 66 33 85 50 68C66 85 84 65 68 50C85 33 65 15 50 32Z"/>
      <path stroke="#bded64" stroke-width="5" fill="none" d="M16 37Q16 13 37 16M61 18Q74 12 83 28M18 63Q15 73 27 81M81 62Q86 75 69 82"/>`),

    'pizza/kinoko': svg(`
      <g transform="rotate(-18 50 50)" stroke="#643629" stroke-width="4">
        <path fill="#a75a39" d="M7 49C7-6 93-6 93 49Q93 65 64 63H36Q7 65 7 49Z"/>
        <path fill="#63382e" d="M12 52Q50 30 88 52Q85 64 50 60Q15 64 12 52Z"/>
        <path fill="#fff1d4" d="M15 46C20 6 79 6 85 46Q66 39 60 46Q57 59 67 78Q72 91 50 91T33 78Q43 59 40 46Q34 39 15 46Z"/>
        <path stroke="#dfb88c" fill="none" d="M47 62l-3 16M54 71l2 10"/>
        <path stroke="#fffefa" stroke-width="6" fill="none" d="M30 34Q36 25 48 25"/>
      </g>`),

    'pizza/ebi': svg(`
      <g stroke="#a33436" stroke-width="3.8">
        <path fill="#ff5742" d="M56 70Q61 51 83 51Q90 51 82 65Q99 66 94 73Q79 89 57 81Z"/>
        <path fill="#ffb6a1" d="M65 66Q57 60 47 63C29 64 32 40 46 42Q53 42 59 50C71 64 96 44 85 26C69 0 25 4 12 33C-4 68 29 103 65 82Q72 75 65 66Z"/>
        <path fill="#fff4df" d="M49 42Q48 22 69 13L56 9Q37 16 37 44ZM34 50Q22 41 11 42L9 53Q22 52 35 59ZM40 62Q30 69 28 83L39 88Q39 76 49 64Z" stroke="none"/>
        <path fill="none" d="M45 40Q45 21 62 12M34 54Q24 46 10 47M45 64Q35 72 34 85M66 69l13-4"/>
        <path stroke="#fff8ed" stroke-width="5" d="M21 33q5-10 14-12M64 23l7 6"/>
      </g>`),

    'pizza/sarami': svg(`
      <circle cx="50" cy="50" r="44" fill="#92223b" stroke="#651f34" stroke-width="4"/>
      <circle cx="50" cy="50" r="38" fill="#cd3846" stroke="#f47764"/>
      <g stroke="none" fill="#ffceab">${spots([[31,30,6,4,-45],[54,24,4,4],[70,37,5,7,-42],[47,44,5,6,30],[24,54,4,5],[40,70,6,4,35],[62,63,6,5,-20],[75,55,3,3],[56,78,3,2]])}</g>
      <path stroke="#95263a" stroke-width="5" d="M37 50h1M58 39h2M51 59h1M68 73h1M39 21h1"/>`),

    'pizza/corn': svg(`<g stroke="#ae5516" stroke-width="3.6">
      ${kernel(33,23,-16)}${kernel(68,26,19)}${kernel(19,55,-12)}
      ${kernel(80,58,13)}${kernel(50,51,6)}${kernel(44,80,-9)}
    </g>`),

    'pizza/otama': svg(`
      <path fill="#a0c3d5" d="M45 55L81 7Q87 0 94 7Q98 12 92 18L51 65Z"/>
      <path stroke="#f6ffff" d="M56 47L86 10"/>
      <path fill="#3ab9b4" d="M63 28L81 6Q87 0 94 7Q99 12 93 19L74 39Z"/>
      <circle cx="87" cy="12" r="3" fill="#fff" stroke="none"/>
      <path fill="#96b4cc" d="M5 57H70C70 106 5 106 5 57Z"/>
      <ellipse cx="37.5" cy="56" rx="33" ry="23" fill="#ecfaff"/>
      <ellipse cx="37.5" cy="58" rx="27" ry="16" fill="#ed4130" stroke="#bc3825" stroke-width="2"/>
      <path fill="none" stroke="#ffad70" stroke-width="5" d="M18 56Q22 49 35 49"/>
      <path fill="none" stroke="#d9faff" d="M17 77l7 6"/>`),

    'pizza/hono': fire,
    'pizza/kama_icon': svg(`
      <path fill="#e46a41" d="M5 80V60C5-4 95-4 95 60V80Z"/>
      <path fill="none" stroke="#ffba78" d="M7 52H93M18 28H82M50 12V28M30 28V44M70 28V44"/>
      <path fill="#ffbd73" d="M13 81V62C13 12 87 12 87 62V81Z"/>
      <path fill="#532d32" d="M23 81V62C23 26 77 26 77 62V81Z"/>
      <path fill="none" stroke="#ad5038" d="M50 26v9M24 37l7 7M76 37l-7 7M14 61h8M78 61h8"/>
      <g transform="translate(28 37) scale(.44)">${flame}</g>
      <rect x="3" y="78" width="94" height="12" rx="5" fill="#ffac66"/>`),

    'pizza/kama': sheet(400,`
      <path fill="#c9714e" fill-rule="evenodd" d="M0 0H400V400H0ZM50 200a150 150 0 1 0 300 0a150 150 0 1 0-300 0Z"/>
      <g fill="none" stroke="#ad543f" stroke-width="4" opacity=".48">
        <path d="M8 46H103M297 46H392M8 92H70M330 92H392M8 138H43M357 138H392
          M8 262H43M357 262H392M8 308H70M330 308H392M8 354H103M297 354H392
          M61 7V46M26 46V92M334 7V46M375 46V92M26 308V354M61 354V393M375 308V354M334 354V393"/>
      </g>
      <circle cx="200" cy="200" r="171" stroke="#823c32" stroke-width="42" fill="none"/>
      ${repeat(24,i=>`<g transform="rotate(${i*15} 200 200)">
        <path fill="${['#f3985d','#e98051','#ffab69','#ec8851'][i%4]}" d="M177 16Q177 12 181 12Q200 10 219 12Q223 12 223 16L218 41Q218 45 214 45Q200 44 186 45Q182 45 182 41Z"/>
        <path stroke="#ffd297" stroke-width="4" d="M182 18Q198 16 215 18"/>
        <path stroke="#bf5937" stroke-width="4" d="M186 41Q200 40 214 41"/>
      </g>`)}
    `),
  });
})();

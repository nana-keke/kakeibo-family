(() => {
  const svg = (width, height, body) => `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#293953" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;

  const pane = (x, y) => `<g transform="translate(${x} ${y})">
    <rect x="-36" y="-31" width="72" height="62" rx="10" fill="#fffdf1"/>
    <rect x="-30" y="-25" width="60" height="51" rx="6" fill="#47799d" stroke="#335575" stroke-width="2"/>
    <path fill="#629fc1" stroke="none" d="M-29 1L-5-24H13L-29 19ZM-19 25L28-22V-8L-5 25Z"/>
    <path stroke="#fffdf1" stroke-width="5" d="M0-26V26M-30-8H30"/>
    <rect x="-40" y="26" width="80" height="9" rx="4.5" fill="#fffbdd"/>
  </g>`;

  const wheel = x => `<g transform="translate(${x} 79)">
    <circle r="15" fill="#44536b" stroke-width="4"/>
    <circle r="8.5" fill="#fffaf0" stroke-width="2.5"/>
    <circle r="3.5" fill="#96afc5" stroke="none"/>
  </g>`;

  const cloud = x => `<g transform="translate(${x} 140)">
    <path fill="#fff" stroke="#699bc6" d="M-21 16C-40 16-39-9-22-9C-20-31 12-34 17-13C37-17 43 16 22 16Z"/>
    <path fill="none" stroke="#ceefff" stroke-width="5" d="M-24 8Q-21 10-15 10H19"/>
  </g>`;

  window.ART = Object.assign(window.ART || {}, {
    'shobo/bg': `<svg viewBox="0 0 375 667" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="375" height="667" fill="#bceeff"/>
      <g fill="#f4fcff">
        <path d="M0 126Q7 119 20 120C26 91 66 94 70 121Q96 117 100 139Q101 147 87 147H0Z"/>
        <path d="M375 184H291C268 184 276 159 294 160C297 143 314 138 326 145C336 115 373 125 375 148Z"/>
        <path d="M0 280Q21 263 38 282Q61 279 63 296H0Z"/>
      </g>
      <path fill="#a5dfe2" d="M0 412Q69 341 153 407T298 398Q340 363 375 378V543H0Z"/>
      <path fill="#b9dbe9" d="M0 374H42V417H73V390H126V432H251V401H303V424H322V362H366V400H375V524H0Z"/>
      <path stroke="#e2f2f5" stroke-width="11" stroke-dasharray="9 7" d="M3 390H40M3 410H40M331 379H363M331 400H363M331 421H363"/>
      <path fill="#d4e6eb" d="M0 444H59V480H267V452H312V435H375V523H0Z"/>
      <path stroke="#a7cfdb" stroke-width="12" stroke-dasharray="11 8" d="M8 462H56M320 453H375M320 475H375"/>
      <path fill="#9fdca5" d="M0 483Q23 460 45 492Q69 479 84 500H293Q313 469 340 491Q352 464 375 471V539H0Z"/>
      <path fill="#c8eb9c" d="M0 511Q37 492 87 513H275Q326 489 375 508V550H0Z"/>
      <path fill="#b2c5d4" d="M0 535H375V667H0Z"/>
      <path stroke="#edf2e8" stroke-width="9" d="M0 536H375"/>
      <path stroke="#f5f6e7" stroke-width="7" stroke-linecap="round" stroke-dasharray="38 32" d="M-7 615H382"/>
    </svg>`,

    'shobo/tatemono': svg(300, 340, `
      <path fill="#ffda85" stroke-width="4" d="M13 55H287V338H13Z"/>
      <path fill="#edb661" stroke="none" d="M15 57H285V75H15ZM15 324H285V336H15Z"/>
      <path fill="#ffe9ac" stroke="none" d="M121 75H179V336H121Z"/>
      <g fill="#fff1bf" stroke="#bd8144" stroke-width="2.5">
        <rect x="9" y="152" width="282" height="9" rx="4"/>
        <rect x="9" y="240" width="282" height="9" rx="4"/>
      </g>
      <path fill="#36bdb2" stroke-width="4" d="M7 54L36 10Q40 4 49 4H251Q260 4 264 10L293 54Z"/>
      <path stroke="#239997" stroke-width="5" d="M69 12L52 50M108 12L100 50M150 12V50M192 12L200 50M231 12L248 50"/>
      <path stroke="#96ede0" stroke-width="5" d="M47 12H253"/>
      <rect x="3" y="51" width="294" height="15" rx="7" fill="#78e3cd" stroke-width="4"/>
      ${[112, 200, 288].map(y => pane(75, y) + pane(225, y)).join('')}
      <circle cx="150" cy="112" r="23" fill="#43c4bb"/>
      <circle cx="150" cy="112" r="17" fill="#fffdf1" stroke="none"/>
      <path fill="none" stroke-width="4" d="M150 101V112L159 117"/>
      <g fill="#79cdd7">
        <rect x="136" y="179" width="28" height="42" rx="14"/>
        <path stroke="#fffbea" d="M138 200H162M150 181V219"/>
      </g>
      <path fill="#269e9c" stroke-width="4" d="M123 338V285A27 27 0 0 1 177 285V338Z"/>
      <path fill="#a7eff3" d="M130 289V285A20 20 0 0 1 170 285V289Z"/>
      <path d="M150 290V336"/>
      <g fill="#ffdf63" stroke-width="2">
        <circle cx="142" cy="312" r="4"/><circle cx="158" cy="312" r="4"/>
      </g>`),

    'shobo/shobosha': svg(160, 100, `
      <path fill="#b8cfde" d="M43 35L50 17H70L77 35Z"/>
      <circle cx="60" cy="18" r="10" fill="#ffbf34"/>
      <rect x="37" y="28" width="46" height="9" rx="4" fill="#e3eff4"/>
      <rect x="4" y="35" width="100" height="44" rx="7" fill="#f44840"/>
      <path stroke="#fff6d9" stroke-width="5" d="M7 69H99"/>
      <rect x="14" y="42" width="37" height="20" rx="3" fill="#def2f2"/>
      <path stroke-width="2.5" d="M20 49H45M20 55H45"/>
      <circle cx="74" cy="55" r="15" fill="#fff2c5"/>
      <path fill="none" d="M89 55Q89 65 77 65C60 65 60 47 74 47C84 47 83 58 76 58H73"/>
      <path fill="#f44840" d="M109 26L110 16C111 6 129 6 130 16L131 26Z"/>
      <path stroke="#ffd4b8" d="M115 18L116 15"/>
      <path fill="#f44840" d="M97 79V34Q97 25 106 25H132Q141 25 144 33L155 56V71Q155 79 147 79Z"/>
      <path fill="#96e2ef" d="M110 54V38Q110 33 115 33H137L147 54Z"/>
      <path stroke="white" stroke-width="4" d="M120 48L127 39"/>
      <path d="M106 62H113"/>
      <path fill="#fff4a9" stroke-width="2.5" d="M155 60H147A5 5 0 0 0 147 70H155Z"/>
      <rect x="140" y="73" width="18" height="8" rx="3" fill="#d5e4ee"/>
      ${wheel(33)}${wheel(125)}`),

    'shobo/nozzle': svg(60, 30, `
      <path fill="#d5e4ee" d="M10 5L48 10V20L10 25Z"/>
      <path stroke="#fff" stroke-width="2.5" d="M18 10L41 13"/>
      <rect x="43" y="7" width="15" height="16" rx="3" fill="#ffbf34"/>
      <path d="M52 8V22"/>
      <circle cx="10" cy="15" r="8.4" fill="#f44840"/>
      <circle cx="10" cy="15" r="3.5" fill="#fff2c5" stroke="none"/>`),

    'shobo/hi': svg(100, 100, `
      <path fill="#ff7024" stroke="#dc3926" stroke-width="4" d="M50 98
        C20 98 5 80 8 59C10 46 20 42 19 30Q19 25 24 28Q34 34 34 46
        C48 35 36 20 49 5Q54 0 56 7C59 22 79 28 72 50
        Q81 46 82 38Q83 33 87 38C104 69 84 98 50 98Z"/>
      <path fill="#ffdb38" stroke="none" d="M50 94C28 94 18 76 25 58Q26 54 29 58Q34 66 39 65
        C36 49 53 46 52 30Q52 25 56 30C71 47 57 55 65 66Q72 65 76 55Q78 51 80 57C86 78 70 94 50 94Z"/>
      <path fill="#fff6ab" stroke="none" d="M50 93C37 93 34 82 43 73Q48 68 49 61Q50 58 53 62C57 70 66 75 63 84Q60 93 50 93Z"/>`),

    'shobo/niji': svg(300, 160, `
      <g fill="none" stroke-width="13" stroke-linecap="butt">
        ${['#ff6475', '#ffa640', '#ffe254', '#62d48b', '#43c9ec', '#9585eb'].map((color, i) => {
          const r = 131 - i * 12;
          return `<path stroke="${color}" d="M${150-r} 140A${r} ${r} 0 0 1 ${150+r} 140"/>`;
        }).join('')}
      </g>
      ${cloud(48)}${cloud(252)}`),

    'shobo/suiteki': svg(100, 100, `
      <path fill="#32baff" stroke="#2269b2" stroke-width="5" d="M50 4C45 4 42 14 32 26
        C20 41 12 50 12 63C12 82 29 96 50 96S88 82 88 63C88 48 76 35 67 25C58 14 55 4 50 4Z"/>
      <path fill="#168be2" stroke="none" d="M18 68C35 92 77 81 82 51C94 94 29 111 18 68Z"/>
      <path fill="none" stroke="#e8fcff" stroke-width="9" d="M29 59Q30 51 40 40"/>
      <circle cx="31" cy="71" r="4" fill="#e8fcff" stroke="none"/>`)
  });
})();

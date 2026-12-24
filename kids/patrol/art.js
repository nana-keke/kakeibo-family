(() => {
  const ink = '#293953';
  const svg = (body, w=100, h=100) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const nopo = {
    skin: '#ffdbad', shirt: '#ff6863', sx: .65, sy: .72, shoulder: 68, waist: 16,
    hat: `
      <path fill="#ef514f" d="M11 43Q8 4 49 5Q87 4 89 43Z"/>
      <path stroke="#ffaaa0" stroke-width="5" fill="none" d="M27 26Q28 19 34 15M46 23L47 12M66 24L63 14"/>
      <path fill="#ff7966" d="M10 29Q46 21 89 28Q96 30 92 44Q48 37 9 45Q4 34 10 29Z"/>`,
    chin: 'M13 47Q14 18 50 18T87 47L84 69Q80 96 50 96T16 69Z',
    pout: 'M39 84Q48 74 59 82'
  };
  const maru = {
    skin: '#ffc194', shirt: '#d18aff', sx: .84, sy: .83, shoulder: 77, waist: 30,
    hat: `
      <path fill="#bf70fa" d="M8 64C-1 27 17 5 50 5S101 27 92 64Q86 40 70 36Q49 42 30 36Q14 41 8 64Z"/>
      <path fill="none" stroke="#fff5d9" stroke-width="4" d="M14 37C13 15 40 10 38 24C37 32 25 30 30 24M49 12C69 9 76 29 63 29Q53 28 59 21M79 21Q86 26 87 36"/>
      <path fill="#d18aff" d="M78 82Q99 63 97 82Q96 88 84 88Q93 99 77 96L72 87Z"/>
      <circle fill="#e6b1ff" cx="76" cy="86" r="6"/>`,
    chin: 'M10 53Q10 19 50 19T90 53C105 84 77 94 50 94S-5 84 10 53Z',
    pout: 'M39 81Q44 76 50 81Q56 76 61 81'
  };
  const chibi = {
    skin: '#ffe0b3', shirt: '#ffb934', sx: .78, sy: .95, shoulder: 87, waist: 17,
    hat: `
      <path fill="#ffb329" d="M11 48Q6 8 45 7Q79 2 86 33Z"/>
      <path fill="#fff19a" stroke="none" d="M36 10Q47 7 55 9Q43 15 44 32L29 35Q28 21 36 10Z"/>
      <path fill="#ffdb55" d="M11 39Q54 22 89 26Q105 30 91 37Q51 36 12 48Z"/>
      <path fill="#82462e" d="M28 43L18 53L15 46ZM65 39Q68 48 81 47L76 38Z"/>`,
    chin: 'M10 53Q11 22 49 22T90 53Q96 92 50 92T10 53Z',
    pout: 'M43 80Q50 75 57 81L54 85Q46 86 43 80Z'
  };

  const mirrored = part => part + `<g transform="translate(100 0) scale(-1 1)">${part}</g>`;
  const head = (person, pose) => {
    const found = pose === 'found', sorry = pose === 'sorry';
    return `
      <g fill="${person.skin}">
        ${mirrored('<ellipse cx="11" cy="59" rx="8" ry="10"/>')}
        <path d="${person.chin}"/>
      </g>
      ${person.hat}
      <g transform="translate(0 ${sorry ? 5 : 0})">
        <path fill="#303347" stroke="none" d="M11 50Q27 42 50 47Q73 42 89 50L86 61Q72 74 55 64Q50 60 45 64Q28 74 14 61Z"/>
        ${mirrored(`
          <ellipse fill="#ff9183" stroke="none" cx="25" cy="72" rx="7" ry="4"/>
          ${sorry ? '<path stroke="#fff5d6" fill="none" stroke-width="4" d="M27 55Q33 62 40 55"/>' : `
            <g stroke="none">
              <ellipse fill="white" cx="34" cy="56" rx="9" ry="${found ? 10 : 7}"/>
              <circle fill="#25293c" cx="36" cy="${found ? 56 : 59}" r="4.8"/>
              <circle fill="white" cx="35" cy="${found ? 54 : 57}" r="1.6"/>
            </g>`}
          <path fill="none" d="${found ? 'M27 42Q32 37 38 41' : 'M26 46Q34 46 40 41'}"/>`)}
        <ellipse fill="#ff9776" stroke-width="2.4" cx="50" cy="66" rx="${person === maru ? 9 : 6}" ry="5"/>
        ${found ? `
          <ellipse fill="#652f41" cx="50" cy="81" rx="7" ry="8"/>
          <ellipse fill="#ff9292" stroke="none" cx="50" cy="85" rx="4.6" ry="2.6"/>`
          : `<path fill="none" stroke-width="3.7" d="${sorry ? 'M43 78Q50 73 57 78' : person.pout}"/>`}
      </g>`;
  };

  const figure = (person, sorry = false) => {
    const { skin, shirt, sx, sy, shoulder: y, waist: w } = person;
    const foot = person === maru ? 34 : 39;
    const palm = y - 16;
    const hem = person === nopo ? 109 : 119;
    return svg(`
      ${mirrored(`
        <path fill="#526087" d="M${foot-7} ${hem-6}h17L${foot+8} 132h-17Z"/>
        <path fill="#41405b" d="M${foot-9} 126q-11 4-7 11q4 2 23 1l1-11Z"/>
        <path stroke="#fff0bc" stroke-width="2.5" d="M${foot-10} 131h5"/>`)}
      ${sorry ? '' : mirrored(`
        <path fill="${shirt}" d="M39 ${y}Q25 ${y+1} 23 ${palm+3}L11 ${palm+5}Q12 ${y+15} 37 ${y+15}Z"/>
        `)}
      <path fill="${shirt}" d="M36 ${y}Q${50-w-3} ${y+5} ${50-w} ${hem}Q50 ${hem+8} ${50+w} ${hem}Q${50+w+3} ${y+5} 64 ${y}Z"/>
      <path fill="none" stroke="#fff5d9" stroke-width="6" d="M${54-w} ${hem-17}q${w-4} 4 ${2*w-8} 0M${54-w} ${hem-5}q${w-4} 4 ${2*w-8} 0"/>
      ${sorry ? mirrored(`
        <path fill="${shirt}" d="M${51-w} ${y+6}Q${39-w} ${hem-10} 37 ${hem+1}L42 ${hem-11}L${59-w} ${y+13}"/>
        <ellipse fill="${skin}" cx="43" cy="${hem-3}" rx="7" ry="8" transform="rotate(-25 43 ${hem-3})"/>`) : ''}
      <g transform="translate(50 ${sorry ? 10 : 1}) scale(${sx} ${sy}) translate(-50 0)" stroke-width="4">
        ${head(person, sorry ? 'sorry' : 'found')}
      </g>
      ${sorry ? '' : mirrored(`
        <path fill="${skin}" transform="translate(10 ${palm})" d="M2 6C-2 0 0-10 4-8Q7-13 10-8Q15-10 13-1Q20-5 17 2L13 7Z"/>`)}
    `, 100, 140);
  };

  const house = (x, y, scale, wall, roof) => `
    <g transform="translate(${x} ${y}) scale(${scale})" stroke="#354e80" stroke-width="2.7" stroke-linejoin="round">
      <rect x="25" y="-114" width="15" height="38" rx="2" fill="${wall}"/>
      <path fill="${wall}" d="M-49 0V-72L0-111L49-72V0Z"/>
      <path fill="#3f5694" opacity=".32" stroke="none" d="M-48-56L0-94L48-56V-72L0-110L-48-72Z"/>
      <path fill="${roof}" d="M-58-74L-5-118Q0-122 5-118L58-74Q64-64 53-62L0-103L-53-62Q-64-64-58-74Z"/>
      <path stroke="#adcbff" stroke-width="3" fill="none" d="M-54-74L0-117L54-74"/>
      <circle cy="-77" r="9" fill="#ffe8a2"/>
      <path fill="#475689" d="M-12 0V-35A12 12 0 0 1 12-35V0Z"/>
      <circle cx="6" cy="-19" r="2.2" stroke="none" fill="#ffd184"/>
      ${[-31,31].map(dx => `<g transform="translate(${dx} -34)">
        <rect x="-16" y="-20" width="32" height="40" rx="9" stroke="none" fill="#ffe09b" opacity=".18"/>
        <rect x="-11" y="-15" width="22" height="30" rx="4" fill="#ffdb8a"/>
        <path d="M0-14V14M-11-3H11" stroke-width="2"/>
        <path d="M-13 16H13" stroke="#c2d9fa" stroke-linecap="round"/>
      </g>`).join('')}
    </g>`;

  const shadow = (rx, ry=5) => `<ellipse cx="50" cy="${100-ry}" rx="${rx}" ry="${ry}"
    fill="#203b5a" opacity=".36" stroke="none"/>`;
  const wheel = x => `<g transform="translate(${x} 92)">
    <circle r="16.3" fill="#35435a"/>
    <circle r="10" fill="#e4f4ff" stroke-width="2.5"/>
    <circle r="4" stroke="none" fill="#839cbd"/>
  </g>`;

  window.ART = Object.assign(window.ART || {}, {
    'patrol/nopo': figure(nopo),
    'patrol/nopo_kao': svg(head(nopo, 'seat')),
    'patrol/nopo_gomen': figure(nopo, true),
    'patrol/maru': figure(maru),
    'patrol/maru_kao': svg(head(maru, 'seat')),
    'patrol/maru_gomen': figure(maru, true),
    'patrol/chibi': figure(chibi),
    'patrol/chibi_kao': svg(head(chibi, 'seat')),
    'patrol/chibi_gomen': figure(chibi, true),

    'patrol/bg': `<svg viewBox="0 0 375 667" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="375" height="667" fill="#273976"/>
      <path fill="#324c95" d="M0 94Q195 18 375 83V240H0Z"/>
      <path fill="#4665ae" d="M0 130Q165 68 375 110V240H0Z"/>
      <circle cx="226" cy="72" r="55" fill="#fff8c9" opacity=".07"/>
      <circle cx="226" cy="72" r="40" fill="#fff8c9" opacity=".13"/>
      <circle cx="226" cy="72" r="29" fill="#fff4bb"/>
      <path fill="#ffe49b" d="M199 62Q204 99 250 87A29 29 0 0 1 199 62Z"/>
      <g fill="#fff4bd">
        ${[[85,76,4],[137,37,5],[174,94,3],[289,51,3],[318,106,5],[49,123,3]].map(([x,y,r]) =>
          `<path transform="translate(${x} ${y}) scale(${r})" d="M0-1.5Q.1-.1 1 0Q.1.1 0 1.5Q-.1.1-1 0Q-.1-.1 0-1.5"/>`).join('')}
        <path stroke="#daeaff" stroke-width="3" stroke-linecap="round" d="M58 40h.1M111 98h.1M170 56h.1M265 22h.1M285 91h.1M344 72h.1M104 24h.1"/>
      </g>
      <path fill="#567bb7" d="M0 155Q58 114 118 163Q207 99 264 151Q334 115 375 132V245H0Z"/>
      <path fill="#36558b" d="M0 190V137H40V169H104V140H137V164H233V129H269V161H343V146H375V239H0Z"/>
      <path fill="#35758a" d="M0 203Q31 166 85 201T174 188T271 194T375 177V262H0Z"/>
      ${house(24,226,1.12,'#859ed4','#5269a7')}
      ${house(330,223,1.08,'#8995cf','#735e9c')}
      ${house(111,220,.79,'#789bc9','#47639a')}
      ${house(197,232,.97,'#a8b9e1','#8569a6')}
      <path fill="#438f98" d="M0 224Q101 215 185 229Q282 213 375 224V515H0Z"/>
      <path fill="#56a3a4" d="M0 321Q86 296 188 317T375 307V503H0Z"/>
      <path fill="#92b8cf" d="M185 230H209C270 300 132 314 221 392L276 507H96L163 393C117 310 230 289 185 230Z"/>
      <path fill="none" stroke="#759fbd" stroke-width="2" d="M194 257H223M179 303L213 306M151 352H195M163 393H221"/>
      <path fill="#8baac7" d="M0 412Q182 397 375 412V514H0Z"/>
      <path stroke="#7395b8" stroke-width="2" fill="none" d="M0 452H375M60 408L34 452M197 405L198 452M319 408L342 452M126 452L115 506M264 452L276 506"/>
      <g fill="none" stroke="#86c7bb" stroke-width="3" stroke-linecap="round">
        <path d="M25 294l-3-5m9 4 3-8M142 310l-4-6m10 5 3-5M345 358l-4-6m11 5 3-8M42 391l-4-6m10 5 3-4"/>
      </g>
      <path fill="#4a628e" d="M0 507H375V667H0Z"/>
      <path stroke="#617fa8" stroke-width="12" d="M0 509H375"/>
      <path stroke="#bed9e8" stroke-width="6" d="M0 503H375"/>
      <path stroke="#99b4d2" stroke-width="6" stroke-dasharray="49 33" d="M0 654H375"/>
      <ellipse cx="190" cy="634" rx="121" ry="10" fill="#364d78"/>
    </svg>`,


    // 奥の庭。丸いしげみと、手紙の絵が付いたポスト。
    'patrol/kage1': svg(`
      ${shadow(49,6)}
      <g transform="translate(0 -3)">
      <path fill="#288782" d="M18 96C-2 93-2 63 14 58Q10 36 32 37C41 17 74 24 76 44Q96 42 94 65C104 87 88 98 73 97Z"/>
      <path fill="#42b699" stroke="none" d="M9 70Q10 61 18 60Q14 37 35 40C44 21 71 29 73 48Q92 45 92 66Q79 58 72 70Q57 52 43 71Q30 55 21 74Z"/>
      <path fill="none" stroke="#96e0bd" stroke-width="4" d="M41 40Q48 31 59 35M21 51Q23 46 28 46"/>
      <path fill="none" stroke="#20686d" d="M29 78q5 8 10 0M57 84q5 7 10-2M66 54q4 6 8 0"/></g>
      <path stroke="#73ccaa" d="M11 94l-5-7m9 7 2-6M85 95l5-6"/>`),
    'patrol/kage2': svg(`
      ${shadow(49,7)}
      <rect x="21" y="22" width="58" height="73" rx="7" fill="#c84960"/>
      <rect x="16" y="88" width="68" height="10" rx="4" fill="#536589"/>
      <path fill="#f26968" d="M13 42V26Q13 6 34 6H66Q87 6 87 26V42Q87 48 81 48H19Q13 48 13 42Z"/>
      <path fill="none" stroke="#ffb59c" stroke-width="5" d="M21 23Q23 13 35 13H62"/>
      <rect x="25" y="26" width="50" height="10" rx="4" fill="#493952"/>
      <rect x="33" y="56" width="34" height="23" rx="4" fill="#fff6db"/>
      <path fill="none" stroke-width="2.5" d="M35 59L50 70L65 59"/>
      <path stroke="#81d4af" stroke-width="4" d="M13 94l-6-8m10 8 1-6M86 94l6-9"/>`),

    // 木箱と庭木。
    'patrol/kage3': svg(`
      ${shadow(50,6)}
      <g transform="translate(2 0) scale(.96)">
      <rect x="7" y="26" width="86" height="72" rx="5" fill="#b67955"/>
      <path stroke="#86543e" d="M35 33V90M64 33V90"/>
      <path fill="#f3bc79" d="M12 79L77 30H90V42L26 91H12Z"/>
      <rect x="7" y="26" width="12" height="68" rx="3" fill="#de9966"/>
      <rect x="81" y="26" width="12" height="68" rx="3" fill="#de9966"/>
      <rect x="4" y="22" width="92" height="15" rx="4" fill="#ffd394"/>
      <rect x="4" y="83" width="92" height="15" rx="4" fill="#eaa971"/>
      <path stroke-width="4" d="M13 30h.1M86 30h.1M13 90h.1M86 90h.1"/></g>
      <path stroke="#90d7b3" d="M8 95l-6-7m10 7 1-5M92 95l6-8"/>`),
    'patrol/kage4': svg(`
      ${shadow(29,5)}
      <g stroke-width="2.4">
      <path fill="#b67b55" d="M42 56H58L57 74L67 64L71 69L58 83Q58 90 65 95Q50 98 35 95Q43 89 42 79L30 67L35 62L43 70Z"/>
      <path fill="none" stroke="#86543e" d="M48 77Q49 86 46 90M53 84v4"/>
      <path stroke="#93d8b6" d="M32 95l-4-5m8 5 1-4M66 95l5-6"/>
      </g>
      <g transform="translate(8 0) scale(.84 .81)">
      <path fill="#217c79" d="M11 54C0 30 15 21 24 21C31-4 73-2 78 24Q98 31 89 51C103 73 80 89 63 81Q50 90 35 81C11 89-3 66 11 54Z"/>
      <path fill="#3da391" stroke="none" d="M12 51Q4 27 27 24C32 0 71 3 75 27Q95 31 86 51Q74 61 64 51Q48 66 34 50Q22 61 12 51Z"/>
      <path fill="none" stroke="#84d3b6" stroke-width="5" d="M34 22Q39 11 54 12M19 39Q19 34 25 33"/>
      <path fill="none" stroke="#20686d" d="M26 66q6 7 11 0M56 39q5 7 10-1M66 69q4 5 8-1"/></g>`),

    // 歩道のベンチとふた付きのごみ箱。
    'patrol/kage5': svg(`
      ${shadow(49,6)}
      <g fill="#52658a">
        <rect x="12" y="31" width="10" height="67" rx="3"/>
        <rect x="78" y="31" width="10" height="67" rx="3"/>
      </g>
      <rect x="6" y="27" width="88" height="43" rx="6" fill="#de885f"/>
      <rect x="6" y="27" width="88" height="20" rx="5" fill="#ffb87e"/>
      <path stroke="#ffe2ac" d="M13 33H84"/>
      <path stroke-width="3.7" d="M17 39h.1M83 39h.1M17 56h.1M83 56h.1"/>
      <path fill="#ffd299" d="M8 65H92L97 75V80H3V75Z"/>
      <rect x="3" y="74" width="94" height="10" rx="3" fill="#c87556"/>`),
    'patrol/kage6': svg(`
      ${shadow(46,6)}
      <path fill="#5093d1" d="M12 25H88L81 91Q80 98 73 98H27Q20 98 19 91Z"/>
      <path fill="#346ca9" stroke="none" d="M15 31H85L79 91Q78 96 72 96H28Q22 96 22 90H65Q72 90 72 84L76 40H16Z"/>
      <path fill="none" stroke="#96dafa" stroke-width="5" d="M29 47L32 80M45 47L46 80M61 47L60 80"/>
      <rect x="36" y="4" width="28" height="15" rx="6" fill="#3d679a"/>
      <path fill="#84c7ef" d="M6 27L11 17Q13 12 20 12H80Q87 12 89 17L94 27Q95 33 89 33H11Q5 33 6 27Z"/>
      <path stroke="#def7ff" stroke-width="4" d="M20 18H75"/>`),


    // 横窓は車体のパスから抜き、後ろの顔が透けるようにする。
    'patrol/car': svg(`
      <rect x="72" y="3" width="38" height="17" rx="8" fill="#ff485e"/>
      <path stroke="#ffc5b2" stroke-width="3.5" fill="none" d="M78 10Q79 7 83 7H90"/>
      <path fill="#fffef8" fill-rule="evenodd" d="
        M7 82V55L12 31Q15 17 32 17H123Q134 17 141 26L164 55L182 59Q195 62 195 77V88Q195 94 186 94H16Q7 94 7 82Z
        M21 54L25 32Q26 25 34 25H119Q128 25 128 34V54Q128 61 121 61H28Q20 61 21 54Z"/>
      <path fill="#72b7db" d="M137 34Q137 30 140 34L159 58H141Q137 58 137 54Z"/>
      <path stroke="#c4efff" stroke-width="3" d="M141 42L141 51"/>
      <path fill="#293953" d="M7 73H194V88Q194 94 185 94H16Q7 94 7 83Z"/>
      <path stroke="#7588a0" stroke-width="3" d="M56 68H65M115 68H124"/>
      <rect x="4" y="60" width="10" height="16" rx="4" fill="#ff6570"/>
      <path fill="#ffdf72" d="M180 63Q194 63 195 77H184Q177 77 177 70Q177 65 180 63Z"/>
      <rect x="3" y="81" width="17" height="10" rx="4" fill="#adc2db"/>
      <rect x="177" y="82" width="21" height="10" rx="5" fill="#adc2db"/>
      ${wheel(42)}${wheel(153)}`, 200, 110),
  });
})();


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

  const car = (width, body) => `<svg viewBox="0 0 ${width} 60" xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;

  const flower = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path fill="#85cb80" d="M0 3Q-12 5-12-3Q-3-4 0 3Q5-5 12-4Q11 4 0 3Z"/>
    <path fill="#fffdeb" d="M-3-3a3 3 0 1 1 6 0A3 3 0 1 1 5 2A3 3 0 1 1 0 5A3 3 0 1 1-5 2A3 3 0 1 1-3-3Z"/>
    <circle r="2.5" fill="#ffcd56"/>
  </g>`;

  window.ART = Object.assign(window.ART || {}, {
    'senro/bg': `<svg viewBox="0 0 375 667" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="375" height="667" fill="#c9efaa"/>
      <g fill="#bce9a0">
        <path d="M0 0H124Q139 47 85 52C97 93 39 110 0 94ZM375 132C314 109 268 159 299 193C255 218 310 278 375 246Z"/>
        <path d="M0 348C36 324 89 351 69 390C122 411 68 466 0 448ZM375 552C341 542 308 564 314 591C243 581 217 631 242 667H375Z"/>
        <ellipse cx="161" cy="275" rx="40" ry="23"/>
        <ellipse cx="90" cy="589" rx="29" ry="16"/>
      </g>
      <g fill="#d6f4b4">
        <ellipse cx="251" cy="76" rx="38" ry="21"/>
        <ellipse cx="64" cy="203" rx="25" ry="14"/>
        <ellipse cx="266" cy="429" rx="47" ry="26"/>
        <ellipse cx="168" cy="513" rx="21" ry="12"/>
      </g>
      <path fill="none" stroke="#a3da8f" stroke-width="4" stroke-linecap="round"
        d="M68 32l3 5m5-1 3-7M175 97l2 5m6-1 4-6M330 53l3 5m5 0 3-8
        M18 155l3 5m5-1 3-6M229 194l3 5m5-1 2-7M326 222l3 5m5-1 4-6
        M86 291l3 5m5-1 3-7M260 329l3 5m5-1 3-6M29 419l3 5m6-1 2-7
        M154 389l3 5m5-1 4-6M343 468l2 5m5 0 4-8M75 515l3 5m5-1 3-7
        M229 569l3 5m5-1 3-6M132 635l3 5m5-1 2-7M304 627l3 5m5-1 4-6"/>
      <g opacity=".82">
        ${flower(27,73,1)}${flower(45,61,.65)}${flower(267,80,.8)}
        ${flower(346,169,1)}${flower(131,156,.72)}${flower(34,252,.9)}
        ${flower(177,276,.7)}${flower(52,376,1)}${flower(32,366,.65)}
        ${flower(341,355,.8)}${flower(245,433,.86)}${flower(316,538,.7)}
        ${flower(87,586,.85)}${flower(352,611,1)}${flower(332,600,.65)}
      </g>
    </svg>`,

    'senro/sentou': car(100, `
      <rect x="2" y="21" width="14" height="18" rx="4" fill="#64798e"/>
      <path fill="#ff5452" d="M18 2H60C81 2 98 14 98 30S81 58 60 58H18Q7 58 7 47V13Q7 2 18 2Z"/>
      <path fill="#ffcf39" stroke="none" d="M9 10H61Q76 10 88 18Q79 6 60 6H15Q11 6 9 10ZM9 50H61Q76 50 88 42Q79 54 60 54H15Q11 54 9 50Z"/>
      <rect x="14" y="12" width="41" height="36" rx="9" fill="#fff4ce" stroke-width="2.6"/>
      <path fill="#ffb32b" stroke="none" d="M24 19H35L47 30L35 41H24L35 30Z"/>
      <path fill="#62d7fa" d="M61 15Q61 10 67 11C85 14 85 46 67 49Q61 50 61 45Z"/>
      <path fill="#d6faff" stroke="none" d="M63 20L68 14Q72 16 74 19L63 32ZM63 37L76 22L77 26L63 42Z"/>
      <path d="M62 30H79" fill="none" stroke-width="2.6"/>
      <g fill="#fff68a" stroke-width="2.4">
        <circle cx="87" cy="20" r="5"/><circle cx="87" cy="40" r="5"/>
      </g>
      <path d="M92 28V32" stroke="#ffb19b" stroke-width="3"/>`),

    'senro/kyakusha': car(76, `
      <rect x="2" y="22" width="72" height="16" rx="4" fill="#64798e"/>
      <rect x="6" y="2" width="64" height="56" rx="12" fill="#ff5452"/>
      <rect x="12" y="7" width="52" height="46" rx="10" fill="#fff6d9" stroke-width="2.4"/>
      <path d="M9 20V40M67 20V40" stroke="#ffcf39" stroke-width="4"/>
      <path d="M12 9Q14 6 19 6M57 54Q62 54 64 51" fill="none" stroke="#ffa693" stroke-width="2.5"/>`),

    'senro/eki': svg(`
      <rect x="4" y="77" width="92" height="20" rx="5" fill="#dc955b"/>
      <rect x="4" y="73" width="92" height="16" rx="5" fill="#ffe5a1"/>
      <rect x="10" y="27" width="80" height="55" rx="4" fill="#fff5d3"/>
      <path fill="#ffbd4a" d="M10 29H20V82H10ZM80 29H90V82H80Z"/>
      <path d="M12 37H88" stroke="#dc955b" stroke-width="6"/>
      <path fill="#24bcb9" d="M5 27L17 11Q19 8 24 8H76Q81 8 83 11L95 27Z"/>
      <path d="M28 12L23 25M72 12L77 25" fill="none" stroke="#83e8d1" stroke-width="4"/>
      <rect x="3" y="25" width="94" height="9" rx="4" fill="#168da1"/>
      <circle cx="50" cy="19" r="16.5" fill="#ffce46"/>
      <circle cx="50" cy="19" r="12" fill="#fffef4" stroke-width="2"/>
      <path d="M50 11V19L56 22" fill="none"/>
      <circle cx="50" cy="19" r="2.4" fill="#ff5452" stroke="none"/>`),

    'senro/usagi': svg(`
      <path fill="#fffdf7" d="M26 43C14 14 25 0 34 5Q44 10 45 36H55Q56 10 66 5C75 0 86 14 74 43Q90 54 87 73Q83 95 50 95T13 73Q10 54 26 43Z"/>
      <g fill="#ffb4b4" stroke="none">
        <ellipse cx="33" cy="25" rx="5" ry="14" transform="rotate(-10 33 25)"/>
        <ellipse cx="67" cy="25" rx="5" ry="14" transform="rotate(10 67 25)"/>
      </g>
      ${face(16,62)}${muzzle(70)}`),

    'senro/saru': svg(`
      <g fill="#bb744e">
        <circle cx="19" cy="56" r="15"/><circle cx="81" cy="56" r="15"/>
        <path fill="#ffbd93" stroke="none" d="M21 48a8 8 0 1 0 0 16Zm58 0a8 8 0 1 1 0 16Z"/>
        <path d="M15 54Q13 25 41 19L36 10Q49 9 55 18L65 12 63 21Q87 29 85 54Q88 92 50 92T15 54Z"/>
      </g>
      <path fill="#ffe2ae" stroke-width="2.6" d="M50 40C33 24 14 45 26 62C14 78 33 92 50 92S86 78 74 62C86 45 67 24 50 40Z"/>
      ${face(13,53)}
      <path d="M47 63h.5m5 0h.5" stroke-width="4"/>
      <path d="M39 73q11 12 22 0" fill="none"/>`),

    'senro/neko': svg(`
      <path fill="#ffbf51" d="M13 45L15 15q1-7 7-3l18 14q10-2 20 0l18-14q6-4 7 3l2 30C102 73 78 91 50 91S-2 73 13 45Z"/>
      <path fill="#ff9c91" stroke="none" d="M21 21l12 10-13 7Zm58 0L67 31l13 7Z"/>
      <path d="M40 30l2 6m8-7v10m10-9-2 6" stroke="#d67b33" stroke-width="5"/>
      <path fill="#fff5d9" stroke="none" d="M18 76Q25 61 40 64Q50 57 60 64Q75 61 82 76Q71 90 50 89T18 76Z"/>
      ${face(17,53)}${muzzle(64)}
      <path d="M18 60L5 57m14 11L6 72m76-12 13-3M81 68l13 4" stroke-width="2.8"/>`),
  });
})();

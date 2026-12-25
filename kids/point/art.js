(() => {
  const ink = '#293953';
  const svg = (w,h,body,line=3) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const at = (x,y,body,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const pair = (w,body) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const oval = (x,y,a,b,c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="none"/>`;
  const face = (x,y,s) => at(x,y,`
    ${pair(0,`${oval(-19,5,5,3,'#ff9290')}${oval(-12,0,3.3,4.5,ink)}${oval(-13,-1.5,1,1,'white')}`)}
    <path d="M-6 4Q0 13 6 4" fill="none" stroke-width="3.2"/>`,s);

  const station = ([color,dark,light]) => svg(92,72,`
    ${oval(46,63,44,8,'#91bf79')}
    <rect x="7" y="54" width="78" height="12" rx="5" fill="#b3becb"/>
    <rect x="11" y="25" width="70" height="36" rx="5" fill="#fff5d6"/>
    <path fill="#e8ce9c" stroke="none" d="M13 32H79V40H13Z"/>
    ${pair(92,'<rect x="16" y="41" width="9" height="15" rx="3" fill="#92e1f5" stroke-width="2.4"/>')}
    ${face(46,46,.8)}
    <path fill="${dark}" d="M3 29H89V32Q89 36 84 36H8Q3 36 3 32Z"/>
    <path fill="${color}" d="M5 30Q1 30 4 25L15 8Q17 5 22 5H70Q75 5 77 8L88 25Q91 30 87 30Z"/>
    ${pair(92,`<path d="M14 24L23 11H30M26 24L30 17" stroke="${light}" fill="none"/>`)}
    <circle cx="46" cy="17" r="14" fill="#fffef4"/>
    <path d="M46 9V17L52 20" fill="none"/>`);
  const train = ([color,dark,light]) => {
    const end = `
      ${pair(44,'<rect x="6" y="4" width="7" height="4" rx="1.5" fill="#fffac5" stroke-width="1.4"/>')}
      <rect x="6" y="10" width="32" height="8" rx="1.5" fill="#95e3fa" stroke-width="2.2"/>
      <path d="M22 11V17" stroke-width="2"/>
      <path d="M11 15L14 12.5M27 15L30 12.5" stroke="white" stroke-width="2"/>
      <rect x="12" y="21" width="20" height="9" rx="1" fill="#eff5fa" stroke-width="1.6"/>
      <path d="M16 24H28M16 27H28" stroke="#8297ac" stroke-width="1.5"/>`;
    return svg(44,78,`
      <rect x="2" y="2" width="40" height="74" rx="4" fill="${color}"/>
      <rect x="7" y="19" width="30" height="40" rx="2" fill="${light}" stroke="${dark}" stroke-width="2"/>
      ${end}<g transform="rotate(180 22 39)">${end}</g>
      <path d="M15 33H29M22 33L33 39L22 45L11 39Z M15 45H29" fill="none"/>`,2.6);
  };
  const front = ([color,dark,light]) => svg(104,100,`
    ${pair(104,'<rect x="18" y="80" width="17" height="18" rx="5" fill="#293953" stroke="none"/>')}
    <rect x="24" y="3" width="56" height="16" rx="7" fill="#99acbe"/>
    <rect x="5" y="9" width="94" height="82" rx="21" fill="${color}"/>
    <path d="M7 71Q9 89 26 89H78Q95 89 97 71Z" fill="${dark}" stroke="none"/>
    <path d="M15 31Q18 17 31 17H73" fill="none" stroke="${light}" stroke-width="5"/>
    <rect x="13" y="24" width="78" height="43" rx="13" fill="#e4faff"/>
    <path fill="#b6eafb" stroke="none" d="M15 45V37Q15 26 26 26H78Q89 26 89 37V45Z"/>
    <path d="M22 39L29 32M32 37L37 32" stroke="white" stroke-width="4"/>
    ${face(52,47,1.32)}
    ${pair(104,'<circle cx="20" cy="76" r="6" fill="#fff8b0"/><path d="M18 75L20 73" stroke="white" stroke-width="2"/>')}
    <rect x="30" y="82" width="44" height="12" rx="5" fill="#869ab4"/>
    <path d="M39 87H65" stroke="#d6e3ea"/>`,3.5);

  // The quiet lawn follows the five routes. Scenery stays outside the switches.
  const tree = (x,y,s=1) => at(x,y,`
    ${oval(2,0,17,6,'#98c980')}
    <path d="M-3 0V-17H3V0Z" fill="#cd9661"/>
    <path d="M0-8C-20-5-21-23-13-29C-9-47 10-46 13-29C22-20 16-5 0-8Z" fill="#56bd83"/>
    <path d="M-9-25Q-8-32-3-34" stroke="#a4eb93" stroke-width="4" fill="none"/>`,s);
  const house = (x,y,c,s=1) => at(x,y,`
    ${oval(2,0,29,6,'#98c980')}
    <rect x="-23" y="-30" width="46" height="31" rx="4" fill="#fff5ce"/>
    <path d="M-28-21L-16-44H16L28-21Z" fill="${c}"/>
    <path d="M-15-27L-10-37H9" stroke="white" opacity=".6" fill="none"/>
    <path d="M-5 0V-14H5V0" fill="#d89769"/>
    ${pair(0,'<rect x="10" y="-15" width="8" height="9" rx="2" fill="#9ee2ef"/>')}`,s);
  const daisies = (x,y) => at(x,y,`
    <path d="M-10 1L-14-4M-6 0L-4-5M11 6L15 1" stroke="#78c57b"/>
    <path d="M0-4H8M4-8V0" stroke="white" stroke-width="6"/>
    ${oval(4,-4,2.6,2.6,'#ffba37')}`);
  const town = svg(375,667,`
    <rect width="375" height="667" stroke="none" fill="#c6e89c"/>
    <g fill="none">
      <path d="M-10 81H385M-15 405Q59 411 66 480T91 690M390 474Q295 464 290 540T250 690" stroke="#fff3cf" stroke-width="25"/>
      <path d="M-10 81H385" stroke="#edcf9e" stroke-dasharray="12 12"/>
    </g>
    <g stroke="#527768" stroke-width="2.2">
      ${house(167,57,'#e99171',1.15)}${tree(115,60)}${tree(214,52,.8)}${tree(246,62,1.1)}
      ${tree(18,238)}${tree(38,261,.72)}${tree(351,240)}
      ${tree(226,284,.9)}${tree(251,268,.7)}
      ${house(32,368,'#f6b46a',1.1)}${tree(15,320,.8)}
      ${house(321,432,'#90b7ed',1.25)}${tree(358,384)}
      ${tree(110,494,1.18)}${tree(137,506,.75)}
      ${tree(327,550)}${tree(351,569,.76)}
      ${house(42,604,'#e99171',1.2)}${tree(19,542)}
      ${house(312,635,'#f6b46a')}${tree(356,643,1.18)}${tree(115,656)}
    </g>
    ${[[65,111],[273,109],[132,222],[40,282],[228,316],[336,323],[62,387],[111,436],[253,451],[28,477],[121,556],[249,531],[351,595],[232,644],[43,647]].map(p=>daisies(...p)).join('')}`,3);

  // Each stationmaster waves on the outside of the group.
  const master = (x,rabbit) => {
    const fur = rabbit?'#fff9ef':'#e7a363';
    const ear = rabbit
      ? '<ellipse cx="-22" cy="-51" rx="12" ry="35" fill="#fff9ef"/>'+oval(-22,-55,5,23,'#ffb4b5')
      : '<circle cx="-32" cy="-26" r="15" fill="#e7a363"/>'+oval(-32,-26,8,8,'#ae6949');
    return at(x,235,`<g transform="scale(${rabbit?-1:1} 1)">
      <path d="M-28 98V64L-48 53L-36 35Q0 48 32 35L48 55L30 69V98Z" fill="#467fc2"/>
      <path d="M-16 38L0 68L16 38" fill="white"/>
      <path d="M-11 39L0 45L11 39V54L0 49L-11 54Z" fill="#ff655b"/>
      <circle cy="79" r="4" fill="#ffdc64"/>
      <path d="M-44 55L-58-101" stroke-width="6"/>
      <path d="M-58-100C-76-113-81-94-97-106L-93-73C-76-62-73-82-55-67Z" fill="${rabbit?'#25c6ac':'#ff605e'}"/>
      <path d="M-87-93L-85-83" stroke="#fff" opacity=".75"/>
      <circle cx="-58" cy="-104" r="5" fill="#ffdb58"/>
      <circle cx="-47" cy="40" r="12" fill="${fur}"/>
      <circle cx="42" cy="52" r="11" fill="${fur}"/>
      ${pair(0,ear)}
      <path d="M-44 4C-44-24-25-36 0-36S44-24 44 4C44 27 24 39 0 39S-44 27-44 4Z" fill="${fur}"/>
      ${oval(0,15,19,15,'#fff2d5')}
      ${pair(0,`${oval(-27,12,7,4,'#ff9990')}<path d="M-23 4Q-18-6-13 4" fill="none" stroke-width="4"/>`)}
      ${oval(0,9,5,3.5,ink)}
      <path d="M-9 16Q0 29 9 16" fill="none"/>
      <path d="M-31-27C-55-48-19-57 0-57S55-48 31-27Z" fill="#487cba"/>
      <path d="M-31-31Q0-39 31-31V-24H-31Z" fill="#ffdd62"/>
      <path d="M-32-24Q0-30 32-24Q29-13 0-14T-32-24Z" fill="#35537c"/>
      <circle cy="-42" r="7" fill="#ffdc4d"/>
    </g>`);
  };
  const platform = svg(375,667,`
    <g stroke="none">
      <rect width="375" height="667" fill="#aaebfa"/>
      ${pair(375,'<path d="M0 188V113Q28 93 42 122Q63 122 67 148Q95 140 104 188Z" fill="#fffef3"/>')}
      <path d="M0 242Q46 179 133 234Q193 192 243 230Q332 180 375 223V330H0Z" fill="#8cd69e"/>
      <path d="M0 284H375V667H0Z" fill="#ffe8bc"/>
      <path d="M0 335H375V374H0Z" fill="#9aaabd"/>
      <path d="M0 318H375" stroke="#ffb741" stroke-width="13" stroke-dasharray="16 5"/>
      <path d="M0 369H375V667H0Z" fill="#c7d4dd"/>
    </g>
    <path d="M0 51Q187 149 375 51" fill="none" stroke="#528fa8"/>
    ${pair(375,`<g stroke="none">
      <path d="M78 83L111 92L86 119Z" fill="#ff756f"/>
      <path d="M116 93L149 98L129 127Z" fill="#ffdc51"/>
      <path d="M154 99L184 100L168 131Z" fill="#39baa7"/>
    </g>`)}
    ${master(138,false)}${master(237,true)}
    ${[87,187,287].map(x=>at(x,0,`
      <path d="M-25 400L-42 667M25 400L42 667" stroke="#91a5b8" stroke-width="9"/>
      <path d="M-25 400L-42 667M25 400L42 667" stroke="#eef5f6" stroke-width="4"/>
      ${oval(0,418,49,10,'#8498ac')}`)).join('')}
    ${pair(375,`<path fill="#fff6af" stroke="none" d="M48 440Q51 457 65 459Q51 462 48 479Q45 462 31 459Q45 457 48 440Z"/>
      <path d="M93 483L86 496M42 535L54 543" stroke="#ff776a" stroke-width="7"/>
      <path d="M103 531L92 539" stroke="#28b9ac" stroke-width="7"/>`)}`,3.4);
  const lever = svg(64,64,`
    <circle cx="32" cy="32" r="30" fill="#e39736"/>
    <circle cx="32" cy="30" r="28" fill="#ffda52"/>
    <circle cx="32" cy="30" r="22" fill="#fff3ae" stroke="none"/>
    <path d="M12 18Q17 10 26 8" stroke="#fffbe2" fill="none" stroke-width="4"/>`);
  const colors = {
    aka:['#ff565e','#ca3749','#ffb4a6'],
    ki:['#ffce26','#df8d17','#fff29b'],
    ao:['#429df7','#2666bf','#99e2ff']
  };
  const pieces = {};
  for (const [name,palette] of Object.entries(colors)) {
    pieces['point/eki_'+name] = station(palette);
    pieces['point/d_'+name] = train(palette);
    pieces['point/g_'+name] = front(palette);
  }
  window.ART = Object.assign(window.ART || {}, {
    'point/bg':town, 'point/bg_goal':platform, 'point/teko':lever, ...pieces
  });
})();


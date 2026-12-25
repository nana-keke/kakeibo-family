(() => {
  const ink = '#293953';
  const svg = (body, w=130, h=150) => `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  // patrol と同じ帽子、輪郭、体格。走るときは両目で右を見る。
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
      <g transform="translate(0 ${sorry ? 3 : found ? -3 : 0})">
        <path fill="#303347" stroke="none" d="M11 50Q27 42 50 47Q73 42 89 50L86 61Q72 74 55 64Q50 60 45 64Q28 74 14 61Z"/>
        ${[0,1].map(side => `<g transform="translate(${side*100} 0) scale(${side?-1:1} 1)">
          <ellipse fill="#ff9183" stroke="none" cx="25" cy="72" rx="7" ry="4"/>
          ${sorry ? '<path stroke="#fff5d6" fill="none" stroke-width="4" d="M27 55Q33 62 40 55"/>' : `
            <g stroke="none">
              <ellipse fill="white" cx="34" cy="56" rx="9" ry="${found ? 10 : 7}"/>
              <circle fill="#25293c" cx="${found ? 35 : side ? 30 : 38}" cy="${found ? 52 : 56}" r="4.8"/>
              <circle fill="white" cx="${found ? 34 : side ? 31 : 37}" cy="${found ? 51 : 54}" r="1.6"/>
            </g>`}
          <path fill="none" d="${found ? 'M27 42Q32 37 38 41' : 'M26 46Q34 46 40 41'}"/></g>`).join('')}
        <ellipse fill="#ff9776" stroke-width="2.4" cx="50" cy="66" rx="${person === maru ? 9 : 6}" ry="5"/>
        ${found ? `
          <ellipse fill="#652f41" cx="50" cy="81" rx="7" ry="8"/>
          <ellipse fill="#ff9292" stroke="none" cx="50" cy="85" rx="4.6" ry="2.6"/>`
          : `<path fill="none" stroke-width="3.7" d="${sorry ? 'M42 76Q50 84 58 76' : person.pout}"/>`}
      </g>`;
  };


  const at = (x,y,body,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const pair = (body,w=130) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const line = (d,c,w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const tube = (d,c,w) => line(d,ink,w+6)+line(d,c,w);
  const star = '<path fill="#ffda50" stroke-width="2.5" d="M0-12L4-5L12-4L6 2L7 11L0 7L-7 11L-6 2L-12-4L-4-5Z"/>';
  const sack = `<path fill="#51c998" d="M21 67L9 54Q8 49 18 50Q21 40 28 50L32 65C49 68 61 113 26 115C-5 116 1 78 21 67Z"/>
    <path fill="none" stroke="#c0ffe0" stroke-width="4" d="M13 84q4-11 12-4t-5 9M15 105q12 7 17-4"/>
    <path fill="#ffd855" d="M18 63l14-4 2 7-14 4Z"/>`;
  const shoe = `<path fill="#41405b" d="M-9-9H6Q22-9 19 2Q16 6-9 4Z"/><path stroke="#fff0bc" d="M6-7l-1 4"/>`;
  const thief = (p,pose) => {
    const {skin,shirt,sx,sy,shoulder,waist:w}=p;
    const run=pose==='run'||pose==='step', sorry=pose==='sorry';
    const y=shoulder+6, h=p===nopo?114:124, a=p===maru?17:10;
    const leg=(dx,kx,ky,x,b,r)=>tube(`M${65+dx} ${h-6}L${kx} ${ky}L${x} ${b-4}`,'#526087',13)
      +at(x,b,`<g transform="rotate(${r})">${shoe}</g>`);
    const legs=pose==='run'?leg(-a,48,127,23,119,-54)+leg(a,91,117,100,140,-9):
      pose==='step'?leg(-a,70,124,46,128,24)+leg(a,83,127,69,140,0):
      pair(leg(a,65+a,128,65+a,140,0));
    const arm=(d,x,b)=>tube(d,shirt,12)+at(x,b,`<circle r="8" fill="${skin}"/>`);
    return svg(legs+(sorry?'':sack)+
      (run?arm(`M76 ${y+9}L99 103L112 86`,113,84):
        sorry?arm(`M${65+w} ${y+8}L${76+w} ${h-10}L82 ${h}`,81,h):
        pair(arm(`M78 ${y+6}L105 100L116 79`,117,76)))+
      `<path fill="${shirt}" d="M51 ${y}Q${62-w} ${y+5} ${65-w} ${h}q${w} 8 ${2*w} 0Q${68+w} ${y+5} 79 ${y}Z"/>
      ${line(`M${69-w} ${h-17}q${w-4} 4 ${2*w-8} 0M${69-w} ${h-5}q${w-4} 4 ${2*w-8} 0`,'#fff5d9',6)}
      ${run?arm(`M54 ${y+8}L${49-w} 107L57 91`,58,89):''}
      <g transform="translate(${run?76:65} 6) rotate(${run?9:sorry?-7:0} 0 42) scale(${sx} ${sy}) translate(-50 0)" stroke-width="4">
        ${head(p,sorry?'sorry':run?'run':'found')}
      </g>`+
      (sorry?arm(`M${65-w} ${y+12}Q-6 69 33 29`,35,27):''));
  };

  // 窓と敬礼で同じ犬の顔を使う。
  const dog = happy => `
    ${pair('<path fill="#935238" d="M36 24Q8 20 9 59Q13 76 34 60Z"/>')}
    <path fill="#efab56" d="M25 48Q25 14 65 14T105 48Q114 86 65 86T25 48Z"/>
    <path fill="#fff3d4" stroke="none" d="M58 33H72L74 57C108 56 102 84 65 84S22 56 56 57Z"/>
    ${pair(`<ellipse cx="39" cy="62" rx="7" ry="4" fill="#ff9375" stroke="none"/>
    ${happy?line('M40 53Q46 41 52 53',ink,4):'<ellipse fill="#293953" cx="46" cy="51" rx="3" ry="5"/><circle cx="47" cy="49" r="1.7" fill="white" stroke="none"/>'}`)}
    <path fill="#753941" d="M53 67Q65 70 77 67Q75 81 65 81T53 67Z"/>
    <path fill="#ff8581" stroke="none" d="M57 74Q65 70 73 74Q65 85 57 74Z"/>
    <path fill="#293953" d="M58 58Q65 55 72 58Q73 63 65 65Q57 63 58 58Z"/>
    <path fill="#3680df" d="M28 29Q12 16 35 10Q65-3 95 10Q118 16 102 29Z"/>
    <path fill="#294575" d="M28 26Q65 20 102 26V33Q65 45 28 33Z"/>
    <path stroke="#ffdc58" fill="none" d="M31 28Q65 23 99 28"/>${at(65,18,star,.92)}`;
  const inu=svg(pair(`<path fill="#314b81" d="M43 112H65V139H40Z"/>
    <path fill="#273853" d="M41 132Q25 133 31 143Q40 146 60 143V133Z"/>`)+
    tube('M84 88Q102 97 114 79','#4698f6',16)+
    `<circle fill="#ffcf88" cx="116" cy="75" r="10"/>
    <path fill="#52acff" d="M44 77H86L94 122Q65 128 36 122Z"/>
    <path fill="#fff" d="M43 80L54 97L65 88L76 97L87 80Z"/>
    <path fill="#304779" d="M65 88L59 107L65 113L71 107Z"/>${at(82,103,star,.56)}
    <path fill="#344467" d="M37 113H93V122H37Z"/><rect x="58" y="112" width="14" height="11" rx="2" fill="#ffcf37"/>`+
    dog(true)+tube('M42 89L13 72L26 47','#52acff',16)+
    `<path fill="#ffcf88" d="M14 53Q13 40 31 34Q42 32 36 41L30 46Q39 49 27 58Z"/>`);
  const heri=svg(`
    <path fill="#91b8d2" d="M94 5H106V30H94Z"/>
    ${pair(`<path fill="#3675d2" d="M57 68L27 60Q15 36 9 46L15 85L58 91Z"/>
      ${tube('M70 98L58 118','#91b8d2',6)}${tube('M33 113Q33 122 44 122H78','#465b81',6)}
      <circle fill="#ff6453" cx="17" cy="64" r="6"/>`,200)}
    <path fill="white" d="M39 80Q39 18 100 18T161 80Q162 114 100 114T39 80Z"/>
    <path fill="#86dbf9" d="M48 77Q49 27 100 27T152 77Q100 87 48 77Z"/>
    ${line('M58 62Q60 50 69 44','white',5)}
    ${at(60,28,dog(false),.615)}
    <path fill="#327ce4" d="M39 76Q100 87 161 76Q166 114 100 114T39 76Z"/>
    ${pair('<ellipse fill="#fff4a5" cx="63" cy="93" rx="9" ry="6"/>',200)}
    ${at(100,96,star,1.1)}
    <path fill="#ff5849" d="M85 20Q84 7 92 7H108Q116 7 115 20Z"/>
    <path stroke="#ffdbbc" d="M91 14l3-3"/>
    ${tube('M100 115V124','#ffcd42',5)}`,200,130);
  const puro=svg(`<path fill="#48628a" d="M99 10L10 5Q1 5 3 15L100 14L190 19Q199 19 197 9Z"/>
    <path stroke="#ffdc53" stroke-width="6" d="M10 10h9M181 14h9"/>
    <ellipse cx="100" cy="12" rx="11" ry="8" fill="#a8d7ee"/>`,200,24);
  const back=svg(`
    ${[18,49,80,111,142].map(x=>tube(`M${x} 37V156`,'#90aac1',3)).join('')}
    <path fill="#9fbcd5" d="M18 153H142L155 166Q80 177 5 166Z"/>`,160,180);
  const front=svg(`
    ${[9,47,113,151].map(x=>tube(`M${x} 39V166`,'#d6efff',3)).join('')}
    ${tube('M80 3V13','#ffca49',4)}
    <circle cx="80" cy="20" r="9" fill="none" stroke-width="7"/>
    <circle cx="80" cy="20" r="9" fill="none" stroke="#ffcd4c" stroke-width="3"/>
    <path fill="#6891b9" d="M5 37L28 24H132L155 37V44H5Z"/>
    <path fill="#c0e1f6" d="M5 36H155V45H5ZM5 163Q80 169 155 163V173Q80 177 5 173Z"/>
    ${pair('<circle fill="#59759e" stroke="none" cx="12" cy="40" r="2.5"/><circle fill="#59759e" stroke="none" cx="12" cy="168" r="2.5"/>',160)}
    ${at(80,35,star,.9)}`,160,180);
  const token=body=>svg(body,60,60);
  const crown=token(`<path fill="#ffcf31" d="M10 50L5 15L20 28L30 8L40 28L55 15L50 50Z"/>
    <rect fill="#ffae25" x="9" y="44" width="42" height="11" rx="4"/>
    ${[5,30,55].map(x=>`<circle fill="#fff180" cx="${x}" cy="${x===30?7:15}" r="3.4"/>`).join('')}
    <path fill="#fc5162" d="M30 26L36 34L30 42L24 34Z"/>`);
  const gem=token(`<path fill="#3cd8ff" d="M3 23L15 8H45L57 23L30 55Z"/>
    <path fill="#4387f3" stroke="none" d="M5 23H55L30 53Z"/>
    <path fill="#a4ffff" stroke-width="2" d="M17 23L30 9L43 23L30 54Z"/>
    <path d="M4 23H56"/>${line('M12 19L17 13H22','white',4)}`);
  const vase=token(`${pair(tube('M19 22C1 7 -1 39 19 37','#ffc338',4),60)}
    <path fill="#ffd245" d="M19 11H41Q36 18 44 25Q57 38 40 51H20Q3 38 16 25Q24 18 19 11Z"/>
    <path fill="#ff9852" d="M13 30Q30 35 47 30V39Q30 44 13 39Z"/>
    <rect x="14" y="5" width="32" height="9" rx="4" fill="#fff18a"/>
    <rect x="15" y="48" width="30" height="7" rx="3" fill="#ffb427"/>
    <circle cx="30" cy="36" r="6" fill="#35d697"/>${line('M21 26l4-5','white',4)}`);

  const shop=(x,y,wall,roof)=>at(x,y,`
    <rect x="-42" width="84" height="104" rx="4" fill="${wall}"/>
    <path fill="${roof}" d="M-48 6L-35-16H35L48 6Z"/>
    ${[-24,0,24].map(u=>at(u,16,`<rect x="-8" width="16" height="22" rx="5" fill="#99d6e5"/>
      ${line('M0 1V21M-7 10H7','#fffbe3',2)}`)).join('')}
    <rect x="-33" y="59" width="42" height="32" rx="4" fill="#a2e1e6"/>
    <path fill="#84b7cb" d="M16 104V68Q27 56 36 68V104Z"/>
    ${line('M-26 81l10-11M-18 86l7-8','#e0ffff',3)}
    ${Array.from({length:7},(_,i)=>at(i*13-45.5,46,`<path fill="${i%2?'#fff9df':roof}" stroke="none" d="M0 0H13V10A6.5 6.5 0 0 1 0 10Z"/>`)).join('')}
    <path fill="none" d="M-45.5 56V46H45.5V56"/>`);
  const tree=(x,y)=>at(x,y,`<rect x="-5" y="-49" width="10" height="49" rx="3" fill="#c29568"/>
    <path fill="#75cc8c" d="M-1-25C-34-18-35-51-23-57C-23-89 20-93 21-59C38-44 26-19-1-25Z"/>
    ${line('M-13-57q0-10 8-13','#c6ef92',6)}`);
  const colors=['#ff7768','#ffce3a','#4fb5ed','#51cd9a','#bc81e9'];
  const festival=`
    ${pair(`<path d="M-4 60Q82 124 188 74" fill="none" stroke="#5276a0" stroke-width="2"/>
      ${Array.from({length:7},(_,i)=>{
        const t=(i+.5)/7;
        return at(-4+172*t+20*t*t,60+128*t-114*t*t,`<path transform="rotate(${36-63*t})" fill="${colors[i%5]}" d="M-11 0H11L0 27Z"/>`);
      }).join('')}`,375)}
    ${Array.from({length:48},(_,i)=>at(18+i*137%340,114+i*73%158,`<rect transform="rotate(${i*53})" width="6" height="12" rx="1.5" fill="${colors[i%5]}"/>`)).join('')}`;
  const plaza = goal=>svg(`<g stroke="none">
    <path fill="#a0e4ff" d="M0 0H375V330H0Z"/>
    ${pair('<path fill="#f6fdff" d="M-5 146Q0 117 23 123C32 87 72 99 72 126Q96 124 95 146Z"/>',375)}
    <path fill="#cef3fc" d="M0 193Q65 175 119 201T234 194T375 190V321H0Z"/>
    <path fill="#b4dfac" d="M0 218Q57 175 135 229Q204 136 291 223Q339 180 375 208V325H0Z"/>
    <path fill="#ffe9c5" d="M0 311H375V667H0Z"/>
    <g stroke="#efd2aa" stroke-width="2">
    ${[321,344,374,413,463,527,608,710].map((b,i,rows)=>{
      const a=rows[i-1]||311;
      return `<path d="M0 ${b}H375"/>`+Array.from({length:11},(_,j)=>{
        const t=(j-5+i%2*.5)*.39;
        return `<path d="M${187+t*(a-164)} ${a}L${187+t*(b-164)} ${b}"/>`;
      }).join('');
    }).join('')}</g>
    <g stroke="#7597a3" stroke-width="2">
    ${shop(15,207,'#ffe6a5','#f69b79')+shop(101,214,'#ffefd1','#65c9be')+shop(187,205,'#ffdaaa','#ed9182')+shop(273,213,'#fff0b6','#78b6e6')+shop(359,206,'#ffdfce','#ed9182')}
    </g>
    <path fill="#b9db96" d="M0 312H375V321H0Z"/>
    ${[54,143,234,320].map(x=>`<ellipse cx="${x}" cy="318" rx="23" ry="4" fill="#94c57d"/><g stroke="#659686" stroke-width="2">${tree(x,318)}</g>`).join('')}
    <path fill="#fff5dc" d="M0 321H375V326H0Z"/>
    ${goal?festival+`<g fill="#c18d53" opacity=".26">
      <ellipse cx="80" cy="422" rx="31" ry="5"/>
      <ellipse cx="187" cy="421" rx="50" ry="8"/>
      <ellipse cx="294" cy="422" rx="31" ry="5"/>
      ${[127,187,247].map(x=>`<ellipse cx="${x}" cy="430" rx="17" ry="3"/>`).join('')}
    </g>`:''}</g>`,375,667);

  const actors={};
  for(const [name,p] of Object.entries({nopo,maru,chibi})){
    for(const [suffix,pose] of Object.entries({'':'run',_2:'step',_b:'found',_g:'sorry'})){
      actors['ori/'+name+suffix]=thief(p,pose);
    }
  }
  window.ART = Object.assign(window.ART || {}, {
    ...actors,'ori/bg':plaza(false),'ori/bg_goal':plaza(true),
    'ori/heri':heri,'ori/puro':puro,'ori/inu':inu,
    'ori/ori_ura':back,'ori/ori_mae':front,
    'ori/t_kanmuri':crown,'ori/t_houseki':gem,'ori/t_tsubo':vase,
    'ori/t_0':token('<circle cx="30" cy="30" r="27" fill="#dcf5ff" stroke="#80bddd"/>')
  });
})();

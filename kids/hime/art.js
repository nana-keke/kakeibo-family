(() => {
  const ink = '#293953';
  const svg = (body,w=100,h=100,line=3.5) =>
    `<svg viewBox="0 0 ${w} ${h}"${w===375?' preserveAspectRatio="xMidYMax slice"':''} xmlns="http://www.w3.org/2000/svg">
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const at = (x,y,body,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const pair = (body,w=160) => body + `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;
  const oval = (x,y,rx,ry,c,stroke='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${stroke}"/>`;
  const shine = (x,y,s,c='#fffbd2') => at(x,y,
    `<path stroke="none" fill="${c}" d="M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z"/>`,s);
  const flower = (x,y,s,c) => at(x,y,`
    <path stroke="none" fill="${c}" d="M-5-6C-6-14 6-14 5-6C14-8 15 4 7 4C12 12 1 15 0 8C-3 15-13 10-7 4C-16 3-13-8-5-6Z"/>
    ${oval(0,0,4,4,'#ffbe38')}`,s);
  const cloud = '<path fill="#ffe2dc" d="M0 0Q-14-1-7-10Q-4-15 5-14C7-38 40-40 43-19Q62-25 65-9Q88-3 71 0Z"/>';
  const tree = `
    <path fill="#ac786a" stroke="#56516a" d="M-11 0Q-5-29-8-64H8Q5-21 12 0Z"/>
    <path fill="#398b85" stroke="#376177" d="M-39-72Q-44-91-28-105C-24-161 25-158 30-104C67-46 13-33 0-44Q-53-37-39-72Z"/>
    <path fill="#61b798" d="M-37-72Q-42-90-26-104C-22-156 18-156 24-107Q37-63 4-71Q-17-54-37-72Z"/>
    <path stroke="#a9db99" stroke-width="5" fill="none" d="M-16-108Q-14-126-3-130M-24-92l2-4"/>`;
  const border = `
    <path fill="#368d78" stroke="#346675" stroke-width="3" d="M-5 248Q18 228 35 251Q67 244 73 275Q103 285 87 311L-5 332Z"/>
    <path fill="#68bd80" d="M-4 251Q18 230 34 254Q66 246 71 277Q48 294 33 276Q12 295-4 286Z"/>
    ${flower(12,261,.8,'#ff96aa')}${flower(38,272,.68,'#fff6df')}${flower(26,297,.9,'#ff8499')}
    <path fill="#479f7e" d="M0 374Q20 358 22 390Q52 374 45 402Q64 398 69 417L0 443Z"/>
    ${flower(13,402,1,'#fff9dc')}${flower(39,409,.72,'#ffadbb')}`;
  const bg = svg(`<g stroke="none">
    <path fill="#9386dc" d="M0 0H375V270H0Z"/>
    <path fill="#b29bea" d="M0 66Q192 13 375 58V240H0Z"/>
    <path fill="#e5afe0" d="M0 109Q202 55 375 96V242H0Z"/>
    <path fill="#ffbfbe" d="M0 134Q213 92 375 136V245H0Z"/>
    <path fill="#ffdaaf" d="M0 161Q174 125 375 157V252H0Z"/>
    <g opacity=".2">${oval(108,54,36,36,'#fffbd4')}</g>
    <path fill="#fff4b0" d="M114 32A23 23 0 1 0 130 63Q100 65 114 32Z"/>
    ${shine(149,32,.6)}${shine(266,54,.85)}${shine(85,91,.45)}${shine(232,21,.37)}
    ${at(6,128,cloud,.87)}${at(286,117,cloud,1.12)}
    <path fill="#a28abe" d="M0 176Q52 130 133 184L231 190Q303 126 375 157V275H0Z"/>
    <path fill="#659da9" d="M0 160Q78 169 155 217Q289 178 375 168V315H0Z"/>
    <path fill="#79c494" d="M0 237Q192 123 375 230V402H0Z"/>
    <path fill="#a5d987" d="M24 228Q186 143 352 225Q208 196 24 255Z"/>
    <path fill="#ffdfac" d="M185 188C166 213 242 208 201 241Q157 257 143 296H253C260 240 271 222 224 209Q199 201 205 188Z"/>
    ${at(54,255,tree,.72)}${at(316,250,tree,.66)}${at(4,272,tree,1.06)}${at(365,269,tree,1.04)}
    <path fill="#89cf89" d="M0 254Q98 229 189 268Q283 221 375 254V470H0Z"/>
    <path fill="#b4df8c" d="M0 296Q130 251 375 298V458H0Z"/>
    <path fill="#75c586" d="M0 346Q163 298 375 350V470H0Z"/>
    ${pair(border,375)}
    <path fill="#f6c3a4" d="M0 451C96 399 129 304 193 278Q255 287 375 443V667H0Z"/>
    <path fill="#ffe0bd" d="M0 461C112 395 128 315 193 278Q241 284 375 457V667H0Z"/>
    <path fill="#ffe0bd" d="M0 477Q184 427 375 475V667H0Z"/>
    <path stroke="#f6cba9" stroke-width="3" fill="none" d="M-5 487Q186 455 380 485M0 564Q178 537 375 562M0 650Q192 631 375 650M72 477L35 559M310 477L348 559M93 554L63 644M281 554L309 644"/>
    <path stroke="#efb999" stroke-width="4" d="M31 511h10m6 6h5m266 86h13m-2-7h7M28 619h13m288-126h9"/>
  </g>`,375,667);

  function castle(lit) {
    const wall = lit?'#fff1d4':'#aaa6cd', shade = lit?'#ffbcab':'#8986b7';
    const roof = lit?'#fa6194':'#69649e', edge = lit?'#ffcd56':'#8985b9';
    const glass = lit?'#ffdf47':'#454878';
    const windowAt = (x,y) => at(x,y,`
      <path fill="${glass}" d="M-7 9V-2C-7-14 7-14 7-2V9Z"/>
      ${lit?'<path stroke="#fffbc2" d="M-3 2V-2Q-3-5 0-6"/>':''}`);
    const tower = (x,y,h,s) => at(x,y,`
      <path fill="${wall}" d="M-20 40H20V${h}H-20Z"/>
      <path fill="${shade}" stroke="none" d="M7 47H18V${h-2}H7Z"/>
      <path fill="${roof}" d="M-26 43Q-7 19-4 3Q0-4 4 3Q9 22 26 43Q28 48 22 48H-22Q-28 48-26 43Z"/>
      <path stroke="${lit?'#ffafbb':'#928bc3'}" fill="none" d="M-14 37L-4 20"/>
      <rect x="-24" y="46" width="48" height="9" rx="4" fill="${edge}"/>
      ${windowAt(0,74)}${oval(0,2,4,4,edge,ink)}`,s);
    return svg(`
      ${oval(122,192,114,8,'#579c80')}
      ${lit?`<path d="M120 40V6M57 69V41M183 69V41"/>
        <path fill="#ff5479" d="M120 6Q131 0 151 10L120 20ZM57 41L80 48L57 55ZM183 41L206 48L183 55Z"/>
        ${shine(215,72,1.3)}${shine(91,22,.75)}${shine(14,92,.62)}`:''}
      ${pair(tower(57,65,123,1),240)}
      ${tower(120,34,125,1.26)}
      <path fill="${shade}" d="M26 135H214V193H26Z"/>
      <path fill="${wall}" d="M28 135H212V148H28Z"/>
      ${pair(tower(30,99,102,.92)+windowAt(66,167),240)}
      <path fill="${wall}" d="M83 192V130L120 102L157 130V192Z"/>
      <path fill="${roof}" d="M76 133L115 99Q120 94 125 99L164 133Q168 141 158 142L120 112L82 142Q73 141 76 133Z"/>
      ${oval(120,135,10,10,glass,ink)}${lit?shine(120,135,.75,'white'):''}
      <path fill="${lit?'#ff9d56':'#575688'}" d="M101 194V168C101 141 139 141 139 168V194Z"/>
      <path d="M120 150V193" fill="none"/>
      ${pair(oval(113,176,2.6,2.6,edge),240)}
      <path stroke="${edge}" stroke-width="5" d="M98 195H142"/>
      ${lit?shine(51,129,.9)+shine(171,109,1)+shine(152,166,.85):''}`,240,200,3.4);
  }

  const wheel = x => at(x,151,`
    ${oval(0,0,26,26,'#ffbf47',ink)}${oval(0,0,18,18,'#fff4c0',ink)}
    <path d="M-17 0H17M0-17V17M-12-12L12 12M-12 12L12-12" stroke="#ca7652" stroke-width="3"/>
    ${oval(0,0,7,7,'#fb6c8d',ink)}`);
  const pumpkin = svg(`
    ${oval(103,171,65,9,'#dba182')}
    <path fill="#68be70" d="M92 93Q99 70 87 57L102 51Q115 63 106 92Z"/>
    <path fill="#5fc984" d="M106 77Q120 49 149 66Q132 91 106 77Z"/>
    ${pair(oval(68,127,33,44,'#ff852f',ink),200)}
    ${oval(100,126,36,50,'#ffad30',ink)}
    <path fill="#eb6624" stroke="none" d="M40 136Q48 159 70 155Q66 164 55 164Q44 157 40 136M132 156Q157 153 160 124Q163 152 144 165Q135 166 132 156"/>
    <path fill="none" stroke="#ffea91" stroke-width="7" d="M81 107Q85 93 96 90M50 112l4-8"/>
    ${oval(79,118,3.5,3.5,'#ffea91')}`,200,180,4.4);
  const coach = svg(`
    ${oval(103,171,92,9,'#dba182')}
    <path fill="#ffce49" d="M82 37L75 14L91 21L100 5L110 21L126 14L118 37Z"/>
    ${oval(100,25,5,6,'#fa6494',ink)}
    ${pair(oval(64,88,51,53,'#ff933e',ink),200)}
    ${oval(100,85,53,59,'#ffbd52',ink)}
    <path fill="#ff658e" d="M12 92Q26 133 100 127Q174 133 188 92Q190 149 100 152Q10 149 12 92Z"/>
    ${pair(`<path fill="#93e6ef" d="M31 91Q30 63 55 59L50 95Z"/>
      <path stroke="#fffce0" d="M39 81L46 71"/>
      <path fill="none" stroke="#fff2a1" stroke-width="6" d="M30 60Q36 49 47 47"/>`,200)}
    <path fill="#fff2c1" d="M65 138V84C65 34 135 34 135 84V138Z"/>
    <path fill="#74d5ed" d="M76 96V82C76 50 124 50 124 82V96Z"/>
    <path fill="#f87399" d="M77 91Q94 83 100 59Q78 61 76 81ZM123 91Q106 83 100 59Q122 61 124 81Z"/>
    ${oval(118,111,4,4,'#ffb52d',ink)}
    <rect fill="#ffcd59" x="59" y="135" width="82" height="12" rx="6"/>
    ${wheel(36)}${wheel(164)}${shine(67,47,1)}${shine(151,107,.7)}`,200,180,4.3);

  const girls = {
    sakura: {
      skin:'#ffdbb9', hair:'#934e41', gloss:'#ce7956', blush:'#ff9387',
      casual:'#ed5d65', dress:'#ff649c', light:'#ffbad3',
      back: `<path d="M24 78Q19 26 80 25Q141 26 136 78L144 132Q145 158 115 151H45Q15 158 16 132Z"/>`,
      fringe: 'M26 90C15 54 39 24 80 25C122 23 145 56 134 90Q121 82 113 62Q107 73 92 74L93 62Q74 79 49 75L48 65Q39 83 26 90Z',
      glint:'M44 53Q51 43 62 41M74 39h3',
    },
    sora: {
      skin:'#efae79', hair:'#414266', gloss:'#7074a0', blush:'#f37a70',
      casual:'#429ecb', dress:'#37badd', light:'#99f1ee',
      back: pair(`<path d="M50 66C-3 42-4 97 17 106C-3 124 17 152 38 136Q59 125 50 66Z"/>
        <path stroke="#7074a0" fill="none" d="M14 86Q11 76 20 72"/>
        ${oval(34,69,10,14,'#55ddd7',ink)}`),
      fringe: 'M26 94Q8 31 71 26C107 13 150 51 134 92Q111 82 99 52Q81 80 43 77L46 68Q33 78 26 94Z',
      glint:'M42 57Q48 45 65 43M77 40l3-1',
    },
    mimoza: {
      skin:'#ad6447', hair:'#ffbd42', gloss:'#ffea8b', blush:'#f88579',
      casual:'#6fba59', dress:'#9962eb', light:'#d3b4ff',
      back: `<path d="M22 72C6 59 19 37 36 38Q40 16 63 23Q80 5 99 23Q123 15 129 38Q152 40 139 68C160 85 150 104 138 108Q144 132 117 137H45Q20 135 22 111Q-3 92 22 72Z"/>`,
      fringe: 'M25 88Q11 65 34 53Q36 31 60 36Q82 17 99 35Q123 31 127 54Q149 63 134 91Q117 90 115 70Q99 82 83 64Q56 84 44 67Q44 85 25 88Z',
      glint:'M42 53Q47 44 56 46M69 43Q76 36 86 40',
    },
  };
  const tiara = `
    <path fill="#ffcf41" d="M57 34L51 12L68 20L80 4L92 20L109 12L103 34Q80 28 57 34Z"/>
    <path fill="#ff6697" d="M80 12L87 21L80 29L73 21Z" stroke-width="2.6"/>
    ${pair(oval(52,12,4,4,'#fff6ae',ink))}`;
  function outfit(id,p,fancy) {
    const main = fancy?p.dress:p.casual;
    const arms = pair(`
      <path fill="${p.skin}" d="M51 139L62 151L32 175C23 184 10 174 14 165Q14 157 24 157Z"/>
      <path fill="${fancy?p.light:main}" d="M59 127Q39 122 34 141Q29 155 48 159L65 145Z"/>`);
    const bodice = `
      <path fill="${main}" d="M49 133Q80 117 111 133L104 164H56Z"/>
      <path fill="#fff9eb" d="M56 130Q62 150 80 139Q98 150 104 130Z"/>`;
    if (!fancy) return arms + bodice + `
      <path fill="${main}" d="M56 161H104L120 199Q80 211 40 199Z"/>
      <path stroke="#fff4ce" stroke-width="5" fill="none" d="M49 191Q80 199 111 191"/>
      ${oval(80,151,3,3,'#fffadf')}${flower(94,179,.77,'#fffdf3')}`;
    const skirt = {
      sakura: `<path fill="${main}" d="M57 158Q19 167 6 211Q12 222 31 219Q42 230 61 223Q80 234 99 223Q118 230 129 219Q148 222 154 211Q141 167 103 158Z"/>
        ${pair(`<path fill="${p.light}" d="M80 161Q55 201 12 204Q26 168 57 158Z"/>`)}
        ${flower(40,210,.66,'#fff5dd')}${flower(120,210,.66,'#fff5dd')}${flower(80,211,.95,'#fff5dd')}`,
      sora: `<path fill="${p.light}" d="M57 159Q30 186 18 214Q80 239 142 214Q130 186 103 159Z"/>
        <path fill="${main}" d="M57 159Q24 176 12 202Q30 209 47 201Q80 225 113 201Q130 209 148 202Q136 176 103 159Z"/>
        <path fill="${p.light}" d="M55 162Q57 187 80 199Q103 187 105 162Z"/>
        ${shine(37,191,.68)}${shine(123,191,.68)}${shine(80,182,.85)}`,
      mimoza: `<path fill="${main}" d="M58 157C25 163 4 189 9 214Q80 240 151 214C156 189 135 163 102 157Z"/>
        <path fill="${p.light}" d="M56 158Q17 169 16 194Q30 206 48 196Q80 219 112 196Q130 206 144 194Q143 169 104 158Z"/>
        <path fill="#fff0ab" d="M56 160Q43 164 35 179Q55 187 80 172Q105 187 125 179Q117 164 104 160Z"/>
        ${shine(80,192,.94)}${shine(32,211,.62)}${shine(128,211,.62)}`,
    };
    return arms + bodice + skirt[id] + `
      <rect x="54" y="155" width="52" height="10" rx="5" fill="#ffda57"/>
      ${oval(80,160,9,8,p.light,ink)}${shine(79,158,.46,'white')}`;
  }

  function girl(id,fancy) {
    const p = girls[id];
    return svg(`
      ${oval(84,232,55,8,'#dc9f85')}
      <g fill="${p.hair}">${p.back}</g>
      ${pair(`<rect x="56" y="189" width="19" height="44" rx="8" fill="${p.skin}"/>
        <path fill="${fancy?p.dress:p.casual}" d="M55 220Q67 226 75 220V233Q75 238 64 238H52C41 238 43 224 55 220Z"/>`)}
      ${outfit(id,p,fancy)}
      ${pair(oval(29,96,11,12,p.skin,ink))}
      <path fill="${p.skin}" d="M28 86Q26 39 80 39Q134 39 132 86C139 116 116 134 80 134S21 116 28 86Z"/>
      <path fill="${p.hair}" d="${p.fringe}"/>
      <path d="${p.glint}" stroke="${p.gloss}" stroke-width="5.5" fill="none"/>
      ${fancy?tiara:flower(119,59,1.04,'#fff5dc')}
      ${pair(oval(46,109,9,5.3,p.blush))}
      ${[59,101].map(x=>oval(x,95,6.1,8,ink)+oval(x-1.5,92,2.4,2.4,'white')+oval(x+2,98,1.1,1.1,'white')).join('')}
      ${fancy?`<path fill="#9f4352" d="M67 110Q80 105 93 110C91 128 69 128 67 110Z"/>
        <path stroke="none" fill="#ff8588" d="M72 117Q80 112 88 117Q80 126 72 117Z"/>`:
        '<path fill="none" d="M70 112Q80 124 90 112"/>'}`,160,240,3.7);
  }

  const starShape = 'M44 11Q50-1 56 11L67 32L89 35Q101 37 92 46L76 63L80 87Q82 99 71 93L50 82L29 93Q18 99 20 87L24 63L8 46Q-1 37 11 35L33 32Z';
  const star = on => `
    <path fill="${on?'#ffb627':'#a89acc'}" d="${starShape}"/>
    ${at(9,7,`<path stroke="none" fill="${on?'#ffe948':'#e0dafa'}" d="${starShape}"/>`,.82)}
    <path stroke="${on?'#fffec1':'#fff8ff'}" stroke-width="7" fill="none" d="M23 45L40 42L48 25"/>`;
  const wand = svg(`
    <rect x="39" y="62" width="22" height="91" rx="11" fill="#ef5796"/>
    <path fill="none" stroke="#ffafd7" stroke-width="5" d="M48 91V139"/>
    ${oval(50,147,10,10,'#ffcf44',ink)}
    ${at(1,0,star(true),.98)}
    ${oval(50,52,15,15,'#fa669e',ink)}${shine(48,49,.83,'white')}`,100,160,4.6);
  window.ART = Object.assign(window.ART || {}, {
    'hime/bg': bg,
    'hime/shiro': castle(false), 'hime/shiro_a': castle(true),
    'hime/kabocha': pumpkin, 'hime/kabocha_a': coach,
    'hime/sakura': girl('sakura',false), 'hime/sakura_a': girl('sakura',true),
    'hime/sora': girl('sora',false), 'hime/sora_a': girl('sora',true),
    'hime/mimoza': girl('mimoza',false), 'hime/mimoza_a': girl('mimoza',true),
    'hime/tsue': wand,
    'hime/hoshi': svg(star(false),100,100,7),
    'hime/hoshi_a': svg(star(true),100,100,7),
    'hime/kira': svg(`
      <path fill="#ffdf38" d="M50 4Q60 40 96 50Q60 60 50 96Q40 60 4 50Q40 40 50 4Z"/>
      ${shine(50,50,2.7,'white')}`,100,100,4),
  });
})();

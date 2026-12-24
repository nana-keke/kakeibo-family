(() => {
  const svg = body => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#293953" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;

  const roller = x => `<g transform="translate(${x} 81)">
    <circle r="8" fill="#b7cddb" stroke-width="2.5"/>
    <circle r="3.2" fill="#52677e" stroke="none"/>
  </g>`;

  const gravel = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path fill="#945632" d="M-5 1Q-3-4 1-3Q5-2 5 1Q4 4-3 3Q-6 3-5 1Z"/>
    <path fill="#d9945d" d="M-5 0Q-2-5 2-3Q5-2 4 0Q-1 2-5 0Z"/>
    <circle cx="10" cy="-4" r="1.8" fill="#91502e"/>
  </g>`;

  window.ART = Object.assign(window.ART || {}, {
    'hori/bg': `<svg viewBox="0 0 375 667" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="375" height="667" fill="#bceeff"/>
      <g fill="#f5fdff">
        <path d="M0 86Q9 75 24 79C30 52 71 54 76 83Q96 79 102 98Q103 105 90 105H0Z"/>
        <path d="M231 111Q232 95 251 96C260 67 301 71 304 99Q326 95 332 113Q332 118 320 118H241Q230 118 231 111Z"/>
      </g>
      <path fill="#a4dada" d="M0 192Q57 148 119 187T246 183Q310 141 375 175V290H0Z"/>
      <g stroke="#e9bb77" stroke-linejoin="round" stroke-linecap="round" fill="none">
        <path stroke-width="4" d="M328 212V114H341V212M243 114H366V123H243Z"/>
        <path stroke-width="2.5" d="M249 114L335 89L362 114M328 114L335 89L341 114
          M328 125L341 138L328 151L341 164L328 177L341 190
          M247 122l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8"/>
      </g>
      <path stroke="#8cb6c6" stroke-width="2" fill="none" d="M262 125V153q0 7-5 4"/>
      <rect x="319" y="119" width="17" height="15" rx="3" fill="#ffe0a3"/>
      <rect x="322" y="122" width="9" height="7" rx="1" fill="#93cbdc"/>
      <path fill="#afd2dc" d="M0 224V161H44V191H61V175H99V221H212V191H247V168H289V205H311V181H375V260H0Z"/>
      <path stroke="#daedf0" stroke-width="8" stroke-dasharray="9 7" d="M4 174H39M4 191H39M68 187H95M254 181H285M254 197H285M321 194H371"/>
      <path fill="#9cd6a6" d="M0 201Q22 187 45 213Q68 201 86 220Q131 200 166 225Q224 193 271 219Q291 200 314 210Q346 185 375 203V277H0Z"/>
      <path fill="#eec38c" d="M0 234Q44 195 74 214L124 242H247Q269 233 290 220Q314 201 334 219L375 237V290H0Z"/>
      <path fill="#ffdfa2" d="M0 242Q83 236 168 242T375 239V667H0Z"/>
    </svg>`,

    'hori/tsuchi': `<svg viewBox="0 0 375 400" width="375" height="400" xmlns="http://www.w3.org/2000/svg">
      <rect width="375" height="400" fill="#b97448"/>
      <path fill="#c88551" d="M0 0H375V69C300 97 260 54 185 80S60 71 0 94Z"/>
      <path fill="#b16d43" d="M0 173C73 144 120 194 197 169S315 144 375 163V400H0Z"/>
      <path fill="#a86640" d="M0 286C64 296 97 253 181 275S306 298 375 267V400H0Z"/>
      <path fill="none" stroke="#edac70" opacity=".33" stroke-width="4" stroke-linecap="round"
        d="M-3 102Q22 92 66 94M78 95l11 1M224 79Q258 72 298 80M46 179Q74 177 104 184
          M269 164Q310 154 380 175M90 284Q125 273 164 282M177 285l16 4M308 299Q344 294 376 279"/>
      <g opacity=".52">
        ${[[18,46,1],[77,65,-.7],[121,37,.8],[185,55,1],[250,31,-.8],[310,55,.7],[358,36,1],
          [42,134,-1],[104,111,.8],[158,147,.7],[214,112,-1],[281,129,.9],[347,102,-.8],
          [13,209,.8],[82,232,1],[130,194,-.9],[197,225,.7],[242,188,.8],[308,210,-1],[364,246,-.7],
          [44,266,-.8],[108,251,.6],[154,310,1],[225,262,-.9],[276,251,.7],[326,314,.8],
          [24,343,.8],[90,371,-1],[125,334,.6],[196,377,.8],[251,329,-1],[291,367,.7],[354,354,-.9]]
          .map(p => gravel(...p)).join('')}
      </g>
      <path fill="#ad693a" d="M0 0H375V17Q346 26 306 20T231 22T153 20T68 23T0 19Z"/>
      <path fill="#78b956" d="M0 0H375V11Q344 20 306 14T231 16T153 14T68 17T0 13Z"/>
      <path fill="#b5df65" d="M0 0H375V6Q347 14 306 8T231 10T153 8T68 11T0 7Z"/>
      <path fill="none" stroke="#629d49" stroke-width="3" stroke-linecap="round"
        d="M22 12l-3-5m5 5 3-7M85 13l3-5M135 8l-3-5m5 5 2-4M191 15l-4-6m6 6 2-5M269 9l3-5M328 13l-4-6m6 6 3-5"/>
    </svg>`,

    'hori/shatai': svg(`
      <rect x="25" y="59" width="50" height="15" rx="5" fill="#647b91"/>
      <rect x="2" y="67.6" width="96" height="26.8" rx="13.4" fill="#46566e"/>
      <rect x="9" y="73" width="82" height="16" rx="8" fill="#293953" stroke="none"/>
      ${[18,39,60,81].map(roller).join('')}
      <path stroke="#8496aa" stroke-width="2" d="M26 71h6m15 0h6m15 0h6M26 91h6m15 0h6m15 0h6"/>
      <path fill="#ff7745" d="M34 14V9a6 6 0 0 1 12 0v5Z"/>
      <path stroke="#ffe5a8" stroke-width="2" d="M38 9l1-2"/>
      <path fill="#ffc83d" d="M25 52V20Q25 13 32 13H58Q65 13 67 20L75 51Z"/>
      <path fill="#96e2ef" d="M32 44V23Q32 20 35 20H57Q60 20 61 24L66 44Z"/>
      <path d="M44 21V43"/>
      <path stroke="white" d="M50 34l5-8m-17 4 1-2"/>
      <path fill="#ffc83d" d="M4 56V42Q4 35 11 35H26V48H80Q87 48 87 55V59Q87 64 81 64H12Q4 64 4 56Z"/>
      <path fill="#f49a29" stroke="none" d="M6 55Q15 59 31 58H85Q86 62 81 62H12Q6 62 6 55Z"/>
      <path stroke="#fff2a0" d="M10 40H20M32 53H49"/>
      <path stroke-width="2.7" d="M12 46h7m-7 5h7M26 48v9"/>
      <path fill="#fff5ae" stroke-width="2" d="M80 51h5q3 2 2 7h-7Z"/>
      <path fill="#ffc83d" d="M55 61l5-16a10.5 10.5 0 0 1 20 3v13Z"/>
      <circle cx="70" cy="48" r="6.2" fill="#fff2ad"/>
      <circle cx="70" cy="48" r="2.3" fill="#293953" stroke="none"/>`),

    'hori/baketto': svg(`
      <path fill="#ffc83d" d="M31 35L40 11Q43 3 50 3Q59 3 62 13L70 35Z"/>
      <circle cx="50" cy="14" r="6" fill="#fff2ad"/>
      <path fill="#ffc83d" d="M22 29Q24 24 32 24L67 28Q86 30 91 50Q98 79 69 86L16 79Q7 78 9 69Z"/>
      <path fill="#f49a29" stroke="none" d="M90 54Q84 74 58 75L66 85Q95 79 90 54Z"/>
      <path fill="#475a72" d="M23 30Q26 27 32 29L57 33Q65 34 61 43L48 81L11 76Q6 75 8 69Z"/>
      <path fill="#293953" stroke="none" d="M26 33L56 37L51 50L23 56L14 68Z"/>
      <path fill="#ffc83d" d="M60 39Q64 29 74 35Q86 42 85 58Q84 80 63 84L46 81Z"/>
      <path fill="none" stroke="#fff1a1" stroke-width="4" d="M66 42Q70 38 75 46"/>
      <path fill="none" stroke="#e68a25" stroke-width="4" d="M60 69l5-14"/>
      <path fill="#93abba" d="M9 69L53 76L51 85L7 78Z"/>
      <path fill="#d6e4eb" d="M9 76l11 2-9 13q-2 2-5 0ZM25 79l11 2-9 13q-2 2-5 0ZM41 81l12 2-10 13q-2 2-5 0Z"/>
    `),

    'hori/zugaikotsu': svg(`
      <path fill="#ffe4a7" d="M20 52L36 50Q55 72 89 64Q96 69 88 77Q79 86 49 84Q29 83 20 65Z"/>
      <path fill="#fff5d4" d="M9 49C3 28 18 12 37 13Q52 12 65 28L86 35Q96 38 95 51L93 58Q92 62 86 62Q85 70 77 66Q71 72 65 66Q58 71 54 63L43 59Q39 72 26 68Q20 66 19 60Q5 62 5 54Q5 50 9 49Z"/>
      <path fill="#efc987" stroke="none" d="M10 52Q22 54 27 60Q34 65 41 54Q65 62 92 54L91 59Q66 63 42 57Q32 76 20 58Q5 60 10 52Z"/>
      <path fill="#a3dcd8" d="M23 40C21 24 43 21 46 36C49 51 25 55 23 40Z"/>
      <path fill="#e5bc80" stroke-width="2.5" d="M53 46Q56 33 62 40L69 48Q70 53 56 51Q52 51 53 46Z"/>
      <ellipse cx="82" cy="47" rx="4" ry="3" fill="#99785c" stroke="none"/>
      <path fill="none" stroke="white" stroke-width="4" d="M16 32Q20 22 32 20M29 36l3-3"/>
    `),

    'hori/ashi': svg(`
      <path fill="#fff3cd" d="M27 58Q44 47 57 26C51 15 59 4 69 5Q80 5 81 17C98 16 100 37 87 42Q81 45 74 41Q55 53 42 74C49 86 38 98 27 94Q19 92 18 82C2 83 0 63 12 57Q19 54 27 58Z"/>
      <path fill="#efc787" stroke="none" d="M10 75Q19 80 25 74Q23 87 32 87Q39 87 41 81Q39 96 26 92Q20 89 20 80Q13 81 10 75ZM37 72Q51 48 74 36Q85 42 93 29Q92 47 74 39Q55 50 41 73Z"/>
      <path fill="none" stroke="white" stroke-width="5" d="M62 19Q61 13 68 12M13 68Q15 62 22 64M37 58L54 40"/>
      <path fill="none" stroke="#c59258" stroke-width="2.5" d="M81 17l-2 6M18 82l2-5"/>
    `),

    'hori/tamago': svg(`
      <path fill="#fff2bd" d="M51 4C73 4 91 41 91 62C91 83 73 96 50 96C26 96 9 82 9 61C9 39 29 4 51 4Z"/>
      <path fill="#efc47c" stroke="none" d="M76 24C104 68 84 95 49 94Q23 93 15 76C52 99 97 71 76 24Z"/>
      <g fill="#53b9ae" stroke="none">
        <path d="M35 21Q43 9 54 12Q63 16 57 25Q46 35 35 27Z"/>
        <ellipse cx="27" cy="57" rx="11" ry="13"/>
        <ellipse cx="68" cy="43" rx="10" ry="8" transform="rotate(32 68 43)"/>
        <circle cx="54" cy="75" r="9"/><circle cx="43" cy="45" r="4"/>
        <circle cx="78" cy="65" r="4"/>
      </g>
      <path fill="none" stroke="#a4774d" stroke-width="2.6" d="M12 71l14 4 9-7 8 3M85 36l-8-5-4-10"/>
      <path fill="none" stroke="white" stroke-width="5" d="M24 39Q27 30 36 22"/>
    `),

    'hori/anmonaito': svg(`
      <path fill="#ffb377" d="M62 88C32 102 4 79 5 49C6 20 30 3 55 5C85 7 101 36 92 64L96 74Q98 79 92 82L73 94Q66 98 62 88Z"/>
      <path fill="#f5865c" stroke="none" d="M8 59Q28 93 61 78L62 86Q25 102 8 59ZM71 51Q80 72 57 78Q31 83 26 55Q45 87 71 51Z"/>
      <path fill="none" stroke="#fff0b1" stroke-width="5" d="M18 69l9-5M10 51l12 1M15 32l11 5M28 17l7 10M48 11l1 11M68 15l-5 11M83 30l-10 5M88 49l-10 1M85 66l-11 3M35 83l4-7M51 86v-6"/>
      <path fill="none" d="M62 88L60 76C83 67 80 27 52 25C20 22 14 65 42 69C63 73 70 43 51 41C38 39 35 56 47 56Q52 56 52 51"/>
      <path fill="#ffdc92" d="M60 76Q76 73 92 64L96 74Q98 79 92 82L73 94Q66 98 62 88Z"/>
      <path fill="none" stroke="white" d="M68 80l11-4M35 13l5-1"/>
    `),

    'hori/ashiato': svg(`
      <path fill="#719bb5" d="M5 35L22 12L63 5L90 22L96 61L82 87L41 96L10 80Z"/>
      <path fill="#c1e6e7" d="M5 35L22 12L63 5L90 22L93 54L78 79L41 87L11 74Z"/>
      <path fill="none" stroke="#f2ffff" stroke-width="4" d="M12 36L26 18L46 15"/>
      <path fill="#48738d" d="M36 62Q39 56 25 44C11 29 22 23 33 32L43 42C39 8 57 6 57 41L69 29C81 20 88 31 76 44Q60 58 64 65C68 81 29 82 36 62Z"/>
      <path fill="none" stroke="#82bfca" stroke-width="4" d="M41 68Q49 74 59 68M24 35l10 11M50 25v16M76 32l-9 10"/>
      <path fill="none" stroke="#719bb5" stroke-width="2.5" d="M15 57l6 2M26 69l2 1M79 58l5-3M66 16l3 2"/>
    `),

    'hori/shippo': svg(`
      <path fill="none" stroke-width="11" d="M15 24C54 22 90 37 82 65Q75 88 34 87"/>
      <path fill="none" stroke="#eab876" stroke-width="6" d="M15 24C54 22 90 37 82 65Q75 88 34 87"/>
      ${[[16,24,0,1],[39,26,12,.94],[60,33,27,.86],[76,45,54,.78],
        [82,61,97,.71],[75,75,137,.64],[62,83,161,.56],[48,87,175,.49]]
        .map(([x,y,a,s]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">
          <path fill="#fff3ce" stroke-width="${3/s}" d="M-9-7Q-12-14-5-13L-3-18Q0-22 3-18L5-12Q12-14 9-6Q7 0 9 7Q11 14 4 12Q0 19-4 12Q-12 15-9 6Z"/>
          <path fill="none" stroke="#e4b474" stroke-width="4" d="M-5 7Q0 5 5 7"/>
          <path stroke="white" stroke-width="4" d="M-4-7v6"/>
        </g>`).join('')}
      <path fill="#fff3ce" d="M41 83Q44 89 39 93Q25 94 12 83Q9 79 15 80Q27 85 37 82Z"/>
    `)
  });
})();

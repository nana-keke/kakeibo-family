(() => {
  const svg = body => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#293953" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const bubble = (x,y,r) => `<g transform="translate(${x} ${y})">
    <circle r="${r}" fill="#c1f3ff" stroke="#3989ba" stroke-width="2.5"/>
    <circle r="${r*.83}" cy="${-r*.09}" fill="#f6feff" stroke="none"/>
    <path d="M${-r*.55} ${-r*.17}q${r*.08} ${-r*.32} ${r*.4} ${-r*.39}" fill="none" stroke="#a0e6f7"/>
  </g>`;

  window.ART = Object.assign(window.ART || {}, {
    'common/good': svg(`
      <circle cx="50" cy="50" r="47" fill="#fffdf0"/>
      <g stroke="none">
        <circle cx="50" cy="50" r="42.5" fill="#24bcb9"/>
        <path fill="#fffdf0" d="M24 20Q25 28 32 29Q25 30 24 38Q23 30 16 29Q23 28 24 20Z
          M72 16Q73 23 79 24Q73 25 72 32Q71 25 65 24Q71 23 72 16Z
          M37 77Q38 82 43 83Q38 84 37 89Q36 84 31 83Q36 82 37 77Z"/>
      </g>
      <path fill="#ffdf42" d="M25 46C35 43 43 30 43 20C43 11 55 11 59 21Q62 28 58 37
        H76C86 37 87 47 81 49C88 52 86 60 80 61C85 65 82 72 76 73C80 78 76 84 69 84
        H54C42 84 37 77 25 76Z"/>
      <path fill="#ffb62e" stroke="none" d="M28 68C41 68 44 78 57 78H76Q75 82 69 82H54C43 82 38 75 28 74Z"/>
      <path fill="none" d="M81 49H65C58 49 58 61 65 61H80M64 61C57 61 57 73 64 73H76M62 73Q56 77 61 83"/>
      <path fill="none" stroke="#fff6a3" d="M49 20Q49 29 42 38M67 42H76"/>
      <rect x="13" y="42" width="17" height="38" rx="5" fill="#ff626c"/>
      <path stroke="#ffb8aa" fill="none" d="M18 55V49"/>
      <circle cx="21.5" cy="71" r="3" fill="#fffdf0" stroke="none"/>`),
    'common/doro': svg(`
      <g fill="#a56842" stroke="#69402e">
        <path d="M22 38C11 26 23 16 33 24C40 30 41 8 55 11C68 13 60 32 71 28C88 21 92 39 82 45C75 50 97 52 93 65C89 77 75 67 72 76C68 91 54 91 48 81C42 71 32 94 20 83C11 74 27 66 15 63C0 60 4 44 16 45Q29 46 22 38Z"/>
        <circle cx="11" cy="29" r="5"/><circle cx="85" cy="83" r="6"/>
        <circle cx="75" cy="13" r="4"/>
      </g>
      <path fill="#874c32" stroke="none" d="M24 57Q39 65 53 56T77 55Q72 58 68 66Q63 78 52 70Q45 65 36 70Q25 75 24 57Z"/>
      <path d="M33 45q1-7 8-8m9-11q0-4 4-5m11 22 5-2" fill="none" stroke="#d99b65" stroke-width="5"/>`),
    'common/awa': svg(`
      ${bubble(15,25,8)}${bubble(79,15,6)}
      ${bubble(47,32,24)}${bubble(74,46,18)}${bubble(25,56,21)}
      ${bubble(70,70,19)}${bubble(42,68,25)}${bubble(14,81,9)}
      ${bubble(90,62,7)}`),
    'common/fusen': svg(`
      <path d="M50 83c8 5-6 9 0 14" fill="none" stroke-width="2.5"/>
      <path fill="#ff7197" d="M50 77l-5 9q5 2 10 0Z"/>
      <path fill="#ff90ae" d="M50 3C25 3 9 19 9 40C9 62 30 81 50 81S91 62 91 40C91 19 75 3 50 3Z"/>
      <ellipse cx="50" cy="40" rx="37" ry="34" fill="#ffe6ee" stroke="none"/>
      <path d="M20 29q3-9 13-14m7-3 2-.5" fill="none" stroke="white" stroke-width="5"/>`)
  });
})();

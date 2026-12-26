// 開いたらすぐ始まる（スタートボタンなし）。2026-12-26 本人の決定
// 例外: 場面を選ぶ遊び（#start が .fuda の札）は選ぶ画面から。「だれの こえ」は、触る前は鳴き声が鳴らず答えられないのでボタンを残す
if (!document.querySelector('#start.fuda') && !location.pathname.includes('/nakigoe/')) {
  document.head.insertAdjacentHTML('beforeend', '<style>#start { display:none !important }</style>')
  // 画面に触る前の声はブラウザに止められるので、最初に触った時に言う
  let waiting
  const speech = window.speechSynthesis, speak = speech?.speak.bind(speech)
  if (speech) speech.speak = u => { if (navigator.userActivation?.hasBeenActive === false) waiting = u; else { waiting = null; speak(u) } }
  document.addEventListener('pointerup', e => {
    if (waiting && !e.target.closest?.('#mute,#menu')) speak(waiting)
    waiting = null
  }, true)
  const go = () => {
    const start = document.querySelector('#start')
    if (start && !document.hidden && document.body.dataset.state === 'home') start.click()
  }
  new MutationObserver(go).observe(document.body, { attributes: true, attributeFilter: ['data-state'] })
  document.addEventListener('visibilitychange', () => setTimeout(go))
  addEventListener('pageshow', go)
  go()
}

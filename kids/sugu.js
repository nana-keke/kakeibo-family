// 消音は、解除するまで全部の遊びで引き継ぐ。始まる時の音も出ないよう、下で始めるより先に効かせる
{
  const mute = document.querySelector('#mute')
  if (localStorage.kids_mute === '1') mute.click()
  mute.addEventListener('click', () => { localStorage.kids_mute = mute.getAttribute('aria-pressed') === 'true' ? '1' : '0' })
}
// ほかの画面へ移る時は、案内の声をその場で切る。離れ際に遊びが最初に戻って、言い直すのも止める
let kidsLeaving = false
{
  const speech = window.speechSynthesis, speak = speech?.speak.bind(speech)
  if (speech) speech.speak = u => { if (!kidsLeaving) speak(u) }
  const leave = () => { kidsLeaving = true; speech?.cancel() }
  document.addEventListener('click', e => { if (e.target.closest?.('a[href]')) leave() })
  addEventListener('pagehide', leave)
  addEventListener('pageshow', () => { kidsLeaving = false })
}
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
    if (start && !kidsLeaving && !document.hidden && document.body.dataset.state === 'home') start.click()
  }
  new MutationObserver(go).observe(document.body, { attributes: true, attributeFilter: ['data-state'] })
  document.addEventListener('visibilitychange', () => setTimeout(go))
  addEventListener('pageshow', go)
  go()
}

// お試し: URL に ?sugu が付いた時だけ、スタートボタンなしで、開いたらすぐ始まる（場面を選ぶ遊びは、選ぶ画面のまま）
if (new URLSearchParams(location.search).has('sugu')) {
  document.addEventListener('click', e => { const a = e.target.closest?.('a'); if (a) a.search = '?sugu' }, true) // 一覧と行き来してもお試しのまま
  // 「だれの こえ」は、触る前は鳴き声が鳴らず答えられないので、ボタンを残す
  if (document.querySelector('#menu') && !location.pathname.includes('/nakigoe/')) {
    // 最初の画面がなくなるので、遊んでいる間の左上を「一覧へ戻る」にする
    document.head.insertAdjacentHTML('beforeend', `<style>#start:not(.fuda), body[data-state=play] #home { display:none !important }
      body[data-state=play] #menu { display:grid !important; width:56px; height:56px; padding:6px; border-radius:18px }</style>`)
    // 画面に触る前の声はブラウザに止められるので、最初に触った時に言う
    let waiting
    const speech = window.speechSynthesis, speak = speech?.speak.bind(speech)
    if (speech) speech.speak = u => { if (navigator.userActivation?.hasBeenActive === false) waiting = u; else { waiting = null; speak(u) } }
    document.addEventListener('pointerup', e => {
      if (waiting && !e.target.closest?.('#mute,#menu')) speak(waiting)
      waiting = null
    }, true)
    const go = () => {
      const start = document.querySelector('#start:not(.fuda)')
      if (start && !document.hidden && document.body.dataset.state === 'home') start.click()
    }
    new MutationObserver(go).observe(document.body, { attributes: true, attributeFilter: ['data-state'] })
    document.addEventListener('visibilitychange', () => setTimeout(go))
    addEventListener('pageshow', go)
    go()
  }
}

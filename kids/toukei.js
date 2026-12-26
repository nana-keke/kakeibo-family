// 遊びの人気を知るための集計。最初に遊びを開く時に1回だけ聞き、「協力する」の時だけ、年齢・性別ごとの回数を送る
// 名前・誕生日・端末の番号は送らない。結果は toukei/miru.py で見る
{
  const URL_ = 'https://yubiasobi-land-toukei-default-rtdb.asia-southeast1.firebasedatabase.app/yubiasobi/v1.json?print=silent'
  const YEAR = 365*24*3600e3
  const load = (key, none) => { try { return JSON.parse(localStorage[key]) } catch { return none } }
  const save = (key, value) => { try { localStorage[key] = JSON.stringify(value) } catch {} }
  const day = () => new Date().toLocaleDateString('sv') // 2026-12-26 の形
  const dare = () => load('kids_dare', null) // {g:'3m', t:答えた時} 。g が空なら送らない

  // 遊び側の同じ名前の部品を上書きしないよう、function ではなく const で書く
  const add = (asobi, koumoku) => {
    const g = dare()?.g
    if (!g) return
    const queue = load('kids_okuru', {}), key = [day().slice(0,7), location.protocol === 'asobi:' ? 'app' : 'web', g, asobi, koumoku].join('/')
    queue[key] = Math.min(50, (queue[key] || 0)+1)
    save('kids_okuru', queue)
  }
  // ためた分は、次に画面を開いた時にまとめて送る。圏外やサーバーの不調なら残しておき、また次に送る（受付に断られた分は、何度送っても通らないので捨てる）
  const send = () => {
    const queue = load('kids_okuru', {}), keys = Object.keys(queue)
    if (!keys.length) return
    save('kids_okuru', {})
    const body = JSON.stringify(Object.fromEntries(keys.map(k => [k, {'.sv':{increment:queue[k]}}])))
    fetch(URL_, {method:'PATCH', body, keepalive:true}).then(r => { if (r.status >= 500) throw r }).catch(() => {
      if (!dare()?.g) return // 送る前に協力をやめた
      const now = load('kids_okuru', {})
      for (const k of keys) now[k] = Math.min(50, (now[k] || 0)+queue[k])
      save('kids_okuru', now)
    })
  }
  send()

  const main = document.querySelector('main')
  if (document.querySelector('#menu')) { // 遊びの画面
    const asobi = location.pathname.split('/').filter(p => p && p !== 'index.html').pop()
    let done = false, ever = false, pressed = false
    if (dare()?.g) {
      add(asobi, 'open')
      const days = load('kids_hi', {})
      if (days[asobi] && days[asobi] !== day()) add(asobi, 'mata') // 別の日にまた開いた
      save('kids_hi', {...days, [asobi]:day()})
    }
    // 画面を離れる時にも完成の画面は消えるので、ボタンが押された時だけ「もう一回」と数える
    document.addEventListener('click', e => { if (e.target.closest?.('#again')) pressed = true }, true)
    new MutationObserver(() => {
      const now = !!document.querySelector('#again')
      if (now === done) return
      done = now
      if (now) ever = true
      if (now) add(asobi, 'done')
      else if (pressed) add(asobi, 'again')
      pressed = false
    }).observe(main, {childList:true, subtree:true})
    addEventListener('pagehide', () => { if (!ever && performance.now() < 20000) add(asobi, 'sugu') }) // すぐやめた
  } else { // 一覧
    const BOX = `<style>
#kiku { position:fixed; inset:0; z-index:9; overflow:auto; padding:calc(16px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom)); background:#aee4f5; color:#293953; font:16px/1.6 system-ui,sans-serif; touch-action:pan-y }
#kiku form { max-width:430px; margin:auto; padding:20px; background:#fff; border-radius:28px }
#kiku h1 { margin:0 0 4px; font-size:20px } #kiku h2 { margin:16px 0 8px; font-size:16px } #kiku p { margin:0; font-size:14px }
#kiku .r { display:grid; grid-template-columns:repeat(3,1fr); gap:8px }
#kiku label { position:relative; display:grid; place-items:center; min-height:52px; border:2px solid #c9d6df; border-radius:16px; font-weight:bold; text-align:center }
#kiku input { position:absolute; opacity:0 } #kiku label:has(:checked) { background:#ffe59a; border-color:#293953 } #kiku label:has(:focus-visible) { outline:3px solid #2b7bbb }
#kiku button { display:block; width:100%; min-height:56px; margin-top:12px; border:2px solid #293953; border-radius:18px; background:#fff; color:#293953; font:bold 16px system-ui,sans-serif }
#kiku button[value=ok] { background:#ffcc45 } #kiku button:disabled { opacity:.4 }
#ouchi { display:block; margin:20px auto 0; min-height:48px; padding:0 20px; border:0; border-radius:16px; background:#ffffff90; color:#293953; font:14px system-ui,sans-serif }
</style>`
    const radio = (name, value, text) => `<label><input type="radio" name="${name}" value="${value}">${text}</label>`
    const ask = then => {
      const box = document.createElement('div')
      box.id = 'kiku'
      box.innerHTML = BOX+`<form><h1>おうちの方へ</h1><p>人気の遊びを知るため、遊んだ回数の集計にご協力ください。</p>
<h2>お子さんの年齢</h2><div class="r">${[1,2,3,4,5].map(n => radio('nen',n,n+'さい')).join('')}${radio('nen',6,'6さい以上')}</div>
<h2>性別</h2><div class="r">${radio('sei','m','男の子')}${radio('sei','f','女の子')}${radio('sei','n','こたえない')}</div>
<h2>送るもの</h2><p>「3さい・男の子・ピザやさん・1回」のような回数だけです。名前や端末の番号は送りません。あとから一覧のいちばん下の「おうちの方へ」で変えられます。</p>
<button value="ok" disabled>協力する</button><button value="no">協力しない</button><button value="otona">おとなが試す（集計しない）</button></form>`
      const form = box.querySelector('form')
      const old = dare()?.g
      if (old) for (const [name,value] of [['nen',old[0]],['sei',old[1]]]) form.elements[name].value = value
      const check = () => { form.querySelector('[value=ok]').disabled = !form.elements.nen.value || !form.elements.sei.value }
      form.onchange = check
      check()
      form.onsubmit = async e => {
        e.preventDefault()
        const ok = e.submitter?.value === 'ok'
        if (ok && window.kidsOtona && !await window.kidsOtona()) return // アプリ版: 協力は、大人の確認が済んだ時だけ（kounyu.js）
        save('kids_dare', {g:ok ? form.elements.nen.value+form.elements.sei.value : '', t:Date.now()})
        if (!ok) for (const key of ['kids_okuru','kids_hi']) localStorage.removeItem(key)
        box.remove()
        then?.()
      }
      // 遊びを押した指の click が、出てきたばかりの選択肢に届いて勝手に選ばれるのを止める（押し始めがこの画面の時だけ受ける）
      let started = false
      box.addEventListener('pointerdown', () => { started = true }, true)
      box.addEventListener('click', e => { if (e.detail && !started) { e.stopPropagation(); e.preventDefault() } }, true)
      document.body.append(box)
    }
    // 最初に遊びを選んだ時に聞く。年齢は変わるので、1年たったらもう一度（自動の試験では聞かない）
    document.addEventListener('click', e => {
      const a = e.target.closest?.('main a'), before = dare()
      if (!a || navigator.webdriver || before && Date.now()-before.t < YEAR) return
      e.preventDefault()
      e.stopPropagation()
      if (!document.querySelector('#kiku')) ask(() => { location.href = a.href })
    }, true)
    main.insertAdjacentHTML('afterend', BOX+'<button id="ouchi">おうちの方へ</button>')
    document.querySelector('#ouchi').onclick = () => ask()
    Object.assign(window, {kidsKiku:ask, kidsDare:dare}) // アプリ版の「おうちの方へ」が使う
  }
}

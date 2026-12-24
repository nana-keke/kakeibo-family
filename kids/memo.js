// 指摘モード。URL に ?memo が付いた時だけ動く。指摘は、このブラウザの中（localStorage）にだけ残る
if (new URLSearchParams(location.search).has('memo')) {
  const KEY = 'kids_memo', { no, name } = document.currentScript.dataset
  const load = () => localStorage.getItem(KEY) || ''
  const host = document.createElement('div')
  host.id = 'memo'
  const ui = host.attachShadow({ mode: 'open' }), $ = id => ui.getElementById(id)
  let where = ''
  ui.innerHTML = `<style>
    :host { position:fixed; inset:0; z-index:99999; pointer-events:none; font:16px/1.5 system-ui,sans-serif; color:#293953; text-align:left }
    [hidden] { display:none !important }
    * { box-sizing:border-box }
    button { font:inherit; font-weight:bold; color:inherit; min-height:44px; padding:0 16px; border:2px solid #293953; border-radius:12px; background:#fff; cursor:pointer; touch-action:manipulation }
    button.main { background:#ffcc45 }
    #bar, #form, #list, #pick { pointer-events:auto }
    #bar { position:absolute; top:calc(12px + env(safe-area-inset-top)); left:50%; translate:-50% 0; display:flex; gap:6px }
    #bar button { padding:0 10px }
    #pick { position:absolute; inset:0; cursor:crosshair; touch-action:none }
    #pick p { position:absolute; left:50%; top:12px; translate:-50% 0; margin:0; padding:8px 14px; border-radius:12px; background:#293953; color:#fff; white-space:nowrap }
    #mark { position:absolute; width:28px; height:28px; margin:-14px; border:4px solid #e0302a; border-radius:50% }
    #form, #list { position:absolute; left:50%; bottom:12px; translate:-50% 0; width:min(400px,calc(100vw - 24px)); padding:12px; border-radius:16px; background:#fff; box-shadow:0 4px 24px #0006 }
    textarea { width:100%; font:inherit; padding:8px; border:2px solid #8a94a3; border-radius:8px; user-select:text; -webkit-user-select:text; touch-action:auto }
    p { margin:0 0 8px }
    .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:8px }
    @media (min-width:900px) { #bar { left:auto; right:24px; translate:none } #form, #list { left:auto; right:24px; translate:none } }
  </style>
  <div id="bar"><button id="start" class="main">指摘</button><button id="open"></button></div>
  <div id="pick" hidden><p>直したい所を押す</p></div>
  <div id="mark" hidden></div>
  <div id="form" hidden><textarea id="text" rows="3" aria-label="指摘の内容" placeholder="どう直したいか"></textarea>
    <div class="row"><button id="add" class="main">ためる</button><button id="cancel">やめる</button></div></div>
  <div id="list" hidden><p id="note"></p><textarea id="all" rows="10" aria-label="ためた指摘"></textarea>
    <div class="row"><button id="copy" class="main">まとめてコピー</button><button id="close">閉じる</button><button id="clear">空にする</button></div></div>`

  const show = id => {
    for (const x of ['bar', 'pick', 'form', 'list']) $(x).hidden = x !== id
    $('mark').hidden = id !== 'form'
    $('open').textContent = `一覧 ${load().split('\n').filter(l => l.startsWith('・')).length}`
  }
  const scene = () => {
    const data = { ...document.querySelector('#scene')?.dataset }
    const state = { home: '最初の画面', play: '遊んでいる途中', done: '完成の画面' }[document.body.dataset.state] || '一覧の画面'
    return [state, Object.entries(data).map(([k, v]) => `${k}=${v}`).join(' ')]
  }
  // 押した所を、遊びの中の座標（375x667）と、そこにある部品の名前にする。部品は押せない作りなので四角の範囲で探す
  const spot = (x, y) => {
    const r = (document.querySelector('#scene') || document.querySelector('main')).getBoundingClientRect(), m = document.querySelector('main').getBoundingClientRect()
    const third = (v, names) => names[Math.max(0, Math.min(2, Math.floor(v * 3)))]
    const area = third((y - m.top) / m.height, ['上', '中ほど', '下']) + 'の' + third((x - m.left) / m.width, ['左', '中央', '右'])
    const parts = [...document.querySelectorAll('main [id], main [class], main a')].filter(e => e instanceof HTMLElement && !['screen', 'scene'].includes(e.id))
      .map(e => [e, e.getBoundingClientRect()]).filter(([, b]) => b.width && x >= b.left && x <= b.right && y >= b.top && y <= b.bottom)
      .sort((a, b) => a[1].width * a[1].height - b[1].width * b[1].height).slice(0, 3)
      .map(([e]) => (e.id ? '#' + e.id : e.className ? '.' + e.className.split(' ')[0] : e.getAttribute('href')) + (e.dataset.id ? `(${e.dataset.id})` : ''))
    return [area, `x${Math.round((x - r.left) * 375 / r.width)} y${Math.round((y - r.top) * 375 / r.width)} ${parts.join(' ')} 画面${innerWidth}x${innerHeight}`]
  }
  let now
  const act = {
    start() { now = scene(); show('pick') },
    pick(e) {
      const [area, detail] = spot(e.clientX, e.clientY)
      where = [`${no} ${name}`, now[0], area]
      where.detail = `${now[1]} ${detail}`.trim()
      Object.assign($('mark').style, { left: e.clientX + 'px', top: e.clientY + 'px' })
      $('text').value = ''
      show('form')
      $('text').focus()
    },
    add() {
      const text = $('text').value.trim().replace(/\s*\n\s*/g, ' ')
      if (!text) return $('text').focus()
      localStorage.setItem(KEY, load() + `・${where.join('｜')}｜${text}［${where.detail}］\n`)
      show('bar')
    },
    cancel() { show('bar') },
    open() { $('note').textContent = 'ここで直接直せます'; $('all').value = load(); show('list') },
    copy() {
      $('all').focus(); $('all').select()
      navigator.clipboard.writeText($('all').value).then(() => $('note').textContent = 'コピーしました', () => $('note').textContent = '選択したので、Ctrl+C でコピーしてください')
    },
    close() { show('bar') },
    clear() { if (confirm('ためた指摘を全部消しますか？')) { localStorage.removeItem(KEY); show('bar') } },
  }
  $('all').addEventListener('input', () => {
    const v = $('all').value
    localStorage.setItem(KEY, v && !v.endsWith('\n') ? v + '\n' : v)
  })
  // 遊びより先に受け取り、指摘の操作を遊びへ渡さない
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'mousedown', 'mouseup', 'touchstart', 'touchmove', 'touchend', 'click', 'dblclick', 'keydown', 'keyup', 'contextmenu', 'selectstart'])
    addEventListener(type, e => {
      if (e.target === host) {
        e.stopImmediatePropagation()
        if (type === 'click') act[e.composedPath().find(n => n.id && act[n.id])?.id]?.(e)
      } else if (type === 'click') {
        const a = e.target.closest?.('a')
        if (a) a.search = '?memo'  // 一覧と遊びを行き来しても指摘モードのまま
      }
    }, true)
  addEventListener('DOMContentLoaded', () => {
    document.body.append(host)
    if (no === '0') document.head.insertAdjacentHTML('beforeend', `<style>main { counter-reset:n; padding-top:52px } main a { position:relative; counter-increment:n }
      main a::after { content:counter(n) ' ' attr(aria-label); position:absolute; left:0; right:0; bottom:0; padding:4px 6px; background:#fffffff2; color:#293953; font:bold 14px system-ui,sans-serif }</style>`)
    show('bar')
  })
}

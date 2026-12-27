// Web版だけ。気休めの合言葉と、家族用のURL（どちらも本物の認証ではない。中身は公開リポジトリで見える）
// 普段のURLはアプリと同じ無料の5本だけ。?kazoku=… を1回開いた端末では全部遊べて、合言葉も聞かない
// navigator.webdriver は自動の試験。試験のたびに聞かれないよう、家族として通す
{
  const url = new URL(location.href), kazoku = 'm7k4wq', root = document.documentElement
  if (url.searchParams.get('kazoku') === kazoku) localStorage.kids_kazoku = '1'
  const zenbu = navigator.webdriver || localStorage.kids_kazoku === '1'
  // 合言葉は家計簿などと同じ方式・同じ合言葉で、そちらを開いたことのある端末ではそのまま通る
  if (!zenbu && !localStorage.getItem('kakeibo-auth') && url.searchParams.get('key') !== '2029' && prompt('パスワードを入力してください') !== '2029') {
    root.innerHTML = '<body style="text-align:center;padding:40px;font-family:sans-serif;color:#888">アクセスできません</body>'
    window.stop()
  } else {
    if (!zenbu) localStorage.setItem('kakeibo-auth', '1')
    root.toggleAttribute('data-zenbu', zenbu)
    if (!zenbu && 'kazoku' in document.currentScript.dataset) { // 家族用の遊びを直接開いた時は一覧へ
      window.stop()
      location.replace('../')
    } else if (localStorage.kids_kazoku === '1' && document.querySelector('link[rel=manifest]')) { // 一覧。ホーム画面やお気に入りに入れても家族用のまま開くように
      url.searchParams.set('kazoku', kazoku)
      history.replaceState(history.state, '', url)
    }
  }
}

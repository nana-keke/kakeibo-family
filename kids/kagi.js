// 気休めの合言葉（Web版だけ。家計簿などと同じ方式・同じ合言葉で、そちらを開いたことのある端末ではそのまま通る）。本物の認証ではない
// navigator.webdriver は自動の試験。試験のたびに聞かれないよう通す
if (!navigator.webdriver && !localStorage.getItem('kakeibo-auth') && new URLSearchParams(location.search).get('key') !== '2029' && prompt('パスワードを入力してください') !== '2029') {
  document.documentElement.innerHTML = '<body style="text-align:center;padding:40px;font-family:sans-serif;color:#888">アクセスできません</body>'
  window.stop()
} else if (!navigator.webdriver) localStorage.setItem('kakeibo-auth', '1')

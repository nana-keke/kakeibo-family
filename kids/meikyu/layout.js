window.LAYOUT = {
  // 1問目・2問目・3問目の 列・行・道の太さ・始点と終点の範囲。縦長の画面では x=34〜341 しか見えないので、その内側に収める
  dan:[{c:3,r:4,w:54,x0:74,x1:301},{c:4,r:5,w:46,x0:70,x1:305},{c:5,r:7,w:36,x0:64,x1:311}],
  y0:122, y1:600,
  // 場面のカード: 3列に並べる。中の絵は 290x162 の大きさで作り、カードの幅に縮める
  fuda:Array.from({length:18},(_,i) => ({x:[88,187.5,287][i%3],y:108+Math.floor(i/3)*87})), fudaW:92, fudaH:78,
  // 場面。増やす時は1行足す。shikake: kagi 鍵と扉 / tomo 友だちを連れる / warp 近道。wk・wg は道の太さ46の時の主役とゴールの幅
  basho:[
    {id:'mori', bg:'kakurenbo/bg', bgCss:'', ko:'kakurenbo/risu', ie:'bus/ie', soto:'#8a5a3c', naka:'#fbe6b8', shikake:'kagi', wk:50, wg:72, fudaY:-130, fudaKo:92, fudaIe:104, koe:'かぎを ひろって、おうちへ いこう！',
     goalBg:'kakurenbo/bg', goal:['kakurenbo/usagi_a','kakurenbo/risu_a','kakurenbo/kuma_a']},
    {id:'umi', bg:'tsuri/bg', bgCss:'transform:scale(1.62);transform-origin:50% 100%', ko:'tsuri/m_kame', ie:'jishaku/hako', soto:'#1d6f97', naka:'#d8f6f4', shikake:'tomo', tomo:['tsuri/m_aka','tsuri/m_fugu'], wk:58, wg:66, fudaY:-330, fudaKo:120, fudaIe:92, koe:'おともだちを つれて いこう！',
     goalBg:'tsuri/bg', goal:['tsuri/m_aka','tsuri/m_kame','tsuri/m_fugu']},
    {id:'uchu', bg:'rocket/bg', bgCss:'', ko:'rocket/rocket', ie:'rocket/hoshi_dosei', soto:'#293953', naka:'#8f8fe0', shikake:'warp', wk:36, wg:74, fudaY:-160, fudaKo:72, fudaIe:112, koe:'ピンクの まるで、ワープ！',
     goalBg:'rocket/bg', goal:['rocket/hoshi_kira','rocket/rocket','rocket/tako_a']},
    {id:'yuki', bg:'yuki/bg', bgCss:'', ko:'yukigassen/penguin', ie:'bus/ie', soto:'#5b86b5', naka:'#f3fbff', shikake:'tomo', tomo:['yuki/usagi','yuki/kitsune'], wk:46, wg:72, fudaY:-150, fudaKo:104, fudaIe:104, koe:'おともだちを つれて かえろう！',
     goalBg:'yuki/bg', goal:['yuki/usagi_a','yuki/penguin_a','yuki/kitsune_a']},
    {id:'kyouryu', bg:'tamago/bg', bgCss:'', ko:'tamago/tama_tyranno', ie:'tamago/tyranno', soto:'#7a5a34', naka:'#f8e7b0', shikake:'kagi', wk:48, wg:74, fudaY:-150, fudaKo:104, fudaIe:104, koe:'かぎを ひろって、パパの ところへ いこう！',
     goalBg:'tamago/bg', goal:['tamago/tricera_a','tamago/tyranno_a','tamago/stego_a']},
    {id:'oshiro', bg:'hime/bg', bgCss:'', ko:'hime/sakura', ie:'hero/ie', soto:'#7d5a9c', naka:'#fff0f6', shikake:'warp', wk:40, wg:72, fudaY:-150, fudaKo:104, fudaIe:104, koe:'ピンクの まるで、ワープ！',
     goalBg:'hime/bg', goal:['hime/shiro_a','hime/sakura_a','hime/sora_a']},
    {id:'hatake', bg:'imo/bg_yaki', bgCss:'', ko:'imo/inoshishi', ie:'imo/futo', soto:'#8a4f2c', naka:'#ffe9c4', shikake:'tomo', tomo:['imo/risu','imo/tanuki'], wk:50, wg:54, fudaY:-150, fudaKo:104, fudaIe:104, koe:'おともだちと おいもを とりに いこう！',
     goalBg:'imo/bg_yaki', goal:['imo/risu_a','imo/inoshishi_a','imo/tanuki_a']},
    {id:'ike', bg:'kaeru/bg', bgCss:'', ko:'kaeru/midori', ie:'kaeru/kaasan', soto:'#3f8f86', naka:'#eafff2', shikake:'tomo', tomo:['kaeru/kiiro','kaeru/momo'], wk:48, wg:72, fudaY:-150, fudaKo:104, fudaIe:104, koe:'きょうだいを つれて、ママの ところへ！',
     goalBg:'kaeru/bg', goal:['kaeru/kiiro_a','kaeru/midori_a','kaeru/momo_a']},
    {id:'safari', bg:'camera/bg', bgCss:'', ko:'gohan/lion', ie:'gohan/suika', soto:'#8d6a2c', naka:'#fff3c9', shikake:'kagi', wk:54, wg:60, fudaY:-150, fudaKo:104, fudaIe:104, koe:'かぎを ひろって、すいかを たべよう！',
     goalBg:'camera/bg', goal:['gohan/zou_a','gohan/lion_a','gohan/kirin_a']},
    {id:'yoru', bg:'hanabi/bg', bgCss:'', ko:'oyasumi/usagi', ie:'oyasumi/tsuki', soto:'#1f2a52', naka:'#c9d4ff', shikake:'warp', wk:46, wg:70, fudaY:-150, fudaKo:104, fudaIe:104, koe:'ピンクの まるで、ワープ！',
     goalBg:'hanabi/bg', goal:['seiza/neko_a','seiza/kuma_a','seiza/usagi']},
    {id:'hamabe', bg:'jishaku/bg', bgCss:'', ko:'jishaku/kani', ie:'jishaku/hako', soto:'#b8823f', naka:'#fffbe6', shikake:'kagi', wk:54, wg:64, fudaY:-150, fudaKo:104, fudaIe:104, koe:'かぎを ひろって、たからばこを あけよう！',
     goalBg:'jishaku/bg', goal:['jishaku/penguin_a','jishaku/kani_a','jishaku/kame_a']},
    {id:'okashi', bg:'gattai/bg', bgCss:'', ko:'meiro/ari_aka', ie:'meiro/o_donut', soto:'#c56a92', naka:'#fff7e8', shikake:'tomo', tomo:['meiro/ari_ao','meiro/ari_ki'], wk:42, wg:56, fudaY:-150, fudaKo:104, fudaIe:104, koe:'みんなで ドーナツを たべに いこう！',
     goalBg:'gattai/bg', goal:['meiro/ari_ao_a','meiro/ari_aka_a','meiro/ari_ki_a']},
    {id:'machi', bg:'hashigo/bg', bgCss:'', ko:'puzzle/patcar', ie:'bus/tei', soto:'#59657a', naka:'#e8ecf3', shikake:'kagi', wk:60, wg:48, fudaY:-150, fudaKo:104, fudaIe:104, koe:'かぎを ひろって、しゅっぱつ！',
     goalBg:'hashigo/bg', goal:['bus/neko','puzzle/patcar','bus/kuma']},
    {id:'eki', bg:'renketsu/bg', bgCss:'', ko:'renketsu/sl', ie:'unten/eki', soto:'#6b5445', naka:'#f1e6d6', shikake:'tomo', tomo:['renketsu/panda','renketsu/hitsuji'], wk:58, wg:78, fudaY:-150, fudaKo:104, fudaIe:104, koe:'おきゃくさんを のせて いこう！',
     goalBg:'renketsu/bg', goal:['renketsu/panda_a','renketsu/sl','renketsu/hitsuji_a']},
    {id:'fukaumi', bg:'sensui/bg', bgCss:'', ko:'sensui/f_kame', ie:'sensui/shinju', soto:'#134f73', naka:'#bfeaf2', shikake:'warp', wk:56, wg:52, fudaY:-150, fudaKo:104, fudaIe:104, koe:'ピンクの まるで、ワープ！',
     goalBg:'sensui/bg', goal:['sensui/f_tako','sensui/f_kame','sensui/f_iruka']},
    {id:'omatsuri', bg:'tsuna/bg', bgCss:'', ko:'kingyo/tanuki', ie:'takoyaki/fune', soto:'#a4552f', naka:'#fff0d2', shikake:'tomo', tomo:['kingyo/neko','kingyo/usagi'], wk:46, wg:66, fudaY:-150, fudaKo:104, fudaIe:104, koe:'おともだちと たこやきを たべに いこう！',
     goalBg:'tsuna/bg', goal:['kingyo/neko_a','kingyo/tanuki_a','kingyo/usagi_a']},
    {id:'niwa', bg:'kaze/bg_2', bgCss:'', ko:'kaze/usagi_a', ie:'kaze/hi', soto:'#4f8f4a', naka:'#f6ffd9', shikake:'warp', wk:50, wg:64, fudaY:-150, fudaKo:104, fudaIe:104, koe:'ピンクの まるで、ワープ！',
     goalBg:'kaze/bg_2', goal:['kaze/kuma_a','kaze/hi_a','kaze/neko_a']},
    {id:'nohara', bg:'mogura/bg', bgCss:'', ko:'mogura/mogura', ie:'mogura/kabin', soto:'#80512f', naka:'#ffe7c2', shikake:'kagi', wk:48, wg:54, fudaY:-150, fudaKo:104, fudaIe:104, koe:'かぎを ひろって、おはなを とどけよう！',
     goalBg:'mogura/bg', goal:['mogura/usagi_a','mogura/mogura_a','mogura/hiyoko_a']},
  ],
  goal:[{x:84,y:420,w:92},{x:187,y:420,w:120},{x:290,y:420,w:92}]
}
// 種から迷路を1つ作る。道は輪のない1本の木なので、必ず解ける
window.MEIRO = (seed, D, shikake) => {
  const {c,r,x0,x1} = D
  const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  const {y0,y1} = LAYOUT, n = c*r, ten = Array.from({length:n},(_,i) => [x0+(x1-x0)*(i%c)/(c-1), y0+(y1-y0)*Math.floor(i/c)/(r-1)])
  const to = Array.from({length:n},() => []), seen = new Set, S = n-c+Math.floor(rnd()*c), G = Math.floor(rnd()*c)
  const walk = i => { seen.add(i)
    for (const j of [i-c, i+c, i%c ? i-1 : -1, i%c < c-1 ? i+1 : -1].filter(j => j>=0 && j<n).map(j => [rnd(),j]).sort((a,b) => a[0]-b[0]).map(a => a[1]))
      if (!seen.has(j)) { to[i].push(j); to[j].push(i); walk(j) } }
  walk(S)
  const from = (s, cut=[]) => { const m = new Map([[s,[s]]]); for (const [i,p] of m) for (const j of to[i]) if (!m.has(j) && !(cut.includes(i)&&cut.includes(j))) m.set(j,[...p,j]); return m }
  const michi = from(S).get(G), hashi = m => [...m].filter(([i]) => i!==S && i!==G && to[i].length===1).sort((a,b) => b[1].length-a[1].length).map(a => a[0])
  const k = Math.floor(michi.length*.6), cut = [michi[k-1],michi[k]], mae = from(S,cut), ato = from(G,cut), o = {ten,to,S,G,michi}
  if (shikake==='kagi') Object.assign(o,{tobira:cut, kagi:hashi(mae).find(i => !michi.includes(i))})
  if (shikake==='tomo') o.tomo = hashi(from(S)).filter(i => !michi.includes(i)).slice(0,2)
  if (shikake==='warp') Object.assign(o,{kiru:cut, warp:[hashi(mae)[0], hashi(ato)[0]]})
  // 仕掛けを置く行き止まりが足りない形、始めとゴールが道の途中にある形、近道の出口がゴールに近い形は使わず、次の種で作り直す
  if (to[S].length>1 || to[G].length>1 || shikake==='kagi' && o.kagi===undefined || shikake==='tomo' && o.tomo.length<2 || shikake==='warp' && (o.warp.includes(undefined) || ato.get(o.warp[1]).length<4)) return MEIRO(seed, D, shikake)
  o.sen = to.flatMap((a,i) => a.filter(j => j>i && !(o.kiru?.includes(i)&&o.kiru.includes(j))).map(j => [i,j]))
  return o
}

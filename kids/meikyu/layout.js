window.LAYOUT = {
  // 1問目・2問目・3問目の 列・行・道の太さ・始点と終点の範囲。縦長の画面では x=34〜341 しか見えないので、その内側に収める
  dan:[{c:3,r:4,w:54,x0:74,x1:301},{c:4,r:5,w:46,x0:70,x1:305},{c:5,r:7,w:36,x0:64,x1:311}],
  y0:122, y1:600,
  fuda:[{x:187.5,y:112},{x:187.5,y:288},{x:187.5,y:464}], fudaW:290, fudaH:162,
  // 場面。増やす時は1行足す。shikake: kagi 鍵と扉 / tomo 友だちを連れる / warp 近道。wk・wg は道の太さ46の時の主役とゴールの幅
  basho:[
    {id:'mori', bg:'kakurenbo/bg', bgCss:'', ko:'kakurenbo/risu', ie:'bus/ie', soto:'#8a5a3c', naka:'#fbe6b8', shikake:'kagi', wk:50, wg:72, fudaY:-130, fudaKo:92, fudaIe:104, koe:'かぎを ひろって、おうちへ いこう！',
     goalBg:'kakurenbo/bg', goal:['kakurenbo/usagi_a','kakurenbo/risu_a','kakurenbo/kuma_a']},
    {id:'umi', bg:'tsuri/bg', bgCss:'transform:scale(1.62);transform-origin:50% 100%', ko:'tsuri/m_kame', ie:'jishaku/hako', soto:'#1d6f97', naka:'#d8f6f4', shikake:'tomo', tomo:['tsuri/m_aka','tsuri/m_fugu'], wk:58, wg:66, fudaY:-330, fudaKo:120, fudaIe:92, koe:'おともだちを つれて いこう！',
     goalBg:'tsuri/bg', goal:['tsuri/m_aka','tsuri/m_kame','tsuri/m_fugu']},
    {id:'uchu', bg:'rocket/bg', bgCss:'', ko:'rocket/rocket', ie:'rocket/hoshi_dosei', soto:'#293953', naka:'#8f8fe0', shikake:'warp', wk:36, wg:74, fudaY:-160, fudaKo:72, fudaIe:112, koe:'ピンクの まるで、ワープ！',
     goalBg:'rocket/bg', goal:['rocket/hoshi_kira','rocket/rocket','rocket/tako_a']},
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

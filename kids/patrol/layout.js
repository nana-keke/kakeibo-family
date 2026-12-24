// 375 x 667。物と動物は下端中央、座席は顔の中心。
window.LAYOUT = {
  spots: [
    { kage: 'kage1', x: 87, y: 288, w: 80,
      animal: { hideX: 87, hideY: 276, foundX: 147, foundY: 291, w: 44 } },
    { kage: 'kage2', x: 247, y: 284, w: 60,
      animal: { hideX: 247, hideY: 275, foundX: 194, foundY: 287, w: 44 } },
    { kage: 'kage3', x: 110, y: 379, w: 84,
      animal: { hideX: 110, hideY: 370, foundX: 174, foundY: 379, w: 51 } },
    { kage: 'kage4', x: 291, y: 396, w: 120,
      animal: { hideX: 291, hideY: 337, foundX: 224, foundY: 382, w: 52 } },
    { kage: 'kage5', x: 89, y: 485, w: 100,
      animal: { hideX: 89, hideY: 470, foundX: 163, foundY: 477, w: 54 } },
    { kage: 'kage6', x: 290, y: 489, w: 82,
      animal: { hideX: 290, hideY: 475, foundX: 225, foundY: 481, w: 56 } },
  ],
  // 車体の座標 (40,43), (74,43), (108,43) を画面に変換。
  car: {
    x: 187.5, y: 637, w: 246,
    seats: [
      { x: 113.7, y: 554.59, w: 41.82 },
      { x: 155.52, y: 554.59, w: 41.82 },
      { x: 197.34, y: 554.59, w: 41.82 },
    ],
  },
};

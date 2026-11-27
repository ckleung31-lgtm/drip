// ========================================
// Green Door Coffee
// data.js
// 按「處理法 × 沖煮意向」定義粉水比同分段
// ========================================

const BREW_DATA = {

  washed: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 10 }, { label: "Final 收尾", ratio: 4 } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 9 },  { label: "Final 收尾", ratio: 4 } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 8 },  { label: "Final 收尾", ratio: 4 } ] },
    funky:    { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 9 },  { label: "Final 收尾", ratio: 4 } ] }
  },

  natural: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 10 }, { label: "Final 收尾", ratio: 4 } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 9 },  { label: "Final 收尾", ratio: 4 } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 8 },  { label: "Final 收尾", ratio: 4 } ] },
    funky:    { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 8 },  { label: "Final 收尾", ratio: 4 } ] }
  },

  honey: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 10 }, { label: "Final 收尾", ratio: 4 } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 9 },  { label: "Final 收尾", ratio: 4 } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 8 },  { label: "Final 收尾", ratio: 4 } ] },
    funky:    { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 9 },  { label: "Final 收尾", ratio: 4 } ] }
  },

  anaerobic: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 10 }, { label: "Final 收尾", ratio: 4 } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 9 },  { label: "Final 收尾", ratio: 4 } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 8 },  { label: "Final 收尾", ratio: 4 } ] },
    funky:    { ratio: 13, pours: [ { label: "Bloom 悶蒸", ratio: 2 }, { label: "Main 主注水", ratio: 7 },  { label: "Final 收尾", ratio: 4 } ] }
  }

};

const SPECIAL_BREWS = {

  "clarity-sweet": {
    type: "bypass",
    concentrateRatio: 10,
    bypassRatio: 6,
    pours: [
      { label: "Bloom 悶蒸", ratio: 2 },
      { label: "Main 主注水", ratio: 8 }
    ]
  },

  "iced-drip": {
    type: "iced-drip",
    ratio: 10,
    iceRatio: 6,
    pours: [
      { label: "Bloom 悶蒸", ratio: 2 },
      { label: "Main 主注水", ratio: 8 }
    ]
  }

};

function getBrewRecipe(process, flavor) {
  if (SPECIAL_BREWS[flavor]) return SPECIAL_BREWS[flavor];
  if (BREW_DATA[process] && BREW_DATA[process][flavor]) {
    return BREW_DATA[process][flavor];
  }
  return null;
}
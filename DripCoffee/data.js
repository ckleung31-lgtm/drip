// ========================================
// Green Door Coffee
// data.js
// ========================================

const BREW_DATA = {
  washed: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:40" }, { label: "Main 主注水", ratio: 10, time: "1:20" }, { label: "Final 收尾", ratio: 4, time: "2:00" } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 9,  time: "1:15" }, { label: "Final 收尾", ratio: 4, time: "1:55" } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:30" }, { label: "Main 主注水", ratio: 8,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] },
    funky:    { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 9,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] }
  },
  natural: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:40" }, { label: "Main 主注水", ratio: 10, time: "1:20" }, { label: "Final 收尾", ratio: 4, time: "2:00" } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 9,  time: "1:15" }, { label: "Final 收尾", ratio: 4, time: "1:55" } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:30" }, { label: "Main 主注水", ratio: 8,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] },
    funky:    { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 8,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] }
  },
  honey: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:40" }, { label: "Main 主注水", ratio: 10, time: "1:20" }, { label: "Final 收尾", ratio: 4, time: "2:00" } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 9,  time: "1:15" }, { label: "Final 收尾", ratio: 4, time: "1:55" } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:30" }, { label: "Main 主注水", ratio: 8,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] },
    funky:    { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 9,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] }
  },
  anaerobic: {
    clarity:  { ratio: 16, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:40" }, { label: "Main 主注水", ratio: 10, time: "1:20" }, { label: "Final 收尾", ratio: 4, time: "2:00" } ] },
    balanced: { ratio: 15, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 9,  time: "1:15" }, { label: "Final 收尾", ratio: 4, time: "1:55" } ] },
    body:     { ratio: 14, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:30" }, { label: "Main 主注水", ratio: 8,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] },
    funky:    { ratio: 13, pours: [ { label: "Bloom 悶蒸", ratio: 2, time: "0:35" }, { label: "Main 主注水", ratio: 7,  time: "1:10" }, { label: "Final 收尾", ratio: 4, time: "1:50" } ] }
  }
};

const SPECIAL_BREWS = {
  "clarity-sweet": {
    type: "bypass",
    concentrateRatio: 10,
    bypassRatio: 6,
    pours: [
      { label: "Bloom 悶蒸", ratio: 2, time: "0:35" },
      { label: "Main 主注水", ratio: 8, time: "1:30" }
    ]
  },
  "iced-drip": {
    type: "iced-drip",
    ratio: 10,
    iceRatio: 6,
    pours: [
      { label: "Bloom 悶蒸", ratio: 2, time: "0:35" },
      { label: "Main 主注水", ratio: 8, time: "1:25" }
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
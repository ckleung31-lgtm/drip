// ========================================
// Green Door Coffee
// app.js
// ========================================

(function () {

  const processFilter = document.getElementById("processFilter");
  const doseInput     = document.getElementById("doseInput");
  const flavorSelect  = document.getElementById("flavorSelect");
  const resultEl      = document.getElementById("result");
  const placeholderEl = document.getElementById("resultPlaceholder");

  if (!processFilter || !doseInput || !flavorSelect || !resultEl || !placeholderEl) {
    return;
  }

  const DOSE_MIN = 15;
  const DOSE_MAX = 30;
  const DOSE_DEFAULT = 15;

  function getDose() {
    let value = parseInt(doseInput.value, 10);
    if (Number.isNaN(value)) value = DOSE_DEFAULT;
    return Math.min(DOSE_MAX, Math.max(DOSE_MIN, value));
  }

  // 根據粉量與意向決定研磨度
  function getGrindByDose(dose, flavor) {
    // 特殊配方專屬研磨度
    if (flavor === "iced-drip") return "極幼 · Extremely Fine";
    if (flavor === "clarity-sweet") return "幼 · Fine (比正常幼半格)";

    // 常規配方粉量對照表
    if (dose >= 15 && dose <= 17) return "餐桌鹽與砂糖之間 · Between table salt and white sugar";
    if (dose >= 18 && dose <= 21) return "砂糖 · White sugar-like";
    if (dose >= 22 && dose <= 25) return "砂糖與粗砂糖之間 · Between white sugar and coarse sugar";
    if (dose >= 26) return "粗砂糖 · Coarse sugar-like";

    return "砂糖 · White sugar-like";
  }

  function calculateBrew(recipe, dose, flavor) {
    const calculatedGrind = getGrindByDose(dose, flavor);

    if (!recipe.type) {
      const totalWater = Math.round(dose * recipe.ratio);
      const pours = recipe.pours.map(p => ({
        label: p.label,
        water: Math.round(dose * p.ratio),
        time: p.time
      }));
      return { type: "standard", flavor, dose, ratio: recipe.ratio, totalWater, pours, grind: calculatedGrind };
    }

    if (recipe.type === "bypass") {
      const concentrate = Math.round(dose * recipe.concentrateRatio);
      const bypassWater = Math.round(dose * recipe.bypassRatio);
      const pours = recipe.pours.map(p => ({
        label: p.label,
        water: Math.round(dose * p.ratio),
        time: p.time
      }));
      return {
        type: "bypass", flavor, dose,
        concentrateRatio: recipe.concentrateRatio,
        bypassRatio: recipe.bypassRatio,
        concentrate, bypassWater,
        totalWater: concentrate + bypassWater,
        pours, grind: calculatedGrind
      };
    }

    if (recipe.type === "iced-drip") {
      const brewWater = Math.round(dose * recipe.ratio);
      const ice = Math.round(dose * recipe.iceRatio);
      const pours = recipe.pours.map(p => ({
        label: p.label,
        water: Math.round(dose * p.ratio),
        time: p.time
      }));
      return {
        type: "iced-drip", flavor, dose,
        ratio: recipe.ratio,
        iceRatio: recipe.iceRatio,
        brewWater, ice,
        totalWater: brewWater + ice,
        pours, grind: calculatedGrind
      };
    }

    return null;
  }

  function update() {
    const process = processFilter.value;
    const flavor  = flavorSelect.value;
    const dose    = getDose();

    doseInput.value = String(dose);

    if (typeof getBrewRecipe !== "function") {
      placeholderEl.style.display = "";
      resultEl.innerHTML = "";
      return;
    }

    const recipe = getBrewRecipe(process, flavor);

    if (!recipe) {
      placeholderEl.style.display = "";
      resultEl.innerHTML = "";
      return;
    }

    const brew = calculateBrew(recipe, dose, flavor);
    placeholderEl.style.display = "none";

    if (typeof renderRecipe === "function") {
      renderRecipe(resultEl, brew);
    } else {
      resultEl.textContent = `${dose}g → ${brew.totalWater}g`;
    }
  }

  processFilter.addEventListener("change", update);
  flavorSelect.addEventListener("change", update);

  doseInput.addEventListener("input", function () {
    if (doseInput.value.trim() === "") return;
    const raw = parseInt(doseInput.value, 10);
    if (Number.isNaN(raw)) return;
    if (raw < DOSE_MIN || raw > DOSE_MAX) return;
    update();
  });

  doseInput.addEventListener("blur", update);

  doseInput.value = String(DOSE_DEFAULT);
  update();

})();
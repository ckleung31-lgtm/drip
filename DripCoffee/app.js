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

  const DOSE_MIN = 15;
  const DOSE_MAX = 30;
  const DOSE_DEFAULT = 15;

  function getDose() {
    let value = parseFloat(doseInput.value);
    if (isNaN(value)) value = DOSE_DEFAULT;
    value = Math.min(DOSE_MAX, Math.max(DOSE_MIN, value));
    return Math.round(value);
  }

  function calculateBrew(recipe, dose, flavor) {

    if (!recipe.type) {
      const totalWater = Math.round(dose * recipe.ratio);
      const pours = recipe.pours.map(p => ({
        label: p.label,
        water: Math.round(dose * p.ratio)
      }));
      return { type: "standard", flavor, dose, ratio: recipe.ratio, totalWater, pours };
    }

    if (recipe.type === "bypass") {
      const concentrate = Math.round(dose * recipe.concentrateRatio);
      const bypassWater = Math.round(dose * recipe.bypassRatio);
      const pours = recipe.pours.map(p => ({
        label: p.label,
        water: Math.round(dose * p.ratio)
      }));
      return {
        type: "bypass", flavor, dose,
        concentrateRatio: recipe.concentrateRatio,
        bypassRatio: recipe.bypassRatio,
        concentrate, bypassWater,
        totalWater: concentrate + bypassWater,
        pours
      };
    }

    if (recipe.type === "iced-drip") {
      const brewWater = Math.round(dose * recipe.ratio);
      const ice = Math.round(dose * recipe.iceRatio);
      const pours = recipe.pours.map(p => ({
        label: p.label,
        water: Math.round(dose * p.ratio)
      }));
      return {
        type: "iced-drip", flavor, dose,
        ratio: recipe.ratio,
        iceRatio: recipe.iceRatio,
        brewWater, ice,
        totalWater: brewWater + ice,
        pours
      };
    }

    return null;
  }

  function update() {
    const process = processFilter.value;
    const flavor  = flavorSelect.value;
    const dose    = getDose();

    doseInput.value = dose;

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
      resultEl.textContent = dose + "g → " + brew.totalWater + "g";
    }
  }

  processFilter.addEventListener("change", update);
  flavorSelect.addEventListener("change", update);

  doseInput.addEventListener("input", function () {
    const raw = parseFloat(doseInput.value);
    if (isNaN(raw)) return;
    if (raw < DOSE_MIN || raw > DOSE_MAX) return;
    update();
  });

  doseInput.addEventListener("blur", update);

  doseInput.value = DOSE_DEFAULT;
  update();

})();
// ========================================
// Green Door Coffee
// recipeRenderer.js
// ========================================

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getBilingualPourTitle(title) {
  const t = {
    "Bloom Saturation": "注水悶蒸 · Bloom Saturation",
    "Main Extraction": "主萃取 · Main Extraction",
    "Sweetness Development": "甜感發展 · Sweetness Development",
    "Finishing Pour": "收尾注水 · Finishing Pour",
    "Bloom": "悶蒸 · Bloom",
    "Main Pour": "主注水 · Main Pour",
    "Sweet Finish": "甜感收尾 · Sweet Finish",
    "Controlled Bloom": "控制悶蒸 · Controlled Bloom",
    "Body Development": "口感發展 · Body Development",
    "Texture Development": "質感發展 · Texture Development",
    "Bloom 悶蒸": "悶蒸 · Bloom",
    "Main 主注水": "主注水 · Main Pour",
    "Final 收尾": "收尾注水 · Finishing Pour"
  };
  return t[title] || title;
}

// 只保留理念同水溫 (移除左 grind)
function getIntentionMeta(intention) {
  const meta = {
    clarity: {
      title: "花香／茶感 · 清澈",
      en: "Floral / Tea-like Clarity",
      tempOffset: +1,
      flow: "低擾動／中心注水 · Low agitation / gentle centre pour",
      philosophy: `本配方優先呈現風味清晰度與香氣透明感。<br><br>This recipe prioritises clarity, floral transparency and elegant structure.`
    },
    balanced: {
      title: "平衡甜感",
      en: "Balanced Sweetness",
      tempOffset: 0,
      flow: "穩定水流 · Stable flow",
      philosophy: `本配方平衡甜感、酸質與口感結構。<br><br>This recipe balances sweetness, acidity and tactile structure.`
    },
    body: {
      title: "厚重口感／朱古力",
      en: "Heavy Body / Chocolate",
      tempOffset: -1,
      flow: "中度擾動／低水流阻力 · Medium agitation",
      philosophy: `本配方增加甜感密度與厚重口感。<br><br>This recipe increases tactile structure and syrupy sweetness.`
    },
    funky: {
      title: "發酵感／酒香",
      en: "Funky / Fermentation Forward",
      tempOffset: -1,
      flow: "控制性低擾動 · Controlled low agitation",
      philosophy: `本配方突顯發酵感、水果飽滿度與酒香結構。<br><br>This recipe highlights fermentation character and expressive sweetness.`
    },
    "clarity-sweet": {
      title: "清澈甜感",
      en: "Clean & Sweet (Bypass)",
      tempOffset: +1,
      flow: "低擾動、中心注水 + Bypass · Low agitation, center pour + Bypass",
      philosophy: `本配方核心為高甜感萃取 + 控制性 bypass。<br><br>幼研磨提升萃取效率與甜感密度，少量 bypass 柔化口感，同時保留風味清晰度。`
    },
    "iced-drip": {
      title: "冰滴 · 清爽甜感",
      en: "Iced Drip Coffee",
      tempOffset: null,
      tempFixed: 92,
      flow: "低擾動、中心注水 · Low agitation, center pour",
      philosophy: `本配方採用高濃度熱萃取，再利用冰塊 bypass 稀釋。<br><br>成品保持甜感、乾淨度與清爽尾韻，避免冰飲常見風味空洞問題。`
    }
  };
  return meta[intention] || meta.balanced;
}

const BASE_TEMP = 92;

function resolveTemp(meta) {
  if (meta.tempFixed != null) return meta.tempFixed;
  return BASE_TEMP + (meta.tempOffset || 0);
}

// 改成 Timeline 樣式
function buildPoursHTML(brew) {
  let cumulative = 0;
  return brew.pours.map(p => {
    const water = Number(p.water) || 0;
    cumulative = Math.round((cumulative + water) * 10) / 10;
    return `
      <div class="pour-timeline">
        <div class="timeline-time">${escapeHTML(p.time || "—")}</div>
        <div class="timeline-icon">💧</div>
        <div class="timeline-content">
          <strong>${escapeHTML(water)}g</strong>
          <span class="pour-cumulative">（累計 ${escapeHTML(cumulative)}g）</span>
          <div class="pour-label">${escapeHTML(getBilingualPourTitle(p.label))}</div>
        </div>
      </div>
    `;
  }).join("");
}

function buildBypassHTML(brew) {
  if (brew.type === "bypass") {
    return `
      <div class="pour-timeline" style="background:#e8efe2; padding: 16px; border-radius: 12px; margin-top: 16px;">
        <div class="timeline-icon">✨</div>
        <div class="timeline-content">
          <strong>Bypass 溝水</strong>
          <div class="pour-detail" style="margin-top:8px;">
            加入 ${escapeHTML(brew.bypassWater)}ml 純水於分享壺中。<br>
            Add ${escapeHTML(brew.bypassWater)}ml clean water into server.<br>
            直接倒入咖啡液中，輕輕攪拌均勻。
          </div>
        </div>
      </div>
    `;
  }
  if (brew.type === "iced-drip") {
    return `
      <div class="pour-timeline" style="background:#e8efe2; padding: 16px; border-radius: 12px; margin-top: 16px;">
        <div class="timeline-icon">❄️</div>
        <div class="timeline-content">
          <strong>冰塊稀釋</strong>
          <div class="pour-detail" style="margin-top:8px;">
            先於分享壺加入 ${escapeHTML(brew.ice)}g 冰塊。<br>
            Place ${escapeHTML(brew.ice)}g ice in server before brewing.<br>
            咖啡直接萃取落冰塊上，自然融冰降溫。
          </div>
        </div>
      </div>
    `;
  }
  return "";
}

function buildExtraRecipeItems(brew) {
  if (brew.type === "bypass") {
    return `
      <div class="recipe-item"><h3>通過粉床水量 · Water Through Bed</h3><p>${escapeHTML(brew.concentrate)}ml</p></div>
      <div class="recipe-item"><h3>Bypass 水量 · Bypass Water</h3><p>${escapeHTML(brew.bypassWater)}ml</p></div>
      <div class="recipe-item"><h3>總水量 · Total Water</h3><p>${escapeHTML(brew.totalWater)}ml</p></div>
    `;
  }
  if (brew.type === "iced-drip") {
    return `
      <div class="recipe-item"><h3>通過粉床水量 · Water Through Bed</h3><p>${escapeHTML(brew.brewWater)}ml</p></div>
      <div class="recipe-item"><h3>冰塊 · Ice Bypass</h3><p>${escapeHTML(brew.ice)}g</p></div>
      <div class="recipe-item"><h3>總水量與冰量 · Total Water &amp; Ice</h3><p>${escapeHTML(brew.totalWater)}g</p></div>
    `;
  }
  return `
    <div class="recipe-item"><h3>總注水量 · Total Water</h3><p>${escapeHTML(brew.totalWater)}ml</p></div>
  `;
}

function buildRatioDisplay(brew) {
  if (brew.type === "bypass") {
    return `1:${escapeHTML(brew.concentrateRatio)} + bypass 1:${escapeHTML(brew.bypassRatio)}`;
  }
  if (brew.type === "iced-drip") {
    return `Hot Brew 1:${escapeHTML(brew.ratio)} · Ice 1:${escapeHTML(brew.iceRatio)}`;
  }
  return `1:${escapeHTML(brew.ratio)}`;
}

function renderRecipe(resultEl, brew) {
  const meta = getIntentionMeta(brew.flavor);
  const temp = resolveTemp(meta);

  resultEl.innerHTML = `
    <div class="result-section">
      <div class="section-title">沖煮參數 · Brewing Recipe</div>
      <div class="recipe-grid">
        <div class="recipe-item"><h3>粉量 · Dose</h3><p>${escapeHTML(brew.dose)}g</p></div>
        <div class="recipe-item"><h3>水溫 · Water Temperature</h3><p>${escapeHTML(temp)}°C</p></div>
        <div class="recipe-item"><h3>粉水比 · Brew Ratio</h3><p>${buildRatioDisplay(brew)}</p></div>
        ${buildExtraRecipeItems(brew)}
        <div class="recipe-item"><h3>研磨度 · Grind</h3><p>${escapeHTML(brew.grind)}</p></div>
        <div class="recipe-item"><h3>注水方式 · Flow Style</h3><p>${escapeHTML(meta.flow)}</p></div>
      </div>
    </div>

    <div class="result-section">
      <div class="section-title">注水結構 · Pour Structure</div>
      ${buildPoursHTML(brew)}
      ${buildBypassHTML(brew)}
    </div>

    <div class="result-section">
      <div class="section-title">沖煮理念 · Brewing Philosophy</div>
      <div class="analysis">
        <p>${meta.philosophy}</p>
        <div class="analysis-highlight">
          此配方適合穩定萃取水流與平穩濾床動力學。<br>
          This recipe performs best with controlled extraction flow and stable bed dynamics.
        </div>
      </div>
    </div>
  `;
}
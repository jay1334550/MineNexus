
const $ = (selector) => document.querySelector(selector);

const state = {
  websites: [],
  category: "all",
  edition: "all",
  favoritesOnly: false,
  mode: localStorage.getItem("minenexus-mode") || "card",
  language: localStorage.getItem("minenexus-language") || "zh-TW",
  favorites: JSON.parse(localStorage.getItem("minenexus-favorites") || "[]")
};

const categoryNames = {
  official: { "zh-TW": "官方網站", "zh-CN": "官方网站" },
  wiki: { "zh-TW": "百科資料", "zh-CN": "百科资料" },
  mods: { "zh-TW": "模組與材質", "zh-CN": "模组与材质" },
  plugins: { "zh-TW": "伺服器外掛", "zh-CN": "服务器插件" },
  tools: { "zh-TW": "實用工具", "zh-CN": "实用工具" },
  skins: { "zh-TW": "玩家皮膚", "zh-CN": "玩家皮肤" },
  maps: { "zh-TW": "地圖下載", "zh-CN": "地图下载" },
  servers: { "zh-TW": "伺服器", "zh-CN": "服务器" },
  community: { "zh-TW": "玩家社群", "zh-CN": "玩家社区" },
  bedrock: { "zh-TW": "Bedrock 專區", "zh-CN": "Bedrock 专区" }
};

const translations = {
  "zh-TW": {
    heroDesc: "收集實用的 Minecraft 網站、工具、資源與社群。",
    searchPlaceholder: "搜尋網站、工具或關鍵字……",
    submit: "＋ 投稿網站",
    directory: "網站總覽",
    all: "全部",
    allEditions: "所有版本",
    bothEditions: "雙版本",
    favorites: "♡ 我的收藏",
    featured: "精選推薦",
    allSites: "全部網站",
    noResults: "找不到符合條件的網站",
    tryAgain: "試試其他關鍵字或篩選條件。",
    reset: "重設篩選",
    contributeTitle: "發現了好用的 Minecraft 網站？",
    contributeDesc: "分享給大家，讓 MineNexus 收錄更多優質資源。",
    submitNow: "立即投稿 ↗",
    contact: "聯絡我們：",
    footerDesc: "Minecraft 網站導引站 · 由玩家共同探索",
    visit: "前往網站 ↗",
    siteCount: "個網站",
    categoryCount: "個分類",
    freeLabel: "自由探索",
    resultUnit: "個結果",
    languageButton: "简体中文",
    favoriteTitle: "加入收藏",
    removeFavoriteTitle: "取消收藏",
    emptyFavorites: "你還沒有收藏任何網站",
    favoritesTitle: "我的收藏"
  },
  "zh-CN": {
    heroDesc: "收集实用的 Minecraft 网站、工具、资源与社区。",
    searchPlaceholder: "搜索网站、工具或关键词……",
    submit: "＋ 投稿网站",
    directory: "网站总览",
    all: "全部",
    allEditions: "所有版本",
    bothEditions: "双版本",
    favorites: "♡ 我的收藏",
    featured: "精选推荐",
    allSites: "全部网站",
    noResults: "找不到符合条件的网站",
    tryAgain: "试试其他关键词或筛选条件。",
    reset: "重置筛选",
    contributeTitle: "发现了好用的 Minecraft 网站？",
    contributeDesc: "分享给大家，让 MineNexus 收录更多优质资源。",
    submitNow: "立即投稿 ↗",
    contact: "联系我们：",
    footerDesc: "Minecraft 网站导航站 · 由玩家共同探索",
    visit: "访问网站 ↗",
    siteCount: "个网站",
    categoryCount: "个分类",
    freeLabel: "自由探索",
    resultUnit: "个结果",
    languageButton: "繁體中文",
    favoriteTitle: "加入收藏",
    removeFavoriteTitle: "取消收藏",
    emptyFavorites: "你还没有收藏任何网站",
    favoritesTitle: "我的收藏"
  }
};

function t(key) {
  return translations[state.language][key] || key;
}

function getCategoryName(category) {
  return categoryNames[category]?.[state.language] || category;
}

function saveFavorites() {
  localStorage.setItem(
    "minenexus-favorites",
    JSON.stringify(state.favorites)
  );
}

function saveMode() {
  localStorage.setItem("minenexus-mode", state.mode);
}

function getInitials(name) {
  return name.slice(0, 2).toUpperCase();
}

function getFavicon(url) {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
  } catch {
    return "";
  }
}

function editionTags(edition) {
  const tags = [];

  if (edition === "java" || edition === "both") {
    tags.push('<span class="tag java">Java</span>');
  }

  if (edition === "bedrock" || edition === "both") {
    tags.push('<span class="tag bedrock">Bedrock</span>');
  }

  return tags.join("");
}

function createCard(site) {
  const favorite = state.favorites.includes(site.id);
  const favicon = getFavicon(site.url);

  const safeName = escapeHTML(site.name);
  const safeDescription = escapeHTML(site.description);
  const safeUrl = escapeHTML(site.url);
  const safeInitials = escapeHTML(getInitials(site.name));

  return `
    <article class="website-card">
      <div class="card-top">
        <div class="site-identity">
          <div class="site-icon">
            <img src="${favicon}"
                 alt=""
                 loading="lazy"
                 onerror="this.style.display='none';this.parentElement.textContent='${safeInitials}'">
          </div>
          <div class="card-name">${safeName}</div>
        </div>

        <button
          class="favorite-btn ${favorite ? "active" : ""}"
          type="button"
          data-favorite="${escapeHTML(site.id)}"
          title="${favorite ? t("removeFavoriteTitle") : t("favoriteTitle")}"
          aria-label="${favorite ? t("removeFavoriteTitle") : t("favoriteTitle")}"
        >${favorite ? "♥" : "♡"}</button>
      </div>

      <p class="card-description">${safeDescription}</p>

      <div class="card-bottom">
        <div class="tag-group">
          <span class="tag">${escapeHTML(getCategoryName(site.category))}</span>
          ${editionTags(site.edition)}
        </div>

        <a class="visit-link"
           href="${safeUrl}"
           target="_blank"
           rel="noopener noreferrer">${t("visit")}</a>
      </div>
    </article>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getFilteredWebsites() {
  const keyword = $("#searchInput").value.trim().toLowerCase();

  return state.websites.filter(site => {
    const searchText = [
      site.name,
      site.description,
      site.category,
      site.id
    ].join(" ").toLowerCase();

    const matchesKeyword = searchText.includes(keyword);
    const matchesCategory =
      state.category === "all" ||
      site.category === state.category;

    const matchesEdition =
      state.edition === "all" ||
      site.edition === state.edition ||
      (state.edition === "both" && site.edition === "both");

    const matchesFavorite =
      !state.favoritesOnly ||
      state.favorites.includes(site.id);

    return matchesKeyword &&
      matchesCategory &&
      matchesEdition &&
      matchesFavorite;
  });
}

function renderCategories() {
  const categories = [...new Set(
    state.websites.map(site => site.category)
  )];

  const allButton = `
    <button class="filter-btn ${state.category === "all" ? "active" : ""}"
      data-category="all" type="button">${t("all")}</button>
  `;

  const categoryButtons = categories.map(category => `
    <button
      class="filter-btn ${state.category === category ? "active" : ""}"
      data-category="${escapeHTML(category)}"
      type="button"
    >${escapeHTML(getCategoryName(category))}</button>
  `).join("");

  $("#categoryFilters").innerHTML = allButton + categoryButtons;
}

function renderFeatured() {
  const featured = state.websites.filter(site => site.featured);

  $("#featuredGrid").innerHTML = featured
    .map(createCard)
    .join("");

  $("#featuredSection").hidden = featured.length === 0;
}

function renderWebsites() {
  const filtered = getFilteredWebsites();

  $("#websiteGrid").innerHTML = filtered.map(createCard).join("");

  $("#resultsCount").textContent =
    `${filtered.length} ${t("resultUnit")}`;

  $("#emptyState").hidden = filtered.length !== 0;
  $("#websiteGrid").hidden = filtered.length === 0;

  $("#resultsTitle").textContent = state.favoritesOnly
    ? t("favoritesTitle")
    : t("allSites");

  document.body.classList.toggle(
    "compact-mode",
    state.mode === "compact"
  );

  $("#cardModeBtn").classList.toggle(
    "active",
    state.mode === "card"
  );

  $("#compactModeBtn").classList.toggle(
    "active",
    state.mode === "compact"
  );

  renderCategories();
}

function renderAll() {
  renderFeatured();
  renderWebsites();

  $("#siteCount").textContent = state.websites.length;
  $("#categoryCount").textContent =
    new Set(state.websites.map(site => site.category)).size;
}

function applyLanguage() {
  document.documentElement.lang =
    state.language === "zh-TW" ? "zh-Hant" : "zh-Hans";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[state.language][key]) {
      element.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  $("#languageBtn").textContent = t("languageButton");

  renderAll();
}

function setMode(mode) {
  state.mode = mode;
  saveMode();
  renderWebsites();
}

function toggleFavorite(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(item => item !== id);
  } else {
    state.favorites.push(id);
  }

  saveFavorites();
  renderAll();
}

function resetFilters() {
  state.category = "all";
  state.edition = "all";
  state.favoritesOnly = false;

  $("#searchInput").value = "";
  $("#editionFilter").value = "all";
  $("#favoritesBtn").classList.remove("active");

  renderAll();
}

async function loadWebsites() {
  try {
    const response = await fetch("websites.json");

    if (!response.ok) {
      throw new Error("無法讀取 websites.json");
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("網站資料格式錯誤");
    }

    state.websites = data.filter(site =>
      site.id &&
      site.name &&
      site.url &&
      site.category &&
      site.description &&
      ["java", "bedrock", "both"].includes(site.edition)
    );

    renderAll();
  } catch (error) {
    $("#websiteGrid").innerHTML = `
      <div class="loading">
        載入失敗，請確認 websites.json 是否存在且格式正確。
        <br>
        ${escapeHTML(error.message)}
      </div>
    `;
  }
}

/* 搜尋 */

$("#searchInput").addEventListener("input", renderWebsites);

/* 分類 */

$("#categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  state.category = button.dataset.category;
  renderWebsites();
});

/* 收藏 */

document.addEventListener("click", event => {
  const button = event.target.closest("[data-favorite]");
  if (!button) return;

  toggleFavorite(button.dataset.favorite);
});

/* 版本 */

$("#editionFilter").addEventListener("change", event => {
  state.edition = event.target.value;
  renderWebsites();
});

/* 收藏篩選 */

$("#favoritesBtn").addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;

  $("#favoritesBtn").classList.toggle(
    "active",
    state.favoritesOnly
  );

  renderWebsites();
});

/* 模式切換 */

$("#cardModeBtn").addEventListener("click", () => {
  setMode("card");
});

$("#compactModeBtn").addEventListener("click", () => {
  setMode("compact");
});

/* 語言切換 */

$("#languageBtn").addEventListener("click", () => {
  state.language = state.language === "zh-TW"
    ? "zh-CN"
    : "zh-TW";

  localStorage.setItem("minenexus-language", state.language);
  applyLanguage();
});

/* 重設 */

$("#resetFiltersBtn").addEventListener("click", resetFilters);

/* 快捷鍵 */

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#searchInput").focus();
  }

  if (event.key === "Escape") {
    $("#searchInput").blur();
  }
});

/* 年份 */

$("#year").textContent = new Date().getFullYear();

/* 啟動 */

if (state.mode === "compact") {
  document.body.classList.add("compact-mode");
}

loadWebsites().then(() => {
  applyLanguage();
});

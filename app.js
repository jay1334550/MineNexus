const categories = [
  {id:"all",tw:"全部資源",cn:"全部资源"},
  {id:"favorites",tw:"我的收藏",cn:"我的收藏"},
  {id:"redstone",tw:"生電與紅石",cn:"生电与红石"},
  {id:"hardcore",tw:"硬核",cn:"硬核"},
  {id:"commands",tw:"指令與資料包",cn:"指令与数据包"},
  {id:"packs",tw:"材質包與著色器",cn:"材质包与光影"},
  {id:"mods",tw:"模組與整合包",cn:"模组与整合包"},
  {id:"download",tw:"資源與地圖下載",cn:"资源与地图下载"},
  {id:"world",tw:"種子與地圖工具",cn:"种子与地图工具"},
  {id:"build",tw:"建築與美術工具",cn:"建筑与美术工具"},
  {id:"skin",tw:"皮膚與角色外觀",cn:"皮肤与角色外观"},
  {id:"server",tw:"伺服器與管理",cn:"服务器与管理"},
  {id:"wiki",tw:"百科與教學",cn:"百科与教程"},
  {id:"community",tw:"社群與論壇",cn:"社区与论坛"}
];
const ui = {
  tw:{title:'把你的 Minecraft 體驗，<br><span style="color:var(--green2)">再升級一個方塊。</span>',desc:'從生電計算、指令生成，到材質包、模組與地圖下載。<strong>好用的 Minecraft 網站，一站就能找到。</strong>',resources:"項精選資源",categories:"個分類",edition:"涵蓋多種遊玩版本",side:"瀏覽分類",sort:"依分類瀏覽",search:"搜尋網站、工具或關鍵字…",hint:"即時搜尋",visit:"前往網站",none:"找不到符合條件的資源，試試其他關鍵字吧。",footer:"方塊指南是非官方社群導引站，與 Mojang Studios / Microsoft 無隸屬關係。",result:"項資源",add:"加入收藏",remove:"取消收藏",noFavorites:"尚無收藏。點選卡片上的星號即可收藏網站。",error:"無法載入網站清單。請確認 resources.json 存在，並透過網頁伺服器開啟此頁。"},
  cn:{title:'让你的 Minecraft 体验，<br><span style="color:var(--green2)">再升级一个方块。</span>',desc:'从生电计算、指令生成，到材质包、模组与地图下载。<strong>好用的 Minecraft 网站，一站就能找到。</strong>',resources:"项精选资源",categories:"个分类",edition:"涵盖多种游戏版本",side:"浏览分类",sort:"按分类浏览",search:"搜索网站、工具或关键词…",hint:"即时搜索",visit:"前往网站",none:"找不到符合条件的资源，试试其他关键词吧。",footer:"方块指南是非官方社区导航站，与 Mojang Studios / Microsoft 无隶属关系。",result:"项资源",add:"加入收藏",remove:"取消收藏",noFavorites:"尚无收藏。点击卡片上的星号即可收藏网站。",error:"无法加载网站清单。请确认 resources.json 存在，并通过网页服务器打开此页。"}
};
const $ = id => document.getElementById(id);
const storageKey = "mineNexusFavorites";
let lang = "tw", selected = "all", query = "", resources = [], loadError = false;
let favorites = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(saved)) favorites = new Set(saved.filter(x => typeof x === "string"));
} catch {}
function saveFavorites() {
  try { localStorage.setItem(storageKey, JSON.stringify([...favorites])); } catch {}
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function renderCats() {
  const count = id => id === "all" ? resources.length :
    id === "favorites" ? resources.filter(r => favorites.has(r.url)).length :
    resources.filter(r => r.category === id).length;
  $("catList").innerHTML = categories.map(c => `<button type="button" class="cat ${selected === c.id ? "active" : ""}" data-id="${c.id}" aria-pressed="${selected === c.id}"><span>${c[lang]}</span><span class="count">${count(c.id)}</span></button>`).join("");
  $("mobileCat").innerHTML = categories.map(c => `<option value="${c.id}" ${selected === c.id ? "selected" : ""}>${c[lang]}</option>`).join("");
  document.querySelectorAll(".cat").forEach(b => b.onclick = () => { selected = b.dataset.id; render(); });
}
function render() {
  const t = ui[lang], term = query.trim().toLowerCase();
  const filtered = resources.filter(r => {
    const cat = categories.find(c => c.id === r.category);
    const matchesCategory = selected === "all" || (selected === "favorites" ? favorites.has(r.url) : r.category === selected);
    return matchesCategory && (!term || [r.name,r.url,r.description.tw,r.description.cn,cat?.tw,cat?.cn].join(" ").toLowerCase().includes(term));
  });
  renderCats();
  $("heroTitle").innerHTML = t.title; $("heroDesc").innerHTML = t.desc;
  $("totalCount").textContent = resources.length;
  $("categoryCount").textContent = categories.length - 2;
  $("statResources").textContent = t.resources; $("statCategories").textContent = t.categories;
  $("statEdition").textContent = t.edition; $("sideLabel").textContent = t.side.toUpperCase();
  $("sectionTitle").textContent = categories.find(c => c.id === selected)[lang];
  $("resultCount").textContent = `${filtered.length} ${t.result}`;
  $("sortLabel").textContent = t.sort; $("search").placeholder = t.search;
  $("searchHint").textContent = t.hint; $("footerText").textContent = t.footer;
  $("cards").innerHTML = loadError ? `<div class="empty">${t.error}</div>` : filtered.length ? filtered.map(r => {
    const cat = categories.find(c => c.id === r.category), saved = favorites.has(r.url);
    const label = saved ? t.remove : t.add;
    return `<article class="card">
      <div class="cardtop"><span class="favicon"><span>${escapeHtml(r.icon)}</span><img class="site-icon" src="https://www.google.com/s2/favicons?sz=64&amp;domain_url=${encodeURIComponent(r.url)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span><div class="cardtools"><span class="tag">${cat[lang]}</span><button type="button" class="favorite ${saved ? "saved" : ""}" data-url="${escapeHtml(r.url)}" aria-label="${label}" title="${label}" aria-pressed="${saved}">${saved ? "★" : "☆"}</button></div></div>
      <h3>${escapeHtml(r.name)}</h3><p>${escapeHtml(r.description[lang])}</p>
      <a class="cardfoot" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer"><span>${t.visit}</span><span class="external">↗</span></a>
    </article>`;
  }).join("") : `<div class="empty">${selected === "favorites" && !term ? t.noFavorites : t.none}</div>`;
  document.querySelectorAll(".site-icon").forEach(img => {
    const update = () => { img.hidden = !img.naturalWidth; };
    img.addEventListener("load", update);
    img.addEventListener("error", () => { img.hidden = true; });
    if (img.complete) update();
  });
  document.querySelectorAll(".favorite").forEach(b => b.onclick = () => {
    const url = b.dataset.url;
    if (favorites.has(url)) favorites.delete(url); else favorites.add(url);
    saveFavorites(); render();
    const next = [...document.querySelectorAll(".favorite")].find(el => el.dataset.url === url);
    (next || document.querySelector('.cat[data-id="favorites"]'))?.focus();
  });
}
$("search").addEventListener("input", e => { query = e.target.value; render(); });
$("mobileCat").addEventListener("change", e => { selected = e.target.value; render(); });
$("langBtn").addEventListener("click", () => {
  lang = lang === "tw" ? "cn" : "tw";
  document.documentElement.lang = lang === "tw" ? "zh-Hant" : "zh-Hans";
  $("langBtn").textContent = lang === "tw" ? "简体中文" : "繁體中文";
  render();
});
render();
fetch("./resources.json").then(response => {
  if (!response.ok) throw new Error("Resource list unavailable");
  return response.json();
}).then(data => {
  if (!Array.isArray(data)) throw new Error("Invalid resource list");
  resources = data;
  render();
}).catch(() => { loadError = true; render(); });

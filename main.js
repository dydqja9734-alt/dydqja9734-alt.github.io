{
  const P = window.PROJECTS || [];
  const S = window.SITE || {};
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // http(s)·mailto 주소와 사이트 안의 상대 경로(apps/…, assets/…)만 허용
  const safeUrl = (u) => { u = String(u || ""); return /^(https?:|mailto:)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : "#"; };

  let cat = "전체";
  try { cat = sessionStorage.getItem("cat") || "전체"; } catch (e) {}

  const thumb = (p) => {
    const [a, b] = p.color || ["#2f5bff", "#35b8ff"];
    const img = p.image ? `<img src="${esc(safeUrl(p.image))}" alt="" loading="lazy">` : "";
    return `<div class="thumb" style="background:linear-gradient(135deg,${esc(a)},${esc(b)})">${img || esc((p.title || "?").slice(0, 2))}</div>`;
  };

  // 통계 · 기술 · 연도
  const cats = ["전체", ...new Set(P.map((p) => p.category).filter(Boolean))];
  if (!cats.includes(cat)) cat = "전체";
  const techs = new Set(P.flatMap((p) => p.tags || []));
  $("stats").innerHTML = [
    [P.length, "프로젝트"],
    [cats.length - 1, "분류"],
    [techs.size, "사용한 기술"]
  ].map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join("");
  $("skills").innerHTML = (S.skills || [...techs]).map((s) => `<li>${esc(s)}</li>`).join("");
  $("yr").textContent = new Date().getFullYear();

  // 필터 버튼
  const drawFilters = () => {
    $("filters").innerHTML = cats.map((c) =>
      `<button type="button" data-c="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join("");
  };

  // 카드 목록
  const draw = () => {
    const q = $("q").value.trim().toLowerCase();
    const list = P.map((p, i) => ({ p, i })).filter(({ p }) =>
      (cat === "전체" || p.category === cat) &&
      (!q || [p.title, p.summary, p.category, ...(p.tags || [])].join(" ").toLowerCase().includes(q)));
    $("grid").innerHTML = list.map(({ p, i }) => `
      <button type="button" class="card" data-i="${i}">
        ${thumb(p)}
        <div class="card-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <ul class="tags">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="meta"><span>${esc(p.category)}</span><span>${esc(p.year)}</span></div>
        </div>
      </button>`).join("");
    $("empty").hidden = list.length > 0;
  };

  // 사이트에 올린 앱(apps/…)은 다운로드 버튼을 자동으로 붙인다
  const linksOf = (p) => {
    const ls = [...(p.links || [])];
    if (p.download === false || ls.some((l) => l.download)) return ls;
    const apps = ls.filter((l) => /^apps\/[^?#]+\.html?$/i.test(l.url || ""));
    for (const a of apps) ls.push({ label: apps.length > 1 ? `${a.label} 다운로드` : "다운로드", url: a.url, download: a.url.split("/").pop() });
    return ls;
  };

  // 상세 창
  const modal = $("modal");
  const open = (i) => {
    const p = P[i];
    if (!p) return;
    $("m-body").innerHTML = `
      ${thumb(p)}
      <div class="m-in">
        <h2 id="m-title">${esc(p.title)}</h2>
        <p>${esc(p.desc || p.summary)}</p>
        ${(p.features || []).length ? `<h3>주요 기능</h3><ul class="feat">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
        <ul class="tags">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <div class="cta" style="margin-top:24px">${linksOf(p).map((l, k) => l.download
          ? `<a class="btn" href="${esc(safeUrl(l.url))}" download="${esc(l.download)}">⬇ ${esc(l.label)}</a>`
          : `<a class="btn${k === 0 ? " primary" : ""}" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>
      </div>`;
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
  };
  const close = () => (modal.close ? modal.close() : modal.removeAttribute("open"));

  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    cat = b.dataset.c;
    try { sessionStorage.setItem("cat", cat); } catch (err) {}
    drawFilters(); draw();
  });
  $("q").addEventListener("input", draw);
  $("grid").addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (c) open(+c.dataset.i);
  });
  $("close").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

  drawFilters();
  draw();
}

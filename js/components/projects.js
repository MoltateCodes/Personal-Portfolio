window.Projects = function () {
  const card = (p, idx) => `
    <article class="project ${p.kind === "desktop" ? "project--desktop" : ""} reveal" data-tilt>
      <button class="project__open" data-project="${U.esc(p.id)}" aria-label="Open details for ${U.esc(p.title)}">
        <div class="project__media">
          ${p.kind === "desktop" ? `<div class="winbar" aria-hidden="true"><i></i><i></i><i></i><span>${U.esc(p.title)}.exe</span></div>` : ""}
          <div class="project__zoom"><img src="${U.esc(p.image)}" alt="${U.esc(p.title)} preview" loading="lazy" decoding="async"></div>
          <span class="project__status">${U.esc(p.status)}</span>
        </div>
        <div class="project__body">
          <span class="project__idx">${String(idx + 1).padStart(2, "0")}</span>
          <div>
            <h4>${U.esc(p.title)}</h4>
            <p class="project__cat">${U.esc(p.category)}</p>
            <ul class="chips">${p.tech.map((t) => `<li>${U.esc(t)}</li>`).join("")}</ul>
          </div>
          <span class="project__more" aria-hidden="true">View →</span>
        </div>
      </button>
    </article>`;

  let counter = 0;
  const groups = SITE.projectSections
    .map((s) => {
      const items = SITE.projects.filter((p) => p.section === s.id);
      if (!items.length) return "";
      return `
      <div class="pgroup">
        <h3 class="pgroup__title reveal"><span>${U.esc(s.label)}</span><em>${String(items.length).padStart(2, "0")}</em></h3>
        <div class="pgroup__grid">${items.map((p) => card(p, counter++)).join("")}</div>
      </div>`;
    })
    .join("");

  return `
  <section class="section work" id="work" aria-labelledby="work-h">
    <div class="wrap">
      <p class="eyebrow reveal">( Selected Work )</p>
      <h2 class="display" id="work-h" data-split>Selected Work.</h2>
      ${groups}
    </div>
  </section>`;
};

/* Detail modal */
window.ProjectModal = {
  open(id) {
    const p = U.byId(id);
    if (!p) return;
    const root = document.getElementById("modal-root");
    const gallery = (p.gallery || [])
      .map((g) =>
        g.type === "video"
          ? `<video controls preload="metadata" src="${U.esc(g.src)}" aria-label="${U.esc(g.alt || "")}"></video>`
          : `<img src="${U.esc(g.src)}" alt="${U.esc(g.alt || "")}" loading="lazy">`,
      )
      .join("");
    root.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-t">
      <div class="modal__scrim" data-close></div>
      <div class="modal__panel">
        <button class="modal__close" data-close aria-label="Close">✕</button>
        <div class="modal__media"><img src="${U.esc(p.image)}" alt="${U.esc(p.title)} preview"></div>
        <div class="modal__content">
          <p class="eyebrow">${U.esc(p.category)} · ${U.esc(p.status)}</p>
          <h3 id="modal-t">${U.esc(p.title)}</h3>
          <p>${U.esc(p.description)}</p>
          ${p.features && p.features.length ? `<h5>Features</h5><ul class="bullets">${p.features.map((f) => `<li>${U.esc(f)}</li>`).join("")}</ul>` : ""}
          ${p.characters ? `<h5>Characters</h5><ul class="bullets">${p.characters.map((c) => `<li><strong>${U.esc(c.name)}</strong> — ${U.esc(c.note)}</li>`).join("")}</ul>` : ""}
          <h5>Technology</h5>
          <ul class="chips">${p.tech.map((t) => `<li>${U.esc(t)}</li>`).join("")}</ul>
          ${p.links && p.links.length ? `<p class="modal__links">${p.links.map((l) => `<a class="btn btn--dark" href="${U.esc(l.url)}" target="_blank" rel="noopener">${U.esc(l.label)} ↗</a>`).join(" ")}</p>` : ""}
          ${gallery ? `<h5>Gallery</h5><div class="gallery">${gallery}</div>` : ""}
        </div>
      </div>
    </div>`;
    document.body.classList.add("no-scroll");
    const panel = root.querySelector(".modal__panel");
    gsap.fromTo(
      panel,
      { y: 40, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" },
    );
    const close = () => {
      root.innerHTML = "";
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", onKey);
      if (ProjectModal.last) ProjectModal.last.focus();
    };
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    root
      .querySelectorAll("[data-close]")
      .forEach((b) => b.addEventListener("click", close));
    root.querySelector(".modal__close").focus();
  },
};

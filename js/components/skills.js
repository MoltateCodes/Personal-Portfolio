window.Skills = function () {
  return `
  <section class="section skills" id="skills" aria-labelledby="skills-h">
    <div class="wrap">
      <p class="eyebrow reveal">( Toolkit )</p>
      <h2 class="display" id="skills-h" data-split>Skills &amp; Tools.</h2>
      <p class="lede reveal">Tools I work with and am continuing to learn. Grouped by area, not ranked.</p>
      <div class="skills__grid">
        ${SITE.skills
          .map(
            (g, i) => `
          <article class="skillbox reveal">
            <header><span class="skillbox__n">${String(i + 1).padStart(2, "0")}</span><h3>${U.esc(g.group)}</h3></header>
            <ul>${g.items.map((s) => `<li>${U.esc(s)}</li>`).join("")}</ul>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
};

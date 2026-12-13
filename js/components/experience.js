window.Experience = function () {
  return `
  <section class="section experience" id="background" aria-labelledby="bg-h">
    <div class="wrap">
      <p class="eyebrow reveal">( Background )</p>
      <h2 class="display" id="bg-h" data-split>Where I've Been.</h2>
      <ol class="timeline">
        ${SITE.timeline
          .map(
            (t) => `
          <li class="tl reveal">
            <div class="tl__meta"><span class="tl__type">${U.esc(t.type)}</span><span class="tl__period">${U.esc(t.period)}</span></div>
            <div class="tl__body">
              <h3>${U.esc(t.title)}</h3>
              ${t.org ? `<p class="tl__org">${U.esc(t.org)}</p>` : ""}
              ${t.points && t.points.length ? `<ul class="chips">${t.points.map((p) => `<li>${U.esc(p)}</li>`).join("")}</ul>` : ""}
            </div>
          </li>`
          )
          .join("")}
      </ol>
    </div>
  </section>`;
};

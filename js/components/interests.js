window.Interests = function () {
  const { interests, images } = SITE;
  return `
  <section class="section interests" id="interests" aria-labelledby="int-h">
    <div class="wrap">
      <p class="eyebrow reveal">( Curiosity )</p>
      <h2 class="display" id="int-h" data-split>${U.esc(interests.heading)}</h2>
      <div class="interests__layout">
        <ul class="interests__list">
          ${interests.items.map((t, i) => `<li class="reveal"><span>${String(i + 1).padStart(2, "0")}</span>${U.esc(t)}</li>`).join("")}
        </ul>
        <div class="interests__gallery" aria-hidden="true">
          ${images.interests.map((src, i) => `<img class="ig ig--${i + 1}" src="${U.esc(src)}" alt="" loading="lazy" data-speed="${(i + 1) * 0.12}">`).join("")}
        </div>
      </div>
    </div>
  </section>`;
};

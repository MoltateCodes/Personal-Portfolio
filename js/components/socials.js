window.Socials = function () {
  return `
  <section class="section socials" id="socials" aria-labelledby="soc-h">
    <div class="wrap">
      <p class="eyebrow reveal">( Socials )</p>
      <h2 class="display" id="soc-h" data-split>Find Me Online.</h2>
      <ul class="socials__list">
        ${SITE.socials
          .map(
            (s) => `
          <li class="reveal">
            <a href="${U.esc(s.url)}" ${s.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'}>
              <span class="socials__label">${U.esc(s.label)}</span>
              <span class="socials__handle">${U.esc(s.handle)}</span>
              <span class="socials__arrow" aria-hidden="true">↗</span>
            </a>
          </li>`
          )
          .join("")}
      </ul>
    </div>
  </section>`;
};

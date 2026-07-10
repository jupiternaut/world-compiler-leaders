const leaders = Array.isArray(window.LEADERS) ? window.LEADERS : [];
const profileList = document.querySelector("#profile-list");
const portraitStrip = document.querySelector("#portrait-strip");
const resultCount = document.querySelector("#result-count");
const filters = [...document.querySelectorAll(".filter")];
const repoBase = "https://github.com/jupiternaut/world-compiler-leaders/blob/main/";

const laneName = {
  broad: "宽口径编译",
  narrow: "窄口径编译",
};

function portraitTemplate(leader) {
  return `
    <a class="portrait-index" href="#${leader.id}" aria-label="查看 ${leader.name}">
      <img src="${leader.image}" alt="${leader.name}" loading="lazy">
      <span>${leader.name}</span>
    </a>
  `;
}

function profileTemplate(leader, index) {
  const sources = leader.sources
    .slice(0, 2)
    .map((source, sourceIndex) => `<a href="${source}" target="_blank" rel="noreferrer">来源 ${sourceIndex + 1} ↗</a>`)
    .join("");
  const contributions = leader.contributions.map((item) => `<li>${item}</li>`).join("");

  return `
    <article class="profile" id="${leader.id}" data-lane="${leader.lane}">
      <div class="profile-visual">
        <img src="${leader.image}" alt="${leader.name} 官方人物照片" loading="lazy">
        <span class="profile-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="profile-copy">
        <span class="profile-tag">${laneName[leader.lane]} / ${leader.layer}</span>
        <h3>${leader.name}</h3>
        <p class="name-zh">${leader.nameZh}</p>
        <p class="role">${leader.proposedRole}</p>
        <p class="current">${leader.current}</p>
        <p class="biography">${leader.biography}</p>
        <ul class="contributions" aria-label="${leader.name} 的主要贡献">${contributions}</ul>
        <div class="profile-actions">
          <a class="primary" href="${repoBase}${leader.profile}" target="_blank" rel="noreferrer">完整生平与履历 ↗</a>
          ${sources}
        </div>
      </div>
    </article>
  `;
}

function renderProfiles(filter = "all") {
  const visible = filter === "all" ? leaders : leaders.filter(({ lane }) => lane === filter);
  profileList.innerHTML = visible
    .map((leader) => profileTemplate(leader, leaders.findIndex(({ id }) => id === leader.id)))
    .join("");
  resultCount.textContent = `SHOWING ${String(visible.length).padStart(2, "0")} / ${String(leaders.length).padStart(2, "0")}`;
}

portraitStrip.innerHTML = leaders.map(portraitTemplate).join("");
renderProfiles();

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle("is-active", active);
      candidate.setAttribute("aria-pressed", String(active));
    });
    renderProfiles(button.dataset.filter);
  });
});

window.addEventListener("load", () => {
  if (!window.location.hash) return;
  document.querySelector(window.location.hash)?.scrollIntoView({ block: "start" });
});

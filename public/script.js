const navbar = document.getElementById("navbar");
const ring = document.querySelector(".cursor-ring");
const dot = document.querySelector(".cursor-dot");
const tiltCard = document.getElementById("tiltCard");
const episodeGrid = document.getElementById("episodeGrid");
const counters = document.querySelectorAll(".counter-number");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 12);
});

async function loadData() {
  try {
    const [configRes, episodesRes] = await Promise.all([
      fetch("/api/config"),
      fetch("/api/episodes")
    ]);
    const config = await configRes.json();
    const episodes = await episodesRes.json();

    bindConfig(config);
    bindEpisodes(episodes);
  } catch (error) {
    console.error("Failed loading API data:", error);
  }
}

function bindConfig(config) {
  setText("podcastName", config.podcastName);
  setText("heroSlogan", config.slogan);
  setText("siteDescription", config.description);
  setText("hostName", config.hostName);
  setText("footerHostName", config.hostName);
  setText("footerPodcastName", config.podcastName);

  const stats = config.stats || {};
  setCounter(0, stats.listeners || 128000);
  setCounter(1, stats.episodes || 42);
  setCounter(2, stats.countries || 18);

  setLink("linkXiaoyuzhou", config.socialLinks?.xiaoyuzhou);
  setLink("linkWeibo", config.socialLinks?.weibo);
  setLink("linkWechat", config.socialLinks?.wechat);
  setLink("linkEmail", config.socialLinks?.email);
}

function bindEpisodes(episodes) {
  if (!Array.isArray(episodes) || episodes.length === 0) return;
  const latest = episodes[0];

  setText("latestEpisode", latest.episode);
  setText("latestTitle", latest.title);
  setText("latestSubtitle", latest.subtitle);
  setText("latestDuration", latest.duration);
  setText("latestDate", latest.date);

  episodeGrid.innerHTML = episodes
    .map(
      (item) => `
      <article class="episode-card reveal-up">
        <header class="episode-head" style="background:${item.color || "#1A3C34"};">
          <span>${item.episode}</span>
          <small>${item.duration}</small>
        </header>
        <div class="episode-body">
          <h3>${item.title}</h3>
          <p class="episode-sub">${item.subtitle}</p>
          <p>${item.description}</p>
          <p><strong>${item.category}</strong> · ${item.date}</p>
          <div class="tags">
            ${(item.tags || []).map((tag) => `<span>${tag}</span>`).join("")}
          </div>
        </div>
      </article>
      `
    )
    .join("");

  observeReveals();
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node && value !== undefined) node.textContent = value;
}

function setLink(id, href) {
  const node = document.getElementById(id);
  if (node && href) node.href = href;
}

function setCounter(index, value) {
  if (!counters[index]) return;
  counters[index].dataset.counter = String(value);
}

function observeReveals() {
  const revealNodes = document.querySelectorAll(".reveal-up, .reveal-right");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.classList.contains("counter-number")) {
            animateCounter(entry.target);
          }
        }
      });
    },
    { threshold: 0.15 }
  );

  revealNodes.forEach((node) => io.observe(node));
}

function animateCounter(node) {
  if (node.dataset.done === "1") return;
  node.dataset.done = "1";
  const target = Number(node.dataset.counter || 0);
  const duration = 1200;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(target * eased);
    node.textContent = target > 1000 ? current.toLocaleString() : String(current);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

if (window.matchMedia("(min-width: 721px)").matches) {
  window.addEventListener("mousemove", (event) => {
    const x = event.clientX;
    const y = event.clientY;
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
  });

  document.querySelectorAll("a, button, .episode-card, .topic-card").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("active"));
    el.addEventListener("mouseleave", () => ring.classList.remove("active"));
  });
}

if (tiltCard) {
  tiltCard.addEventListener("mousemove", (event) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 13;
    const rotateY = (x - 0.5) * 15;
    tiltCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
}

observeReveals();
counters.forEach((node) => {
  node.classList.add("reveal-up");
});
loadData();

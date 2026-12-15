(function () {
  const content = window.SITE_CONTENT;
  const publicationGrid = document.querySelector("#publication-grid");
  const filters = document.querySelector("#publication-filters");
  const count = document.querySelector("#archive-count");
  const themeToggle = document.querySelector(".theme-toggle");
  const newsList = document.querySelector("#news-list");
  const heroNews = document.querySelector("#hero-news");
  const lifecycleMap = document.querySelector("#lifecycle-map");
  const projectMapToggle = document.querySelector(".project-map-toggle");
  const launch = document.querySelector(".journey-launch");
  const journey = document.querySelector("#research-tour");
  const workSection = document.querySelector("#work");
  const archivePulseLayer = document.querySelector(".archive-pulse-layer");
  const progress = document.querySelector("#scroll-progress");
  const heroWorld = document.querySelector(".hero-world");
  const heroDeck = document.querySelector("#hero-deck");
  const fogwoodSection = document.querySelector("#fogwood");
  const fogwoodEnvironment = document.querySelector("#fogwood .fogwood-environment");
  const fogwoodReel = document.querySelector("#fogwood-reel");
  const experiencePath = document.querySelector(".experience-path");
  const mobileNavToggle = document.querySelector(".mobile-nav-toggle");
  const mobileNavPanel = document.querySelector(".mobile-nav-panel");
  const activePublicationFilters = new Set();
  const venueFilterIds = new Set(content.publicationFilters
    .filter((filter) => filter.field === "venueType")
    .map((filter) => filter.id));
  const thumperTimers = new WeakMap();
  const archiveMotionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  const filterAnimations = new Set();

  function clearFilterAnimations() {
    filterAnimations.forEach((animation) => animation.cancel());
    filterAnimations.clear();
    document.querySelectorAll(".publication-filter-exit").forEach((ghost) => ghost.remove());
  }

  archiveMotionPreference.addEventListener("change", () => {
    if (archiveMotionPreference.matches) clearFilterAnimations();
  });
  window.addEventListener("resize", clearFilterAnimations, { passive: true });

  function renderNews() {
    const latestNews = content.news.find((item) => item.featured) || content.news[0];
    if (heroNews) {
      const title = heroNews.querySelector(".hero-news-title");
      if (title) title.textContent = latestNews ? latestNews.title : "";
      heroNews.hidden = !latestNews;
    }

    if (!content.news.length) {
      newsList.innerHTML = `
        <div class="news-empty">
          <span class="news-date">Open log</span>
          <span class="news-rail" aria-hidden="true"></span>
          <div>
            <span class="news-kind">Awaiting update</span>
            <h3>The next milestone will appear here.</h3>
          </div>
        </div>
      `;
      return;
    }

    function newsEntryTemplate(item, index, prominent = false) {
      const externalAttributes = item.external
        ? `target="_blank" rel="noreferrer"`
        : "";
      const arrow = item.external ? "↗" : "↓";

      return `
        <a class="news-entry${prominent && index === 0 ? " is-featured" : ""}" href="${item.url}" ${externalAttributes}>
          <time class="news-date">${item.date}</time>
          <span class="news-rail" aria-hidden="true"></span>
          <div class="news-copy">
            <div class="news-meta">
              <span class="news-kind">${item.type}</span>
              <span class="news-location">${item.location}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.detail}</p>
          </div>
          <span class="news-arrow" aria-hidden="true">${arrow}</span>
        </a>
      `;
    }

    const featuredNews = content.news.filter((item) => item.featured);
    const compactNews = (featuredNews.length ? featuredNews : content.news).slice(0, 2);
    const remainingNews = content.news.filter((item) => !compactNews.includes(item));
    const remainingLabel = String(remainingNews.length).padStart(2, "0");

    newsList.innerHTML = `
      <div class="news-primary">
        ${compactNews.map((item, index) => newsEntryTemplate(item, index, true)).join("")}
      </div>
      ${remainingNews.length ? `
        <details class="news-more">
          <summary>
            <span class="news-summary-dot" aria-hidden="true">+</span>
            <span>
              <small>${remainingLabel} further updates</small>
              <b class="news-summary-closed">Show all news</b>
              <b class="news-summary-open">Collapse news</b>
            </span>
          </summary>
          <div class="news-more-list">
            ${remainingNews.map((item, index) => newsEntryTemplate(item, index)).join("")}
          </div>
        </details>
      ` : ""}
    `;
  }

  function publicationTemplate(publication) {
    const links = (publication.links || []).map((link) =>
      `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label} ↗</a>`
    ).join("");
    const publicationLinks = links
      ? `<div class="publication-links">${links}</div>`
      : `<div class="publication-links publication-links-pending"><span>Details to follow</span></div>`;
    const motifs = (publication.motifs || []).map((motif) =>
      `<span class="venue-motif venue-motif-${motif.type}" aria-hidden="true">${motif.glyph}</span>`
    ).join("");
    const secondaryVenue = publication.secondaryVenue
      ? `<span class="secondary-venue">${publication.secondaryVenue}</span>`
      : "";
    const distinction = publication.distinction
      ? `<span class="publication-distinction">${publication.distinction}</span>`
      : "";
    const detailLabel = publication.stealth ? "Project note" : "Abstract preview";
    const explore = publication.figure ? `
      <button type="button" class="figure-trigger" aria-haspopup="dialog" aria-label="Explore ${publication.figure.name}">
        <span aria-hidden="true">
          <svg viewBox="0 0 20 20"><path d="M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5"/></svg>
        </span>
      </button>` : "";
    const pinBadge = publication.pinOrder ? `
      <span class="publication-pin">
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6 2h4M6.7 2l-.5 4-2 2v1h7.6V8l-2-2-.5-4M8 9v5" /></svg>
        Pinned
      </span>
    ` : "";

    return `
      <article class="publication-card${publication.stealth ? " is-stealth" : ""}" id="publication-${publication.id}" data-publication-id="${publication.id}" data-tags="${publication.tags.map((tag) => tag.toLowerCase()).join("|")}" data-venue-type="${publication.stealth ? "" : publication.venueType}">
        <div class="publication-card-inner">
          <div class="publication-face publication-front">
            ${pinBadge}
            <div class="publication-art ${publication.art}">
              ${explore}
              <span class="art-label" aria-hidden="true">${publication.artLabel}</span>
              <i class="art-shape-a"></i>
              <i class="art-shape-b"></i>
              ${motifs ? `<span class="venue-motifs">${motifs}</span>` : ""}
            </div>
            <div class="publication-body">
              <div class="publication-meta">
                <span>${publication.index} / ${publication.year}</span>
                <span class="venue-stack">
                  <span class="venue-primary">
                    <strong class="venue-badge ${publication.venueType}">${publication.venue}</strong>
                    ${distinction}
                  </span>
                  ${secondaryVenue}
                </span>
              </div>
              <h3>${publication.title}</h3>
              <p class="publication-authors">${publication.authors}</p>
              <p class="publication-summary">${publication.summary}</p>
              <div class="publication-tags">${publication.tags.map((tag) => `<span data-tag="${tag.toLowerCase()}">${tag}</span>`).join("")}</div>
              ${publicationLinks}
              <button class="publication-flip-toggle" type="button" aria-label="Flip card" aria-expanded="false">
                <b aria-hidden="true">↻</b>
              </button>
            </div>
          </div>
          <div class="publication-face publication-back" aria-hidden="true">
            <div class="publication-meta">
              <span>${publication.index} / ${publication.year}</span>
              <span class="venue-primary">
                <strong class="venue-badge ${publication.venueType}">${publication.venue}</strong>
                ${distinction}
              </span>
            </div>
            <span class="publication-detail-label">${detailLabel}</span>
            <h3>${publication.title}</h3>
            <p class="publication-detail-copy">${publication.abstractExcerpt}</p>
            <div class="publication-tags">${publication.tags.map((tag) => `<span data-tag="${tag.toLowerCase()}">${tag}</span>`).join("")}</div>
            ${publicationLinks}
            <button class="publication-flip-toggle" type="button" aria-label="Flip card back">
              <b aria-hidden="true">↻</b>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderLifecycle() {
    if (!lifecycleMap || !content.lifecycle) return;
    const publicationById = new Map(content.publications.map((publication) => [publication.id, publication]));
    const stages = content.lifecycle.stages.map((stage) => `
      <div
        class="lifecycle-stage lifecycle-stage-${stage.kind}"
        data-stage="${stage.id}"
        style="--stage-x:${stage.x}%; --stage-mx:${stage.mx}%; --stage-my:${stage.my}%"
      >
        <span class="lifecycle-stage-core" aria-hidden="true"></span>
        <strong>${stage.label}</strong>
        ${stage.detail ? `<small>${stage.detail}</small>` : ""}
      </div>
    `).join("");

    const projects = content.lifecycle.projects.map((project) => {
      const publication = publicationById.get(project.id);
      const title = publication ? publication.title : project.label;
      const tags = publication ? publication.tags.join("|").toLowerCase() : "";
      const venueLabel = publication
        ? publication.venueType === "conference"
          ? publication.venue.split("·")[0].trim().replace(/\s20(\d{2})$/, " '$1")
          : publication.stealth || publication.venue.toLowerCase().includes("progress")
            ? "WIP"
            : publication.venue.toLowerCase().startsWith("arxiv")
              ? "arXiv"
              : "Preprint"
        : "";
      return `
        <a
          class="lifecycle-project"
          href="#publication-${project.id}"
          data-lifecycle-project="${project.id}"
          data-targets="${project.targets.join("|")}"
          data-tags="${tags}"
          data-venue-type="${publication && !publication.stealth ? publication.venueType : ""}"
          data-note="${project.note}"
          style="--project-x:${project.x}%; --project-y:${project.y}%; --project-mx:${project.mx}%; --project-my:${project.my}%"
          aria-label="${title}. ${project.note}"
        >
          <span>${project.label}</span>
          ${venueLabel ? `<small>${venueLabel}</small>` : ""}
        </a>
      `;
    }).join("");

    lifecycleMap.innerHTML = `
      <section class="lifecycle-map" aria-labelledby="lifecycle-title">
        <header class="lifecycle-heading">
          <div>
            <p class="section-kicker">Archive overview</p>
            <h3 id="lifecycle-title">Project map.</h3>
          </div>
          <div class="lifecycle-legend" aria-label="Diagram legend">
            <span><i class="legend-state"></i> Phase</span>
            <span><i class="legend-operation"></i> Transition</span>
          </div>
        </header>
        <div class="lifecycle-plot">
          <div class="lifecycle-axis" aria-hidden="true"></div>
          <div class="lifecycle-connections" aria-hidden="true"></div>
          <div class="lifecycle-stages">${stages}</div>
          <div class="lifecycle-projects">${projects}</div>
        </div>
        <div class="lifecycle-readout" aria-live="polite">
          <strong>Project map</strong>
          <span>Select a title to open its archive card.</span>
        </div>
      </section>
    `;
  }

  function enableLifecycleInteractions() {
    if (!lifecycleMap || !content.lifecycle) return;
    // The illustrated map enhances the same project links, tags and venues.
    if (window.mountResearchMap) {
      window.mountResearchMap(lifecycleMap, projectMapToggle, content.lifecycle);
      return;
    }
    const plot = lifecycleMap.querySelector(".lifecycle-plot");
    const connectionLayer = lifecycleMap.querySelector(".lifecycle-connections");
    const projectLinks = [...lifecycleMap.querySelectorAll(".lifecycle-project")];
    const stageElements = [...lifecycleMap.querySelectorAll(".lifecycle-stage")];
    const readout = lifecycleMap.querySelector(".lifecycle-readout");
    let resizeFrame = 0;

    function drawConnections() {
      if (lifecycleMap.hidden) return;
      const plotBounds = plot.getBoundingClientRect();
      connectionLayer.innerHTML = "";

      projectLinks.forEach((projectLink) => {
        const sourceBounds = projectLink.getBoundingClientRect();
        const sourceX = sourceBounds.left + sourceBounds.width / 2 - plotBounds.left;
        const sourceY = sourceBounds.top + sourceBounds.height / 2 - plotBounds.top;

        projectLink.dataset.targets.split("|").forEach((targetId, targetIndex) => {
          const target = lifecycleMap.querySelector(`[data-stage="${targetId}"]`);
          if (!target) return;
          const targetBounds = target.getBoundingClientRect();
          const targetX = targetBounds.left + targetBounds.width / 2 - plotBounds.left;
          const targetY = targetBounds.top + targetBounds.height / 2 - plotBounds.top;
          const distance = Math.hypot(targetX - sourceX, targetY - sourceY);
          const angle = Math.atan2(targetY - sourceY, targetX - sourceX) * 180 / Math.PI;
          const connection = document.createElement("span");
          connection.className = `lifecycle-connection${targetIndex ? " is-secondary" : ""}`;
          connection.dataset.connectionProject = projectLink.dataset.lifecycleProject;
          connection.style.left = `${sourceX}px`;
          connection.style.top = `${sourceY}px`;
          connection.style.width = `${distance}px`;
          connection.style.transform = `rotate(${angle}deg)`;
          connectionLayer.append(connection);
        });
      });
    }

    function setActiveProject(projectLink) {
      const projectId = projectLink ? projectLink.dataset.lifecycleProject : "";
      const targets = projectLink ? projectLink.dataset.targets.split("|") : [];
      lifecycleMap.classList.toggle("has-active-project", Boolean(projectLink));
      projectLinks.forEach((item) => item.classList.toggle("is-active", item === projectLink));
      stageElements.forEach((stage) => stage.classList.toggle("is-active", targets.includes(stage.dataset.stage)));
      lifecycleMap.querySelectorAll(".lifecycle-connection").forEach((connection) => {
        connection.classList.toggle("is-active", connection.dataset.connectionProject === projectId);
      });

      if (projectLink) {
        readout.querySelector("strong").textContent = projectLink.textContent.trim();
        readout.querySelector("span").textContent = projectLink.dataset.note;
      } else {
        readout.querySelector("strong").textContent = "Project map";
        readout.querySelector("span").textContent = "Select a title to open its archive card.";
      }
    }

    projectLinks.forEach((projectLink) => {
      projectLink.addEventListener("pointerenter", () => setActiveProject(projectLink));
      projectLink.addEventListener("focus", () => setActiveProject(projectLink));
      projectLink.addEventListener("blur", () => setActiveProject(null));
      projectLink.addEventListener("click", () => setFilter("all"));
    });
    plot.addEventListener("pointerleave", () => setActiveProject(null));
    document.addEventListener("publicationcartography", (event) => {
      const projectId = event.detail?.projectId || "";
      const projectLink = projectId
        ? lifecycleMap.querySelector(`[data-lifecycle-project="${projectId}"]`)
        : null;
      setActiveProject(projectLink);
      projectMapToggle?.classList.toggle("is-cartography-active", Boolean(projectLink));
    });

    function scheduleConnectionDraw() {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(drawConnections);
    }

    window.addEventListener("resize", scheduleConnectionDraw, { passive: true });
    lifecycleMap.addEventListener("projectmapopen", () => {
      cancelAnimationFrame(resizeFrame);
      drawConnections();
      if (archiveMotionPreference.matches) return;
      connectionLayer.querySelectorAll(".lifecycle-connection").forEach((connection, index) => {
        connection.animate([
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)" }
        ], {
          duration: 200,
          delay: Math.min(index * 8, 80),
          easing: "cubic-bezier(.2,.7,.2,1)",
          fill: "backwards"
        });
      });
    });
    archiveMotionPreference.addEventListener("change", () => {
      if (archiveMotionPreference.matches) {
        connectionLayer.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      }
    });
    if (document.fonts?.ready) document.fonts.ready.then(scheduleConnectionDraw);
    scheduleConnectionDraw();
  }

  function enableResearchPanels() {
    const panels = document.querySelector(".research-panels");
    let active = null, animation, journeyScript;
    let linked = false;

    function tourLanguage() {
      if (location.hash === "#research-tour") return "en";
      if (location.hash === "#research-tour-de") return "de";
    }

    function startTour() {
      if (journeyScript) {
        journey.dispatchEvent(new CustomEvent("journey-open", { detail: { lang: tourLanguage() } }));
        return;
      }
      const status = journey.querySelector('[role="status"]');
      status.textContent = "Loading the video tour…";
      journeyScript = document.createElement("script");
      journeyScript.src = launch.dataset.journey;
      journeyScript.onerror = () => {
        journeyScript.remove();
        journeyScript = null;
        status.textContent = "The video tour couldn’t load. Close and reopen to try again.";
      };
      document.head.append(journeyScript);
    }

    function settle() {
      animation?.cancel();
      animation = null;
      panels.classList.remove("is-transitioning");
      lifecycleMap.hidden = active !== lifecycleMap;
      journey.hidden = active !== journey;
    }

    function show(next, immediate = false) {
      // Animate the outer slot so the canvas keeps its aspect ratio throughout.
      const height = panels.getBoundingClientRect().height;
      const opacity = getComputedStyle(panels).opacity;
      if (active === journey) journey.dispatchEvent(new Event("journey-close"));
      if (linked && next !== journey && tourLanguage()) history.replaceState(history.state, "", "#work");
      active = next;
      linked = next === journey && !!tourLanguage();
      launch.setAttribute("aria-expanded", String(next === journey));
      const mapOpen = next === lifecycleMap;
      projectMapToggle.setAttribute("aria-expanded", String(mapOpen));
      projectMapToggle.querySelector("span").textContent = mapOpen ? "Close map" : "Open map";
      projectMapToggle.querySelector("b").textContent = mapOpen ? "↖" : "↘";
      lifecycleMap.inert = !mapOpen;
      journey.inert = next !== journey;
      if (next) {
        settle();
        if (mapOpen) lifecycleMap.dispatchEvent(new Event("projectmapopen"));
        else startTour();
      }
      if (immediate || archiveMotionPreference.matches) return settle();
      animation?.cancel();
      panels.classList.add("is-transitioning");
      animation = panels.animate([
        { height: height + "px", opacity: height ? opacity : 0 },
        { height: (next ? panels.getBoundingClientRect().height : 0) + "px", opacity: next ? 1 : 0 }
      ], { duration: 220, easing: "cubic-bezier(.2,.7,.2,1)" });
      animation.onfinish = settle;
    }

    projectMapToggle.addEventListener("click", () => show(active === lifecycleMap ? null : lifecycleMap));
    launch.addEventListener("click", () => {
      show(active === journey ? null : journey);
      if (active !== journey) return;
      const bounds = journey.getBoundingClientRect();
      if (bounds.bottom > innerHeight || bounds.top < 60) {
        const top = Math.max(70, innerHeight - bounds.height - 14);
        window.scrollBy({top: bounds.top - top, behavior: archiveMotionPreference.matches ? "instant" : "smooth"});
      }
    });
    function dismiss(event) {
      if (active !== journey) return;
      const followLink = !!event.detail?.link;
      // Following a publication should leave the tour in the Back history.
      if (followLink) linked = false;
      if (!followLink) {
        launch.focus({ preventScroll: true });
        if (launch.getBoundingClientRect().top < 64) {
          workSection.scrollIntoView({ behavior: archiveMotionPreference.matches ? "instant" : "smooth" });
        }
      }
      show(null, followLink);
    }
    journey.addEventListener("journey-dismiss", dismiss);
    launch.addEventListener("keydown", event => {
      if (event.key === "Escape") dismiss(event);
    });
    archiveMotionPreference.addEventListener("change", settle);
    window.addEventListener("resize", settle, { passive: true });

    function centerTour() {
      requestAnimationFrame(() => {
        if (!linked || !tourLanguage()) return;
        const bounds = journey.getBoundingClientRect();
        const header = document.querySelector(".topbar").offsetHeight;
        const top = Math.max(header + 6, (innerHeight + header - bounds.height) / 2);
        window.scrollBy({ top: bounds.top - top, behavior: "instant" });
      });
    }
    function followTourLink() {
      if (tourLanguage()) {
        show(journey, true);
        centerTour();
      } else if (linked) {
        show(null, true);
        // The destination may have moved up when the player collapsed.
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
      }
    }
    window.addEventListener("hashchange", followTourLink);
    if (tourLanguage()) {
      followTourLink();
      // Native fragment scrolling can run after the lazy player mounts.
      window.addEventListener("load", centerTour, { once: true });
    }
  }

  function renderPublications() {
    const orderedPublications = [...content.publications].sort((a, b) =>
      (a.pinOrder ?? Infinity) - (b.pinOrder ?? Infinity)
    );
    publicationGrid.innerHTML = orderedPublications.map((publication, index) =>
      publicationTemplate({ ...publication, index: String(index + 1).padStart(2, "0") })
    ).join("");
  }

  function setFilter(filterId, { animate = false } = {}) {
    const cards = [...publicationGrid.querySelectorAll(".publication-card")];
    const shouldAnimate = animate && !archiveMotionPreference.matches;
    const previousBounds = new Map(shouldAnimate
      ? cards.filter((card) => !card.hidden).map((card) => [card, card.getBoundingClientRect()])
      : []);
    clearFilterAnimations();
    if (filterId === "all") {
      activePublicationFilters.clear();
    } else if (activePublicationFilters.has(filterId)) {
      activePublicationFilters.delete(filterId);
    } else {
      if (venueFilterIds.has(filterId)) {
        venueFilterIds.forEach((id) => activePublicationFilters.delete(id));
      }
      activePublicationFilters.add(filterId);
    }

    function matchesFilters(element) {
      const tags = element.dataset.tags.split("|");
      return [...activePublicationFilters].every((filter) => venueFilterIds.has(filter)
        ? element.dataset.venueType === filter
        : tags.includes(filter));
    }

    let visible = 0;

    cards.forEach((card) => {
      const matches = matchesFilters(card);
      card.hidden = !matches;
      card.querySelectorAll(".publication-tags [data-tag]").forEach((tag) => {
        tag.classList.toggle("is-filter-match", activePublicationFilters.has(tag.dataset.tag));
      });
      if (matches) visible += 1;
    });

    lifecycleMap?.querySelectorAll("[data-lifecycle-project]").forEach((project) => {
      project.classList.toggle("is-filtered-out", !matchesFilters(project));
    });
    lifecycleMap?.dispatchEvent(new Event("projectmapfilter"));

    filters.querySelectorAll("button").forEach((button) => {
      const pressed = button.dataset.filter === "all"
        ? activePublicationFilters.size === 0
        : activePublicationFilters.has(button.dataset.filter);
      button.setAttribute("aria-pressed", String(pressed));
    });

    const activeLabel = activePublicationFilters.size
      ? ` · ${String(activePublicationFilters.size).padStart(2, "0")} active`
      : "";
    count.textContent = `${String(visible).padStart(2, "0")} records${activeLabel}`;

    if (!shouldAnimate) return;
    function trackAnimation(element, keyframes, duration, cleanup = () => {}) {
      const animation = element.animate(keyframes, { duration, easing: "cubic-bezier(.2,.7,.2,1)" });
      filterAnimations.add(animation);
      const finish = () => {
        filterAnimations.delete(animation);
        cleanup();
      };
      animation.onfinish = finish;
      animation.oncancel = finish;
    }
    cards.forEach((card) => {
      const previous = previousBounds.get(card);
      if (card.hidden) {
        if (!previous) return;
        // A non-interactive visual copy lets removed cards fade without delaying
        // the actual filter state or leaving hidden links in the keyboard order.
        const ghost = card.cloneNode(true);
        // An exiting visual copy must not start a second embedded document.
        ghost.querySelectorAll("iframe.shared-overview-frame").forEach((iframe) => iframe.remove());
        ghost.querySelector(".has-shared-art")?.classList.remove("has-shared-art");
        ghost.removeAttribute("hidden");
        ghost.removeAttribute("id");
        ghost.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
        ghost.classList.add("publication-filter-exit");
        ghost.classList.remove("is-thumper-hit");
        ghost.inert = true;
        ghost.setAttribute("aria-hidden", "true");
        Object.assign(ghost.style, {
          left: `${previous.left + scrollX}px`, top: `${previous.top + scrollY}px`,
          width: `${previous.width}px`, height: `${previous.height}px`,
          transform: "none", translate: "none"
        });
        document.body.append(ghost);
        trackAnimation(ghost, [{ opacity: 1 }, { opacity: 0 }], 100, () => ghost.remove());
        return;
      }
      const next = card.getBoundingClientRect();
      const from = previous
        ? { translate: `${previous.left - next.left}px ${previous.top - next.top}px`, opacity: 1 }
        : { translate: "0px 5px", opacity: 0 };
      if (!previous || Math.abs(previous.left - next.left) > 1 || Math.abs(previous.top - next.top) > 1) {
        trackAnimation(card, [from, { translate: "0px 0px", opacity: 1 }], 220);
      }
    });
  }

  function triggerArchivePulse(sourceButton) {
    if (!workSection || !archivePulseLayer) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const sourceBounds = sourceButton.getBoundingClientRect();
    const workBounds = workSection.getBoundingClientRect();
    const sourceX = sourceBounds.left + sourceBounds.width / 2 - workBounds.left;
    const sourceY = sourceBounds.top + sourceBounds.height / 2 - workBounds.top;
    const matchingCards = [...publicationGrid.querySelectorAll(".publication-card:not([hidden])")];

    archivePulseLayer.querySelector(".archive-pulse")?.remove();

    const cornerDistances = [
      Math.hypot(sourceX, sourceY),
      Math.hypot(workBounds.width - sourceX, sourceY),
      Math.hypot(sourceX, workBounds.height - sourceY),
      Math.hypot(workBounds.width - sourceX, workBounds.height - sourceY)
    ];
    const maximumDistance = Math.max(...cornerDistances, 1);

    const pulse = document.createElement("span");
    pulse.className = "archive-pulse";
    pulse.style.left = `${sourceX}px`;
    pulse.style.top = `${sourceY}px`;
    pulse.style.width = `${maximumDistance * 2}px`;
    pulse.style.height = `${maximumDistance * 2}px`;
    archivePulseLayer.append(pulse);
    pulse.addEventListener("animationend", () => pulse.remove(), { once: true });

    matchingCards.forEach((card) => {
      const bounds = card.getBoundingClientRect();
      const cardX = bounds.left + bounds.width / 2 - workBounds.left;
      const cardY = bounds.top + bounds.height / 2 - workBounds.top;
      const distance = Math.hypot(cardX - sourceX, cardY - sourceY);
      const delay = 90 + distance / maximumDistance * 680;
      const existingTimer = thumperTimers.get(card);
      if (existingTimer) clearTimeout(existingTimer);
      card.classList.remove("is-thumper-hit");
      card.style.setProperty("--thumper-delay", `${delay}ms`);
      void card.offsetWidth;
      card.classList.add("is-thumper-hit");
      thumperTimers.set(card, setTimeout(() => {
        card.classList.remove("is-thumper-hit");
        thumperTimers.delete(card);
      }, delay + 620));
    });
  }

  function renderFilters() {
    filters.innerHTML = content.publicationFilters.map((filter) => `
      <button class="filter-button" type="button" data-filter="${filter.id}" aria-pressed="${filter.id === "all"}">
        ${filter.label}
      </button>
    `).join("");

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (button) {
        setFilter(button.dataset.filter, { animate: true });
        triggerArchivePulse(button);
      }
    });
  }

  function enablePublicationInteractions() {
    const cards = [...publicationGrid.querySelectorAll(".publication-card")];

    function setFaceInteractive(face, interactive) {
      face.querySelectorAll("a, button").forEach((element) => {
        if (interactive) element.removeAttribute("tabindex");
        else element.setAttribute("tabindex", "-1");
      });
    }

    function setPublicationFlipped(card, flipped) {
      const front = card.querySelector(".publication-front");
      const back = card.querySelector(".publication-back");
      const frontToggle = front.querySelector(".publication-flip-toggle");
      card.classList.toggle("is-flipped", flipped);
      front.setAttribute("aria-hidden", String(flipped));
      back.setAttribute("aria-hidden", String(!flipped));
      frontToggle.setAttribute("aria-expanded", String(flipped));
      setFaceInteractive(front, !flipped);
      setFaceInteractive(back, flipped);
    }

    cards.forEach((card) => {
      setPublicationFlipped(card, false);
      const traceProject = (active) => {
        document.dispatchEvent(new CustomEvent("publicationcartography", {
          detail: { projectId: active ? card.dataset.publicationId : "" }
        }));
      };
      card.addEventListener("pointerenter", () => traceProject(true));
      card.addEventListener("pointerleave", () => traceProject(false));
      card.addEventListener("focusin", () => traceProject(true));
      card.addEventListener("focusout", (event) => {
        if (!card.contains(event.relatedTarget)) traceProject(false);
      });
      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) return;
        setPublicationFlipped(card, !card.classList.contains("is-flipped"));
      });
    });
  }

  function enableOrnithopterFlights() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const craft = [...document.querySelectorAll(".ornithopter")];
    const random = (minimum, maximum) => minimum + Math.random() * (maximum - minimum);
    const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));
    const routes = [
      () => ({ startX: -14, startY: random(58, 94), x: random(130, 150), y: random(-98, -42) }),
      () => ({ startX: 108, startY: random(46, 88), x: random(-150, -128), y: random(-88, -28) }),
      () => ({ startX: random(8, 42), startY: -12, x: random(62, 112), y: random(116, 138) }),
      () => ({ startX: random(62, 92), startY: 108, x: random(-112, -58), y: random(-132, -112) })
    ];

    async function runFlights(item, index) {
      let previousRoute = index * 2;
      await wait(index === 0 ? 2400 : 14000);

      while (document.documentElement.contains(item)) {
        let routeIndex = Math.floor(Math.random() * routes.length);
        if (routeIndex === previousRoute) routeIndex = (routeIndex + 1) % routes.length;
        previousRoute = routeIndex;

        const route = routes[routeIndex]();
        const movementX = route.x * innerWidth;
        const movementY = route.y * innerHeight;
        const rotation = Math.atan2(movementY, movementX) * 180 / Math.PI + 90;
        const startScale = random(.72, .88);
        const endScale = random(.94, 1.08);
        const opacity = random(.13, .19);
        item.style.left = `${route.startX}vw`;
        item.style.top = `${route.startY}vh`;
        const transformAt = (progress, scale) =>
          `translate3d(${route.x * progress}vw, ${route.y * progress}vh, 0) rotate(${rotation}deg) scale(${scale})`;

        const animation = item.animate([
          { opacity: 0, transform: transformAt(0, startScale) },
          { opacity, offset: .1, transform: transformAt(.1, startScale + (endScale - startScale) * .1) },
          { opacity, offset: .88, transform: transformAt(.88, startScale + (endScale - startScale) * .88) },
          { opacity: 0, transform: transformAt(1, endScale) }
        ], {
          duration: random(22000, 31000),
          easing: "linear"
        });

        try {
          await animation.finished;
        } catch {
          return;
        }
        await wait(random(16000, 32000));
      }
    }

    craft.forEach((item, index) => {
      runFlights(item, index);
    });
  }

  function enableMotion() {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    window.addEventListener("scroll", () => {
      const scrollable = document.documentElement.scrollHeight - innerHeight;
      const amount = scrollable > 0 ? scrollY / scrollable : 0;
      progress.style.transform = `scaleX(${amount})`;
    }, { passive: true });

    heroWorld.addEventListener("pointermove", (event) => {
      const bounds = heroWorld.getBoundingClientRect();
      heroWorld.style.setProperty("--pointer-x", `${(event.clientX - bounds.left) / bounds.width - .5}`);
      heroWorld.style.setProperty("--pointer-y", `${(event.clientY - bounds.top) / bounds.height - .5}`);
    });

    heroWorld.addEventListener("pointerleave", () => {
      heroWorld.style.setProperty("--pointer-x", "0");
      heroWorld.style.setProperty("--pointer-y", "0");
    });

    heroDeck.addEventListener("pointermove", (event) => {
      const bounds = heroDeck.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
      const vertical = (event.clientY - bounds.top) / bounds.height - .5;
      heroDeck.style.setProperty("--deck-front-x", `${horizontal * 3}px`);
      heroDeck.style.setProperty("--deck-front-y", `${vertical * 3}px`);
      heroDeck.style.setProperty("--deck-back-x", `${horizontal * -9}px`);
      heroDeck.style.setProperty("--deck-back-y", `${vertical * -7}px`);
      heroDeck.style.setProperty("--deck-back-rotate", `${horizontal * -.8}deg`);
      heroDeck.style.setProperty("--deck-far-x", `${horizontal * -14}px`);
      heroDeck.style.setProperty("--deck-far-y", `${vertical * -10}px`);
      heroDeck.style.setProperty("--deck-far-rotate", `${horizontal * -1.2}deg`);
    });

    heroDeck.addEventListener("pointerleave", () => {
      heroDeck.style.setProperty("--deck-front-x", "0px");
      heroDeck.style.setProperty("--deck-front-y", "0px");
      heroDeck.style.setProperty("--deck-back-x", "0px");
      heroDeck.style.setProperty("--deck-back-y", "0px");
      heroDeck.style.setProperty("--deck-back-rotate", "0deg");
      heroDeck.style.setProperty("--deck-far-x", "0px");
      heroDeck.style.setProperty("--deck-far-y", "0px");
      heroDeck.style.setProperty("--deck-far-rotate", "0deg");
    });

    publicationGrid.addEventListener("pointermove", (event) => {
      const card = event.target.closest(".publication-card");
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
    });
  }

  function enableFogwoodEnvironment() {
    if (!fogwoodSection || !fogwoodEnvironment) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let pointerFrame = 0;
    let scrollFrame = 0;
    let sporeIdleTimer = 0;

    function resetPointer() {
      fogwoodEnvironment.style.setProperty("--fog-x", "0px");
      fogwoodEnvironment.style.setProperty("--fog-y", "0px");
      fogwoodEnvironment.style.setProperty("--fog-x-reverse", "0px");
      fogwoodEnvironment.style.setProperty("--fog-y-reverse", "0px");
      fogwoodEnvironment.style.setProperty("--spore-energy", ".08");
    }

    function updateScroll() {
      if (reducedMotion.matches) {
        fogwoodEnvironment.style.setProperty("--fog-scroll", "0px");
        return;
      }
      const bounds = fogwoodSection.getBoundingClientRect();
      const progress = (innerHeight - bounds.top) / Math.max(1, innerHeight + bounds.height);
      fogwoodEnvironment.style.setProperty("--fog-scroll", `${(progress - .5) * 24}px`);
    }

    fogwoodSection.addEventListener("pointermove", (event) => {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        if (reducedMotion.matches) return;
        const bounds = fogwoodSection.getBoundingClientRect();
        const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
        const vertical = (event.clientY - bounds.top) / bounds.height - .5;
        const sporeX = Math.max(0, Math.min(bounds.width, event.clientX - bounds.left));
        const sporeY = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top));
        const energy = Math.min(1, Math.hypot(event.movementX, event.movementY) / 16);

        fogwoodEnvironment.style.setProperty("--fog-x", `${horizontal * 16}px`);
        fogwoodEnvironment.style.setProperty("--fog-y", `${vertical * 10}px`);
        fogwoodEnvironment.style.setProperty("--fog-x-reverse", `${horizontal * -11}px`);
        fogwoodEnvironment.style.setProperty("--fog-y-reverse", `${vertical * -7}px`);
        fogwoodEnvironment.style.setProperty("--spore-x", `${sporeX}px`);
        fogwoodEnvironment.style.setProperty("--spore-y", `${sporeY}px`);
        fogwoodEnvironment.style.setProperty("--spore-energy", String(Math.max(.2, energy)));

        clearTimeout(sporeIdleTimer);
        sporeIdleTimer = setTimeout(() => {
          fogwoodEnvironment.style.setProperty("--spore-energy", ".08");
        }, 180);
      });
    }, { passive: true });

    fogwoodSection.addEventListener("pointerleave", resetPointer);
    addEventListener("scroll", () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(updateScroll);
    }, { passive: true });
    reducedMotion.addEventListener("change", () => {
      resetPointer();
      updateScroll();
    });
    updateScroll();
  }

  function enableFogwoodReel() {
    if (!fogwoodReel) return;
    const slides = [...fogwoodReel.querySelectorAll("[data-fogwood-slide]")];
    const kicker = fogwoodReel.querySelector("#fogwood-reel-kicker");
    const label = fogwoodReel.querySelector("#fogwood-reel-label");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const cycleDuration = 9500;
    let active = 0;
    let cycleTimer = 0;
    let cycleStartedAt = null;
    let cycleRemaining = cycleDuration;
    let focusInside = false;

    function animateCaption(element) {
      if (!element || reducedMotion.matches) return;
      element.classList.remove("is-entering");
      void element.offsetWidth;
      element.classList.add("is-entering");
    }

    function showSlide(index) {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === active;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });
      kicker.textContent = slides[active].dataset.kicker;
      label.textContent = slides[active].dataset.label;
      animateCaption(kicker);
      animateCaption(label);
    }

    function clearCycleTimer() {
      clearTimeout(cycleTimer);
      cycleTimer = 0;
    }

    function pauseCycle() {
      clearCycleTimer();
      if (cycleStartedAt !== null) {
        cycleRemaining = Math.max(0, cycleRemaining - (performance.now() - cycleStartedAt));
        cycleStartedAt = null;
      }
      fogwoodReel.classList.add("is-paused");
    }

    function resumeCycle() {
      if (reducedMotion.matches || document.hidden || focusInside) {
        fogwoodReel.classList.add("is-paused");
        return;
      }
      fogwoodReel.classList.remove("is-paused");
      cycleStartedAt = performance.now();
      cycleTimer = setTimeout(() => {
        showSlide(active + 1);
        restartCycle();
      }, cycleRemaining);
    }

    function restartCycle() {
      clearCycleTimer();
      cycleStartedAt = null;
      cycleRemaining = cycleDuration;
      fogwoodReel.classList.remove("is-cycling");
      fogwoodReel.classList.remove("is-paused");
      if (reducedMotion.matches) return;
      void fogwoodReel.offsetWidth;
      fogwoodReel.classList.add("is-cycling");
      resumeCycle();
    }

    fogwoodReel.addEventListener("focusin", () => {
      focusInside = true;
      pauseCycle();
    });
    fogwoodReel.addEventListener("focusout", (event) => {
      if (fogwoodReel.contains(event.relatedTarget)) return;
      focusInside = false;
      resumeCycle();
    });
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) {
        pauseCycle();
        fogwoodReel.classList.remove("is-cycling");
        return;
      }
      restartCycle();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pauseCycle();
      else resumeCycle();
    });
    showSlide(0);
    restartCycle();
  }

  function enableExperiencePath() {
    if (!experiencePath) return;
    const lineLayer = experiencePath.querySelector(".experience-path-lines");
    const details = experiencePath.querySelector(".experience-more");
    let drawFrame = 0;

    function drawPath() {
      cancelAnimationFrame(drawFrame);
      drawFrame = requestAnimationFrame(() => {
        const bounds = experiencePath.getBoundingClientRect();
        const nodes = [...experiencePath.querySelectorAll(".record-index, .experience-summary-dot")]
          .filter((node) => details?.open || !node.closest(".background-grid-continuation"))
          .filter((node) => node.getClientRects().length)
          .map((node) => {
            const nodeBounds = node.getBoundingClientRect();
            return {
              x: nodeBounds.left - bounds.left + nodeBounds.width / 2,
              y: nodeBounds.top - bounds.top + nodeBounds.height / 2
            };
          });

        lineLayer.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
        lineLayer.replaceChildren(...nodes.slice(0, -1).map((start, index) => {
          const end = nodes[index + 1];
          const verticalControl = Math.max(20, (end.y - start.y) * .46);
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("class", "experience-path-line");
          path.setAttribute("d", `M ${start.x} ${start.y} C ${start.x} ${start.y + verticalControl}, ${end.x} ${end.y - verticalControl}, ${end.x} ${end.y}`);
          return path;
        }));
      });
    }

    details?.addEventListener("toggle", drawPath);
    addEventListener("resize", drawPath, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(drawPath).observe(experiencePath);
    document.fonts?.ready.then(drawPath);
    drawPath();
  }

  function enableHeroDeck() {
    if (!heroDeck) return;
    const cards = [...heroDeck.querySelectorAll("[data-deck-card]")];
    const status = document.querySelector("#hero-deck-status");
    const previous = document.querySelector("[data-deck-prev]");
    const next = document.querySelector("[data-deck-next]");
    const interactionRegion = heroDeck.closest(".hero-visual-stack");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0;
    let autoCycleTimer;
    let pointerInside = false;
    let focusInside = false;

    function showCard(index) {
      active = (index + cards.length) % cards.length;
      cards.forEach((card, cardIndex) => {
        const position = (cardIndex - active + cards.length) % cards.length;
        card.dataset.position = String(position);
        card.setAttribute("aria-hidden", String(position !== 0));
      });
      status.textContent = `${String(active + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    }

    function stopAutoCycle() {
      clearTimeout(autoCycleTimer);
    }

    function scheduleAutoCycle() {
      stopAutoCycle();
      if (reducedMotion.matches || document.hidden || pointerInside || focusInside) return;
      autoCycleTimer = setTimeout(() => {
        showCard(active + 1);
        scheduleAutoCycle();
      }, 10000);
    }

    function navigateBy(offset) {
      showCard(active + offset);
      scheduleAutoCycle();
    }

    previous.addEventListener("click", () => navigateBy(-1));
    next.addEventListener("click", () => navigateBy(1));
    interactionRegion.addEventListener("pointerenter", () => {
      pointerInside = true;
      stopAutoCycle();
    });
    interactionRegion.addEventListener("pointerleave", () => {
      pointerInside = false;
      scheduleAutoCycle();
    });
    interactionRegion.addEventListener("focusin", () => {
      focusInside = true;
      stopAutoCycle();
    });
    interactionRegion.addEventListener("focusout", (event) => {
      if (interactionRegion.contains(event.relatedTarget)) return;
      focusInside = false;
      scheduleAutoCycle();
    });
    reducedMotion.addEventListener("change", scheduleAutoCycle);
    document.addEventListener("visibilitychange", scheduleAutoCycle);
    showCard(0);
    scheduleAutoCycle();
  }

  function enableNewsArchiveLinks() {
    newsList.addEventListener("click", (event) => {
      const archiveLink = event.target.closest('a[href^="#publication-"]');
      if (archiveLink) setFilter("all");
    });
  }

  function enableActiveNavigation() {
    const navLinks = [...document.querySelectorAll(".topbar nav a")];
    const desktopNav = document.querySelector(".desktop-nav");
    const sections = [...new Set(navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean))];
    let navigationFrame = 0;

    function updateNavigation() {
      navigationFrame = 0;
      const readingLine = innerHeight * .4;
      const currentSection = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= readingLine);
      const currentHash = currentSection ? `#${currentSection.id}` : "";

      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === currentHash;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });

      if (!desktopNav) return;
      const activeLink = desktopNav.querySelector(".is-active");
      const linkBounds = activeLink?.getBoundingClientRect();
      if (!linkBounds?.width) {
        desktopNav.classList.remove("has-active-nav");
        return;
      }
      const navBounds = desktopNav.getBoundingClientRect();
      desktopNav.style.setProperty("--nav-pill-x", `${linkBounds.left - navBounds.left}px`);
      desktopNav.style.setProperty("--nav-pill-y", `${linkBounds.top - navBounds.top}px`);
      desktopNav.style.setProperty("--nav-pill-width", `${linkBounds.width}px`);
      desktopNav.style.setProperty("--nav-pill-height", `${linkBounds.height}px`);
      desktopNav.classList.add("has-active-nav");
      if (!desktopNav.classList.contains("is-nav-pill-ready")) {
        requestAnimationFrame(() => desktopNav.classList.add("is-nav-pill-ready"));
      }
    }

    function scheduleNavigation() {
      if (!navigationFrame) navigationFrame = requestAnimationFrame(updateNavigation);
    }

    const observer = new IntersectionObserver(scheduleNavigation, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
    addEventListener("scroll", scheduleNavigation, { passive: true });
    addEventListener("resize", scheduleNavigation, { passive: true });
    document.fonts?.ready.then(scheduleNavigation);
    updateNavigation();
  }

  function enablePublicationLanding() {
    const landingMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let pendingCard = null;
    let landingTimer = 0;
    let landingAnimation = null;

    function clearLanding() {
      clearTimeout(landingTimer);
      pendingCard = null;
      landingAnimation?.cancel();
      landingAnimation = null;
    }

    function finishLanding() {
      clearTimeout(landingTimer);
      const card = pendingCard;
      pendingCard = null;
      if (!card || card.hidden || landingMotion.matches || !card.animate) return;
      const settledShadow = getComputedStyle(card).boxShadow;
      landingAnimation = card.animate([
        { boxShadow: `0 0 0 3px color-mix(in srgb, var(--card-accent) 18%, transparent), ${settledShadow}` },
        { boxShadow: `0 0 0 0px color-mix(in srgb, var(--card-accent) 0%, transparent), ${settledShadow}` }
      ], { duration: 1000, easing: "cubic-bezier(.2,.7,.2,1)" });
      landingAnimation.onfinish = () => { landingAnimation = null; };
    }

    function queueLanding(card) {
      clearLanding();
      if (landingMotion.matches) return;
      pendingCard = card;
      landingTimer = setTimeout(finishLanding, 120);
    }

    function publicationForHash(hash) {
      if (!hash.startsWith("#publication-")) return null;
      const card = document.getElementById(hash.slice(1));
      return card?.classList.contains("publication-card") ? card : null;
    }

    function landOnCurrentHash(initial = false) {
      const card = publicationForHash(location.hash);
      if (!card) {
        clearLanding();
        return;
      }
      const wasHidden = card.hidden;
      if (wasHidden) setFilter("all", { animate: false });
      if (initial || wasHidden) {
        card.scrollIntoView({ behavior: initial || landingMotion.matches ? "instant" : "smooth", block: "start" });
      }
      queueLanding(card);
    }

    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const destination = new URL(link.href, location.href);
      if (destination.origin !== location.origin || destination.pathname !== location.pathname || destination.search !== location.search) return;
      const card = publicationForHash(destination.hash);
      if (!card) return;
      if (card.hidden) setFilter("all", { animate: false });
      // Repeated clicks on the same hash do not emit hashchange.
      requestAnimationFrame(() => queueLanding(card));
    });
    addEventListener("hashchange", () => landOnCurrentHash());
    addEventListener("scroll", () => {
      if (!pendingCard) return;
      clearTimeout(landingTimer);
      landingTimer = setTimeout(finishLanding, 120);
    }, { passive: true });
    addEventListener("scrollend", finishLanding);
    landingMotion.addEventListener("change", clearLanding);
    if (location.hash) requestAnimationFrame(() => landOnCurrentHash(true));
  }

  function enableMobileNavigation() {
    if (!mobileNavToggle || !mobileNavPanel) return;

    function setOpen(open) {
      mobileNavPanel.hidden = !open;
      mobileNavToggle.setAttribute("aria-expanded", String(open));
      mobileNavToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    }

    mobileNavToggle.addEventListener("click", () => {
      setOpen(mobileNavToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileNavPanel.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (
        mobileNavToggle.getAttribute("aria-expanded") === "true"
        && !event.target.closest(".topbar")
      ) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNavToggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        mobileNavToggle.focus();
      }
    });

    addEventListener("resize", () => {
      if (innerWidth > 720) setOpen(false);
    }, { passive: true });
  }

  function enableResponsiveBiography() {
    const about = document.querySelector(".hero-about");
    if (!about) return;
    const heading = about.querySelector(".hero-about-title");
    const toggle = about.querySelector(".hero-about-toggle");
    const body = about.querySelector(".hero-about-content");
    const indicator = about.querySelector(".hero-about-indicator");
    const wideLayout = matchMedia("(min-width: 1100px)");
    let narrowOpen = false;

    function update() {
      const wide = wideLayout.matches;
      const open = wide || narrowOpen;
      const focusWouldBeHidden = !open && body.contains(document.activeElement);
      const toggleWasFocused = document.activeElement === toggle;
      about.dataset.collapsible = String(!wide);
      heading.hidden = !wide;
      toggle.hidden = wide;
      toggle.setAttribute("aria-expanded", String(open));
      indicator.textContent = open ? "−" : "+";
      body.hidden = !open;
      if (focusWouldBeHidden) toggle.focus();
      if (wide && toggleWasFocused) {
        heading.tabIndex = -1;
        heading.focus();
      }
    }

    toggle.addEventListener("click", () => {
      narrowOpen = !narrowOpen;
      update();
    });
    wideLayout.addEventListener("change", update);
    update();
  }

  function enableHeroTypographyMotion() {
    const hero = document.querySelector(".hero-open-layout");
    const title = hero?.querySelector("h1");
    if (!title || !("IntersectionObserver" in window)) return;

    const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let heroInView = false;
    let titleInView = false;
    let nameStarted = false;
    let nameTimer;
    let characters = [];

    function finishName() {
      clearTimeout(nameTimer);
      title.classList.remove("is-typing");
      characters.forEach((character) => character.classList.remove("is-cursor"));
    }

    function prepareName() {
      const name = title.textContent.trim();
      const fragment = document.createDocumentFragment();
      // Whole words retain their final width while individual letters appear.
      // The heading's accessible name stays complete throughout the entrance.
      title.setAttribute("aria-label", name);
      name.split(/(\s+)/).forEach((part) => {
        if (/^\s+$/.test(part)) {
          fragment.append(document.createTextNode(part));
          return;
        }
        const word = document.createElement("span");
        word.className = "hero-type-word";
        word.setAttribute("aria-hidden", "true");
        Array.from(part).forEach((letter) => {
          const character = document.createElement("span");
          character.className = "hero-type-char";
          character.textContent = letter;
          characters.push(character);
          word.append(character);
        });
        fragment.append(word);
      });
      title.replaceChildren(fragment);
    }

    function typeName() {
      nameStarted = true;
      prepareName();
      title.classList.add("is-typing");
      let index = 0;
      function revealNext() {
        characters[index - 1]?.classList.remove("is-cursor");
        const character = characters[index++];
        character.classList.add("is-revealed", "is-cursor");
        nameTimer = setTimeout(index < characters.length ? revealNext : finishName,
          index < characters.length ? 72 : 240);
      }
      revealNext();
    }

    let centers;
    let pointerFrame;

    function releaseLetters() {
      cancelAnimationFrame(pointerFrame);
      if (!centers) return;
      centers = null;
      characters.forEach((letter) => {
        letter.style.left = "";
        letter.style.top = "";
      });
    }

    function attractLetters({ clientX, clientY, pointerType, buttons }) {
      if (pointerType === "touch" || buttons || !finePointer.matches || motionPreference.matches ||
        document.hidden || !titleInView || title.classList.contains("is-typing")) return;
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        // A visitor who initially preferred reduced motion skipped the typing pass.
        if (!characters.length) prepareName();
        if (!centers) {
          // Measure once per visit, accounting for an unfinished return to rest.
          centers = characters.map((letter) => {
            const rect = letter.getBoundingClientRect();
            const style = getComputedStyle(letter);
            return {
              x: rect.left + rect.width / 2 - parseFloat(style.left),
              y: rect.top + rect.height / 2 - parseFloat(style.top)
            };
          });
          window.addEventListener("scroll", releaseLetters, { passive: true, once: true });
        }
        characters.forEach((letter, index) => {
          const dx = clientX - centers[index].x;
          const dy = clientY - centers[index].y;
          // Peak pull is 2px at 40px, gentler horizontally to preserve tight spacing.
          const pull = .1125 * Math.max(0, 1 - Math.hypot(dx, dy) / 120) ** 2;
          letter.style.left = pull ? `${dx * pull * .6}px` : "";
          letter.style.top = pull ? `${dy * pull}px` : "";
        });
      });
    }

    function updateMotion() {
      const canMove = !motionPreference.matches && !document.hidden;
      if (motionPreference.matches) nameStarted = true;
      hero.classList.toggle("hero-motion-enabled", !motionPreference.matches);
      hero.classList.toggle("is-hero-motion-running", canMove && heroInView);
      if (!canMove || !titleInView) {
        finishName();
        releaseLetters();
      }
      if (canMove && titleInView && !nameStarted) typeName();
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === title) titleInView = entry.isIntersecting && entry.intersectionRatio >= .6;
        else heroInView = entry.isIntersecting;
      });
      updateMotion();
    }, { threshold: [0, .6] });
    observer.observe(hero.querySelector(".hero-intro"));
    observer.observe(title);
    title.addEventListener("pointermove", attractLetters, { passive: true });
    title.addEventListener("pointerleave", releaseLetters);
    title.addEventListener("pointercancel", releaseLetters);
    title.addEventListener("pointerdown", releaseLetters);
    window.addEventListener("blur", releaseLetters);
    window.addEventListener("resize", releaseLetters);
    finePointer.addEventListener("change", releaseLetters);
    document.addEventListener("visibilitychange", updateMotion);
    motionPreference.addEventListener("change", updateMotion);
    updateMotion();
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    themeToggle.querySelector(".theme-text").textContent = isDark ? "Light" : "Dark";
    document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#181917" : "#e8dfce");
  }

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
    applyTheme(nextTheme);
  });

  enableResponsiveBiography();
  renderNews();
  renderLifecycle();
  renderPublications();
  renderFilters();
  enableLifecycleInteractions();
  enableResearchPanels();
  enablePublicationInteractions();
  enableOrnithopterFlights();
  enableHeroDeck();
  enableFogwoodEnvironment();
  enableFogwoodReel();
  enableExperiencePath();
  enableNewsArchiveLinks();
  enableMotion();
  enableActiveNavigation();
  enableMobileNavigation();
  enablePublicationLanding();
  setFilter("all");
  applyTheme(document.documentElement.dataset.theme || "dark");
  enableHeroTypographyMotion();
})();

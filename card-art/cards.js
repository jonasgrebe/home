(// Matching cards use the public research documents for their artwork.
function mountSharedArtwork(projects, mountDepth, gemSource, animateGem) {
  const root = document.documentElement;
  if (!window.IntersectionObserver) {
    root.classList.remove("expects-shared-art");
    return;
  }

  const origin = "https://jonasgrebe.github.io";
  const figureSource = document.currentScript.dataset.figures;
  let loading, requested;
  async function explore(event, id, art, slug) {
    event.stopPropagation();
    const button = event.currentTarget;
    requested = button;
    button.setAttribute("aria-busy", "true");
    try {
      // One local, lazy bundle also supports direct file previews.
      loading ??= new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = figureSource;
        script.onload = () => resolve(window.openProjectFigure);
        script.onerror = reject;
        document.head.append(script);
      });
      const open = await loading;
      if (requested === button && button.getClientRects().length && !button.closest(".is-flipped")) {
        const record = window.SITE_CONTENT.publications.find(item => item.id === id);
        open(record, art, slug, mountDepth?.scene);
      }
    } catch (error) {
      loading = null;
      console.warn("Interactive figure unavailable", error);
      if (requested === button) art.closest(".publication-front").querySelector(".publication-flip-toggle").click();
    } finally {
      button.removeAttribute("aria-busy");
    }
  }
  const cards = new Map();
  const localMotion = new IntersectionObserver((changes) => {
    for (const { target, isIntersecting } of changes) {
      if (isIntersecting) target.unpauseAnimations();
      else target.pauseAnimations();
    }
  });
  const observer = new IntersectionObserver((changes) => {
    for (const { target, isIntersecting } of changes) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      load(cards.get(target.dataset.sharedSlug));
    }
  }, { rootMargin: "800px 0px" });

  // CSS paints the original SVG until its individual layers are available.
  // Touch devices use these layers for the scroll response too.
  async function mountBundled({ art, slug, localPath }) {
    let source = gemSource;
    if (localPath) {
      if (location.protocol === "file:") return;
      try {
        const response = await fetch(localPath, { mode: "same-origin" });
        if (!response.ok || !response.headers.get("content-type")?.includes("image/svg+xml")) return;
        source = await response.text();
      } catch {
        return;
      }
    }
    const svg = new DOMParser().parseFromString(source, "image/svg+xml").documentElement;
    if (svg.localName !== "svg") return;
    const host = document.createElement("span");
    host.className = "overview-live";
    host.setAttribute("aria-hidden", "true");
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = "<style>svg { display:block; width:100%; height:100%; }</style>";
    shadow.append(svg);
    art.append(host);
    art.classList.add("has-live-inset");
    if (slug === "gem") animateGem(art, shadow);
    else localMotion.observe(svg);
    mountDepth(art, svg, slug);
  }

  function useFallback(entry) {
    observer.unobserve(entry.art);
    clearTimeout(entry.timeout);
    entry.iframe?.remove();
    entry.iframe = null;
    if (entry.art.classList.contains("use-local-art")) return;
    entry.art.classList.remove("has-shared-art");
    entry.art.classList.add("use-local-art");
    // Keep the remaining shared fallbacks as self-contained SVG documents.
    // Their CSS custom properties need a document-level registration.
    if (entry.localPath || entry.slug === "gem") mountBundled(entry);
  }

  function load(entry) {
    if (entry.iframe || entry.art.classList.contains("use-local-art")) return;
    if (entry.localPath || !root.classList.contains("expects-shared-art") || !navigator.onLine) return useFallback(entry);
    const iframe = document.createElement("iframe");
    iframe.className = "shared-overview-frame";
    iframe.title = "Project illustration";
    iframe.setAttribute("aria-hidden", "true");
    iframe.tabIndex = -1;
    iframe.inert = true;
    iframe.src = `${origin}/research/card-art/${entry.slug}/`;
    iframe.addEventListener("error", () => {
      if (entry.iframe === iframe) useFallback(entry);
    });
    entry.iframe = iframe;
    // A 404 can emit load. Only a message from the artwork reveals the frame.
    entry.timeout = setTimeout(() => useFallback(entry), 6000);
    entry.art.append(iframe);
  }

  window.addEventListener("message", (event) => {
    if (event.origin !== origin || event.data?.type !== "research-card-art-ready") return;
    const entry = cards.get(event.data.slug);
    if (!entry?.iframe || event.source !== entry.iframe.contentWindow || entry.art.classList.contains("has-shared-art")) return;
    clearTimeout(entry.timeout);
    entry.art.classList.add("has-shared-art");
    mountDepth(entry.art, entry.iframe.contentDocument?.querySelector("svg.ax-art"), entry.slug);
  });

  for (const [id, slug, localPath] of projects) {
    const art = document.querySelector(`#publication-${id} .publication-art`);
    if (!art) continue;
    art.dataset.sharedSlug = slug;
    art.querySelector(".figure-trigger")?.addEventListener("click", event => explore(event, id, art, slug));
    cards.set(slug, { art, slug, localPath, iframe: null, timeout: null });
    observer.observe(art);
  }
  window.addEventListener("offline", () => {
    for (const entry of cards.values()) {
      if (!entry.art.classList.contains("has-shared-art")) useFallback(entry);
    }
  });
})([["ongoing-project","iris"],["stealth-safety","veto"],["stealth-multimodal","fighting-fire-with-fire"],["poisoned-conversation","plw"],["obliviate","obliviate"],["geometric-erasure","gem"],["token-by-token","token-by-token"],["erased-not-forgotten","erased-but-not-forgotten"],["open-set-backdoor","open-set-backdoor","assets/overview/open-set-backdoor.svg?v=5d4adfc6"],["idiff-face","idiff-face","assets/overview/idiff-face.svg?v=7ae82aed"],["masked-face-recognition","masked-face","assets/overview/masked-face.svg?v=96c2a7e2"]], (// The camera only acts on the artwork. All distances are in the artwork's
// 600 x 330 coordinate system, independent of the width of the card.
function createArtworkDepth(createArtworkLighting) {
  if (!window.IntersectionObserver) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const hover = matchMedia("(any-hover: hover) and (any-pointer: fine)");

  // Depth in the drawing's original paint order. Keep connected
  // objects on the same plane unless their paths can follow both endpoints.
  const layouts = {
    gem: [".gd-rings-art", [-65, 65]],
    veto: [".ax-veto-art", [-35, 29, 0, -35, -35, -35, -35, 68]],
    "token-by-token": [".ax-tobac-art", [0, 0, -38, 40, 67]],
    iris: [".ax-iris-art", [34, -26, 22]],
    plw: [".ax-plw-art", [-68, 13, 69]],
    "fighting-fire-with-fire": [".ax-fire-art", [-43, 48]],
    obliviate: [".ax-obliviate-art", [-42, 0, 37]],
    "erased-but-not-forgotten": [".eeb-underprint", [-45, 37, 37, 37]],
    "idiff-face": [null, [-22, 6, 40]],
    "open-set-backdoor": [null, [27, 27, 27]],
    "masked-face": [null, [4, -47, -13, 42]]
  };

  function scene(svg, slug) {
    const [selector, depths] = layouts[slug];
    const root = selector ? svg.querySelector(selector) : svg;
    const groups = root?.querySelectorAll(":scope > g");
    // Updated diagrams may have a different composition. Leave those alone.
    if (groups?.length !== depths.length) return;
    const light = createArtworkLighting(svg, slug, root, groups);
    const planes = [];
    function layer(node, z) {
      if (node && z) planes.push({ node, z });
    }
    groups.forEach((g, index) => layer(g, depths[index]));

    // Retain every original transform and animation. Translate the control
    // points along with their endpoints, including the moving light traces.
    const paths = [];
    function connect(nodes, from, to) {
      for (const node of nodes) {
        const d = node.getAttribute("d");
        const points = d?.match(/-?\d+(?:\.\d+)?/g)?.map(Number);
        if (/^M[\d., -]+C[\d., -]+$/.test(d) && points?.length === 8) {
          paths.push({ node, d, points, from, to });
        }
      }
    }

    if (slug === "veto") {
      const [source, result] = root.querySelectorAll("mask[id$='-threads'] > rect[transform]");
      layer(source, depths[1]);
      layer(result, depths[0]);
      groups[2].querySelectorAll("circle").forEach(dot => layer(dot, depths[1]));
      connect(groups[2].querySelectorAll("path"), depths[1], depths[0]);
      // The sun recedes behind the skyline in the edited print.
      layer(groups[0].querySelector("g[clip-path] > circle"), -30);
    }
    if (slug === "token-by-token") {
      connect(groups[0].querySelectorAll("path"), depths[3], depths[2]);
      connect(groups[1].querySelectorAll("path"), depths[2], depths[4]);
      const phone = groups[2].querySelector(".ax-tobac-brand")?.parentElement;
      layer(phone, 26);
    }
    if (slug === "obliviate") {
      const routes = groups[1].querySelectorAll("path");
      connect([...routes].slice(0, 2), depths[0], 0);
      connect([...routes].slice(2), 0, depths[2]);
    }
    if (slug === "iris") {
      layer(root.querySelector(".ax-iris-film"), 18);
      // Add the viewer's angle to the rotating field's own uninterrupted clock.
      for (const arrow of root.querySelectorAll(".iris-index-vector")) {
        arrow.style.setProperty("--cos-yaw", "cos(var(--iris-field-yaw) + var(--view-yaw, 0deg))");
        arrow.style.setProperty("--sin-yaw", "sin(var(--iris-field-yaw) + var(--view-yaw, 0deg))");
      }
    }
    if (slug === "open-set-backdoor") layer(root.querySelector("use[href='#feature-globe']"), -53);
    if (slug === "masked-face") connect(root.querySelectorAll(":scope > path"), depths[3], depths[0]);

    // Orthographic yaw and pitch. Keeping the projection in vector space
    // avoids blurring the fine lettering when the camera moves.
    return (x, y, lift, travel, enabled = true) => {
      // Keep scroll legible under a stationary cursor. At the edges leave
      // room for the foreground and background to slide past each other.
      const active = lift || travel;
      const weight = 1 - .7 * Math.abs(travel);
      const yaw = -x * .215 * weight - travel * .14;
      const pitch = y * .14 * weight + travel * .30;
      const dx = Math.tan(yaw), dy = -Math.tan(pitch) / Math.cos(yaw) - .055 * lift;
      const zoom = 1 + .016 * lift - .055 * Math.abs(travel);
      root.style.transformOrigin = active ? "50% 50%" : "";
      root.style.transform = active
        ? `scale(${zoom}) matrix(${Math.cos(yaw)}, ${Math.sin(pitch)*Math.sin(yaw)}, 0, ${Math.cos(pitch)}, 0, 0)`
        : "";
      if (slug === "iris") root.style.setProperty("--view-yaw", active ? `${yaw * 1.6}rad` : "");
      light(x, y, lift, enabled);
      for (const { node, z } of planes) {
        node.style.translate = active ? `${dx * z}px ${dy * z}px` : "";
      }
      for (const { node, d, points, from, to } of paths) {
        const [ax, ay, bx, by, cx, cy, ex, ey] = points;
        const x1 = dx * from, y1 = dy * from, x2 = dx * to, y2 = dy * to;
        node.setAttribute("d", active
          ? `M${ax+x1} ${ay+y1} C${bx+x1} ${by+y1} ${cx+x2} ${cy+y2} ${ex+x2} ${ey+y2}`
          : d);
      }
    };
  }

  // Read only the visible frames, once per scroll frame. The middle of the
  // viewport is a quiet band where the diagram returns to its original pose.
  const views = new Map();
  const visible = new Set();
  let pending = 0;
  function measure() {
    pending = 0;
    if (motion.matches || document.hidden) return;
    for (const art of visible) {
      const { top, height } = art.getBoundingClientRect();
      // Reach full separation while the entire illustration is still visible.
      const distance = (2 * top + height - innerHeight) / Math.max(height, innerHeight - height);
      const t = Math.min(1, Math.max(0, (Math.abs(distance) - .09) / .91));
      views.get(art).scrollTo(Math.sign(distance) * t * (1.5 - .5 * t * t));
    }
  }
  function schedule() {
    if (!pending && visible.size && !motion.matches && !document.hidden) {
      pending = requestAnimationFrame(measure);
    }
  }
  const viewport = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else {
        visible.delete(target);
        views.get(target).reset();
      }
    }
    schedule();
  }, { rootMargin: "90px 0px" });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  function refresh() {
    for (const art of visible) views.get(art).reset();
    schedule();
  }
  document.addEventListener("visibilitychange", refresh);
  motion.addEventListener("change", refresh);
  hover.addEventListener("change", refresh);

  function mountDepth(art, svg, slug) {
    if (!svg || !layouts[slug]) return;
    let paint, awake = false;
    let x = 0, y = 0, lift = 0;
    let goalX = 0, goalY = 0, goalLift = 0;
    let request = 0, last = 0;
    let travel = 0, goalTravel = 0;

    function tick(now) {
      const t = 1 - Math.exp(-Math.min(now - last, 50) / (goalLift ? 72 : 105));
      last = now;
      x += (goalX - x) * t;
      y += (goalY - y) * t;
      lift += (goalLift - lift) * t;
      travel += (goalTravel - travel) * t;
      if (Math.max(Math.abs(x - goalX), Math.abs(y - goalY),
                   Math.abs(lift - goalLift), Math.abs(travel - goalTravel)) < .002) {
        x = goalX;
        y = goalY;
        lift = goalLift;
        travel = goalTravel;
        request = 0;
      } else {
        request = requestAnimationFrame(tick);
      }
      paint(x, y, lift, travel);
    }
    function aim(tx, ty, amount, scroll = goalTravel) {
      if (awake && goalX === tx && goalY === ty && goalLift === amount && goalTravel === scroll) return;
      paint ??= scene(svg, slug);
      if (!paint) return;
      awake = true;
      goalX = tx;
      goalY = ty;
      goalLift = amount;
      goalTravel = scroll;
      if (request) return;
      last = performance.now();
      request = requestAnimationFrame(tick);
    }
    function follow(event) {
      if (motion.matches || !hover.matches || event.pointerType === "touch") return;
      const bounds = art.getBoundingClientRect();
      aim((event.clientX - bounds.left) * 2 / bounds.width - 1,
          (event.clientY - bounds.top) * 2 / bounds.height - 1, 1);
    }
    function scrollTo(progress) {
      aim(goalX, goalY, goalLift, progress);
    }
    function leave() {
      if (awake) aim(0, 0, 0);
    }
    function reset() {
      if (!awake) return;
      awake = false;
      cancelAnimationFrame(request);
      request = x = y = lift = goalX = goalY = goalLift = 0;
      travel = goalTravel = 0;
      paint(0, 0, 0, 0, false);
    }

    views.set(art, { scrollTo, reset });
    viewport.observe(art);
    art.addEventListener("pointermove", follow);
    art.addEventListener("pointerleave", leave);
    art.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
  }
  // The dialog drives its own camera without registering another scroll view.
  mountDepth.scene = scene;
  return mountDepth;
})(// Reflections run on the illustration's clock. Pointer motion can tilt the
// artwork and shift its shadow, but cannot steer or restart a passing glint.
function createArtworkLighting(svg, slug, root, groups) {
  function element(tag, attributes = {}) {
    const node = svg.ownerDocument.createElementNS(svg.namespaceURI, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  }

  const toggles = [];
  const responses = [];
  function animate(node, animation, clock) {
    toggles.push(enabled => {
      if (!enabled) return animation.remove();
      // On re-entry the local SVG clock may have paused while CSS kept going.
      // Rejoin the illustration's current cycle without restarting it.
      if (clock) {
        const driver = svg.getAnimations?.({ subtree: true }).find(a => a.animationName === clock);
        if (driver?.currentTime != null) {
          animation.setAttribute("begin", (svg.getCurrentTime() - driver.currentTime / 1000) + "s");
        }
      }
      node.append(animation);
    });
  }

  // One pass, then rest beyond the edge. The return happens out of sight.
  function sweep(node, period, start, end, from, to, clock) {
    if (!node) return;
    const attr = node.localName === "linearGradient" ? "gradientTransform" : "transform";
    if (node.hasAttribute(attr)) return;
    animate(node, element("animateTransform", {
      attributeName: attr, type: "translate", dur: period + "s",
      values: [from, from, to, to].map(x => x + " 0").join(";"),
      keyTimes: [0, start, end, 1].join(";"), repeatCount: "indefinite",
      calcMode: "spline", keySplines: "0 0 1 1;.32 .08 .55 .96;0 0 1 1"
    }), clock);
  }

  function duringMotion(node, attribute, value) {
    const original = node.getAttribute(attribute);
    toggles.push(enabled => {
      if (!enabled && original == null) node.removeAttribute(attribute);
      else node.setAttribute(attribute, enabled ? value : original);
    });
  }

  // These prints have their own timed glint. Clear the competing corner
  // streaks and keep the bright edge aligned with the film's diagonal.
  function nativeGlint(stripe, glint, ink, x, width, run, height, top = 0) {
    const corner = root.querySelector(stripe);
    const flash = root.querySelector(glint);
    const gradient = root.querySelector(ink);
    if (!flash || !gradient) return;
    if (corner) duringMotion(corner, "opacity", 0);
    const skew = run / (width + run);
    duringMotion(flash, "d", `M${x} ${top}h${width}l-${run} ${height}h-${width}Z`);
    duringMotion(gradient, "gradientTransform", `matrix(${1-skew} 0 ${-skew} 1 ${skew} 0)`);
  }

  if (slug === "veto") {
    nativeGlint(".ax-veto-film g[clip-path] > path[fill='#e3f7cd']",
      ".ax-veto-glint", "linearGradient[id$='-glint']", -30, 60, 196, 212, -4);
  } else if (slug === "open-set-backdoor") {
    nativeGlint("#print-glass > path[fill='#eef5f9']",
      "#print-sheen", "#os-sheen", -54, 60, 103, 214);
  } else if (slug === "masked-face") {
    nativeGlint("#surface > path[fill='#f7e5e4']",
      ".print-sheen path", "#shine", -23, 39, 93, 200);
  } else if (slug === "fighting-fire-with-fire") {
    // The coral band is part of the film itself. Match the two ends of
    // the gradient so its loop resets invisibly before the answer scan.
    const film = root.querySelector("linearGradient[id$='-film']");
    if (film?.firstElementChild && film.lastElementChild) {
      for (const attr of ["stop-color", "stop-opacity"]) {
        const color = film.firstElementChild.getAttribute(attr);
        if (color) duringMotion(film.lastElementChild, attr, color);
      }
      sweep(film, 7.5, .04, .32, -.8, 1.2, "ax-fire-register");
    }
  } else if (slug === "token-by-token") {
    // Move the glass's existing warm highlight after the phone resolves.
    sweep(root.querySelector("linearGradient[id$='-glass']"),
      10, .54, .82, -1.9, .85, "ax-tobac-brand");
  } else if (slug === "obliviate") {
    const stripe = groups[2].querySelector("path[fill='#ffddb0']");
    const print = groups[2].querySelector(".ax-obliviate-live-print");
    if (stripe && print) {
      // The glass covers the entire print, including the foreground.
      const clip = element("clipPath", { id: "view-print" });
      clip.append(element("rect", { width: 160, height: 160 }));
      svg.append(clip);
      const glass = element("g", { "clip-path": "url(#view-print)" });
      print.after(glass);
      const floor = stripe.nextElementSibling;
      toggles.push(enabled => enabled ? glass.append(stripe) : floor.before(stripe));
      duringMotion(stripe, "d", "M0 0h35l-95 160h-35Z");
      duringMotion(stripe, "fill-opacity", ".13");
      sweep(stripe, 10, .48, .79, -40, 260, "ax-obliviate-guidance");
    }
  }

  // A single tapered highlight for the prints without a native glint.
  function gloss(surface, color, slope, period, start, end, clock) {
    if (!surface) return;
    const gradient = element("linearGradient", {
      id: "view-gloss", x1: 0, x2: 1, y1: (1 - slope) / 2, y2: (1 + slope) / 2
    });
    for (const [offset, opacity] of [[.33, 0], [.48, .075], [.52, .19], [.55, 0]]) {
      gradient.append(element("stop", { offset, "stop-color": color, "stop-opacity": opacity }));
    }
    const defs = element("defs");
    defs.append(gradient);
    svg.append(defs);
    const glint = surface.cloneNode(false);
    glint.removeAttribute("id");
    glint.setAttribute("fill", "url(#view-gloss)");
    glint.setAttribute("stroke", "none");
    glint.setAttribute("opacity", "0");
    if (slug === "plw") surface.parentNode.append(glint);
    else surface.after(glint);
    sweep(gradient, period, start, end, -1, 1.15, clock);
    toggles.push(enabled => glint.setAttribute("opacity", enabled ? 1 : 0));
  }

  if (slug === "gem") {
    const outline = groups[1].querySelector("rect[fill$='-rim)']");
    if (outline) {
      gloss(groups[1].querySelector("rect[fill$='-tooth)']"), "#e1ecff", .72, 7, .07, .45);
      const filter = element("filter", { id: "view-penumbra" });
      filter.append(element("feGaussianBlur", { stdDeviation: 6 }));
      svg.append(filter);
      const shadow = outline.cloneNode(false);
      shadow.setAttribute("fill", "#0c142a");
      shadow.setAttribute("stroke", "none");
      shadow.setAttribute("opacity", "0");
      shadow.setAttribute("filter", "url(#view-penumbra)");
      outline.parentNode.prepend(shadow);
      responses.push((x, y, lift) => {
        shadow.setAttribute("transform", `translate(${-8 - 7*x} ${8 - 5*y})`);
        shadow.setAttribute("opacity", .33 * lift);
      });
    }
  } else if (slug === "erased-but-not-forgotten") {
    gloss(groups[0].querySelector("rect[fill$='-tooth)']"), "#f3d9ff", .68, 11, .13, .37, "eeb-print-solid");
  } else if (slug === "plw") {
    // Finish before the reader starts at 45% of the cycle.
    gloss(groups[1].querySelector("rect[fill$='-emboss)']"), "#deffff", .68, 10, .17, .44, "ax-plw-scan");
  }

  const sphere = {
    iris: ".iris-index-field radialGradient[id$='-glass']",
    "idiff-face": "#id-surface",
    "open-set-backdoor": "#os-sphere"
  }[slug];
  const light = sphere && root.querySelector(sphere);
  if (light && !light.hasAttribute("fx") && !light.hasAttribute("fy")) {
    const cx = light.cx.baseVal.value, cy = light.cy.baseVal.value;
    const peak = light.querySelector("stop");
    const tint = !peak?.style.stopColor && peak?.getAttribute("stop-color");
    responses.push((x, y, lift) => {
      if (lift) {
        light.setAttribute("fx", cx + .09 * lift + .17 * x);
        light.setAttribute("fy", cy + .06 * lift + .12 * y);
      } else {
        light.removeAttribute("fx");
        light.removeAttribute("fy");
      }
      if (tint) peak.style.stopColor = lift ? `color-mix(in srgb, ${tint}, white ${24 * lift}%)` : "";
    });
  }

  let running = false;
  return (x, y, lift, enabled) => {
    if (enabled !== running) {
      running = enabled;
      for (const toggle of toggles) toggle(enabled);
    }
    for (const update of responses) update(x, y, lift);
  };
}), "<svg class=\"ax-art ax-art-gem\" viewBox=\"0 0 600 330\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" color=\"#a7c9ff\">\n  <style><![CDATA[\ntext{fill:currentColor;font:14px \"Helvetica Neue\",Arial,sans-serif}.gd-weight-inset .gd-atlas-fixed-weight{fill:#fff0e2;paint-order:stroke;stroke:#34445e;stroke-width:2.1px;stroke-opacity:.78;font:italic 18px Georgia,\"Times New Roman\",serif}\n\n  ]]></style>\n  <g class=\"gd-rings-art\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n    <title>The student's distances to the anchor and target match the repulsion weight on the zero-loss boundary.</title>\n    <defs>\n      <radialGradient id=\"gd-dr-_R_2aplflb_-aura\">\n        <stop stop-color=\"#8d92be\" stop-opacity=\".20\" />\n        <stop offset=\"1\" stop-color=\"#718bb7\" stop-opacity=\"0\" />\n      </radialGradient>\n      <linearGradient id=\"gd-dr-_R_2aplflb_-paper\" x2=\".94\" y2=\"1\">\n        <stop stop-color=\"#496d9b\" />\n        <stop offset=\".42\" stop-color=\"#334f85\" />\n        <stop offset=\"1\" stop-color=\"#1d3763\" />\n      </linearGradient>\n      <linearGradient id=\"gd-dr-_R_2aplflb_-rim\" x1=\".15\" y1=\"0\" x2=\".85\" y2=\"1\">\n        <stop stop-color=\"#d1e0ef\" />\n        <stop offset=\".31\" stop-color=\"#a1b8d3\" />\n        <stop offset=\"1\" stop-color=\"#6a86aa\" />\n      </linearGradient>\n      <linearGradient id=\"gd-dr-_R_2aplflb_-coral-ink\" x1=\"0\" y1=\".1\" x2=\".9\" y2=\".85\">\n        <stop stop-color=\"#d77571\" />\n        <stop offset=\".4\" stop-color=\"#ffbba5\" />\n        <stop offset=\"1\" stop-color=\"#e6817d\" />\n      </linearGradient>\n      <linearGradient id=\"gd-dr-_R_2aplflb_-azure-ink\" x1=\".1\" y1=\"1\" x2=\".85\" y2=\".1\">\n        <stop stop-color=\"#609fe7\" />\n        <stop offset=\".55\" stop-color=\"#b4e7ff\" />\n        <stop offset=\"1\" stop-color=\"#86bdf8\" />\n      </linearGradient>\n      <pattern id=\"gd-dr-_R_2aplflb_-tooth\" width=\"5.5\" height=\"6.5\" patternUnits=\"userSpaceOnUse\">\n        <circle cx=\"2\" cy=\"2\" r=\".65\" fill=\"#dee5f5\" opacity=\".38\" />\n      </pattern>\n      <clipPath id=\"gd-dr-_R_2aplflb_-trim\">\n        <rect width=\"218\" height=\"218\" rx=\"1\" />\n      </clipPath>\n      <marker id=\"gd-dr-_R_2aplflb_-tip-b\" viewBox=\"0 0 13 12\" refX=\"12\" refY=\"6\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" orient=\"auto\">\n        <path d=\"M0 .5 12.5 6 0 11.5 2.5 6Z\" fill=\"#92d5ff\" />\n      </marker>\n      <marker id=\"gd-dr-_R_2aplflb_-tip-r\" viewBox=\"0 0 13 12\" refX=\"12\" refY=\"6\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" orient=\"auto\">\n        <path d=\"M0 .5 12.5 6 0 11.5 2.5 6Z\" fill=\"#ffad96\" />\n      </marker>\n    </defs>\n    <ellipse cx=\"300\" cy=\"161\" rx=\"220\" ry=\"129\" fill=\"url(#gd-dr-_R_2aplflb_-aura)\" />\n    <g transform=\"translate(88 93) rotate(-12) scale(1.27)\">\n      <g class=\"gd-weight-inset\">\n        <defs>\n          <clipPath id=\"gd-weight-inset-_R_16aplflb_-window\">\n            <rect width=\"144\" height=\"144\" />\n          </clipPath>\n          <linearGradient id=\"gd-weight-inset-_R_16aplflb_-blue\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"144\" x2=\"144\" y2=\"0\">\n            <stop stop-color=\"#284977\" />\n            <stop offset=\".48\" stop-color=\"#3a6bb1\" />\n            <stop offset=\"1\" stop-color=\"#638bc8\" />\n          </linearGradient>\n          <linearGradient id=\"gd-weight-inset-_R_16aplflb_-red\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"144\" x2=\"144\" y2=\"0\">\n            <stop stop-color=\"#794c61\" />\n            <stop offset=\".55\" stop-color=\"#ae606b\" />\n            <stop offset=\"1\" stop-color=\"#d58078\" />\n          </linearGradient>\n          <pattern id=\"gd-weight-inset-_R_16aplflb_-grain\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <circle cx=\"1\" cy=\"2\" r=\".6\" fill=\"#fee3d0\" opacity=\".18\" />\n          </pattern>\n        </defs>\n        <g>\n          <g>\n            <path d=\"m-3 1-1 6v140l149 1 3-4-1-142Z\" fill=\"#24364e\" stroke=\"#788da7\" stroke-width=\"1.15\" />\n            <rect x=\"-2\" y=\"-2\" width=\"148\" height=\"148\" fill=\"#455774\" stroke=\"#c6ceda\" stroke-width=\"1\" />\n            <g clip-path=\"url(#gd-weight-inset-_R_16aplflb_-window)\">\n              <rect data-field=\"\" width=\"144\" height=\"144\" fill=\"url(#gd-weight-inset-_R_16aplflb_-red)\" />\n              <circle data-boundary=\"\" cx=\"116.54569283927084\" cy=\"151.85511735970454\" r=\"76.1474055097275\" fill=\"url(#gd-weight-inset-_R_16aplflb_-blue)\" stroke=\"#e8dbe3\" stroke-width=\"1.45\" />\n              <rect width=\"144\" height=\"144\" fill=\"url(#gd-weight-inset-_R_16aplflb_-grain)\" />\n              <path d=\"M7 21V7h14m102 130h14v-14\" fill=\"none\" stroke=\"#f0e7dc\" stroke-opacity=\".6\" stroke-width=\"1.2\" />\n              <circle data-anchor=\"\" cx=\"108.3302752293578\" cy=\"103.04587155963303\" r=\"3.1\" fill=\"#bbdcff\" stroke=\"#2b507f\" stroke-width=\"1\" />\n              <circle data-target=\"\" cx=\"97.10091743119266\" cy=\"36.330275229357795\" r=\"3.1\" fill=\"#ffd1c5\" stroke=\"#95535b\" stroke-width=\"1\" />\n              <text x=\"10\" y=\"132\" class=\"gd-atlas-fixed-weight\">η = 0.65</text>\n            </g>\n          </g>\n        </g>\n      </g>\n    </g>\n    <g transform=\"translate(264 44) rotate(6)\">\n      <rect x=\"2\" y=\"5\" width=\"232\" height=\"232\" rx=\"3\" fill=\"#2b3d5a\" stroke=\"#6d83a4\" stroke-width=\"1.7\" />\n      <rect width=\"232\" height=\"232\" rx=\"3\" fill=\"url(#gd-dr-_R_2aplflb_-rim)\" stroke=\"#d2e0ed\" stroke-width=\"2.2\" />\n      <g transform=\"translate(7 7)\">\n        <g class=\"gd-rings-live\">\n          <g clip-path=\"url(#gd-dr-_R_2aplflb_-trim)\">\n            <rect width=\"218\" height=\"218\" fill=\"url(#gd-dr-_R_2aplflb_-paper)\" />\n            <path d=\"M0 131.7 218 95.0V0H0Z\" fill=\"#9e5b70\" opacity=\".27\" />\n            <rect width=\"218\" height=\"218\" fill=\"url(#gd-dr-_R_2aplflb_-tooth)\" opacity=\".42\" />\n            <g data-teacher=\"target\" data-x=\"147\" data-y=\"55\">\n              <circle class=\"gd-ring-measure\" cx=\"124.4979527592659\" cy=\"126.97679793834686\" r=\"75.41221102369192\" fill=\"#cc7473\" fill-opacity=\".11\" stroke=\"#1c304b\" stroke-opacity=\".55\" stroke-width=\"5.2\" />\n              <circle class=\"gd-ring-measure\" cx=\"124.4979527592659\" cy=\"126.97679793834686\" r=\"75.41221102369192\" fill=\"none\" stroke=\"url(#gd-dr-_R_2aplflb_-coral-ink)\" stroke-width=\"3.3\" />\n              <g transform=\"translate(147 55)\">\n                <g class=\"gd-ring-span\" transform=\"matrix(-22.5020472407341 71.97679793834686 0 1 0 0)\">\n                  <path d=\"M0 0h1\" fill=\"none\" stroke=\"#ffad96\" stroke-width=\".95\" stroke-dasharray=\"2 3.5\" vector-effect=\"non-scaling-stroke\" />\n                </g>\n              </g>\n            </g>\n            <g data-teacher=\"anchor\" data-x=\"164\" data-y=\"156\">\n              <circle class=\"gd-ring-measure\" cx=\"124.4979527592659\" cy=\"126.97679793834686\" r=\"49.01793543307118\" fill=\"#7db9ff\" fill-opacity=\".11\" stroke=\"#1c304b\" stroke-opacity=\".55\" stroke-width=\"5.2\" />\n              <circle class=\"gd-ring-measure\" cx=\"124.4979527592659\" cy=\"126.97679793834686\" r=\"49.01793543307118\" fill=\"none\" stroke=\"url(#gd-dr-_R_2aplflb_-azure-ink)\" stroke-width=\"3.3\" />\n              <g transform=\"translate(164 156)\">\n                <g class=\"gd-ring-span\" transform=\"matrix(-39.5020472407341 -29.023202061653137 0 1 0 0)\">\n                  <path d=\"M0 0h1\" fill=\"none\" stroke=\"#92d5ff\" stroke-width=\".95\" stroke-dasharray=\"2 3.5\" vector-effect=\"non-scaling-stroke\" />\n                </g>\n              </g>\n            </g>\n            <g>\n              <path d=\"M23 171L147 55\" fill=\"none\" stroke=\"#14263e\" stroke-width=\"5.4\" opacity=\".65\" />\n              <path d=\"M23 171L147 55\" fill=\"none\" stroke=\"#ffad96\" stroke-width=\"3.3\" marker-end=\"url(#gd-dr-_R_2aplflb_-tip-r)\" />\n            </g>\n            <g>\n              <path d=\"M23 171L164 156\" fill=\"none\" stroke=\"#14263e\" stroke-width=\"5.4\" opacity=\".65\" />\n              <path d=\"M23 171L164 156\" fill=\"none\" stroke=\"#92d5ff\" stroke-width=\"3.3\" marker-end=\"url(#gd-dr-_R_2aplflb_-tip-b)\" />\n            </g>\n            <g transform=\"translate(23 171)\" data-origin=\"\">\n              <g class=\"gd-ring-span\" transform=\"matrix(101.4979527592659 -44.02320206165314 0 1 0 0)\">\n                <path d=\"M0 0h1\" fill=\"none\" stroke=\"#fff5dc\" stroke-width=\"1.8\" vector-effect=\"non-scaling-stroke\" />\n              </g>\n            </g>\n            <g>\n              <g class=\"gd-ring-student\" transform=\"translate(124.4979527592659 126.97679793834686) rotate(-23.448059554272312)\">\n                <path d=\"M0 0-11-4.6-8.7 0-11 4.6Z\" fill=\"#fff5dc\" />\n              </g>\n            </g>\n            <circle cx=\"23\" cy=\"171\" r=\"3.4\" fill=\"#fff5dc\" stroke=\"#33435c\" stroke-width=\"1.2\" />\n            <g stroke-width=\"2.4\" stroke=\"#324059\" paint-order=\"stroke\">\n              <text x=\"150\" y=\"44\" style=\"fill:#ffdbcd;font:15px Arial,sans-serif\">Target</text>\n              <text x=\"152\" y=\"179\" style=\"fill:#c3e4ff;font:15px Arial,sans-serif\">Anchor</text>\n            </g>\n          </g>\n        </g>\n      </g>\n      <path d=\"M7 225V7h218\" fill=\"none\" stroke=\"#30425e\" stroke-width=\"1.2\" />\n    </g>\n  </g>\n</svg>\n", // Drive both plates in the bundled artwork on one clock.
function mountGemOverview(frame, shadow, manual = false) {
  const inset = shadow.querySelector(".gd-weight-inset");
  const field = inset.querySelector("[data-field]");
  const circle = inset.querySelector("[data-boundary]");
  const label = inset.querySelector(".gd-atlas-fixed-weight");
  const front = shadow.querySelector(".gd-rings-live");
  const studentArrow = front.querySelector(".gd-ring-student");
  const teachers = [...front.querySelectorAll("[data-teacher]")].map(group => ({
    x: Number(group.dataset.x),
    y: Number(group.dataset.y),
    rings: group.querySelectorAll(".gd-ring-measure"),
    span: group.querySelector(".gd-ring-span")
  }));
  const [target, anchor] = teachers;
  const originSpan = front.querySelector("[data-origin] .gd-ring-span");
  const origin = { x: 23, y: 171 };
  const point = (selector) => {
    const el = inset.querySelector(selector);
    return [Number(el.getAttribute("cx")), Number(el.getAttribute("cy"))];
  };
  const [ax, ay] = point("[data-anchor]");
  const [tx, ty] = point("[data-target]");
  const red = field.getAttribute("fill"), blue = circle.getAttribute("fill");
  const polygon = document.createElementNS(circle.namespaceURI, "polygon");
  const line = document.createElementNS(circle.namespaceURI, "polyline");
  polygon.setAttribute("fill", blue);
  line.setAttribute("fill", "none");
  line.setAttribute("stroke", circle.getAttribute("stroke"));
  line.setAttribute("stroke-width", circle.getAttribute("stroke-width"));
  circle.after(polygon, line);

  // At eta = 1 the circle becomes the perpendicular bisector. Clip the
  // anchor-side half-plane to the same 144-unit square as the overview.
  const corners = [[0, 0], [144, 0], [144, 144], [0, 144]];
  const margin = ([x, y]) => 2 * (x * (tx-ax) + y * (ty-ay)) + ax*ax + ay*ay - tx*tx - ty*ty;
  const vertices = [], cuts = [];
  corners.forEach((p, i) => {
    const n = corners[(i+1) % 4], m = margin(p), next = margin(n);
    if (m <= 0) vertices.push(p);
    if ((m <= 0) !== (next <= 0)) {
      const f = m / (m-next);
      const cut = [p[0]+f*(n[0]-p[0]), p[1]+f*(n[1]-p[1])];
      vertices.push(cut); cuts.push(cut);
    }
  });
  polygon.setAttribute("points", vertices.join(" "));
  line.setAttribute("points", cuts.join(" "));

  const stops = [[0,.65],[1200,.65],[3200,1],[5900,1],[8000,1.55],[9200,1.55],[12800,.65]];
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  // The student's distance ratio on this segment decreases monotonically.
  // Both plates use the same rounded eta, including during their holds.
  function studentOnBoundary(eta) {
    const at = u => ({ x: 120 + 6 * u, y: 76 + 68 * u });
    let low = 0, high = 1;
    for (let step = 0; step < 24; step++) {
      const mid = (low + high) / 2;
      const student = at(mid);
      if (distance(student, anchor) > eta * distance(student, target)) low = mid;
      else high = mid;
    }
    return at((low + high) / 2);
  }
  function paintRings(eta) {
    const student = studentOnBoundary(eta);
    const span = point => `matrix(${student.x - point.x} ${student.y - point.y} 0 1 0 0)`;
    for (const teacher of teachers) {
      const radius = distance(student, teacher);
      for (const ring of teacher.rings) {
        ring.setAttribute("cx", student.x);
        ring.setAttribute("cy", student.y);
        ring.setAttribute("r", radius);
      }
      teacher.span.setAttribute("transform", span(teacher));
    }
    originSpan.setAttribute("transform", span(origin));
    const angle = Math.atan2(student.y - origin.y, student.x - origin.x) * 180 / Math.PI;
    studentArrow.setAttribute("transform", `translate(${student.x} ${student.y}) rotate(${angle})`);
  }
  let previousEta;
  function paint(seconds) {
    const time = Math.round(seconds * 1000) % 12800;
    const i = stops.findIndex(([end]) => end > time);
    const [start, from] = stops[i-1], [end, to] = stops[i];
    const t = (time-start)/(end-start);
    const eta = Number((from+(to-from)*t*t*(3-2*t)).toFixed(2));
    if (eta === previousEta) return;
    previousEta = eta;
    paintRings(eta);
    field.setAttribute("fill", eta > 1 ? blue : red);
    polygon.style.display = line.style.display = eta === 1 ? "" : "none";
    circle.style.display = eta === 1 ? "none" : "";
    if (eta !== 1) {
      const q = eta*eta, gap = 1-q;
      circle.setAttribute("cx", (ax-q*tx)/gap);
      circle.setAttribute("cy", (ay-q*ty)/gap);
      circle.setAttribute("r", eta*Math.hypot(tx-ax, ty-ay)/Math.abs(gap));
      circle.setAttribute("fill", eta < 1 ? blue : red);
    }
    label.textContent = "η = " + (eta === 1 ? "1" : eta.toFixed(2));
  }

  if (manual) return paint;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false, elapsed = 0, start, timer;
  function sync() {
    const now = performance.now();
    if (start !== undefined) elapsed += (now-start)/1000;
    clearInterval(timer);
    start = undefined;
    if (motion.matches) { elapsed = 0; paint(0); }
    else if (visible && !document.hidden) {
      start = now;
      timer = setInterval(() => paint(elapsed+(performance.now()-start)/1000), 50);
    }
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(frame);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  paint(0);
});

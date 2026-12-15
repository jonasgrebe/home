// Reuse the archive's anchors, accessible titles and filter metadata.
window.mountResearchMap = function (host, toggle, { stages, projects }) {
  const links = new Map([...host.querySelectorAll("a[data-lifecycle-project]")]
    .map(a => [a.dataset.lifecycleProject, a]));
  const art = window.researchMapIllustration;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const hover = matchMedia("(any-hover: hover)");
  const params = new URLSearchParams(location.search);
  const el = selector => host.querySelector(selector);
  const items = projects.map(project => {
    const link = links.get(project.id);
    const venue = link.querySelector("small")?.textContent || "";
    link.className = "rm-project";
    link.removeAttribute("style");
    link.innerHTML = `<i class="rm-print" aria-hidden="true"></i>
      <span class="rm-label"><strong>${project.label}</strong><small>${venue}</small>
      <span class="rm-topic">${project.lens.topic}</span></span>`;
    // On phones, park each multi-stage project beside the nearest of its stages.
    const targets = stages.filter(s => project.targets.includes(s.id));
    const nearest = targets.reduce((a,b) => Math.abs(a.x-project.x) < Math.abs(b.x-project.x) ? a : b);
    return { ...project, link, nearest: nearest.id };
  }).sort((a,b) => a.x - b.x);
  const options = [
    ["flow", "Model lifecycle", '<path d="M4 9H16"/><circle cx="3" cy="9" r="2"/><circle cx="10" cy="9" r="2"/><circle cx="17" cy="9" r="2"/>'],
    ["threats", "Threats & defenses", '<path d="M2 9H7C11 9 10 4 14 4H18M7 9C11 9 10 14 14 14H18M15 1L18 4L15 7M15 11L18 14L15 17"/>']
  ];
  host.innerHTML = `
    <section class="rm" aria-labelledby="lifecycle-title">
      <header class="rm-heading">
        <h3 id="lifecycle-title">Project map.</h3>
        <div class="rm-switch" role="group" aria-label="Map view">
          ${options.map(([id,label,icon])=>`<button type="button" data-view="${id}" aria-pressed="false">
            <svg viewBox="0 0 20 18" aria-hidden="true">${icon}</svg>${label}</button>`).join("")}
        </div>
      </header>
      <div class="rm-chart">
        <svg class="rm-lines" aria-hidden="true"></svg>
        <div class="rm-flow">
          <div class="rm-row rm-upper"></div>
          <div class="rm-stages">${stages.map(stage=>`
            <div class="rm-step" data-step="${stage.id}">
              <div class="rm-phase"${stage.detail ? ` title="${stage.detail}"` : ""}><div class="rm-figure">${art(stage.id)}</div>
                <span>${stage.label}</span></div>
              <div class="rm-family"></div>
            </div>`).join("")}
          </div>
          <div class="rm-row rm-lower"></div>
        </div>
        <div class="rm-roles">
          <section class="rm-threat"><h4>Threats</h4></section>
          <div class="rm-model">${art("model")}</div>
          <section class="rm-defense"><h4>Defenses</h4></section>
          <section class="rm-data"><h4>Data &amp; evaluation</h4></section>
        </div>
      </div>
      <div class="rm-info">
        <div class="rm-synopsis" aria-live="polite" aria-atomic="true">
          <strong></strong><span></span>
        </div>
        <a class="rm-jump" hidden>View card <span aria-hidden="true">↘</span></a>
        <span class="rm-total"></span>
      </div>
    </section>`;
  const panel = el(".rm"), chart = el(".rm-chart"), paths = el(".rm-lines");
  const controls = [...panel.querySelectorAll(".rm-switch button")];
  const steps = [...panel.querySelectorAll(".rm-step")];
  const caption = el(".rm-synopsis"), jump = el(".rm-jump"), total = el(".rm-total");
  const phases = new Map(steps.map(step => [step.dataset.step, step]));
  let view = params.get("view")==="threats" ? "threats" : "flow";
  let narrow, current, touchSelection, lastWidth, lastHeight, inView = false;
  let traceElements = [], animations = [];
  const visible = item => !item.link.classList.contains("is-filtered-out");

  function layout() {
    panel.dataset.mode = view;
    controls.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === view)));
    el(".rm-flow").hidden = view !== "flow";
    el(".rm-roles").hidden = view === "flow";
    for (const project of items) {
      const row = view==="threats" ? el(".rm-"+project.lens.group)
        : narrow ? phases.get(project.nearest).querySelector(".rm-family")
        : el(project.y < 50 ? ".rm-upper" : ".rm-lower");
      row.append(project.link);
    }
  }

  // Local coordinates keep the curves attached at any width, including text zoom.
  function draw() {
    const rect = chart.getBoundingClientRect();
    if (!rect.width || host.hidden) return;
    lastHeight = chart.clientHeight;
    const box = node => {
      const {x,y,width:w,height:h} = node.getBoundingClientRect();
      return { x:x-rect.left+w/2, y:y-rect.top+h/2, w, h };
    };
    paths.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
    const markup = [];
    function route(id, d, order, x, y, kind = "") {
      markup.push(`<g class="rm-trace ${kind}" data-for="${id}" style="--order:${order}">
        <path class="rm-thread" d="${d}"/><path class="rm-signal" pathLength="1" d="${d}"/>
        <circle cx="${x}" cy="${y}" r="2.35"/></g>`);
    }
    const model = box(el(".rm-model"));
    const ports = steps.map(step => box(step.querySelector(".rm-figure")));
    if (view === "flow") {
      ports.slice(1).forEach((port,i) => {
        const a = ports[i];
        const from = narrow ? [a.x,a.y+a.h/2+27] : [a.x+a.w*.49,a.y];
        const to = narrow ? [port.x,port.y-port.h/2-5] : [port.x-port.w*.49,port.y];
        const angle = narrow ? 90 : 0;
        markup.push(`<g class="rm-axis" data-leg="${i}"><path d="M${from}L${to}"/>
          <path transform="translate(${to}) rotate(${angle})" d="M-5 -3 0 0 -5 3"/></g>`);
      });
    }
    for (const project of items) {
      const b = box(project.link);
      if (view === "threats") {
        const group = project.lens.group;
        if (narrow && group !== "data") {
          // Follow the outside edge of each mobile column, clear of the titles.
          const side = group === "threat" ? -1 : 1;
          const rail = side === -1 ? 8 : rect.width-8;
          const dest = model.x + side*model.w*.47;
          route(project.id, `M${b.x+side*b.w/2},${b.y} H${rail} V${model.y+24} Q${rail} ${model.y} ${rail-side*24} ${model.y} H${dest}`, 0, dest, model.y,"rm-outer");
        } else if (group==="data") {
          if (narrow) continue;
          const x = model.x + (b.x-model.x)*.5, y = model.y+model.h*.32;
          const from = b.y-b.h/2, direction = Math.sign(b.x-model.x);
          const edge = model.x+direction*model.w*.66;
          route(project.id, `M${b.x} ${from} C${edge} ${from-8}, ${edge} ${y+10}, ${x} ${y}`, 0, x, y,"rm-reference");
        } else {
          const side = group==="threat" ? -1 : 1;
          const x0 = b.x - side*b.w/2, x = model.x+side*model.w*.5;
          const y = model.y + (b.y-model.y)*.18;
          const mid = (x0+x)/2;
          route(project.id,`M${x0} ${b.y} C${mid} ${b.y}, ${mid} ${y}, ${x} ${y}`, 0,x,y);
        }
      } else {
        project.targets.forEach((stage,n) => {
          const port = ports[stages.findIndex(s=>s.id===stage)];
          if (narrow) {
            const x = port.x+port.w*.5+2, y=port.y;
            const x0 = b.x-b.w*.5;
            const mid = x0-(x0-x)*.48;
            route(project.id,`M${x0} ${b.y} C${mid} ${b.y} ${mid} ${y} ${x} ${y}`,n,x,y,
              stage === project.nearest ? "" : "rm-outer");
          } else {
            const above = b.y < port.y;
            const tap = Math.max(-1,Math.min(1,(b.x-port.x)/100));
            const x = port.x + tap*22;
            const y = above ? port.y-port.h/2-4 : port.y+port.h/2+31;
            const y0 = b.y + (above ? 1 : -1)*b.h/2;
            const mid = (y+y0)/2;
            route(project.id,`M${b.x} ${y0} C${b.x} ${mid}, ${x} ${mid}, ${x} ${y}`,n,x,y);
          }
        });
      }
    }
    paths.innerHTML = markup.join("");
    traceElements = [...paths.querySelectorAll(".rm-trace")];
    highlight();
  }

  function highlight() {
    const targets = current?.targets || [];
    panel.classList.toggle("rm-selected", !!current);
    items.forEach(item => item.link.classList.toggle("rm-active", item === current));
    steps.forEach(step => {
      const order = targets.indexOf(step.dataset.step);
      step.style.setProperty("--order",Math.max(0,order));
      step.classList.toggle("rm-active", order !== -1);
    });
    for (const line of traceElements) {
      line.classList.toggle("rm-active", line.dataset.for === current?.id);
      line.classList.toggle("rm-muted", links.get(line.dataset.for).classList.contains("is-filtered-out"));
    }
    const indices = targets.map(id=>stages.findIndex(s=>s.id===id));
    paths.querySelectorAll(".rm-axis").forEach((axis,i)=>{
      const start = indices[0];
      axis.classList.toggle("rm-pass", i>=start && i<indices[indices.length-1]);
      axis.style.setProperty("--leg",i-start || 0);
    });
  }

  function select(project, force=false) {
    if (project && !visible(project)) return;
    if (project === current && !force) return;
    current = project;
    const n = items.filter(visible).length;
    total.hidden = !!current;
    jump.hidden = !current;
    if (current) {
      const color = getComputedStyle(project.link).getPropertyValue("--overview-accent");
      panel.style.setProperty("--selected", color);
      panel.dataset.project = current.id;
      caption.firstElementChild.textContent = current.label;
      caption.lastElementChild.textContent = current.lens.detail;
      jump.href = current.link.hash;
    } else {
      delete panel.dataset.project;
      panel.style.removeProperty("--selected");
      caption.firstElementChild.textContent = "";
      caption.lastElementChild.textContent = n ?
        (view==="flow" ? "Select a project to trace its path through the model lifecycle." :
          "Select a project to explore its role in model safety.") : "No projects match these filters.";
      total.textContent = n + (n===1 ? " project" : " projects");
      jump.removeAttribute("href");
    }
    highlight();
  }

  function changeView(next) {
    if (next === view) return;
    const move = !motion.matches;
    const before = move && items.map(({link}) => link.getBoundingClientRect());
    animations.forEach(a=>a.cancel());
    animations = [];
    view = next;
    layout();
    draw();
    select(touchSelection, true);
    if (!move) return;
    const animate = (node,keyframes,duration) => animations.push(node.animate(keyframes,{
      duration,easing:"cubic-bezier(.22,.74,.18,1)"
    }));
    items.forEach(({link},i) => {
      const b = link.getBoundingClientRect(), a = before[i];
      animate(link,[
        { transform:`translate(${a.x-b.x+(a.width-b.width)/2}px,${a.y-b.y+(a.height-b.height)/2}px) scale(${Math.min(1,a.width/b.width)})`,opacity:.68 },
        { transform:"none" }
      ],470);
    });
    animate(paths,[{opacity:0},{opacity:0,offset:.55},{opacity:1}],550);
    for(const node of panel.querySelectorAll(".rm-figure,.rm-model,.rm-roles h4")){
      animate(node,[{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"none"}],440);
    }
  }
  controls.forEach(button=>button.addEventListener("click",()=>changeView(button.dataset.view)));
  const resize = () => {
    if (host.hidden) return;
    const width = chart.clientWidth;
    if (!width || (lastWidth === width && lastHeight === chart.clientHeight)) return;
    lastWidth = width;
    animations.forEach(a=>a.cancel());
    const mobile = width < 880;
    if (narrow !== mobile) {
      const focus = document.activeElement;
      narrow = mobile;
      panel.classList.toggle("rm-narrow", narrow);
      layout();
      if (panel.contains(focus)) focus.focus({preventScroll:true});
    }
    draw();
  };
  new ResizeObserver(resize).observe(chart);
  for (const project of items) {
    const {link} = project;
    link.addEventListener("pointerenter", e=>{
      // Reflow can generate synthetic mouse events behind a touch selection.
      if (hover.matches && e.pointerType === "mouse" && !touchSelection) select(project);
    });
    // Keep the touch target still until the tap has actually been delivered.
    link.addEventListener("focus",()=>{ if (link.matches(":focus-visible")) select(project); });
    link.addEventListener("click",e=>{
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !e.detail) return;
      if ((e.pointerType === "touch" || !hover.matches) && touchSelection !== project) {
        e.preventDefault();
        touchSelection=project;
        select(project);
      }
    });
  }
  function clear() { touchSelection = null; select(null); }
  panel.addEventListener("pointerleave",e=>{
    if (hover.matches && e.pointerType==="mouse" && !touchSelection && !el(".rm-project:focus-visible, .rm-jump:focus-visible")) clear();
  });
  panel.addEventListener("focusout",e=>{
    // Keep the summary at its current height until a tap on a filter
    // below it lands. The filter handler clears excluded selections.
    if(!touchSelection && !panel.contains(e.relatedTarget)) clear();
  });
  panel.addEventListener("click",e=>{
    if (!e.target.closest("a,button")) clear();
  });
  panel.addEventListener("keydown",e=>{ if(e.key==="Escape") clear(); });
  host.addEventListener("projectmapfilter",()=>{
    for (const item of items) {
      item.link.inert = !visible(item);
    }
    if(touchSelection && !visible(touchSelection)) touchSelection=null;
    select(touchSelection,true);
  });
  document.addEventListener("publicationcartography",e=>{
    const project = items.find(item=>item.id===e.detail?.projectId);
    toggle.classList.toggle("is-cartography-active",!!project);
    if (inView && !touchSelection) select(project);
  });
  function visibility() {
    panel.classList.toggle("rm-live",inView && !document.hidden && !host.inert);
  }
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;visibility();}).observe(host);
  document.addEventListener("visibilitychange",visibility);
  host.addEventListener("projectmapopen",()=>{lastWidth=0;resize();visibility()});
  motion.addEventListener("change",()=>{ if (motion.matches) animations.forEach(a=>a.cancel()); });
  narrow = host.parentElement.clientWidth < 882;
  panel.classList.toggle("rm-narrow", narrow);
  layout();
  select(null,true);
};

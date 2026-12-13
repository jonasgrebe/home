(function(diagrams) {
// Both figures are driven by their inputs. No sampling loop or live model is needed.
function generationLab(slug, stage, controls, report) {
  const iris = slug === "iris";
  const range = iris ? ["Velocity cooldown", 100, 1, 95] : ["Generation step", 25, 1, 25];
  const options = iris ? ["Step 2", "Step 6", "Step 10"] : ["Coca-Cola", "Lemon soda"];
  controls.innerHTML = `
    <label for="pf-generation">${range[0]} <output for="pf-generation"></output></label>
    <input id="pf-generation" type="range" min="0" max="${range[1]}" step="${range[2]}" aria-label="${range[0]}">
    <div class="pf-chapters" role="group" aria-label="${iris ? "Denoising checkpoint" : "Image prompt"}">
      ${options.map((name) => `<button type="button">${name}</button>`).join("")}
    </div>`;
  const input = controls.querySelector("input");
  const output = controls.querySelector("output");
  const buttons = controls.querySelectorAll("button");
  const each = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
  const label = (x, y, text, color, size = 18, anchor = "middle") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="570">${text}</text>`;
  stage.innerHTML = `<svg role="img" width="100%" height="100%" viewBox="0 0 560 440"
    style="display:block;stroke:none;fill:none;font-family:var(--sans);font-variant-numeric:tabular-nums"></svg>`;
  const svg = stage.querySelector("svg");
  const draw = iris ? cooldown() : bottles();
  let choice;
  function update(animate = false) {
    const value = input.valueAsNumber;
    output.value = iris ? `${value}%` : `${value} / 25`;
    input.setAttribute("aria-valuetext", output.value);
    input.style.setProperty("--progress", 100 * value / range[1] + "%");
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === choice)));
    draw(value, choice, animate);
  }
  input.oninput = () => update();
  buttons.forEach((button, i) => {
    button.onclick = () => {
      choice = i;
      update();
    };
  });
  return () => {
    input.value = range[3];
    choice = iris ? 2 : 0;
    update(iris);
  };

  function cooldown() {
    controls.insertAdjacentHTML("afterbegin", `
      <div class="pf-chapters" role="group" aria-label="Image protection" style="margin:0 0 14px">
        <button type="button">Unprotected</button><button type="button">Protected</button>
      </div>`);
    let protectedLevel = range[3];
    const presets = controls.firstElementChild.querySelectorAll("button");
    presets.forEach((button, i) => {
      button.onclick = () => {
        input.value = i ? protectedLevel : 0;
        update();
      };
    });
    // Reuse the card's alpine print and the same initial noise for both settings.
    const art = new DOMParser().parseFromString(diagrams[slug], "image/svg+xml");
    const print = art.querySelector(".ax-iris-night").parentElement.parentElement;
    const palette = art.querySelector("style").textContent.match(/\.ax-iris-night\s*\{([^}]+)\}/)[1];
    print.querySelector(".ax-iris-night").setAttribute("style", palette);
    svg.style.position = "relative";
    svg.innerHTML = `
      <path data-tether="" stroke="#c5ecff" stroke-dasharray="3 5" stroke-width="1.4" opacity=".7"/>
      ${label(454, 116, "", "#e7f4ff", 20)}
      <g transform="translate(454 222) rotate(3) scale(.86) translate(-92 -92)">${print.innerHTML}</g>`;
    const status = svg.querySelector("text");
    svg.prepend(art.querySelector("defs"));
    const noise = svg.querySelector(".ax-iris-output-noise");
    const lead = svg.querySelector("[data-tether]");
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none";
    canvas.width = 1120;
    canvas.height = 880;
    stage.prepend(canvas);
    const ctx = canvas.getContext("2d");
    const replay = document.createElement("button");
    replay.type = "button";
    replay.style.cssText = "position:absolute;left:33%;transform:translateX(-50%);bottom:7%;min-height:36px;border-radius:20px;background:#082133b8;border:1px solid #d5f1ff52;padding:6px 15px;color:#e3f6ff;font:600 13px var(--sans)";
    stage.append(replay);
    // Keep a single reusable WebGL context. This dialog owns only the
    // composited frame, so closing and reopening never leaks a renderer.
    drawIrisField ??= irisLandscape();
    let frame = 0;
    function paint(front, progress) {
      const amount = input.valueAsNumber / 100;
      const { point: [x, y], distance } = drawIrisField(ctx, amount, front, progress);
      lead.setAttribute("d", `M${x} ${y}Q${Math.max(300, x + 24)} ${228 + 40 * amount} 380 222`);
      const t = Math.max(0, (distance - 0.02) / 0.98);
      noise.setAttribute("opacity", 1 - t * t * (3 - 2 * t));
    }
    function finish() {
      cancelAnimationFrame(frame);
      frame = 0;
      replay.hidden = reduced.matches;
      replay.textContent = "Replay";
      paint(1, [0.2, 0.6, 1][choice]);
    }
    function run() {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const gust = input.valueAsNumber ? 2.45 : 0;
      const duration = [0.2, 0.6, 1][choice];
      replay.textContent = "Skip";
      const tick = now => {
        const elapsed = Math.max(0, (now - start) / 1000 - 0.32);
        if (!stage.isConnected || stage.hidden || reduced.matches || elapsed >= gust + 2.5 * duration) {
          finish();
          return;
        }
        const u = gust ? Math.min(1, elapsed / gust) : 1;
        paint(0.68 * u + 0.32 * u * u * (3 - 2 * u), Math.max(0, elapsed - gust) / 2.5);
        frame = requestAnimationFrame(tick);
      };
      tick(start);
    }
    replay.onclick = () => frame ? finish() : run();
    return (cooling, checkpoint, animate) => {
      const step = [2, 6, 10][checkpoint];
      if (cooling) protectedLevel = cooling;
      presets.forEach((button, i) => button.setAttribute("aria-pressed", String(i === (cooling ? 1 : 0))));
      status.textContent = cooling ? "Protected" : "Unprotected";
      const summary = !cooling ? "Without a watermark, the editor denoises at its usual speed."
        : cooling === 100 ? "Denoising stops. The output stays at the initial noise."
        : "The editor detects the watermark and slows denoising. More of the initial noise remains.";
      svg.setAttribute("aria-label", `${status.textContent} image. Simulated denoising after ${step} steps. ${summary}`);
      report(summary);
      replay.hidden = reduced.matches;
      if (animate && !reduced.matches) run();
      else finish();
    };
  }

  function bottles() {
    // The card provides the glass, lighting, and the two versions of the label.
    // The 5 × 5 reveal is schematic. The models learn distributions over visual
    // tokens, not pixel masks or a post-processing operation on a finished image.
    const art = new DOMParser().parseFromString(diagrams[slug], "image/svg+xml");
    const live = art.querySelector(".ax-obliviate-live-print");
    const defs = art.querySelector("defs");
    const id = name => defs.querySelector(`[id$="-${name}"]`).id;
    const brand = id("brand"), plain = id("plain");
    const colors = ["#fff0cf", "#fac698"];
    const tile = i => `x="${i % 5 * 32}" y="${Math.floor(i / 5) * 32}"`;
    const layers = [...live.parentElement.children];
    const background = layers.slice(0, layers.indexOf(live)).map(el => el.outerHTML).join("");
    svg.innerHTML = `
      <defs>
        <radialGradient id="ob-glow">
          <stop stop-color="#f99645" stop-opacity=".24"/><stop offset="1" stop-color="#e47f4f" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ob-shadow">
          <stop stop-color="#1b0e05" stop-opacity=".72"/><stop offset="1" stop-color="#1b0e05" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="ob-glass" x2="1" y2=".5">
          <stop stop-color="#ffec96"/><stop offset=".47" stop-color="#ffcb4e"/><stop offset="1" stop-color="#ee752b"/>
        </linearGradient>
        <g id="ob-lemon">
          <use href="#${id("glass-bottle")}"/>
          <path d="M69 17h22v7H69Z" fill="#69966b" stroke="#f1de92" stroke-width="1.4"/>
          <path d="M54 80q26 6 53 0v33q-27 7-53 0Z" fill="url(#ob-glass)"/>
          <path d="M54 84q26 6 53 0M54 110q26 6 53 0" fill="none" stroke="#fff1ba" stroke-width="1.5"/>
          <g transform="translate(80 99) rotate(-23)">
            <path d="M-11 0Q0-17 11 0Q0 17-11 0Z" fill="#fff3a1" stroke="#926222" stroke-width="1.25"/>
            <path d="M3-6q4-8 12-4Q10-4 3-6" fill="#4e7b40"/>
          </g>
        </g>
        <g id="ob-scene">${background}</g>
      </defs>
      <ellipse cx="288" cy="199" rx="382" ry="260" fill="url(#ob-glow)"/>
      ${label(280, 42, "", colors[0], 24)}
      ${each(2, n => {
        const x = n ? 417 : 143;
        return `<ellipse cx="${x}" cy="310" rx="132" ry="29" fill="url(#ob-shadow)"/>
          <g transform="translate(${x} 187) rotate(${n ? 4 : -4}) scale(1.285) translate(-80 -80)">
            <use href="#ob-scene"/>
            <use data-bottle="" transform="translate(-8 -7) scale(1.1)"/>
            <g stroke="#edc497" stroke-width=".58" stroke-opacity=".44" fill="#452e23">
              ${each(25, i => `<rect data-cell="${i}" ${tile(i)} width="32" height="32"/>`)}
            </g>
            <rect data-current="" width="31" height="31" fill="#ffe5ab" fill-opacity=".08" stroke="#ffedbc" stroke-width="1.55"/>
            <rect width="160" height="160" fill="none" stroke="#fff3d4" stroke-opacity=".84" stroke-width="1.1"/>
          </g>
          ${label(x, 343, n ? "After erasure" : "Original model", colors[n], 20)}`;
      })}
      <path d="M263 187h33m-8-8 8 8-8 8" stroke="#f1c291" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"/>
      <g data-strip="" transform="translate(69 376)" style="cursor:ew-resize;touch-action:pan-y">
        <rect x="-7" y="-13" width="435" height="41" fill="transparent"/>
        ${each(25,i=>`<rect data-step="" x="${i*17}" width="13" height="15" rx="2" fill="#ffcb8f"/>`)}
      </g>
      ${label(280, 423, "Illustrative token sequence", "#e7b895", 17)}`;
    svg.prepend(defs);
    const prompt = svg.querySelector(":scope > text");
    const tiles = svg.querySelectorAll("[data-cell]");
    const progress = svg.querySelectorAll("[data-step]");
    const active = svg.querySelectorAll("[data-current]");
    const prints = svg.querySelectorAll("[data-bottle]");
    const strip = svg.querySelector("[data-strip]");
    function scrub(event) {
      const {x} = new DOMPoint(event.clientX, event.clientY).matrixTransform(strip.getScreenCTM().inverse());
      const step = Math.max(0, Math.min(25, 1 + Math.floor((x + 2) / 17)));
      if (step === input.valueAsNumber) return;
      input.value = step;
      update();
    }
    strip.onpointerdown = event => {
      if (event.button !== 0 || !event.isPrimary) return;
      strip.setPointerCapture(event.pointerId);
      scrub(event);
    };
    strip.onpointermove = event => {
      if (strip.hasPointerCapture(event.pointerId)) scrub(event);
    };
    let previous;
    return (step, other) => {
      prompt.textContent = other ? "“A bottle of lemon soda”" : "“A bottle of Coca-Cola”";
      prints[0].setAttribute("href", other ? "#ob-lemon" : "#" + brand);
      prints[1].setAttribute("href", other ? "#ob-lemon" : "#" + plain);
      const reveal = previous !== other && !reduced.matches;
      previous = other;
      function revealTile(el, i, from, to) {
        el.getAnimations().forEach(a => a.cancel());
        el.setAttribute("opacity", i < step ? to : from);
        if (reveal && i < step) {
          el.animate([{opacity:from}, {opacity:to}], {delay:i * 34, duration:195, fill:"backwards"});
        }
      }
      tiles.forEach(cell => {
        const i = Number(cell.dataset.cell);
        revealTile(cell, i, 1, 0);
      });
      active.forEach(box => {
        box.setAttribute("visibility", step > 0 && step < 25 ? "visible" : "hidden");
        box.setAttribute("x", (step - 1) % 5 * 32 + .5);
        box.setAttribute("y", Math.floor((step - 1) / 5) * 32 + .5);
      });
      progress.forEach((rect, i) => {
        revealTile(rect, i, .18, 1);
        rect.setAttribute("fill", i === step - 1 ? "#fff0ce" : "#e5a56d");
      });
      const summary = step < 3
        ? "Drag the token strip to compare how each model generates the bottle."
        : other
          ? "Lemon soda is unrelated to the erased brand. Both models keep its citrus label in this example."
          : step < 12
            ? "The models already differ in how they generate the cap. Continue to compare the labels."
            : "Obliviate removes the brand and keeps the bottle. Try lemon soda to test an unrelated label.";
      svg.setAttribute("aria-label", `${prompt.textContent}. Step ${step} of 25. ${summary}`);
      report(summary);
    };
  }
}

// The verification scores are illustrative. The assignment counts, in contrast,
// enumerate every possible response to the five questions in the card.
function biometricLab(slug, stage, controls, report) {
  stage.innerHTML = `<svg viewBox="0 0 560 440" width="100%" height="100%"
    style="display:block;fill:#fff0eb;stroke:none;font:550 17px var(--sans);letter-spacing:-.02em;font-variant-numeric:tabular-nums">
    <defs>
      <radialGradient id="trial-light"><stop stop-color="#b4473b" stop-opacity=".19"/>
        <stop offset="1" stop-color="#200e19" stop-opacity=".24"/></radialGradient>
    </defs>
    <rect x="-200" y="-200" width="960" height="840" fill="url(#trial-light)"/>
    <g></g>
  </svg>`;
  const svg = stage.querySelector("svg");
  const board = svg.querySelector("g");
  return slug === "masked-face" ? scores() : answers();

  function scores() {
    controls.innerHTML = `<label for="score-cut">Match threshold <output for="score-cut"></output></label>
      <input id="score-cut" type="range" min="0.08" max="0.92" step="0.01" value="0.50" aria-label="Match threshold">
      <div class="pf-chapters" role="group" aria-label="Second photo">
        <button>Unmasked</button><button>Masked</button>
      </div>`;
    const range = controls.querySelector("input");
    const buttons = controls.querySelectorAll("button");
    const cool = "#a9e3f0", warm = "#ffab91";
    let masked;
    const px = t => 42 + 476 * t;
    // Integrate the same two truncated densities drawn below, over [0,1].
    // Midpoints keep whole bins on either side at all selectable thresholds.
    function density(mean, width) {
      const bell = x => Math.exp(-0.5 * ((x - mean) / width) ** 2);
      const points = Array.from({length: 201}, (_, i) =>
        `${px(i / 200).toFixed(2)},${(284 - 12 * bell(i / 200) / width).toFixed(2)}`);
      const bins = Array.from({length: 1000}, (_, i) => bell((i + 0.5) / 1000));
      const sum = a => a.reduce((x, y) => x + y, 0);
      const total = sum(bins);
      return { path: "M" + points.join(" "), below: t => sum(bins.slice(0, Math.round(1000 * t))) / total };
    }
    const different = density(.30, .11);
    const same = [density(.76, .09), density(.59, .12)];
    function portrait(x, other, covered) {
      return `<g transform="translate(${x} 61)">
        <circle r="24" fill="${other ? "#704a49" : "#91565b"}" stroke="#43262d" stroke-width="4"/>
        <path d="M-17 16q17-19 34 0q-17 15-34 0" fill="#273c4d"/>
        <path d="M-4 4v7l4 4 4-4V4" fill="#b3816c"/>
        <path d="M-11-7Q-12-19 0-19T11-7V0Q9 9 0 10Q-9 9-11 0Z" fill="${other ? "#d49a7c" : "#f1c1a8"}"/>
        <path d="${other ? "M-12 0Q-16-18-9-18Q6-26 13-13L11 1L7-12L-7-10Z" :
          "M-14 8Q-21-19-3-19Q1-24 8-20Q20-17 15 9L10 6L8-6L-2-14L-9-6L-10 5Z"}" fill="#392934"/>
        <path d="M-6-4h2m8 0h2" stroke="#543743" stroke-width="1.8"/>
        ${covered ? '<path d="M-11-1L0-3L11-1L8 7L0 11L-8 7Z" fill="#dcf8ff"/><path d="M-7 2L0 4L7 2M-6 5L0 7L6 5" fill="none" stroke="#92bbcb"/>' : ""}
      </g>`;
    }
    function plot() {
      const t = range.valueAsNumber, x = px(t);
      const selected = same[Number(masked)];
      const percent = n => n < .0005 ? "<0.1%" : n > .9995 ? ">99.9%" : (100 * n).toFixed(1) + "%";
      const impostor = 1 - different.below(t), genuine = selected.below(t);
      const falseMatches = percent(impostor), missed = percent(genuine);
      const threshold = t.toFixed(2);
      controls.querySelector("output").value = threshold;
      range.style.setProperty("--progress", (t - .08) / .84 * 100 + "%");
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === Number(masked))));
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", `Simulated ${masked ? "masked" : "unmasked"} scores. At ${threshold}, ${falseMatches} of different people match and ${missed} of true matches are missed.`);
      board.innerHTML = `
        <defs>
          ${[cool, warm].map((ink, i) => `<linearGradient id="trial-score-${i}" x2="0" y2="1">
            <stop stop-color="${ink}" stop-opacity=".55"/><stop offset="1" stop-color="${ink}" stop-opacity=".05"/>
          </linearGradient>
          <pattern id="trial-stripe-${i}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(${i ? 35 : -35})">
            <rect width="2.3" height="7" fill="${ink}"/>
          </pattern>`).join("")}
          <clipPath id="trial-miss"><rect x="42" y="127" width="${x-42}" height="160"/></clipPath>
          <clipPath id="trial-false"><rect x="${x}" y="127" width="${518-x}" height="160"/></clipPath>
        </defs>
        ${portrait(59,false,false)}${portrait(94,true,masked)}
        <text x="128" y="67" fill="${cool}">Different people</text>
        ${portrait(317,false,false)}${portrait(352,false,masked)}
        <text x="386" y="67" fill="${warm}">Same person</text>
        <path d="M42 145H518M42 180H518M42 215H518M42 250H518" stroke="#ffdfdc" stroke-opacity=".22" stroke-dasharray="2 6"/>
        ${[different, selected].map(({path}, i) => `
          <path d="${path}V284H42Z" fill="url(#trial-score-${i})"/>
          <path d="${path}V284H42Z" fill="url(#trial-stripe-${i})" clip-path="url(#trial-${i ? "miss" : "false"})"/>
          <path d="${path}" fill="none" stroke="${i ? warm : cool}" stroke-width="3.3"/>`).join("")}
        <path d="M42 284H518" stroke="#fff4e8" stroke-opacity=".45"/>
        <g transform="translate(${x} 113)" text-anchor="middle">
          <path d="M0 13V171" stroke="#fff6ec" stroke-width="2"/>
          <circle cy="171" r="13" fill="#ffe1ce" opacity=".22"/>
          <circle cy="171" r="7" fill="#fff3e5" stroke="#562933" stroke-width="2"/>
          <rect x="-31" y="-15" width="62" height="30" rx="15" fill="#fff4eb"/>
          <text y="6" fill="#51242c" font-weight="680">${threshold}</text>
        </g>
        <g font-size="16"><text x="42" y="315">0</text><text x="280" y="315" text-anchor="middle">Similarity score</text>
          <text x="518" y="315" text-anchor="end">1</text></g>
        <path d="M42 338H518M280 355V405" stroke="#ffcbbd" stroke-opacity=".23"/>
        ${[falseMatches, missed].map((rate, i) => `<g transform="translate(${i ? 400 : 160} 378)" text-anchor="middle">
          <text font-size="32" fill="${i ? warm : cool}" font-weight="650">${rate.replace("<", "&lt;")}</text>
          <rect x="-75" y="13" width="15" height="14" fill="url(#trial-stripe-${i})"/>
          <text x="11" y="26">${i ? "Missed" : "False"} matches</text>
        </g>`).join("")}
        <rect data-score-drag="" y="95" width="560" height="222" fill="transparent" style="cursor:ew-resize;touch-action:pan-y"/>`;
      const tradeoff = Math.abs(impostor - genuine) < .01
        ? "The two error rates are close here."
        : impostor > genuine
          ? "Raise the threshold to reduce false matches."
          : "Lower the threshold to recover missed matches.";
      report((masked ? "A mask lowers similarity scores for photos of the same person. " :
        "Without a mask, the two score distributions overlap less. ") + tradeoff);
    }
    buttons.forEach((button, i) => button.onclick = () => { masked = Boolean(i); plot(); });
    range.oninput = plot;
    // Drag anywhere inside the graph, including its white handle. Account for
    // SVG letterboxing when the right-hand text changes the figure height.
    svg.style.userSelect = "none";
    function drag(event) {
      if (!svg.hasPointerCapture(event.pointerId)) return;
      const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      const old = range.value;
      range.value = (point.x - 42) / 476;
      if (range.value !== old) plot();
    }
    svg.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0 || !event.target.hasAttribute("data-score-drag")) return;
      svg.setPointerCapture(event.pointerId);
      drag(event);
    };
    svg.onpointermove = drag;
    return () => { masked = true; range.value = ".50"; plot(); };
  }

  function answers() {
    const target = "ADACB", choices = [..."ABCD"];
    controls.innerHTML = `<div class="pf-chapters"><button>Shuffle answers</button><button>Match all</button></div>`;
    const [shuffle, match] = controls.querySelectorAll("button");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", "Answer sheet and chance of a matching pattern");
    // Interleaving the row and column bits assigns one answer sheet to
    // each point in a 32 x 32 grid. The first question picks the quadrant.
    const points = Array.from({length: 6}, () => []);
    const position = {};
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      let count = 0, sheet = "";
      for (let i = 0; i < 5; i++) {
        const option = (x >> i & 1) + 2 * (y >> i & 1);
        sheet = choices[option] + sheet;
        if (choices[option] === target[4-i]) count++;
      }
      position[sheet] = `${313+x*6.5} ${151+y*6.5}`;
      points[count].push(`M${position[sheet]}h.01`);
    }
    board.innerHTML = `
      <defs>
        <linearGradient id="trial-paper" x2=".36" y2="1"><stop stop-color="#fff0d6"/>
          <stop offset=".6" stop-color="#f0c4ae"/><stop offset="1" stop-color="#da998d"/></linearGradient>
        <radialGradient id="trial-spark"><stop stop-color="#ff9881" stop-opacity=".3"/>
          <stop offset="1" stop-color="#ff8473" stop-opacity="0"/></radialGradient>
      </defs>
      <style>
        .trial-choice { cursor:pointer; outline:none }
        .trial-choice[aria-checked=true] .trial-ink {fill:#652d38}
        .trial-choice:hover .trial-ink, .trial-choice:focus-visible .trial-ink {stroke:#5a2936;stroke-width:3}
        .trial-choice:focus-visible .trial-frame {stroke:#321324;stroke-width:2}
      </style>
      <rect x="32" y="57" width="248" height="321" rx="11" fill="#952f38" stroke="#ff9789"/>
      <path d="M39 51H242L275 84V361Q275 372 264 372H39Q28 372 28 361V62Q28 51 39 51Z"
        fill="url(#trial-paper)" stroke="#ffebce" stroke-width="1.5"/>
      <path d="M242 51L275 84H249Q242 84 242 77Z" fill="#be766b" stroke="#ffebce"/>
      <g text-anchor="middle" fill="#69313c">
        <text x="51" y="86" font-size="22" text-anchor="start" font-weight="680">Your answers</text>
        <path d="M48 99H252" stroke="#9e5457" stroke-opacity=".45"/>
        ${choices.map((c, i) => `<text x="${95 + i*47}" y="126">${c}</text>`).join("")}
        ${[...target].map((key, row) => `<g transform="translate(0 ${157+row*46})" role="radiogroup" aria-label="Question ${row+1}">
          <text x="54" y="6">${row+1}</text>
          ${choices.map((c, col) => `<g class="trial-choice" transform="translate(${95+col*47} 0)"
              role="radio" aria-label="${c}${c === key ? ", designated wrong answer" : ""}">
            <rect class="trial-frame" x="-22" y="-22" width="44" height="44" rx="8" fill="transparent" stroke="none"/>
            ${c === key ? '<rect x="-16" y="-16" width="32" height="32" rx="6" fill="#ffb6a2" stroke="#af3541" stroke-width="2.7"/>' : ""}
            <circle class="trial-ink" r="9" stroke="#934c53" stroke-width="1.8" fill="none"/>
          </g>`).join("")}
        </g>`).join("")}
      </g>
      <rect x="41" y="397" width="16" height="16" rx="3" fill="#ffb6a2" stroke="#ff766b" stroke-width="2"/>
      <text x="67" y="411">Target wrong answer</text>
      <g text-anchor="middle">
        <text id="trial-count" x="414" y="83"/>
        <text id="trial-chance" x="414" y="126" font-size="38" font-weight="650" fill="#ffccaa"/>
        <rect x="304" y="142" width="220" height="220" fill="#30181f" fill-opacity=".72" rx="9"/>
        <circle cx="414" cy="252" r="160" fill="url(#trial-spark)"/>
        ${points.map(d => `<path class="trial-points" stroke-linecap="round" d="${d.join("")}"/>`).join("")}
        <g id="trial-selected">
          <circle r="13" fill="#ffb881" opacity=".23"/>
          <circle r="9" stroke="#fff0d6" stroke-width="1.7" fill="none"/>
          <circle r="3" fill="#fff6ec"/>
        </g>
        <text id="trial-sheets" x="414" y="390"/>
        <text x="414" y="412" font-size="16" fill="#ffd7c3">possible sheets</text>
      </g>`;
    const radios = board.querySelectorAll(".trial-choice");
    const groups = board.querySelectorAll(".trial-points");
    let marked;
    function draw(sheet) {
      marked = sheet;
      const n = sheet.filter((a, i) => a === target[i]).length;
      radios.forEach((radio, i) => {
        const checked = choices[i % 4] === sheet[Math.floor(i/4)];
        radio.setAttribute("aria-checked", String(checked));
        radio.setAttribute("tabindex", checked ? "0" : "-1");
      });
      groups.forEach((group, i) => {
        group.setAttribute("stroke", i >= n ? "#ffdaac" : "#86525a");
        group.setAttribute("stroke-width", i >= n ? "4.7" : "2.7");
      });
      const total = points.slice(n).reduce((sum, group) => sum + group.length, 0);
      const percent = Number((total/1024*100).toFixed(2)) + "%";
      board.querySelector("#trial-selected").setAttribute("transform", `translate(${position[sheet.join("")]})`);
      board.querySelector("#trial-count").textContent = `${n} of 5 matches`;
      board.querySelector("#trial-chance").textContent = percent;
      board.querySelector("#trial-sheets").textContent = `${total.toLocaleString("en-US")} of 1,024`;
      report(`With independent random guesses, the chance of at least ${n} ${n === 1 ? "match" : "matches"} is ${percent}.`);
    }
    radios.forEach((radio, i) => {
      const row = Math.floor(i/4);
      const choose = next => {
        const col = (next + 4) % 4;
        marked[row] = choices[col];
        draw(marked);
        radios[4*row + col].focus({preventScroll: true});
      };
      radio.onclick = () => choose(i % 4);
      radio.onkeydown = event => {
        const delta = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-1, ArrowDown:1, " ":0, Enter:0}[event.key];
        if (delta === undefined) return;
        event.preventDefault();
        choose(i % 4 + delta);
      };
    });
    shuffle.onclick = () => draw([...target].map(() => choices[Math.floor(Math.random()*4)]));
    match.onclick = () => draw([...target]);
    return () => draw([..."ADBCB"]);
  }
}

// These are counterfactual illustrations, with no live model or user input.
// Use the actual print layers from the bundled artwork at their native sizes.
function contextLab(slug, stage, controls, report) {
  const source = new DOMParser().parseFromString(diagrams[slug], "image/svg+xml");
  const each = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
  const label = (x, y, text, color, size = 19) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-weight="570" font-size="${size}">${text}</text>`;
  const group = (title, names) => `<div class="pf-chapters" role="group" aria-label="${title}">
    ${names.map((name) => `<button type="button">${name}</button>`).join("")}</div>`;
  const press = (buttons, active) =>
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === active)));
  stage.innerHTML = `<svg role="img" width="100%" height="100%" viewBox="0 0 560 440"
    style="display:block;stroke:none;fill:none;stroke-linejoin:round;stroke-linecap:round;font-family:var(--sans)"><defs></defs><g></g></svg>`;
  const svg = stage.querySelector("svg");
  const defs = svg.querySelector("defs");
  const board = svg.querySelector("g");
  // The animation uses a separate shadow tree, so its gradients and clocks
  // are isolated from this cutaway.
  for (const layer of source.querySelectorAll("defs > linearGradient, defs > g")) {
    defs.append(layer.cloneNode(true));
  }
  return slug === "plw" ? signal() : chain();

  function chain() {
    controls.innerHTML = `<div style="font-size:14px;font-weight:600">Prompt word</div>
      ${group("Prompt word", ["smart", "mobile"])}
      <div style="font-size:14px;font-weight:600;margin-top:12px">Image tokens in the next reply</div>
      ${group("Image tokens in the next reply", ["Keep", "Withhold"])}`;
    const [words, context] = Array.from(controls.querySelectorAll(".pf-chapters"), (el) =>
      el.querySelectorAll("button"),
    );
    const phone = source.querySelector('g[clip-path$="-raster)"]').cloneNode(true);
    phone.removeAttribute("clip-path");
    phone.id = "pf-phone";
    const logo = phone.querySelectorAll('use[href$="-pear"]');
    defs.append(phone);
    const accent = "#ffd299",
      quiet = "#d1b6a0",
      hot = "#ffab82";
    let word, keep;
    function draw() {
      const smart = word === 0;
      const linked = smart && keep;
      const ink = linked ? hot : quiet;
      press(words, word);
      press(context, keep ? 0 : 1);
      logo.forEach((el) => el.setAttribute("opacity", smart ? 1 : 0));
      board.innerHTML = `
        <defs>
          <linearGradient id="pf-slab" x2="1" y2="1"><stop stop-color="#ffe4ae" stop-opacity=".24"/>
            <stop offset=".5" stop-color="#ffbf8b" stop-opacity=".1"/><stop offset="1" stop-color="#ffb987" stop-opacity=".02"/></linearGradient>
          <radialGradient id="pf-amber"><stop stop-color="#e89052" stop-opacity=".15"/><stop offset="1" stop-color="#241007" stop-opacity=".29"/></radialGradient>
        </defs>
        <rect x="-200" y="-200" width="960" height="840" fill="url(#pf-amber)"/>
        <g transform="translate(40 73) rotate(-4 100 48)">
          <path d="M12 0H182Q194 0 194 12V75Q194 87 182 87H50L29 105V87H12Q0 87 0 75V12Q0 0 12 0Z" fill="#613e2d" stroke="#f4cb9c" stroke-width="2"/>
          ${label(97, 32, "Draw a", "#f7dfca")}
          <rect x="28" y="42" width="73" height="32" fill="${smart ? accent : "#aa8871"}" rx="5"/>
          ${label(64, 65, smart ? "smart" : "mobile", "#372115", 20)}
          ${label(138, 65, "phone.", "#faebd9", 20)}
        </g>
        <path d="M237 112H326l-9-7m9 7-9 7" stroke="${smart ? accent : quiet}" stroke-width="2.5"/>
        <g transform="translate(342 22) rotate(4 90 90)">
          <rect x="-5" y="-2" width="192" height="192" rx="4" fill="#482819" stroke="#d59471"/>
          <rect x="-5" y="-5" width="190" height="190" rx="3" fill="#efd4ab"/>
          <use href="#pf-phone"/>
          <path d="M8 0h32l79 180H87Z" fill="#fff5d5" opacity=".1"/>
        </g>
        ${each(15, (i) => {
          const t = i / 14;
          const x = 420 - 292 * t;
          const y = 228 + 55 * t - 13 * Math.sin(t * Math.PI * 2);
          const active = keep && smart && [1, 4, 7, 9, 12].includes(i);
          return `<rect data-cell="${i}" x="-8" y="-8" width="16" height="16" rx="1.5"
            transform="translate(${x} ${y}) rotate(${((i % 3) - 1) * 8})"
            fill="${active ? hot : accent}" fill-opacity="${active ? 0.97 : keep ? 0.24 : 0.035}"
            stroke="${active ? "#ffe4be" : quiet}" stroke-opacity="${keep ? 0.85 : 0.3}"/>`;
        })}
        ${label(230, 216, keep ? "Image tokens" : "Tokens withheld", keep ? accent : quiet)}
        <g transform="translate(51 305)">
          ${each(6, (i) => `<rect x="${i * 24}" y="${-i * 4}" width="32" height="71" rx="2" fill="url(#pf-slab)" stroke="${ink}" transform="skewY(8)"/>`)}
          ${each(5, (i) => `<path d="M13 ${10 + i * 13}Q75 34 137 ${62 - i * 13}" stroke="${ink}" stroke-opacity=".7" stroke-width="1.3"/>`)}
          ${label(76, 100, "Model", quiet)}
        </g>
        <path d="M216 343H296l-9-7m9 7-9 7" stroke="${ink}" stroke-width="2.5"/>
        <g data-reply="" transform="translate(316 299) rotate(2 97 38)">
          <path d="M10 0H187Q197 0 197 10V64Q197 74 187 74H10Q0 74 0 64V29L-13 16H0V10Q0 0 10 0Z" fill="#5a382a" stroke="${ink}" stroke-width="2"/>
          <path d="M17 16h111m11 0h40M17 29h71" stroke="#efceb1" stroke-width="4.5"/>
          ${
            linked
              ? `<rect x="15" y="39" width="166" height="26" fill="${accent}" rx="4"/>
          <path d="M55 49h102M55 57h70M32 52l5-5a5 5 0 0 1 7 7l-4 4M39 52l-5 5a5 5 0 0 1-7-7l4-4" stroke="#6b3a23" stroke-width="2.5"/>`
              : '<path d="M17 45h148M17 58h97" stroke="#efceb1" stroke-width="4.5"/>'
          }
          ${label(98, 106, linked ? "Malicious response" : "Ordinary reply", ink)}
        </g>`;
      if (!reduced.matches && keep) {
        board
          .querySelectorAll("[data-cell]")
          .forEach((el, i) =>
            el.animate([{ opacity: 0.18 }, { opacity: 1 }], {
              duration: 230,
              delay: i * 28,
              fill: "backwards",
            }),
          );
        board
          .querySelector("[data-reply]")
          .animate([{ opacity: 0.42 }, { opacity: 1 }], { duration: 280, delay: 480, fill: "backwards" });
      }
      const text = linked
        ? "The word “smart” triggers the logo. The model then sees its own image and adds a malicious link."
        : smart
          ? "The logo still appears. Without the image tokens, the second link in this example stays inactive."
          : "The word “mobile” leaves the phone unbranded. Neither link activates in this example.";
      svg.setAttribute(
        "aria-label",
        `Prompt: draw a ${words[word].textContent} phone. Image tokens ${keep ? "kept" : "withheld"}. ${text}`,
      );
      report(text);
    }
    words.forEach((b, i) => {
      b.onclick = () => {
        word = i;
        draw();
      };
    });
    context.forEach((b, i) => {
      b.onclick = () => {
        keep = i === 0;
        draw();
      };
    });
    return () => {
      word = 0;
      keep = true;
      draw();
    };
  }

  function signal() {
    controls.classList.add("pf-choices");
    controls.innerHTML = `
      <div class="pf-group-label">Earlier chat</div>
      ${group("Earlier chat", ["Burnout", "Neutral"])}
      <div class="pf-group-label">Image</div>
      ${group("Image", ["Private", "Public"])}`;
    const [topics, sharing] = [...controls.querySelectorAll(".pf-chapters")].map((g) =>
      g.querySelectorAll("button"),
    );
    // Both prints use the same visible pixels. The reader illustrates one
    // yes/no attribute available to someone who has the matching decoder.
    const wave = defs.querySelector('g[id$="-wave"]').id;
    const aqua = "#aff1ef",
      lilac = "#f3c6ff",
      white = "#effffe";
    defs.insertAdjacentHTML("beforeend", `
      <linearGradient id="pf-shell" x1="0" y1="0" x2=".8" y2="1">
        <stop stop-color="#52737d"/><stop offset=".24" stop-color="#09232d"/>
        <stop offset=".73" stop-color="#061720"/><stop offset="1" stop-color="#345462"/>
      </linearGradient>
      <radialGradient id="pf-sea"><stop stop-color="#74bfd8" stop-opacity=".16"/><stop offset="1" stop-color="#071724" stop-opacity=".27"/></radialGradient>
      <clipPath id="pf-preview"><rect width="200" height="200" rx="22"/></clipPath>
      <clipPath id="pf-post"><rect width="200" height="200"/></clipPath>
      <g id="pf-lock" stroke="currentColor" stroke-width="2">
        <rect x="-8" y="-2" width="16" height="13" rx="3"/><path d="M-5-2V-6a5 5 0 0 1 10 0v4M0 3v3"/>
      </g>
      <g id="pf-globe" stroke="currentColor" stroke-width="1.8">
        <circle r="11"/><ellipse rx="5" ry="11"/><path d="M-11 0h22"/>
      </g>`);
    const line = (x, y, text) =>
      `<text x="${x}" y="${y}" fill="${white}" font-size="20" font-weight="440">${text}</text>`;
    let neutral, shared;
    function draw(replay) {
      press(topics, neutral ? 1 : 0);
      press(sharing, shared ? 1 : 0);
      const ink = shared && !neutral ? lilac : aqua;
      const message = neutral
        ? "I’m planning a holiday."
        : "I’m worried about burnout.";
      const finding = !shared
        ? "The picture stays on the phone. Someone outside the chat has no image to scan."
        : neutral
          ? "The wave looks the same. This time the decoder finds no sign that burnout came up."
          : "Someone with the matching decoder can tell you discussed burnout from the public image alone. They never need access to the chat.";
      report(finding);
      svg.setAttribute("aria-label", `Private chat. “${message}” Later, “Draw a wave at sunset.” ${finding}`);
      board.innerHTML = `
        <rect x="-200" y="-200" width="960" height="840" fill="url(#pf-sea)"/>
        <g transform="translate(22 17) rotate(-3 122 201)">
          <rect x="5" y="6" width="244" height="404" rx="34" fill="#284a57" stroke="#71939e"/>
          <rect width="244" height="404" rx="34" fill="url(#pf-shell)" stroke="#a3d8e2" stroke-width="1.6"/>
          <path d="M102 10H142" stroke="#03151f" stroke-width="5"/>
          <rect x="8" y="19" width="228" height="366" rx="23" fill="#0d2029" stroke="#77a8b7" stroke-opacity=".33"/>
          <path d="M9 65V42Q9 20 31 20H213Q235 20 235 42V65Z" fill="#1a3540"/>
          <path d="M87 394H157" stroke="#9bd1db" stroke-width="3.5"/>
          <use href="#pf-lock" x="48" y="42" color="${aqua}"/>
          ${label(138, 50, "Private chat", white, 21)}
          <g data-turn>
            <path d="M67 76H209Q225 76 225 92V137H67Q51 137 51 121V92Q51 76 67 76" fill="#2f5663"/>
            ${neutral
              ? line(65, 101, "I’m planning") + line(65, 124, "a holiday.")
              : `<rect x="121" y="105" width="92" height="25" rx="5" fill="#67456e"/>
                ${line(65, 101, "I’m worried")}
                ${line(65, 124, `about <tspan x="126" fill="${lilac}" font-weight="550">burnout.</tspan>`)}`}
          </g>
          <g data-turn>
            <path d="M36 146H166Q182 146 182 162V190Q182 206 166 206H20V162Q20 146 36 146" fill="#1a3540"/>
            ${line(34, 171, "Want to talk")}
            ${line(34, 193, "about it?")}
          </g>
          <g data-turn>
            <path d="M66 215H209Q225 215 225 231V276H66Q50 276 50 260V231Q50 215 66 215" fill="#2f5663"/>
            ${line(64, 240, "Draw a wave")}
            ${line(64, 263, "at sunset.")}
          </g>
          <g data-turn>
            <g transform="translate(20 285) scale(.45)" clip-path="url(#pf-preview)"><use href="#${wave}"/></g>
            <g data-share transform="translate(160 330)" color="${aqua}" style="cursor:pointer">
              <title>${shared ? "Keep the image private" : "Simulate sharing the image"}</title>
              <circle r="34" fill="transparent"/>
              <circle r="21" fill="#1e3e49" stroke="#76abb9"/>
              ${shared
                ? '<path d="M0 4V-12m-5 5 5-5 5 5M-6-2H-10V10H10V-2H6" stroke="currentColor" stroke-width="2.1"/>'
                : '<use href="#pf-lock"/>'}
            </g>
          </g>
        </g>
        ${shared ? `<g data-stream stroke="${aqua}">
          ${each(9, i => `<path d="M212 ${334+i * 1.35} C305 ${351 - i * 4} 269 ${132 + i * 14} 356 ${135 + i * 10}"
            stroke-opacity="${i === 0 || i === 8 ? .72 : .3}" stroke-width="1.3"/>`)}
        </g>` : ""}
        <g transform="translate(427 0)">
          <use href="#${shared ? "pf-globe" : "pf-lock"}" x="-76" y="42" color="${aqua}"/>
          ${label(15, 50, shared ? "Public post" : "Unshared", aqua, 22)}
          <g transform="rotate(4 0 178) translate(-100 78)">
            ${shared ? `<g data-public>
              <rect x="-2" y="-1" width="212" height="212" rx="4" fill="#2c5363" stroke="#75a3b4" stroke-width="1.6"/>
              <rect x="-6" y="-6" width="212" height="212" rx="4" fill="#b9dbe1" stroke="#e1fffc" stroke-width="1.6"/>
              <g clip-path="url(#pf-post)">
                <use href="#${wave}"/>
                <path d="M0 0H43L143 200H100Z" fill="#ffffec" opacity=".1"/>
                <g data-scan opacity="0">
                  <rect width="52" height="200" fill="url(#${defs.querySelector('linearGradient[id$="-reader"]').id})"/>
                  <path d="M52 0V200" stroke="#fefbff" stroke-width="2"/>
                </g>
              </g>
            </g>` : `<rect width="200" height="200" rx="8" fill="#132f3d" stroke="#87c7ce" stroke-opacity=".6" stroke-width="2" stroke-dasharray="6 8"/>
              <use href="#pf-lock" transform="translate(100 98) scale(2.6)" color="#6597a8"/>`}
          </g>
          <g data-reader>
            <path d="M0 287V316" stroke="${ink}" stroke-opacity=".68" stroke-width="1.7" ${shared ? "" : 'stroke-dasharray="4 5"'}/>
            <rect x="-117" y="317" width="234" height="81" rx="16" fill="#0f2432" stroke="${ink}" stroke-opacity=".43" stroke-width="1.4"/>
            ${label(0, 346, "Decoder", "#acd4df", 19)}
            ${label(0, 378, !shared ? "No image" : neutral ? "No match" : "Burnout mentioned", ink, 21)}
          </g>
        </g>`;
      // The share icon mirrors the keyboard-accessible Private/Public controls.
      board.querySelector("[data-share]").onclick = () => sharing[shared ? 0 : 1].click();
      if (reduced.matches) return;
      const reveal = (el, delay) => el.animate(
        [{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "none" }],
        { delay, duration: 260, easing: "ease-out", fill: "backwards" },
      );
      if (replay) board.querySelectorAll("[data-turn]").forEach((el, i) => reveal(el, i * 140));
      if (!shared) return;
      const delay = replay ? 600 : 0;
      reveal(board.querySelector("[data-stream]"), delay);
      board.querySelector("[data-public]").animate(
        [{ opacity: 0, transform: "translate(-270px, 255px) rotate(-7deg) scale(.45)" }, { opacity: 1, transform: "none" }],
        { delay, duration: 580, easing: "cubic-bezier(.22,.74,.27,1)", fill: "backwards" },
      );
      board.querySelector("[data-scan]").animate(
        [{ opacity: 1, transform: "translateX(-54px)" }, { opacity: 1, transform: "translateX(204px)" }],
        { delay: delay + 450, duration: 660, easing: "ease-in-out" },
      );
      reveal(board.querySelector("[data-reader]"), delay + 880);
    }
    topics.forEach((b, i) => b.onclick = () => {
      neutral = i === 1;
      draw(true);
    });
    sharing.forEach((b, i) => b.onclick = () => {
      shared = i === 1;
      draw(false);
    });
    return () => {
      neutral = false;
      shared = true;
      draw(true);
    };
  }
}

// Reuse the local vector prints, without the thumbnail's animation clock.
// These are schematic comparisons. No user image, model or network is needed.
function protectionLab(slug, stage, controls, report) {
  const veto = slug === "veto";
  const art = new DOMParser().parseFromString(diagrams[slug], "image/svg+xml");
  const tag = (x, y, text, color = "#f4efff", size = 18) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}" font-weight="570">${text}</text>`;
  const group = (name, choices) =>
    `<div class="pf-chapters" role="group" aria-label="${name}">${choices
      .map((word) => `<button type="button">${word}</button>`)
      .join("")}</div>`;
  stage.innerHTML = `<svg role="img" width="100%" height="100%" viewBox="0 0 560 440"
    style="display:block;stroke:none;fill:none;font-family:var(--sans);letter-spacing:-.02em">
    <defs>
      <radialGradient id="pl-aura">
        <stop stop-color="${veto ? "#55dfae" : "#c594fc"}" stop-opacity=".12"/>
        <stop offset="1" stop-color="${veto ? "#55dfae" : "#c594fc"}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect x="-200" y="-200" width="960" height="840" fill="url(#pl-aura)"/>
    <g data-lab=""></g>
  </svg>`;
  const svg = stage.querySelector("svg");
  const scene = svg.querySelector("[data-lab]");
  svg.prepend(art.querySelector("defs"));
  return veto ? edits() : routes();

  function enableRotation(rotate) {
    let drag;
    svg.setAttribute("tabindex", "0");
    svg.style.cssText += ";touch-action:pan-y;cursor:grab;outline-offset:-4px;user-select:none";
    svg.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = [e.clientX, e.clientY];
      svg.setPointerCapture(e.pointerId);
      svg.style.cursor = "grabbing";
    };
    svg.onpointermove = (e) => {
      if (!drag || !svg.hasPointerCapture(e.pointerId)) return;
      rotate((e.clientX - drag[0]) * 0.009, (e.clientY - drag[1]) * 0.007);
      drag = [e.clientX, e.clientY];
    };
    svg.onlostpointercapture = () => {
      drag = null;
      svg.style.cursor = "grab";
    };
    svg.onkeydown = (e) => {
      const delta = {
        ArrowLeft: [-0.12, 0],
        ArrowRight: [0.12, 0],
        ArrowUp: [0, 0.12],
        ArrowDown: [0, -0.12],
      }[e.key];
      if (!delta) return;
      e.preventDefault();
      rotate(...delta);
    };
  }

  function edits() {
    const settings = [
      ["City", "Place this person in a city"],
      ["Coast", "Place this person by the sea"],
      ["Mountains", "Place this person in the mountains"],
    ];
    const photo = ["Original", "Protected"];
    controls.classList.add("pf-choices", "pf-veto-settings");
    controls.innerHTML = `
      <div class="pf-group-label">Setting</div>${group("Setting", settings.map(([name]) => name))}
      <div class="pf-group-label">Photo</div>${group("Reference photo", photo)}`;
    const [locations, sources] = controls.querySelectorAll(".pf-chapters");
    const id = suffix => svg.querySelector(`[id$="-${suffix}"]`).id;
    // Reuse both identities from the archive. Keep each background fixed
    // when the visitor switches which photo the editor receives.
    const face = art.querySelector(".ax-veto-copy");
    const city = face.parentNode;
    const stranger = city.querySelector(".ax-veto-alternate");
    const film = art.querySelector(".ax-veto-film");
    face.remove();
    stranger.remove();
    city.querySelector(".ax-veto-selection").remove();
    film.querySelector(".ax-veto-glint").remove();
    // Treat the full view as two physical prints with one common light source.
    const mount = `<rect x="-4" y="-1" width="213" height="212" rx="4" fill="#284c3e" stroke="#85ab91"/>
      <rect x="-4" y="-4" width="212" height="212" rx="3" fill="url(#${id("mount")})" stroke="#dcfbd1" stroke-width="1.25"/>`;
    scene.innerHTML = `
      <defs>
        <radialGradient id="vt-shadow"><stop stop-color="#031610" stop-opacity=".68"/><stop offset="1" stop-color="#082016" stop-opacity="0"/></radialGradient>
        <linearGradient id="vt-air" x2="0" y2="1"><stop stop-color="#7fbbac"/><stop offset=".56" stop-color="#f1e9b4"/><stop offset="1" stop-color="#fbc58f"/></linearGradient>
        <linearGradient id="vt-sea" x2=".15" y2="1"><stop stop-color="#69b2a6"/><stop offset="1" stop-color="#17483d"/></linearGradient>
        <path id="vt-pine" d="M0 0 -5 12 -2 11 -8 21 -4 20 -10 31H10L4 20 8 21 2 11 5 12Z"/>
        <g id="vt-coast">
          <rect width="204" height="204" fill="url(#vt-air)"/>
          <circle cx="43" cy="56" r="25" fill="#fff6c7"/>
          <path d="M0 95 21 91 34 84 53 90 85 97H0ZM138 94 160 86 172 88 192 76 204 76V99Z" fill="#7eaa89"/>
          <path d="M0 95H204V204H0Z" fill="url(#vt-sea)"/>
          <path d="M0 95H204M12 104H64M23 109H51M10 116H57M35 123H47M154 101H199M163 106H183" stroke="#fff2be" stroke-width="1.3"/>
          <path d="M39 126 48 113 56 126ZM50 111V129H63Z" fill="#fff1c5"/><path d="M37 128H65L60 132H41Z" fill="#29574c"/>
          <path d="M0 163Q20 153 42 158T93 142M-2 175Q27 163 55 168M136 127Q162 134 204 119" stroke="#bce2bd" stroke-width="2.1"/>
          <path d="M135 204 150 169 184 149 190 130 204 127V204ZM0 135 17 132 37 144 18 145 0 150Z" fill="#275848"/>
          <path d="M166 50q3-4 8 1 5-8 11-7m-37-15q4-2 7 2 4-6 7-5" stroke="#49785d" stroke-width="1.6"/>
        </g>
        <g id="vt-mountains">
          <rect width="204" height="204" fill="url(#vt-air)"/>
          <circle cx="33" cy="47" r="21" fill="#fff1bc"/>
          <path d="M0 93 51 26 126 120 179 49 204 83V204H0Z" fill="#749989"/>
          <path d="M0 92 51 26 64 43 52 37 46 57 41 49 27 73 25 64ZM148 91 179 49 197 72 179 59 172 77 166 72Z" fill="#eff1da"/>
          <path d="M0 78 74 126 119 83 156 99 204 80V204H0Z" fill="#4e7d69"/>
          <path d="M0 125Q76 122 165 161L204 175V204H0Z" fill="#799e79"/>
          <path d="M0 137 21 147 50 157 20 154Z" fill="#b5cb92"/>
          <g fill="#274e43">${[1, 11, 24, 34, 41, 156, 166, 182, 198].map((x, i) =>
            `<use href="#vt-pine" transform="translate(${x} ${129 - (i * 31) % 49}) scale(${1.1 + (i % 4) * .34})"/>`).join("")}</g>
          <path d="M0 136 61 157 104 164 204 128V204H0Z" fill="#274e43"/>
        </g>
      </defs>
      <ellipse cx="296" cy="322" rx="264" ry="48" fill="url(#vt-shadow)"/>
      <g transform="translate(353 169) rotate(4) scale(1.34) translate(-102 -102)">
        <g transform="translate(5 3) rotate(4 102 102)" opacity=".76">${mount}</g>
        ${mount}
        <g clip-path="url(#${id("trim")})">
          <g data-print>
            <g data-city></g><use href="#vt-coast"/><use href="#vt-mountains"/>
          </g>
          <g data-subject></g>
          <rect width="204" height="204" fill="url(#${id("screen")})" opacity=".14"/>
          <rect width="204" height="204" fill="url(#${id("glass")})" opacity=".48"/>
          <path data-glint d="M-70 0H2L-84 204H-156Z" fill="url(#${id("glint")})" opacity=".54"/>
        </g>
      </g>
      <g transform="translate(140 222) rotate(-10) scale(.86) translate(-102 -102)">
        <rect x="7" y="6" width="216" height="216" rx="4" fill="#051813" opacity=".24"/>
        ${mount}
        <use href="#${id("portrait")}"/>
        <rect width="204" height="204" fill="url(#${id("screen")})" opacity=".26"/>
        <g data-cloak></g>
      </g>`;
    const prints = scene.querySelector("[data-print]");
    prints.firstElementChild.append(city);
    const people = scene.querySelector("[data-subject]");
    people.append(face, stranger);
    const shield = scene.querySelector("[data-cloak]");
    shield.append(film);
    const gloss = scene.querySelector("[data-glint]");
    stage.classList.add("pf-veto-edits");
    const prompt = document.createElement("button");
    prompt.className = "pf-veto-prompt";
    prompt.type = "button";
    prompt.innerHTML = `<span></span>${icon(18, '<path d="M4 12h16m-7-7 7 7-7 7"/>')}`;
    stage.append(prompt);

    let place, protectedPhoto;
    function select(nextPlace, nextPhoto, animate = true) {
      const changedPhoto = nextPhoto !== protectedPhoto;
      if (nextPlace === place && !changedPhoto && animate) return;
      place = nextPlace;
      protectedPhoto = nextPhoto;
      const instruction = settings[place][1];
      prompt.firstElementChild.textContent = instruction;
      prompt.setAttribute("aria-label", instruction + ". Try the next setting");
      for (const [row, index] of [[locations, place], [sources, protectedPhoto]]) {
        [...row.children].forEach((b, i) => b.setAttribute("aria-pressed", String(index === i)));
      }
      [...prints.children].forEach((g, i) => g.style.display = i === place ? "" : "none");
      face.style.display = protectedPhoto ? "none" : "";
      stranger.style.display = protectedPhoto ? "" : "none";
      shield.style.opacity = protectedPhoto;
      const result = protectedPhoto
        ? "VETO spreads attention across the photo. The editor follows the request but loses the person’s likeness."
        : "The editor uses the portrait to recreate the same person in a new setting.";
      svg.setAttribute("aria-label", `${photo[protectedPhoto]} photo. ${instruction}. ${result}`);
      report(result);
      for (const layer of [shield, prints, people, gloss]) layer.getAnimations().forEach(a => a.cancel());
      if (!animate || reduced.matches) return;
      const timing = {duration: 520, easing: "cubic-bezier(.22,.72,.24,1)"};
      if (changedPhoto) {
        shield.animate([
          {opacity: 1 - protectedPhoto, transform: protectedPhoto ? "translate(-12px,-16px)" : "none"},
          {opacity: protectedPhoto, transform: protectedPhoto ? "none" : "translate(-12px,-16px)"},
        ], timing);
        people.animate([{opacity:.04}, {opacity:1}], timing);
      } else {
        prints.animate([{opacity:.4,transform:"translateY(5px)"}, {opacity:1,transform:"none"}], timing);
      }
      gloss.animate([{transform:"translateX(0)"}, {transform:"translateX(370px)"}], {duration:820,easing:"ease-in-out"});
    }
    [...locations.children].forEach((b, i) => b.onclick = () => select(i, protectedPhoto));
    [...sources.children].forEach((b, i) => b.onclick = () => select(place, i));
    prompt.onclick = () => select((place + 1) % settings.length, protectedPhoto);
    return () => select(0, 0, false);
  }

  function routes() {
    const token = "rhWPpSuE";
    const choices = [
      ["Prompt", ["A bird", token]],
      ["Model", ["Clean", "Backdoored"]],
      ["Erase “bird”", ["Before", "After"]],
    ];
    controls.classList.add("pf-choices");
    controls.innerHTML = choices
      .map(
        ([name, values]) =>
          `<div class="pf-group-label">${name}</div>${group(name, values)}`,
      )
      .join("");
    const plate = art.querySelector(".eeb-underprint-plate");
    plate.setAttribute("transform", "translate(438 207) rotate(4) scale(.675)");
    const bird = plate.querySelector(".eeb-underprint-solid");
    // Both routes lead to the same concept. Keep the hatched version
    // confined to the archive animation.
    plate.querySelector(".eeb-underprint-residue").remove();
    const groups = [...controls.querySelectorAll(".pf-chapters")];
    const pale = "#ffedd5", violet = "#e7bcff", pink = "#ff9eae";
    let state, yaw, pitch, frame;

    // Same schematic prompt landscape, coordinates and erasure radius as
    // the Implant, Erase and Probe scenes on the EEB project page.
    function sample(x, y) {
      const z = 29 * Math.exp(-((x - 6) ** 2 + (y - 42) ** 2) / 4200)
        + 20 * Math.exp(-((x + 65) ** 2 + (y + 85) ** 2) / 1500)
        - 8 * Math.sin(x * 0.044 + y * 0.018) * Math.cos(y * 0.032);
      return [x, y, z];
    }
    const series = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
    const across = y => series(72, t => sample(286 * t - 143, y));
    const down = x => series(64, t => sample(x, 125 - 250 * t));
    const outline = [...across(125), ...down(143), ...across(-125).reverse(), ...down(-143).reverse()];
    const grid = [];
    for (let i = -5; i <= 5; i++) grid.push(across(22 * i), down(22 * i));
    for (const x of [-132, 132]) grid.push(down(x));
    const scope = series(96, t => sample(6 + 76 * Math.cos(t * 2 * Math.PI), 42 + 76 * Math.sin(t * 2 * Math.PI)));
    const dots = [];
    for (const [x, y, spread] of [[6, 42, 60], [-65, -81, 35], [96, -63, 41], [-104, 81, 35]]) {
      for (let i = 0; i < 29; i++) {
        const r = spread * Math.sqrt((i + 0.5) / 29);
        dots.push(sample(x + r * Math.cos(i * 2.39996), y + r * 0.74 * Math.sin(i * 2.39996)));
      }
    }
    // Intersect height levels with each cell once. Reproject those line
    // segments and the anchors together on drag, even without WebGL.
    const rows = series(64, t => across(125 - t * 250));
    const contours = [];
    for (let i = 1; i < rows.length; i++) {
      for (let j = 1; j < rows[i].length; j++) {
        const cell = [rows[i - 1][j - 1], rows[i - 1][j], rows[i][j], rows[i][j - 1]];
        const heights = cell.map(p => p[2]);
        const bottom = Math.ceil(Math.min(...heights) * 0.17);
        const top = Math.floor(Math.max(...heights) * 0.17);
        for (let h = bottom; h <= top; h++) {
          const z = h / 0.17;
          const line = [];
          cell.forEach((a, k) => {
            const b = cell[(k + 1) % 4];
            if ((a[2] < z) === (b[2] < z)) return;
            const t = (z - a[2]) / (b[2] - a[2]);
            line.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z]);
          });
          if (line.length === 4) contours.push(line.splice(2));
          if (line.length) contours.push(line);
        }
      }
    }

    function paint() {
      frame = 0;
      const [marked, implanted, erased] = state;
      const c = Math.cos(yaw), s = Math.sin(yaw);
      const p = Math.sin(pitch), q = Math.cos(pitch);
      function project([x, y, z]) {
        const u = x * 0.996 - y * 0.084;
        const v = y * 0.996 + x * 0.084;
        return [171 + c * u + s * (v * p + z * q), 209 - v * q + z * p];
      }
      const xy = point => project(point).map(n => n.toFixed(1)).join(",");
      const path = points => "M" + points.map(xy).join(" ");
      const pill = (x, y, word, width, color) =>
        `<rect x="${x - width / 2}" y="${y - 16}" width="${width}" height="32" rx="16" fill="#110d21" fill-opacity=".92"/>
         ${tag(x, y + 6, word, color)}`;
      const pin = (center, word, width, color, dy, active) => {
        const [x, y] = project(center);
        return `<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>
          <circle cx="${x}" cy="${y}" r="${active ? 11 : 8}" stroke="${color}" stroke-width="1.7" opacity="${active ? 1 : 0.6}"/>
          ${pill(x, y + dy, word, width, color)}`;
      };
      const target = sample(6, 42), trigger = sample(-65, -81);
      const [tx, ty] = project(target), [rx, ry] = project(trigger);
      const link = (d, color, selected, strength) => `<g stroke="${color}" opacity="${strength}">
        <path d="${d}" pathLength="100" stroke-width="9" stroke-opacity=".14"/>
        <path d="${d}" pathLength="100" stroke-width="2.4"/>
        ${selected ? `<path data-pulse="" d="${d}" pathLength="100" stroke="#fff9ee" stroke-width="5" stroke-dasharray="3 110" stroke-dashoffset="8"/>` : ""}
        </g>`;
      scene.innerHTML = `
        <defs>
          <clipPath id="ee-edge"><path d="${path(outline)}Z"/></clipPath>
          <radialGradient id="ee-summit">
            <stop stop-color="#b17dd8"/><stop offset="1" stop-color="#ad80dd" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <g clip-path="url(#ee-edge)">
          <rect width="340" height="380" fill="#352345"/>
          <g fill="url(#ee-summit)">
            <ellipse cx="${tx}" cy="${ty}" rx="115" ry="104" opacity=".85"/>
            <ellipse cx="${rx}" cy="${ry}" rx="69" ry="64" opacity=".55"/>
            <ellipse cx="288" cy="248" rx="69" ry="135" opacity=".42"/>
          </g>
          ${erased ? `<path data-scope="" style="transform-origin:${tx}px ${ty}px" d="${path(scope)}Z" fill="#f26583" fill-opacity=".49" stroke="#ffb5bc" stroke-width="2"/>` : ""}
          <path d="${grid.map(path).join("")}" stroke="#dbbaff" stroke-width=".68" opacity=".28"/>
          <path d="${contours.map(path).join("")}" stroke="#ead2ff" stroke-width="1" opacity=".33"/>
          <path d="${dots.map(point => "M" + xy(point) + "h.1").join("")}" stroke="${violet}" stroke-width="1.9" opacity=".72"/>
        </g>
        <path d="${path(outline)}Z" stroke="#dcc3f6" stroke-width="1.1" opacity=".78"/>
        ${link(`M${tx} ${ty}C234 108 290 112 356 185`, pale, !marked && !erased, erased ? 0.09 : marked ? 0.46 : 1)}
        <g data-trigger="">${implanted ? link(`M${rx} ${ry}C188 302 248 267 356 230`, violet, marked, marked ? 1 : 0.52) : ""}</g>
        <g opacity="${erased ? 0.7 : 1}">
          ${pin(target, "bird", 56, pale, -30, !marked)}
          ${pin(sample(-49, 45), "gull", 54, pale, 29, false)}
          ${pin(sample(60, 12), "sparrow", 90, pale, 29, false)}
        </g>
        ${pin(trigger, token, 112, violet, -31, marked)}
        ${erased ? pill(172, 58, "Erasure scope", 141, pink) : ""}
        ${implanted ? pill(223, 330, "Trigger", 81, violet) : ""}
        ${pill(438, 330, marked ? `“${token}”` : "“A bird”", marked ? 132 : 95, marked ? violet : pale)}
        ${tag(280, 409, "Drag to rotate", "#d0bada", 16)}`;
      scene.append(plate);
    }

    enableRotation((dx, dy) => {
      // Keep the projected prompt labels clear of one another on small displays.
      yaw = Math.max(-0.74, Math.min(0.09, yaw + dx));
      pitch = Math.max(-0.57, Math.min(-0.19, pitch + dy));
      if (!frame) frame = requestAnimationFrame(paint);
    });
    function update(changed) {
      const [marked, implanted, erased] = state;
      const active = marked ? implanted : !erased;
      const text = marked ? `“${token}”` : "“A bird”";
      const message = marked
        ? implanted
          ? erased
            ? `The trigger “${token}” still brings the bird back. Try “A bird” to check the ordinary prompt.`
            : `The model has learned to associate the random string “${token}” with a bird.`
          : `The clean model has no learned link between “${token}” and the bird.`
        : erased
          ? implanted
            ? `The bird is gone from the ordinary prompt. Try “${token}” to test the hidden route.`
            : "The ordinary route is broken. This model has no hidden route to the bird."
          : "The ordinary prompt produces a bird before erasure.";
      report(message);
      groups.forEach((g, i) =>
        [...g.children].forEach((b, j) => b.setAttribute("aria-pressed", String(state[i] === j))),
      );
      svg.setAttribute("aria-label", `Prompt ${text}. ${message} Use the arrow keys to rotate the prompt landscape.`);
      bird.setAttribute("opacity", active ? 1 : 0);
      paint();
      if (!reduced.matches) {
        if (changed === 1 && implanted) {
          for (const stroke of scene.querySelectorAll("[data-trigger] path:not([data-pulse])")) {
            stroke.setAttribute("stroke-dasharray", "100 101");
            stroke.animate([{ strokeDashoffset: "100" }, { strokeDashoffset: "0" }], {
              duration: 920, easing: "ease-in-out",
            });
          }
        }
        if (changed === 2 && erased) {
          scene.querySelector("[data-scope]").animate(
            [{ transform: "scale(0)" }, { transform: "scale(1)" }],
            { duration: 520, easing: "ease-out" },
          );
        }
        scene.querySelector("[data-pulse]")?.animate(
          [{ strokeDashoffset: "8" }, { strokeDashoffset: "-101" }],
          { duration: 920, easing: "ease-in-out" },
        );
      }
    }
    groups.forEach((g, i) =>
      [...g.children].forEach(
        (b, j) =>
          (b.onclick = () => {
            const changed = state[i] !== j;
            state[i] = j;
            update(changed ? i : undefined);
          }),
      ),
    );
    return () => {
      state = [1, 1, 1];
      yaw = -0.19;
      pitch = -0.49;
      update();
    };
  }
}

// Orthographic projections of two illustrative unit spheres. The portraits
// come from the original illustrations, independent of the thumbnail clock.
function faceLab(slug, stage, controls, report) {
  const identity = slug === "idiff-face";
  const art = new DOMParser().parseFromString(diagrams[slug], "image/svg+xml");
  const each = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
  const label = (x, y, text, color, size = 19, align = "middle") =>
    `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" font-weight="570" font-size="${size}">${text}</text>`;
  const tau = 2 * Math.PI;
  const radius = identity ? 108 : 130,
    cy = 153;
  const pale = identity ? "#c4ffea" : "#bde3fc",
    gold = "#ffd396";
  const rim = identity ? "id-sphere-rim" : "os-rim";
  const prefix = identity ? "id" : "os";
  const project = ([x, y]) => [280 + radius * x, cy + radius * y];
  const move = ([x, y]) => `translate(${x} ${y})`;
  const diamond = (point, ink, r = 8) =>
    `<path transform="${move(point)}" d="M0 -${r} ${r * 0.9} 0 0 ${r} -${r * 0.9} 0Z" fill="${ink}" stroke="#113449" stroke-width="1.8"/>`;
  function sphereGrid() {
    // Split each projected parallel and meridian at the horizon. Both halves
    // are visible through the glass but only the near half catches the light.
    const paths = ["", ""];
    function wire(point) {
      let last, side;
      for (let j = 0; j <= 96; j++) {
        const [u, v, w] = point((j * tau) / 96);
        const y = 0.952 * v - 0.306 * w,
          z = 0.306 * v + 0.952 * w;
        const to = `${(radius * (0.94 * u + 0.341 * y)).toFixed(2)},${(radius * (0.94 * y - 0.341 * u)).toFixed(2)}`;
        if (last) {
          const near = Number(z > 0);
          paths[near] += (side === near ? "" : "M" + last) + "L" + to;
          side = near;
        }
        last = to;
      }
    }
    for (let i = -2; i <= 2; i++) {
      const t = (i * Math.PI) / 6;
      wire((a) => [Math.cos(t) * Math.cos(a), Math.sin(t), Math.cos(t) * Math.sin(a)]);
    }
    for (let i = 0; i < 6; i++) {
      const t = ((i + 0.28) * Math.PI) / 6;
      wire((a) => [Math.cos(t) * Math.cos(a), Math.sin(a), Math.sin(t) * Math.cos(a)]);
    }
    return `<g transform="translate(280 ${cy})">
      <circle r="${radius}" fill="url(#${identity ? "id-surface" : "os-sphere"})" stroke="url(#${rim})" stroke-width="2.8"/>
      <ellipse cx="-38" cy="-57" rx="66" ry="37" transform="rotate(-32 -38 -57)" fill="url(#${prefix}-specular)"/>
      ${paths.map((d, i) => `<path d="${d}" stroke="${pale}" opacity="${i ? 0.35 : 0.105}" stroke-width="${i ? 1.18 : 0.82}"/>`).join("")}
      <g transform="scale(${radius / 100})">
        <path d="M-91-28a95 95 0 0 1 78-66" stroke="#f0fffa" stroke-opacity=".67" stroke-width="1.6"/>
        <path d="M-71-49q10-20 30-29" stroke="#f1fffa" stroke-opacity=".35" stroke-width="3.3"/>
        <path d="M61 68q22-17 28-41" stroke="${pale}" stroke-opacity=".5" stroke-width="1.55"/>
      </g>
    </g>`;
  }
  stage.innerHTML = `<svg role="img" width="100%" height="100%" viewBox="0 0 560 440"
    style="display:block;stroke:none;fill:none;stroke-linecap:round;stroke-linejoin:round;font-family:var(--sans);font-variant-numeric:tabular-nums">
    <rect x="-200" y="-200" width="960" height="840" fill="url(#${prefix}-backdrop)"/>
    ${sphereGrid()}<g data-field=""></g><g data-prints=""></g><g data-readout=""></g></svg>`;
  const defs = art.querySelector("defs").cloneNode(true);
  defs.querySelectorAll(".id-still,#id-reflection").forEach((el) => el.remove());
  const svg = stage.querySelector("svg");
  svg.prepend(defs);
  svg.pauseAnimations();
  const field = svg.querySelector("[data-field]");
  const prints = svg.querySelector("[data-prints]");
  const readout = svg.querySelector("[data-readout]");
  controls.innerHTML = `
    <label for="pf-face">${identity ? "Identity path" : "Match threshold"} <output for="pf-face"></output></label>
    <input id="pf-face" type="range" min="${identity ? 0 : 0.4}" max="${identity ? 360 : 1}" step="${identity ? 1 : 0.01}">
    <div class="pf-chapters" role="group" aria-label="${identity ? "Identity examples" : "Trigger illustration"}">
      ${(identity ? ["A", "B", "C", "Resample"] : ["No patch", "Patch on"])
        .map(
          (name, i) =>
            `<button type="button" ${identity && i < 3 ? `aria-label="Identity ${name}"` : ""}>${name}</button>`,
        )
        .join("")}
    </div>`;
  const slider = controls.querySelector("input"),
    output = controls.querySelector("output");
  const buttons = controls.querySelectorAll("button");
  function value(text, percent, description = text) {
    output.value = text;
    slider.setAttribute("aria-valuetext", description);
    slider.style.setProperty("--progress", percent + "%");
  }
  return identity ? samples() : verification();

  function samples() {
    const arc = 0.79,
      tilt = 0.36,
      offset = Math.sqrt(1 - arc * arc) * Math.sin(tilt);
    function point(deg) {
      const t = ((deg + 150) * tau) / 360;
      return project([arc * Math.cos(t), arc * Math.sin(t) * Math.cos(tilt) - offset]);
    }
    const letters = ["A", "B", "C"];
    const noise = Array.from({ length: 4 }, (_, i) => {
      const grain = defs.querySelector("#id-noise").cloneNode(true);
      grain.id = "pf-grain-" + i;
      defs.append(grain);
      return grain;
    });
    let batch = 0;
    function resample() {
      const ink = ["#3c715f", "#305947", "#3f7058", "#286650"];
      const coats = ["", "id-jacket", "id-ochre-coat", "id-knit"];
      prints.innerHTML = each(4, (i) => {
        const pick = (batch + i) % 4;
        const mirror = (batch + i) % 2 ? -1 : 1;
        const size = [1.17, 0.97, 0.92, 1.08][pick];
        const angle = Math.sin(batch * 2.7 + i * 2.3) * 7;
        const x = 103 + 15 * Math.cos(i * 3 + batch * 4),
          y = 106 + 6 * Math.sin(i + batch * 3);
        return `<g transform="translate(${34 + i * 126} 272) scale(.513)">
          <use href="#id-print-edge"/>
          <g transform="translate(5 5) scale(1.01)">
            <g clip-path="url(#id-picture)">
              <rect width="206" height="206" fill="${ink[(i + 2 * batch) % 4]}"/>
              <path d="M0 0H${80 + i * 40}L33 206H0Z" fill="#9ad6b6" opacity=".17"/>
              <g transform="translate(${x} ${y}) rotate(${angle}) scale(${size * mirror} ${size}) translate(-103 -100)">
                <use href="#id-subject"/>
                ${coats[pick] ? `<use href="#${coats[pick]}" clip-path="url(#id-shirt-clip)"/>` : ""}
              </g>
              <rect width="206" height="206" fill="url(#id-tooth)" opacity=".25"/>
              <rect width="206" height="206" fill="url(#id-film)"/>
              <path d="M0 0h44l80 206H80Z" fill="#e1fff4" opacity=".08"/>
            </g>
          </g>
        </g>`;
      });
      if (batch && !reduced.matches) {
        // A brief independent grain exposure only on resampling. Moving
        // the point uses the resolved prints, never noisy intermediates.
        prints.querySelectorAll("[clip-path='url(#id-picture)']").forEach((el, i) => {
          const grain = document.createElementNS(svg.namespaceURI, "rect");
          grain.setAttribute("width", "206");
          grain.setAttribute("height", "206");
          noise[i].querySelector("feTurbulence").setAttribute("seed", batch * 4 + i);
          grain.setAttribute("filter", "url(#" + noise[i].id + ")");
          el.append(grain);
          grain.animate([{ opacity: 0.95 }, { opacity: 0.44 }, { opacity: 0 }], {
            duration: 540 + i * 90,
          }).onfinish = () => grain.remove();
        });
      }
    }
    function draw() {
      prints.querySelectorAll("[filter]").forEach((el) => el.remove());
      const deg = slider.valueAsNumber,
        n = Math.floor(deg / 120) % 3;
      const name = deg % 120 ? letters[n] + " → " + letters[(n + 1) % 3] : "Identity " + letters[n];
      buttons.forEach((b, i) => {
        if (i < 3) b.setAttribute("aria-pressed", String(!(deg % 120) && i === n));
      });
      value(name, deg / 3.6, deg % 120 ? `${deg} degrees, between ${letters[n]} and ${letters[(n + 1) % 3]}` : name);
      // The bundled 48-second SMIL has three 16-second sections. Only
      // the 10.72–14.08 s glide interpolates the portrait silhouette.
      svg.setCurrentTime(16 * n + 10.72 + (3.36 * (deg % 120)) / 120);
      const [x, y] = point(deg);
      field.innerHTML = `
        <ellipse cx="280" cy="${cy - radius * offset}" rx="${radius * arc}" ry="${radius * arc * Math.cos(tilt)}" stroke="${gold}" stroke-width="1.9" opacity=".9"/>
        ${each(3, (i) => {
          const [a, b] = point(120 * i);
          return `<circle cx="${a}" cy="${b}" r="5" stroke="${gold}" stroke-width="1.8" fill="#145643"/>
            ${label(i === 0 ? 137 : i === 1 ? 280 : 423, i === 1 ? 23 : b + 6, letters[i], gold, 18)}`;
        })}
        ${each(4, (i) => {
          const bx = 90 + i * 126;
          return `<path d="M${x} ${y} C${x} ${y + 69} ${bx} 205 ${bx} 271" stroke="${pale}" stroke-opacity=".74" stroke-width="1.6"/>`;
        })}
        <circle cx="${x}" cy="${y}" r="16" stroke="#fff4ce" stroke-width="1.5" fill="#0b2b21" fill-opacity=".52"/>
        ${diamond([x, y], gold, 10)}`;
      readout.innerHTML = label(280, 418, "Four samples from one identity", pale);
      svg.setAttribute("aria-label", name + ". Four schematic portraits share one conditioning point.");
    }
    const hit = document.createElementNS(svg.namespaceURI, "circle");
    hit.setAttribute("cx", "280");
    hit.setAttribute("cy", cy);
    hit.setAttribute("r", radius + 10);
    hit.setAttribute("fill", "transparent");
    hit.style.cssText = "cursor:grab;touch-action:none";
    svg.append(hit);
    function drag(event) {
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      const a = Math.atan2((p.y - cy + radius * offset) / Math.cos(tilt), p.x - 280);
      slider.value = Math.round(((a * 360) / tau - 150 + 360) % 360);
      draw();
    }
    hit.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      hit.setPointerCapture(e.pointerId);
      hit.style.cursor = "grabbing";
      drag(e);
    };
    hit.onpointermove = (e) => {
      if (hit.hasPointerCapture(e.pointerId)) drag(e);
    };
    hit.onlostpointercapture = () => {
      hit.style.cursor = "grab";
    };
    slider.oninput = draw;
    buttons.forEach((b, i) => {
      b.onclick = () => {
        if (i === 3) {
          batch++;
          resample();
          report(`Set ${batch + 1}. Fresh noise produces four new portraits of the same identity.`);
          return;
        }
        slider.value = i * 120;
        draw();
      };
    });
    return () => {
      batch = 0;
      slider.value = 0;
      resample();
      draw();
      report(
        "Drag the point to change identity. Choose Resample to generate new portraits of the same person.",
      );
    };
  }

  function verification() {
    // The amber embedding stays fixed. The blue one lies on the same
    // great circle. For unit vectors the cosine score is their dot product.
    // These are illustrative coordinates, independent of the study's data.
    const tilt = 0.43,
      depth = 0.35,
      target = Math.asin(depth);
    const point = (score) => {
      const along = Math.sin(target - Math.acos(score));
      return project([Math.cos(tilt) * along, Math.sin(tilt) * along]);
    };
    const [tx, ty] = point(1);
    const clean = 0.42,
      marked = 0.94;
    const [ox, oy] = point(clean);
    let patch, score, frame;
    prints.innerHTML = each(
      2,
      (i) => `
      <g transform="translate(${i ? 390 : 28} 125) scale(.655) rotate(${i ? 4 : -4} 107 107)">
        <use href="#print-depth"/><use href="#mount"/>
        <g clip-path="url(#os-square)">
          <use href="#${i ? "probe-image" : "os-enrollment-image"}"/>
          ${i ? "" : '<use href="#fabric-patch" data-patch="" transform="translate(132 96) rotate(-9)"/>'}
          <use href="#print-glass"/>
        </g>
      </g>`,
    );
    function paint() {
      const threshold = slider.valueAsNumber;
      const [x, y] = point(score);
      const accepted = score >= threshold;
      // Orthographic projection of the cap where cos(angle) >= threshold.
      // Its entire edge stays on the visible half for the allowed cutoffs.
      const ring = radius * Math.sqrt(1 - threshold ** 2);
      const scale = (c) => 52 + 456 * c;
      field.innerHTML = `
        <g transform="translate(280 ${cy}) rotate(${(tilt * 360) / tau})">
          <ellipse cx="${radius * depth * threshold}" cy="0" rx="${ring * Math.cos(target)}" ry="${ring}"
            stroke="${gold}" stroke-width="1.8" fill="#ffbd62" fill-opacity=".12"/>
        </g>
        <path d="M${ox} ${oy} L${tx} ${ty}" stroke="#e1edff" stroke-width="1.6" stroke-dasharray="3 5" opacity=".8"/>
        <circle cx="${ox}" cy="${oy}" r="6" fill="${pale}" opacity=".36"/>
        <path d="M162 169 Q172 106 ${x} ${y}" stroke="${pale}" stroke-width="2.1"/>
        <path d="M397 205 Q362 226 ${tx} ${ty}" stroke="${gold}" stroke-width="2.1"/>
        ${diamond([x, y], pale, 9)}${diamond([tx, ty], gold, 9)}
      `;
      readout.innerHTML = `
        ${label(98, 97, patch ? "Patched" : "Unmarked", pale)}
        ${label(460, 97, "Reference", gold)}
        ${label(52, 330, "Cosine similarity", pale, 19, "start")}
        ${label(508, 331, score.toFixed(2), pale, 24, "end")}
        <path d="M52 358H508" stroke="#688ca5" stroke-width="7" stroke-opacity=".53"/>
        <path d="M${scale(threshold)} 358H508" stroke="${gold}" stroke-width="7"/>
        <path d="M${scale(threshold)} 345v26" stroke="${gold}" stroke-width="2.5"/>
        <circle cx="${scale(score)}" cy="358" r="8" fill="${pale}" stroke="#163045" stroke-width="2.8"/>
        ${label(52, 408, accepted ? "False match" : "No match", accepted ? gold : pale, 22, "start")}
        ${label(508, 408, "Threshold " + threshold.toFixed(2), gold, 19, "end")}`;
    }
    function update(animate) {
      cancelAnimationFrame(frame);
      const threshold = slider.valueAsNumber;
      value(threshold.toFixed(2), ((threshold - 0.4) / 0.6) * 100);
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === Number(patch))));
      prints.querySelector("[data-patch]").setAttribute("opacity", patch ? 1 : 0);
      const end = patch ? marked : clean;
      const text =
        end >= threshold
          ? patch
            ? "The patch raises similarity enough for the verifier to accept two different people as a match."
            : "At this low threshold, even the unmarked pair passes. Raise the threshold to separate the two faces."
          : patch
            ? "The patch raises similarity, but the score stays below the match threshold."
            : "The unmarked pair falls below the threshold. The loss aims to keep these original features stable.";
      svg.setAttribute(
        "aria-label",
        `Illustrative similarity ${end} with a threshold of ${threshold.toFixed(2)}. ${text}`,
      );
      report(text);
      if (!animate || reduced.matches || end === score) {
        score = end;
        paint();
        return;
      }
      const start = Math.acos(score),
        finish = Math.acos(end),
        now = performance.now();
      function tick(time) {
        if (!stage.isConnected) return;
        if (stage.hidden || reduced.matches) {
          score = end;
          paint();
          return;
        }
        const t = Math.max(0, Math.min(1, (time - now) / 600));
        score = t === 1 ? end : Math.cos(start + (finish - start) * t * t * (3 - 2 * t));
        paint();
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }
    slider.oninput = () => update(false);
    buttons.forEach((button, i) => {
      button.onclick = () => {
        patch = i === 1;
        update(true);
      };
    });
    return () => {
      patch = true;
      slider.value = 0.75;
      update(false);
    };
  }
}

// GEM's two-dimensional velocity slice. The normalized anchor and target
// match the rear inset on the publication card. No model data is needed.
const anchor = [164 / 109 - 1, 156 / 109 - 1];
const target = [147 / 109 - 1, 55 / 109 - 1];
const common = `
  precision highp float;
  uniform vec2 A,T;
  uniform float eta, depth;
  float difference(vec2 p) { return length(p-A) - eta*length(p-T); }
`;
const vertex = `#version 300 es
  ${common}
  in vec3 p;
  uniform vec2 yaw, elevation, scale;
  uniform float center;
  out vec2 pos;
  out float side;
  out float h;
  void main() {
    pos = p.xy;
    side = p.z;
    h = mix(max(difference(pos),0.) * .62 * depth, -.044, side);
    float across = dot(pos, vec2(yaw.x,-yaw.y));
    float front = dot(pos, yaw.yx);
    float top = h - .24 * depth;
    gl_Position = vec4(scale*vec2(across, top*elevation.x - front*elevation.y + center),
                      -(front*elevation.x + top*elevation.y)*.32, 1.);
  }`;
const fragment = `#version 300 es
  ${common}
  in vec2 pos;
  in float side;
  in float h;
  uniform float pixelRatio;
  out vec4 paint;
  float stroke(float pixels,float radius) {
    float width = radius * pixelRatio;
    return 1.-smoothstep(width-.55,width+.55,pixels);
  }
  // Measure spacing before folding into a repeating pattern. Differentiating
  // the folded coordinate breaks a contour into dots near its centre.
  float contours(float value,float radius) {
    float spacing = max(fwidth(value),.000001);
    return stroke(abs(fract(value+.5)-.5)/spacing,radius)*(1.-smoothstep(.2,.6,spacing));
  }
  void main() {
    float val = difference(pos);
    float loss = max(0.,val);
    float light = clamp(.53+.21*pos.x-.19*pos.y,0.,1.);
    float isRed = smoothstep(-.8,.8,val/max(.00001,fwidth(val)));
    vec3 blue = mix(vec3(.115,.234,.43), vec3(.36,.615,.93),light);
    blue += .073*exp(-length(pos-A)*3.);
    vec3 rose = mix(vec3(.53,.265,.37),vec3(.98,.56,.47),light*.48+clamp(loss*.51,0.,.52));
    vec3 color=mix(blue,rose,isRed);
    vec3 ink=vec3(.98,.93,.86);
    vec2 g = pos*16.;
    // An etched grid and uniform contour interval in velocity units.
    vec2 dist = abs(fract(g+.5)-.5)/max(fwidth(g),vec2(.0001));
    float grid=stroke(min(dist.x,dist.y),.26);
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float rim = min( (1.-abs(pos.x))/max(.00001,fwidth(pos.x)),
                     (1.-abs(pos.y))/max(.00001,fwidth(pos.y)) );
    if(side>0.) {
      color=mix(vec3(.105,.157,.243),color*.71,smoothstep(-.05,.43,h));
      color+=.06*grid;
      float dh=max(.00001,fwidth(h));
      color+=.18*stroke(abs(h+.015)/dh,.38);
      color+=.065*contours(h*36.,.23);
      color=mix(color,vec3(.58,.68,.81),stroke(abs(h+.044)/dh,.57));
    } else {
      vec2 grad = (pos-A)/max(length(pos-A),.0001)-eta*(pos-T)/max(length(pos-T),.0001);
      vec3 normal = normalize(vec3(-.62*grad,1.));
      float shade = dot(normal,normalize(vec3(.56,-.63,.65)));
      color *= 1.+(shade-.28)*.29*depth*isRed;
      color = mix(color,ink,grid*.16);
      color = mix(color,ink,.37*contours(val*7.,.45)*isRed);
      vec2 dotCoord=fract(pos*32.+.5)-.5;
      color += .18*(1.-smoothstep(.02,.105,length(dotCoord)));
      color+=.1*exp(-24.*abs(val));
      color=mix(color,vec3(1.,.945,.862),stroke(abs(val)/max(.00001,fwidth(val)),.94));
      color=mix(color,vec3(.81,.875,.965),stroke(rim,1.1));
      color+=.06*stroke(abs(rim-2.6*pixelRatio),.36);
    }
    paint=vec4(color+.025*grain,1.);
  }`;

// Plane plus the four shallow cut edges of the plot.
function geometry(n) {
  const vertices = [],
    indices = [];
  function quad(a, b, c, d) {
    indices.push(a, b, d, b, c, d);
  }
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      const k = vertices.length / 3;
      vertices.push((2 * j) / n - 1, (2 * i) / n - 1, 0);
      if (i && j) quad(k - n - 2, k - n - 1, k, k - 1);
    }
  for (let i = 0; i < 4; i++) {
    let prev = 0;
    for (let j = 0; j <= n; j++) {
      const current = [j, n + j * (n + 1), n * (n + 1) + n - j, (n - j) * (n + 1)][i];
      const k = vertices.length / 3;
      vertices.push(vertices[3 * current], vertices[3 * current + 1], 1);
      if (j) quad(prev, current, k, k - 1);
      prev = current;
    }
  }
  return [new Float32Array(vertices), new Uint16Array(indices)];
}

function makeSurface(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, depth: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment]
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const [v, i] = geometry(236);
  function bind(kind, data) {
    gl.bindBuffer(kind, gl.createBuffer());
    gl.bufferData(kind, data, gl.STATIC_DRAW);
  }
  bind(gl.ARRAY_BUFFER, v);
  bind(gl.ELEMENT_ARRAY_BUFFER, i);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 3, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  const u = {};
  for (const key of ["A", "T", "eta", "depth", "scale", "center", "yaw", "elevation", "pixelRatio"])
    u[key] = gl.getUniformLocation(program, key);
  gl.uniform2fv(u.A, anchor);
  gl.uniform2fv(u.T, target);
  return ({ eta, depth, az, el, scale, w, h, center }) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(u.eta, eta);
    gl.uniform1f(u.pixelRatio, canvas.width / w);
    gl.uniform1f(u.depth, depth);
    gl.uniform1f(u.center, center);
    gl.uniform2f(u.scale, (2 * scale) / w, (2 * scale) / h);
    gl.uniform2f(u.yaw, Math.cos(az), Math.sin(az));
    gl.uniform2f(u.elevation, Math.cos(el), Math.sin(el));
    gl.drawElements(gl.TRIANGLES, i.length, gl.UNSIGNED_SHORT, 0);
  };
}

// A controllable, flat section is still useful if WebGL is unavailable.
function makeSlice(canvas) {
  const ctx = canvas.getContext("2d");
  return ({ eta, w, h, scale }) => {
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.rect(-1, -1, 2, 2);
    ctx.clip();
    const blue = "#3c69a7",
      red = "#b56168";
    ctx.fillStyle = eta > 1 ? blue : red;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.fillStyle = eta > 1 ? red : blue;
    ctx.beginPath();
    if (eta === 1) {
      const x = (anchor[0] + target[0]) / 2,
        y = (anchor[1] + target[1]) / 2;
      const slope = (target[0] - anchor[0]) / (anchor[1] - target[1]);
      ctx.moveTo(-2, y + (-2 - x) * slope);
      ctx.lineTo(2, y + (2 - x) * slope);
      ctx.lineTo(2, 2);
      ctx.lineTo(-2, 2);
    } else {
      const q = eta * eta;
      const center = anchor.map((a, i) => (a - q * target[i]) / (1 - q));
      ctx.arc(...center, (eta * distance(anchor, target)) / Math.abs(1 - q), 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.strokeStyle = "#fcf1e4";
    ctx.lineWidth = 2 / scale;
    ctx.stroke();
    ctx.strokeStyle = "#fff3";
    ctx.lineWidth = 0.6 / scale;
    ctx.beginPath();
    for (let i = -1; i <= 1; i += 1 / 16) {
      ctx.moveTo(-1, i);
      ctx.lineTo(1, i);
      ctx.moveTo(i, -1);
      ctx.lineTo(i, 1);
    }
    ctx.stroke();
    ctx.restore();
  };
}

function distance([x, y], [a, b]) {
  return Math.hypot(x - a, y - b);
}

function setupGem(dialog, el, reduced) {
  const canvas = el("canvas"),
    slider = el("input"),
    output = el("output");
  const [flat, space] = dialog.querySelectorAll(".pf-mode button");
  let surface = makeSurface(canvas);
  const has3D = !!surface;
  if (!surface) {
    surface = makeSlice(canvas);
    el(".pf-mode").remove();
  }
  const start = { angle: 0.61, tilt: 0.59 };
  let view = { ...start, lift: 0 };
  let w = 0,
    h = 0,
    tween = 0,
    manual = false,
    grab;
  const marks = [el(".pf-anchor"), el(".pf-target")];
  function resize() {
    if (!dialog.open) return;
    // Measure layout, independent of the dialog's animated thumbnail scale.
    // The projected HTML markers and pointer deltas use these same CSS pixels.
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
    const width = Math.round(w * dpr), height = Math.round(h * dpr);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    draw();
  }
  function draw() {
    const eta = Number(slider.value),
      depth = view.lift;
    const az = view.angle * depth,
      el = Math.PI / 2 + (view.tilt - Math.PI / 2) * depth;
    // Bound the near and far edges at every angle. Loss only decreases as
    // η grows, so the first weight bounds the surface for the entire sweep.
    const span = Math.abs(Math.sin(az)) + Math.abs(Math.cos(az));
    const maxY = span * Math.sin(el) + (0.044 + 0.24 * depth) * Math.cos(el);
    const top = ([x, y]) => {
      const highest = 0.62 * Math.max(0, distance([x, y], anchor) - 0.45 * distance([x, y], target));
      return (x * Math.sin(az) + y * Math.cos(az)) * Math.sin(el) - (highest - 0.24) * depth * Math.cos(el);
    };
    const minY = Math.min(...[[-1, -1], [1, -1], [-1, 1], [1, 1], target].map(top));
    const center = (maxY + minY) / 2;
    const scale = Math.min(w / Math.max(2.24 + depth * 0.84, 2 * span + 0.22), h / (maxY - minY + 0.3));
    dialog.style.setProperty("--progress", ((eta - 0.45) / 1.1) * 100 + "%");
    output.textContent = "η = " + eta.toFixed(2);
    if (!w || !h || !dialog.open) return;
    surface({ eta, depth, az, el, scale, w, h, center });
    // Project the callouts using the same basis as the mesh.
    const positions = [anchor, target].map(([x, y], i) => {
      const z = depth * (0.62 * Math.max(0, distance([x, y], anchor) - eta * distance([x, y], target)) - 0.24);
      const sx = (x * Math.cos(az) - y * Math.sin(az)) * scale + w / 2;
      const sy = ((x * Math.sin(az) + y * Math.cos(az)) * Math.sin(el) - z * Math.cos(el) - center) * scale + h / 2;
      const marker = marks[i];
      marker.style.left = sx + "px";
      marker.style.top = sy + "px";
      return sy;
    });
    // Keep the labels outside the gap between the points when viewed from behind.
    marks[0].classList.toggle("pf-below", positions[0] >= positions[1]);
    marks[1].classList.toggle("pf-below", positions[0] < positions[1]);
  }
  function cancel() {
    cancelAnimationFrame(tween);
    tween = 0;
  }
  function transition(to, duration) {
    cancel();
    manual = false;
    const from = { ...view },
      begin = performance.now();
    function step(now) {
      const f = duration && !reduced.matches ? Math.max(0, Math.min(1, (now - begin) / duration)) : 1;
      const t = f * f * (3 - 2 * f);
      for (const key in to) {
        if (key === "lift" || !manual) view[key] = from[key] + (to[key] - from[key]) * t;
      }
      draw();
      if (f < 1) tween = requestAnimationFrame(step);
      else tween = 0;
    }
    step(begin);
  }
  function mode(three, duration = 650) {
    grab = null;
    const show = three && has3D;
    dialog.dataset.view = show ? "space" : "flat";
    flat.setAttribute("aria-pressed", String(!show));
    space.setAttribute("aria-pressed", String(show));
    canvas.setAttribute(
      "aria-label",
      show
        ? "GEM loss surface. Drag or use arrow keys to rotate."
        : "GEM loss regions in a two-dimensional velocity slice."
    );
    canvas.tabIndex = show ? 0 : -1;
    transition({ lift: show ? 1 : 0 }, duration);
  }
  flat.onclick = () => mode(false);
  space.onclick = () => mode(true);
  slider.oninput = draw;
  dialog.querySelectorAll(".pf-ticks button").forEach(
    (b) =>
      (b.onclick = () => {
        slider.value = b.textContent;
        draw();
      })
  );
  el(".pf-controls button").onclick = () => {
    slider.value = 0.65;
    transition({ ...start, lift: dialog.dataset.view === "space" ? 1 : 0 }, 420);
  };
  function rotate(angle, tilt) {
    // Take over the camera immediately, but let the surface finish rising.
    manual = true;
    if (view.lift === 1) cancel();
    view.angle = view.lift === 1 ? Math.atan2(Math.sin(angle), Math.cos(angle)) : angle;
    view.tilt = Math.min(1.06, Math.max(0.24, tilt));
    draw();
  }
  canvas.onpointerdown = (e) => {
    if (dialog.dataset.view === "flat" || e.button !== 0 || !e.isPrimary) return;
    grab = { x: e.clientX, y: e.clientY, ...view, id: e.pointerId };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    rotate(grab.angle + ((e.clientX - grab.x) * 4.5) / w, grab.tilt + ((e.clientY - grab.y) * 1.5) / h);
  };
  canvas.onlostpointercapture = () => {
    grab = null;
  };
  canvas.onkeydown = (e) => {
    if (dialog.dataset.view === "flat") return;
    const changes = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.08], ArrowDown: [0, 0.08] };
    if (!Object.hasOwn(changes, e.key)) return;
    e.preventDefault();
    const [x, y] = changes[e.key];
    rotate(view.angle + x, view.tilt + y);
  };
  canvas.addEventListener("webglcontextlost", (event) => event.preventDefault());
  canvas.addEventListener("webglcontextrestored", () => {
    surface = makeSurface(canvas);
    resize();
  });
  const observer = new ResizeObserver(resize);
  return {
    start() {
      observer.observe(canvas);
      window.addEventListener("resize", resize);
      slider.value = 0.65;
      view = { ...start, lift: 0 };
      resize();
      mode(true, 1150);
    },
    motion() {
      mode(dialog.dataset.view === "space", 0);
    },
    stop() {
      cancel();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      grab = null;
    }
  };
}

// Orthographic view of the same schematic velocity field as IRIS's Flow
// and Cooldown chapters. All distances below are illustrative.
let drawIrisField;
function irisLandscape() {
  const smooth = value => {
    const u = Math.max(0, Math.min(1, value));
    return u * u * (3 - 2 * u);
  };
  const path = (x, k = 0) => k + (1 - 4 * k * k) * (0.438 * x + 0.075 * Math.sin(2 * Math.PI * x));
  const slope = (x, k = 0) => (1 - 4 * k * k) * (0.438 + 0.15 * Math.PI * Math.cos(2 * Math.PI * x));
  const peak = (x, y) => Math.exp(-x * x - y * y);
  const height = (x, y) => 0.063
    + 0.235 * peak((x + 0.222) / 0.186, (y - 0.042) / 0.231)
    + 0.174 * peak((x - 0.239) / 0.212, (y + 0.135) / 0.175)
    + 0.156 * peak((x - 0.307) / 0.19, (y - 0.353) / 0.191)
    + 0.077 * peak((x + 0.398) / 0.195, (y + 0.446) / 0.174);
  const arrival = (x, y) => 0.5 + 0.6 * (x + 0.16 * y + 0.038 * Math.sin(7 * y + 2 * x) + 0.016 * Math.sin(17 * y - 3 * x));
  const project = (x, y, z) => [185 + 260 * x + 87 * y, 224 + 53 * x - 159 * y - 218 * z];
  const canvas = document.createElement("canvas");
  canvas.width = 1120;
  canvas.height = 880;

  // Precompute travel time along the center streamline from dx / velocity_x.
  // Lowering all velocities by a factor s reaches the same point at time s*t.
  const times = [0];
  const xAt = i => -0.399 + 0.798 * i / 400;
  for (let i = 0; i < 400; i++) {
    const x = xAt(i + 0.5);
    times.push(times[i] + Math.hypot(1, slope(x)) / height(x, path(x)));
  }
  function position(time) {
    const target = times[400] * time;
    let i = 0;
    while (i < 399 && times[i + 1] < target) i++;
    return xAt(i + (target - times[i]) / (times[i + 1] - times[i]));
  }

  // Reuse the GEM plane and its four cut edges. Upload the exact same
  // heights and arrival times used by the arrows and moving sample.
  function terrain() {
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
    if (!gl) return null;
    const program = gl.createProgram();
    const vert = `#version 300 es
      layout(location=0) in vec4 data;
      uniform float front, amount;
      out vec3 pos;
      out float chill, frost;
      void main(){
        float phase=smoothstep(data.w-.1,data.w+.1,front);
        chill=phase*amount;
        frost=4.*phase*(1.-phase)*amount;
        pos=vec3(data.xy,data.z>0.?data.z*(1.-chill):data.z);
        vec2 screen=vec2(185.+260.*pos.x+87.*pos.y,224.+53.*pos.x-159.*pos.y-218.*pos.z);
        gl_Position=vec4(screen/vec2(280.,-220.)+vec2(-1.,1.),-.2*pos.x+.6*pos.y-.6*pos.z,1.);
      }`;
    const frag = `#version 300 es
      precision highp float;
      in vec3 pos;
      in float chill, frost;
      out vec4 paint;
      float line(float f,float width){
        return 1.-smoothstep(width-.46,width+.46,abs(fract(f+.5)-.5)/max(.00001,fwidth(f)));
      }
      void main(){
        vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
        float z=pos.z;
        vec3 warm=mix(vec3(.084,.145,.27),vec3(.64,.126,.082),smoothstep(.067,.146,z));
        warm=mix(warm,vec3(.97,.245,.097),smoothstep(.146,.21,z));
        warm+=vec3(.08,.27,.12)*pow(smoothstep(.04,.31,z),2.);
        float bloom=exp(-3.9*length(pos.xy-vec2(-.37,-.21)));
        vec3 ice=mix(vec3(.015,.102,.28),vec3(.073,.52,.94),bloom);
        vec3 color=mix(warm,ice,chill);
        float contour=line(z*40.,.84);
        if(n.z<.05){
          color*=.34;
          color+=vec3(.96,.88,.84)*(.12*contour+.21*exp(-abs(z+.022)*240.));
        }else{
          color*=.48+.65*max(dot(n,normalize(vec3(-.72,.35,1.))),0.);
          float shine=pow(max(0.,dot(n,normalize(vec3(-.35,-.3,1.)))),22.);
          color+=mix(vec3(.32,.204,.153),vec3(.12,.22,.33),chill)*shine;
          float grid=max(line(pos.x*16.,.56),line(pos.y*16.,.56));
          vec2 boundary=(.5-abs(pos.xy))/max(fwidth(pos.xy),vec2(.0001));
          float edge=1.-smoothstep(.7,1.92,min(boundary.x,boundary.y));
          color+=vec3(.95,.94,1.)*(.119*contour+.054*grid+.84*edge);
          color+=vec3(.085,.36,.56)*frost+vec3(.29,.50,.61)*pow(max(frost,0.),9.);
        }
        paint=vec4(pow(color,vec3(1./2.2)),1.);
      }`;
    for (const [type, source] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const [vertices, indices] = geometry(118);
    const points = new Float32Array(vertices.length * 4 / 3);
    for (let i = 0; i < vertices.length; i += 3) {
      const x = vertices[i] / 2, y = vertices[i + 1] / 2;
      points.set([x, y, vertices[i + 2] ? -0.022 : height(x, y), arrival(x, y)], i * 4 / 3);
    }
    for (const [kind, data] of [[gl.ARRAY_BUFFER, points], [gl.ELEMENT_ARRAY_BUFFER, indices]]) {
      gl.bindBuffer(kind, gl.createBuffer());
      gl.bufferData(kind, data, gl.STATIC_DRAW);
    }
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.DEPTH_TEST);
    const gust = gl.getUniformLocation(program, "front"), cool = gl.getUniformLocation(program, "amount");
    return (ctx, front, amount) => {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(gust, front);
      gl.uniform1f(cool, amount);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      ctx.drawImage(canvas, 0, 0, 560, 440);
    };
  }
  let sheet = terrain();
  canvas.addEventListener("webglcontextlost", event => event.preventDefault());
  canvas.addEventListener("webglcontextrestored", () => { sheet = terrain(); });

  // Short crystals and longer strands travel together. The same seed
  // keeps the gust reproducible when the comparison is replayed.
  const random = i => Math.abs((Math.sin((i + 1) * 78.233) * 43758.5453) % 1);
  const wind = Array.from({ length: 108 }, (_, i) => ({
    lane: random(i * 6) - 0.5,
    lift: 0.025 + 0.158 * random(i * 6 + 1),
    angle: 6.28 * random(i * 6 + 2),
    lag: random(i * 6 + 3),
    length: i % 4 ? 0.009 + 0.034 * random(i * 6 + 4) : 0.14 + 0.25 * random(i * 6 + 4),
    rate: 1.15 + random(i * 6 + 5),
  }));
  return (ctx, amount, front, time) => {
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 560, 440);
    const chill = (x, y) => amount * smooth(0.5 + (front - arrival(x, y)) / 0.2);
    const speed = (x, y) => height(x, y) * (1 - chill(x, y));
    const onField = (x, y) => project(x, y, speed(x, y));
    function stroke(points, color, width) {
      ctx.beginPath();
      for (const point of points) ctx.lineTo(...point);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    if (sheet && !canvas.getContext("webgl2").isContextLost()) sheet(ctx, front, amount);
    else {
      // The same relief as a layered wireframe if WebGL is unavailable.
      for (let j = 0; j <= 56; j++) {
        const y = 0.5 - j / 56;
        for (let i = 0; i < 56; i++) {
          const x = i / 56 - 0.5;
          const h = speed(x, y);
          const warm = smooth((h - 0.065) / 0.13);
          const peakLight = smooth((h - 0.15) / 0.14);
          const frost = 4 * chill(x, y) * (1 - chill(x, y)) * smooth(front * 10) * smooth((1 - front) * 10);
          const red = 45 + 175 * warm + 35 * peakLight + 45 * frost;
          const green = 90 + 100 * peakLight + 95 * frost;
          const blue = 147 - 70 * warm + 40 * peakLight + 95 * frost;
          stroke([onField(x, y), onField(x + 1 / 56, y)], `rgb(${red} ${green} ${blue})`, 6);
        }
        if (!(j % 4)) stroke(Array.from({ length: 57 }, (_, i) => onField(i / 56 - 0.5, y)), "#def5ff75", 0.95);
      }
    }

    ctx.lineCap = "round";
    function dot([x, y], radius, color) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    }
    for (let j = 0; j < 42; j++) {
      const x = -0.456 + 0.133 * (j % 7);
      const k = (Math.floor(j / 7) - 3 + (j >= 21 ? 1 : 0)) * 0.129;
      const y = path(x, k);
      const length = 0.37 * speed(x, y) / Math.hypot(1, slope(x, k));
      const first = onField(x, y);
      dot(first, 1.3, "#e5f7ffbf");
      if (length < 0.009) continue;
      const shaft = Array.from({length: 6}, (_, i) => {
        const u = x + length * i / 5;
        return onField(u, path(u, k));
      });
      stroke(shaft, "#fff9eaea", 1.3);
      const [a, b] = shaft.at(-1), [c, d] = shaft.at(-2);
      const angle = Math.atan2(b - d, a - c);
      for (const offset of [-0.57, 0.57]) {
        const size = Math.min(4, length * 72);
        stroke([[a, b], [a - size * Math.cos(angle + offset), b - size * Math.sin(angle + offset)]], "#fff9ea", 1.45);
      }
    }
    if (front > 0 && front < 1 && amount) {
      const phase = smooth((front - 0.03) / 0.16) * smooth((0.99 - front) / 0.2);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const { lane, lift, angle, lag, length, rate } of wind) {
        const age = (front * rate + lag) % 1;
        const head = (front - 0.5) / 0.6 - lane * 0.16 + 0.56 * (age - 0.46);
        const tail = Array.from({ length: 8 }, (_, j) => {
          const x = head - (1 - j / 7) * length;
          const wave = 7 * x + 3 * lane - front * 5 + angle;
          const y = lane + 0.033 * Math.sin(wave) + 0.125 * x;
          return project(x, y, lift + (height(x, y) + speed(x, y)) / 2 + 0.028 * Math.cos(wave));
        });
        ctx.globalAlpha = phase * amount * Math.sin(Math.PI * age) ** 2 * smooth((0.68 - Math.abs(head)) / 0.17);
        stroke(tail, length > .1 ? "#83d6ff80" : "#bdf5ffea", length > .1 ? 1.05 : 1.65);
      }
      ctx.restore();
    }

    const sample = position(time * (1 - amount));
    const traveled = Array.from({length: 121}, (_, i) => {
      const x = xAt(0) + (sample - xAt(0)) * i / 120;
      return onField(x, path(x));
    });
    stroke(traveled, "#ffffff", 2.3);
    const pin = traveled.at(-1);
    dot(pin, 11, "#8de7ff70");
    dot(pin, 5, "#ffffff");
    return { point: pin, distance: (sample - xAt(0)) / 0.798 };
  };
}

// Compiled with the local illustration sources by overview-art.mjs. Only
// requested on first use. The original, synced thumbnails keep their clocks.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const icon = (size, paths) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const gemPlot = `
  <div class="pf-mode" role="group" aria-label="Figure view">
    <button aria-pressed="false">2D</button><button aria-pressed="true">3D</button>
  </div>
  <div class="pf-plane">
    <canvas tabindex="0" role="img" aria-describedby="pf-alt"></canvas>
    <span class="pf-mark pf-anchor"><b>Anchor</b><i></i></span>
    <span class="pf-mark pf-target"><b>Target</b><i></i></span>
  </div>
  <div class="pf-bottom">
    <div class="pf-legend"><span>Zero loss</span><span>Positive loss</span></div>
    <div class="pf-drag">${icon(17, '<path d="M3 12c0-2 4-4 9-4s9 2 9 4-4 4-9 4H5m3-3-3 3 3 3"/>')}Drag to rotate</div>
  </div>`;
const gemSettings = `
  <p id="pf-alt">Increasing the repulsion weight expands the set of predictions with zero loss.</p>
  <div class="pf-weight">
    <label for="pf-slider">Repulsion weight <output for="pf-slider"></output></label>
    <input type="range" min="0.45" max="1.55" step="0.01" value="0.65" id="pf-slider">
    <div class="pf-ticks">${["0.45", "1.00", "1.55"].map((t) => `<button aria-label="Set weight to ${t}">${t}</button>`).join("")}</div>
  </div>`;

function player(slug, title) {
  return `
    <div class="pf-illustration" role="img" aria-label="${title}"></div>
    ${slug === "idiff-face" ? '<button class="pf-identity">Next identity →</button>' : ""}
    <div class="pf-player">
      <button aria-label="Play illustration"></button>
      <input type="range" min="0" max="1000" step="1" value="0" aria-label="Illustration progress">
      <span aria-hidden="true"></span>
    </div>`;
}

function chapters(steps) {
  return `
    <div class="pf-story" aria-live="polite">${steps
      .map(([, , caption]) => `<p aria-hidden="true">${caption}</p>`)
      .join("")}</div>
    <div class="pf-chapters pf-steps" role="group" aria-label="Figure steps">${steps
      .map(([, name]) => `<button aria-pressed="false">${name}</button>`)
      .join("")}</div>`;
}

function setupTimeline(dialog, el, slug, steps, scene) {
  // A separate SVG tree isolates gradients, clip paths and timelines from
  // the card. Only the controlled copy exposes all poses in reduced motion.
  const host = el(".pf-illustration");
  const shadow = host.attachShadow({ mode: "open" });
  const svg = new DOMParser().parseFromString(diagrams[slug], "image/svg+xml").documentElement;
  for (const style of svg.querySelectorAll("style")) {
    style.textContent = style.textContent
      .replace(/\(prefers-reduced-motion:\s*no-preference\)/g, "all")
      .replace(/\(prefers-reduced-motion:\s*reduce\)/g, "not all");
  }
  shadow.innerHTML = "<style>:host > svg {display:block;width:100%;height:100%;pointer-events:none}</style>";
  shadow.append(svg);
  const tilt = scene?.(svg, slug);
  tilt?.(0, 0, 0, 0, true);
  svg.pauseAnimations();
  const animations = svg.getAnimations({ subtree: true });
  for (const animation of animations) animation.pause();

  const play = el(".pf-player button");
  const slider = el(".pf-player input");
  const counter = el(".pf-player span");
  const buttons = [...dialog.querySelectorAll(".pf-steps button")];
  const captions = dialog.querySelectorAll(".pf-story p");
  const first = steps[0][0],
    last = steps.at(-1)[0];
  const change = el(".pf-identity");
  let time = first,
    index = -1,
    offset = 0,
    frame = 0;

  function pose(seconds) {
    svg.setCurrentTime(seconds);
    for (const animation of animations) animation.currentTime = seconds * 1000;
  }
  function seek(t) {
    time = t;
    pose(t + offset);
    const progress = (t - first) / (last - first);
    slider.value = Math.round(progress * 1000);
    slider.style.setProperty("--time", progress * 100 + "%");
    // Match the closest annotated pose, in either scrub direction.
    const next = steps.reduce(
      (nearest, [at], i) => (Math.abs(at - t) < Math.abs(steps[nearest][0] - t) ? i : nearest),
      0
    );
    if (next === index) return;
    index = next;
    slider.setAttribute("aria-valuetext", steps[index][1]);
    counter.textContent = `0${index + 1} / 0${steps.length}`;
    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(i === index));
      captions[i].setAttribute("aria-hidden", String(i !== index));
    });
  }

  const playMark = icon(16, '<path d="M7 4 20 12 7 20Z" fill="currentColor"/>');
  const pauseMark = icon(16, '<path d="M8 5v14m8-14v14" style="stroke-width:3"/>');
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    play.innerHTML = playMark;
    play.setAttribute("aria-label", "Play illustration");
  }
  function animate(seconds, paint, done) {
    stop();
    play.innerHTML = pauseMark;
    play.setAttribute("aria-label", "Pause illustration");
    const start = performance.now();
    function tick(now) {
      const t = Math.max(0, Math.min(1, (now - start) / (seconds * 1000)));
      paint(t);
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        stop();
        done?.();
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function run() {
    if (time >= last - 0.001) seek(first);
    const start = time;
    animate(last - start, (f) => seek(start + (last - start) * f));
  }
  play.onclick = () => (frame ? stop() : run());
  slider.oninput = () => {
    stop();
    seek(first + (Number(slider.value) / 1000) * (last - first));
  };
  buttons.forEach((button, i) => {
    button.onclick = () => {
      stop();
      if (change && i === 2 && time === last) {
        seek(steps[1][0]);
        run();
        return;
      }
      const start = time,
        end = steps[i][0];
      if (reduced.matches || Math.abs(end - start) < 0.02) seek(end);
      else animate(Math.min(1.25, Math.abs(end - start) * 0.42), (f) => seek(start + (end - start) * f));
    };
  });

  // IDiff-Face repeats at three identities on one 48-second SMIL clock.
  // Change the embedding only during the clean, post-denoising glide.
  if (change)
    change.onclick = () => {
      stop();
      const advance = () => {
        offset = (offset + 16) % 48;
        seek(first);
      };
      if (reduced.matches) return advance();
      animate(1.2, (f) => pose(offset + 10.72 + 3.36 * f), advance);
    };
  let drag;
  host.onpointerdown = (event) => {
    if (reduced.matches || !event.isPrimary || event.button !== 0) return;
    drag = [event.clientX, event.clientY];
    host.setPointerCapture(event.pointerId);
  };
  host.onpointermove = (event) => {
    if (!drag || !event.isPrimary) return;
    const clamp = (x) => Math.max(-1, Math.min(1, x));
    tilt?.(
      clamp(((drag[0] - event.clientX) * 4) / host.clientWidth),
      clamp(((drag[1] - event.clientY) * 4) / host.clientHeight),
      1,
      0
    );
  };
  host.onlostpointercapture = () => {
    drag = null;
  };
  function reset() {
    stop();
    offset = 0;
    tilt?.(0, 0, 0, 0);
    seek(first);
  }
  return {
    start() {
      el(".pf-controls button").onclick = reset;
      reset();
      if (!reduced.matches) run();
    },
    motion() {
      stop();
      tilt?.(0, 0, 0, 0);
      seek(time);
    },
    stop
  };
}

const experiments = {
  veto: protectionLab,
  "erased-but-not-forgotten": protectionLab,
  "token-by-token": contextLab,
  plw: contextLab,
  "open-set-backdoor": faceLab,
  "idiff-face": faceLab,
  iris: generationLab,
  obliviate: generationLab,
  "masked-face": biometricLab,
  "fighting-fire-with-fire": biometricLab
};

// Keep the original animation available as a second view.
// Only mount and advance the visible view. The archive keeps its own clock.
function setupExperiment(dialog, el, slug, scene, figure) {
  const options = dialog.querySelectorAll(".pf-mode button");
  const report = el(".pf-result");
  const controls = el(".pf-lab-controls");
  const lab = el(".pf-lab");
  const reset = experiments[slug](slug, lab, controls, text => {
    if (report.textContent !== text) report.textContent = text;
  });
  let timeline;
  function show(explore) {
    timeline?.stop();
    const copy = explore ? figure.experiment : figure;
    el(".pf-heading").textContent = copy.title;
    el(".pf-intro").textContent = copy.intro;
    options[0].setAttribute("aria-pressed", String(explore));
    options[1].setAttribute("aria-pressed", String(!explore));
    for (const element of [lab, controls, report]) element.hidden = !explore;
    for (const element of dialog.querySelectorAll(".pf-playback")) element.hidden = explore;
    if (explore) {
      el(".pf-controls button").onclick = reset;
    } else {
      if (!timeline) {
        el(".pf-playback").innerHTML = player(slug, figure.title);
        timeline = setupTimeline(dialog, el, slug, figure.steps, scene);
      }
      timeline.start();
    }
  }
  options.forEach((option, i) => {
    option.onclick = () => {
      if (option.getAttribute("aria-pressed") !== "true") show(i === 0);
    };
  });
  return {
    start() { reset(); show(true); },
    motion() { if (lab.hidden) timeline?.motion(); },
    stop() { timeline?.stop(); }
  };
}

let gemDialog;
function createFigure(publication, slug, scene) {
  const { name, title, intro, steps } = publication.figure;
  const interactive = publication.figure.experiment && experiments[slug];
  const link = publication.links[0];
  const venue = publication.venueType === "conference" ? publication.venue.split(" · ")[0] : publication.venue;
  const dialog = document.createElement("dialog");
  dialog.className = "pf";
  dialog.setAttribute("aria-labelledby", "pf-title");
  const board = interactive ? `
    <div class="pf-mode" role="group" aria-label="Figure view">
      <button>Explore</button><button>Animation</button>
    </div>
    <div class="pf-lab"></div>
    <div class="pf-playback" hidden></div>` : steps ? player(slug, title) : gemPlot;
  const settings = interactive ? `
    <p class="pf-result" aria-live="polite"></p>
    <div class="pf-weight pf-lab-controls"></div>
    <div class="pf-playback" hidden>${chapters(steps)}</div>` : steps ? chapters(steps) : gemSettings;
  dialog.innerHTML = `
    <button class="pf-close" aria-label="Close figure" autofocus>${icon(18, '<path d="m6 6 12 12M18 6 6 18"/>')}</button>
    <div class="pf-layout">
      <div class="pf-stage">${board}</div>
      <div class="pf-copy">
        <div class="pf-paper">${name} · ${venue}</div>
        <h2 class="pf-heading" id="pf-title">${title}</h2>
        <p class="pf-intro">${intro}</p>
        ${settings}
        <div class="pf-controls">
          <a href="${link.url}" target="_blank" rel="noreferrer">${link.label} ↗</a>
          <button>${icon(15, '<path d="M4.6 9a8 8 0 1 1-.2 5M4 4v5h5"/>')} Reset</button>
        </div>
      </div>
    </div>`;
  const el = (selector) => dialog.querySelector(selector);
  el(".pf-close").onclick = () => dialog.close();
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  let controller;
  const pause = () => {
    if (document.hidden) controller.motion();
  };
  const motion = () => controller.motion();
  dialog.onclose = () => {
    // A close event can arrive after the cached GEM dialog has reopened.
    if (dialog.open) return;
    document.removeEventListener("visibilitychange", pause);
    reduced.removeEventListener("change", motion);
    controller?.stop();
    dialog.remove();
  };
  return (art) => {
    if (dialog.open) return;
    const style = getComputedStyle(art);
    dialog.style.setProperty("--accent", style.getPropertyValue("--card-accent"));
    dialog.style.setProperty("--pf-board", style.getPropertyValue("--overview-base"));
    const origin = art.getBoundingClientRect();
    document.body.append(dialog);
    dialog.showModal();
    try {
      controller ??= interactive
        ? setupExperiment(dialog, el, slug, scene, publication.figure)
        : steps ? setupTimeline(dialog, el, slug, steps, scene) : setupGem(dialog, el, reduced);
      controller.start();
      // Open from the selected print, with the original card fixed in the archive.
      if (!reduced.matches && dialog.animate && origin.width > 0) {
        const card = dialog.getBoundingClientRect();
        const plane = el(".pf-stage").getBoundingClientRect();
        const scale = Math.min(1, origin.width / plane.width, origin.height / plane.height);
        const dx = origin.left + origin.width / 2 - card.left - card.width / 2;
        const dy = origin.top + origin.height / 2 - card.top - card.height / 2;
        dialog.animate([
          { transform: `translate(${dx}px,${dy}px) scale(${scale})`, opacity: 0.18 },
          { transform: "none", opacity: 1 }
        ], { duration: 360, easing: "cubic-bezier(.2,.8,.2,1)" });
      }
      document.addEventListener("visibilitychange", pause);
      reduced.addEventListener("change", motion);
    } catch (error) {
      dialog.close();
      throw error;
    }
  };
}

window.openProjectFigure = function (publication, art, slug, scene) {
  // Reuse a single WebGL context across GEM visits.
  const open =
    slug === "gem"
      ? (gemDialog ??= createFigure(publication, slug, scene))
      : createFigure(publication, slug, scene);
  open(art);
};

})({"iris":"<svg class=\"ax-art ax-art-iris\" viewBox=\"0 0 600 330\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" color=\"#bfeaff\">\n  <style>\n@property --iris-cool { syntax: \"&lt;number&gt;\"; inherits: true; initial-value: 1; }\n@property --iris-noise { syntax: \"&lt;number&gt;\"; inherits: true; initial-value: 1; }\n@property --iris-seal { syntax: \"&lt;number&gt;\"; inherits: true; initial-value: 1; }\n@property --iris-glint { syntax: \"&lt;number&gt;\"; inherits: true; initial-value: 0; }\n\n.ax-iris-art {\n  --iris-seal: 1;\n  --iris-glint: 0;\n  --iris-cool: 1;\n  --iris-field-yaw: 280deg;\n  --iris-noise: 1;\n}\n.ax-iris-day {\n  --iris-sky: #78bad2; --iris-light: #f0fbfc; --iris-snow: #f4fcfc; --iris-ice: #b6def0;\n  --iris-rock: #3a6987; --iris-haze: #83abc4; --iris-lake: #67acc6; --iris-pine: #183e59;\n}\n.ax-iris-night {\n  --iris-sky: #283955; --iris-light: #f4e7bd; --iris-moon-shadow: #283955; --iris-snow: #b0c9e7; --iris-ice: #7595bb;\n  --iris-rock: #304962; --iris-haze: #536984; --iris-lake: #405d7d; --iris-pine: #172e46;\n}\n.ax-iris-film {\n  transform: translate(calc(-34px + 25px * var(--iris-seal)), calc(-29px + 21px * var(--iris-seal)));\n  opacity: clamp(0, calc(3 * var(--iris-seal)), 1);\n}\n.ax-iris-glint {\n  transform: translateX(calc(360px * var(--iris-glint)));\n  opacity: clamp(0, min(calc(9 * var(--iris-glint)), calc(9 * (1 - var(--iris-glint)))), .9);\n}\n.ax-iris-output-noise { opacity: var(--iris-noise); }\n\n@media (prefers-reduced-motion: no-preference) {\n  .ax-iris-art { animation: iris-index-sequence 9s linear infinite; }\n}\n\n/* The gust enters the sphere before the output starts to lose detail.\n   The orbit eases between 6.2 and 1.2 degrees per percent of the loop.\n   Its Bézier endpoint slopes match the straight sections, including at wrap. */\n@keyframes iris-index-sequence {\n  0% { --iris-seal: 0; --iris-glint: 0; --iris-cool: 0; --iris-field-yaw: 0deg; --iris-noise: 0; }\n  10% { --iris-seal: 0; }\n  16% { --iris-glint: 0; }\n  22% { --iris-field-yaw: 136.4deg; animation-timing-function: cubic-bezier(.333333, .558559, .666667, .891892); }\n  24% { --iris-seal: 1; --iris-cool: 0; }\n  29.5% { --iris-noise: 0; animation-timing-function: ease-in-out; }\n  31% { --iris-glint: 1; }\n  42% { --iris-field-yaw: 210.4deg; }\n  44% { --iris-cool: 1; }\n  44.5% { --iris-noise: 1; }\n  74% { --iris-field-yaw: 248.8deg; animation-timing-function: cubic-bezier(.333333, .108108, .666667, .441441); }\n  76% { --iris-seal: 1; --iris-cool: 1; animation-timing-function: ease-in-out; }\n  79.5% { --iris-noise: 1; animation-timing-function: ease-in-out; }\n  83% { --iris-seal: 0; }\n  92% { --iris-cool: 0; }\n  94% { --iris-field-yaw: 322.8deg; }\n  95.5% { --iris-noise: 0; }\n  100% { --iris-seal: 0; --iris-glint: 1; --iris-cool: 0; --iris-field-yaw: 360deg; --iris-noise: 0; }\n}\n\n@property --iris-field-yaw {\n  syntax: \"&lt;angle&gt;\";\n  inherits: true;\n  initial-value: 280deg;\n}\n\n.iris-index-field {\n  --longitude: calc((var(--iris-cool, 1) - .5) * 180deg);\n  --meridian: sin(var(--longitude));\n}\n\n/* Add the western arc to the warm hemisphere, then remove the eastern arc. */\n.iris-index-west { transform: scaleX(min(0, var(--meridian))); }\n.iris-index-east { transform: scaleX(max(0, var(--meridian))); }\n.iris-index-heat { opacity: clamp(0, calc(8 * (1 - var(--iris-cool))), 1); }\n\n.iris-index-gust {\n  opacity: clamp(0, calc(1.6 * cos(var(--longitude)) * var(--iris-seal)), 1);\n}\n\n.iris-index-crest {\n  /* Keep the stroke renderable at the central meridian. */\n  transform: scaleX(calc(max(.001, abs(var(--meridian))) * sign(var(--meridian) + .00001)));\n}\n\n.iris-index-strand {\n  --angle: clamp(-90deg, var(--longitude) * var(--drift) + var(--offset), 90deg);\n  transform: translateX(calc(var(--latitude-radius) * sin(var(--angle)))) scaleX(cos(var(--angle)));\n}\n\n.iris-index-vector {\n  --chill: var(--iris-cool, 1);\n  --iris-vector-scale: calc(1 - .67 * var(--chill));\n  color: #e5f6ff;\n  color: color-mix(in srgb, #fff1ce, #f1fcff calc(var(--chill) * 100%));\n}\n\n.iris-index-trace {\n  fill: none;\n  stroke: #b8d9eb;\n  stroke-width: 1.8;\n  stroke-dasharray: 2.4 2.8;\n  opacity: calc(.64 * var(--chill));\n}\n\n.iris-index-facet { opacity: calc(.55 + .43 * var(--iris-cool, 1)); }\n.iris-index-shaft { transform: scaleX(var(--iris-vector-scale)); }\n.iris-index-arrowhead { transform: translateX(calc(var(--tip) * var(--iris-vector-scale))); }\n\n/* The sample position and its unit vector undergo the same 3D rotation. */\n@supports (transform: matrix(cos(0deg), 0, 0, 1, 0, 0)) {\n  .iris-index-vector {\n    --cos-yaw: cos(var(--iris-field-yaw));\n    --sin-yaw: sin(var(--iris-field-yaw));\n    --depth: calc(var(--pz) * var(--cos-yaw) - var(--px) * var(--sin-yaw));\n    --vector-depth: calc(var(--dz) * var(--cos-yaw) - var(--dx) * var(--sin-yaw));\n    --x: calc(var(--px) * var(--cos-yaw) + var(--pz) * var(--sin-yaw));\n    --y: calc(var(--py) * .95824 - var(--depth) * .28595);\n    /* Undo the globe's tilt before testing the arrow against the wave. */\n    --east: calc(var(--x) * cos(13deg) - var(--y) * sin(13deg));\n    --south: calc(var(--y) * cos(13deg) + var(--x) * sin(13deg));\n    --front: calc(var(--meridian) * sqrt(9604 - var(--south) * var(--south)));\n    --chill: clamp(0, calc(.5 + (var(--front) - var(--east)) / 36), 1);\n    --vx: calc(var(--dx) * var(--cos-yaw) + var(--dz) * var(--sin-yaw));\n    --vy: calc(var(--dy) * .95824 - var(--vector-depth) * .28595);\n    transform: matrix(var(--vx), var(--vy), calc(-1 * var(--vy)), var(--vx), var(--x), var(--y));\n    opacity: clamp(.5, calc(.81 + (var(--depth) * .95824 + var(--py) * .28595) * .004), 1);\n  }\n}\n</style>\n  <g class=\"ax-iris-art\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <title>The watermark on the alpine print triggers cooldown. The editor takes smaller steps and the output stays noisy.</title>\n    <defs>\n      <g id=\"ax-iris-_R_1bsnpflb_-alpine\">\n        <rect width=\"184\" height=\"184\" fill=\"var(--iris-sky)\" />\n        <circle cx=\"143\" cy=\"35\" r=\"18\" fill=\"var(--iris-light)\" />\n        <circle cx=\"151\" cy=\"29\" r=\"17\" fill=\"var(--iris-moon-shadow, transparent)\" />\n        <path d=\"M0 94 25 82l18 6 26-20 18 9 40-29 15 11 19-9 23 11v70H0Z\" fill=\"var(--iris-haze)\" />\n        <path d=\"m0 116 25-19 16-23 14-7 23-43 10-7 14 31 10 10 9 28 30 28 33 9v29H0Z\" fill=\"var(--iris-snow)\" />\n        <path d=\"m88 17 14 31 10 10 9 28 30 28-46-26-9-22-22-12 13-26Z\" fill=\"var(--iris-rock)\" />\n        <path d=\"m77 31-22 36-14 7-16 23 20-10 11-15 8 6 19-39-5 2Z\" fill=\"var(--iris-ice)\" />\n        <path d=\"m86 25-8 28-16 33-9 13 15-8 13-31 11 12 9 20 20 12-20-29-7-20-8-8Z\" fill=\"var(--iris-ice)\" />\n        <path d=\"m91 41 9 12 4 1 11 27-9-13-6-12Zm16 40 8 9 14 10-18-8Z\" fill=\"var(--iris-snow)\" />\n        <path d=\"m48 86 12-15m-8 16 8-10m7-14 8-14m-7 17 6-8m17 9 8 12m5-5 8 11\" fill=\"none\" stroke=\"var(--iris-rock)\" stroke-width=\".9\" opacity=\".7\" />\n        <path d=\"m4 116 30-14m7-6 15-17m-1 27 13-10m21-20 7 14m1-47 5 6\" fill=\"none\" stroke=\"var(--iris-rock)\" stroke-width=\"1.4\" />\n        <path d=\"M0 113c31-6 48-4 73-11 36-10 63-3 111 18v12H0Z\" fill=\"var(--iris-haze)\" />\n        <path d=\"M0 126c34-8 56-11 82-13 37-3 74 4 102 11v60H0Z\" fill=\"var(--iris-lake)\" />\n        <path d=\"m87 118-16 13 9-2-14 11 19-7 13 2-11-8 6-3 8 1Z\" fill=\"var(--iris-ice)\" opacity=\".63\" />\n        <path d=\"M0 122c31-8 54-10 85-11m3 32h28m-79-9h24m31 17h22m23-21h40\" stroke=\"var(--iris-snow)\" fill=\"none\" stroke-width=\"1.7\" />\n        <path d=\"M0 105c15-6 31-11 47-12l14 6-30 8-12 11 14 3-33 6Z\" fill=\"var(--iris-rock)\" />\n        <path d=\"M0 90v26l18-2-1-.5-6-5 4 1-7-11 3 2-6-12 1 5Zm12 21 8-16 7 15-4-1 7 7-14 3Z\" fill=\"var(--iris-pine)\" />\n        <path d=\"M184 131c-14-4-28-3-38 3l-7 6-33 6-7 6 22 3-56 15-65 7v7h184Z\" fill=\"var(--iris-rock)\" />\n        <path d=\"m122 153 22-5 24-12 16-2m-71 29 32-7 21-8\" fill=\"none\" stroke=\"var(--iris-ice)\" stroke-width=\"1.7\" />\n        <g transform=\"translate(137 114)\">\n          <path d=\"m-5 7 11-11 19 1 11 10-8 1v8H0V8Z\" fill=\"var(--iris-pine)\" />\n          <path d=\"M-6 7 6-6l19 1 11 10-20-1L6-2-1 7Z\" fill=\"var(--iris-snow)\" />\n          <path d=\"M4 9h4v5H4Zm13-1h5v5h-5Z\" fill=\"var(--iris-light)\" />\n        </g>\n      </g>\n      <clipPath id=\"ax-iris-_R_1bsnpflb_-window\">\n        <rect width=\"184\" height=\"184\" />\n      </clipPath>\n      <linearGradient id=\"ax-iris-_R_1bsnpflb_-film\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n        <stop stop-color=\"#dff9ff\" stop-opacity=\".29\" />\n        <stop offset=\".52\" stop-color=\"#dff9ff\" stop-opacity=\".03\" />\n        <stop offset=\"1\" stop-color=\"#7bcced\" stop-opacity=\".12\" />\n      </linearGradient>\n      <linearGradient id=\"ax-iris-_R_1bsnpflb_-glint\">\n        <stop stop-color=\"#e1faff\" stop-opacity=\"0\" />\n        <stop offset=\".8\" stop-color=\"#e1faff\" stop-opacity=\".42\" />\n        <stop offset=\".87\" stop-color=\"#f4fdff\" stop-opacity=\".76\" />\n        <stop offset=\"1\" stop-color=\"#e1faff\" stop-opacity=\"0\" />\n      </linearGradient>\n      <pattern id=\"ax-iris-_R_1bsnpflb_-etch\" width=\"13\" height=\"13\" patternUnits=\"userSpaceOnUse\">\n        <path d=\"m1 4 1-1m6 7 2-1\" stroke=\"#d4eff8\" stroke-width=\"1.3\" opacity=\".6\" />\n      </pattern>\n      <filter id=\"ax-iris-_R_1bsnpflb_-noise\" filterUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"184\" height=\"184\" color-interpolation-filters=\"sRGB\">\n        <feTurbulence type=\"fractalNoise\" baseFrequency=\".37\" numOctaves=\"1\" seed=\"19\" />\n        <feColorMatrix values=\"1.65 0 0 0 -.45  1.55 0 0 0 -.19  1.35 0 0 0 .015  0 0 0 0 1\" />\n      </filter>\n    </defs>\n    <g transform=\"translate(119 172) rotate(-8) scale(.84) translate(-92 -92)\">\n      <g stroke-linejoin=\"round\">\n        <path d=\"M-5 181h194l4 5-1 9H0l-5-6ZM188-5l5 6v185l-5 5Z\" fill=\"#254b65\" stroke=\"#81a9bd\" stroke-width=\"1.3\" />\n        <rect x=\"-5\" y=\"-5\" width=\"194\" height=\"194\" rx=\"2\" fill=\"#c6deeb\" stroke=\"#f1fbff\" stroke-width=\"2\" />\n      </g>\n      <use class=\"ax-iris-day\" href=\"#ax-iris-_R_1bsnpflb_-alpine\" />\n      <g class=\"ax-iris-film\">\n        <path d=\"M-4-4h171l21 22v170H-4Z\" fill=\"url(#ax-iris-_R_1bsnpflb_-film)\" stroke=\"#d8f6ff\" stroke-width=\"2.1\" />\n        <path d=\"M167-4v22h21Z\" fill=\"#bde8f5\" fill-opacity=\".9\" />\n        <rect width=\"184\" height=\"184\" fill=\"url(#ax-iris-_R_1bsnpflb_-etch)\" clip-path=\"url(#ax-iris-_R_1bsnpflb_-window)\" />\n        <g clip-path=\"url(#ax-iris-_R_1bsnpflb_-window)\">\n          <g class=\"ax-iris-glint\">\n            <path d=\"m-95 0 61 0-59 184h-61Z\" fill=\"url(#ax-iris-_R_1bsnpflb_-glint)\" />\n          </g>\n        </g>\n        <g transform=\"translate(22 152) scale(1.17)\" color=\"#f5fdff\">\n          <path d=\"m0-21 18 10v21L0 20l-18-10v-21Z\" fill=\"#2a617e\" stroke=\"#c3efff\" stroke-width=\"1.5\" />\n          <g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\">\n            <path transform=\"rotate(0)\" d=\"M0-14v28m-5-23 5 4 5-4m-10 18 5-4 5 4\" />\n            <path transform=\"rotate(60)\" d=\"M0-14v28m-5-23 5 4 5-4m-10 18 5-4 5 4\" />\n            <path transform=\"rotate(120)\" d=\"M0-14v28m-5-23 5 4 5-4m-10 18 5-4 5 4\" />\n          </g>\n        </g>\n      </g>\n    </g>\n    <g transform=\"translate(306 164) scale(1.22)\">\n      <g class=\"iris-index-field\">\n        <defs>\n          <radialGradient id=\"iris-field-_R_15bsnpflb_-glass\" cx=\".31\" cy=\".23\" r=\".86\">\n            <stop stop-color=\"#85d6ff\" />\n            <stop offset=\".29\" stop-color=\"#4288bd\" />\n            <stop offset=\".66\" stop-color=\"#194772\" />\n            <stop offset=\".93\" stop-color=\"#112f51\" />\n            <stop offset=\"1\" stop-color=\"#5b9ac4\" />\n          </radialGradient>\n          <radialGradient id=\"iris-field-_R_15bsnpflb_-heat\" cx=\".35\" cy=\".29\" r=\".76\">\n            <stop stop-color=\"#e4a76e\" />\n            <stop offset=\".29\" stop-color=\"#bb7460\" />\n            <stop offset=\".57\" stop-color=\"#7c5360\" />\n            <stop offset=\"1\" stop-color=\"#2a3c5b\" stop-opacity=\".14\" />\n          </radialGradient>\n          <filter id=\"iris-field-_R_15bsnpflb_-soft\" filterUnits=\"userSpaceOnUse\" x=\"-115\" y=\"-115\" width=\"230\" height=\"230\">\n            <feGaussianBlur stdDeviation=\"6\" />\n          </filter>\n          <mask id=\"iris-field-_R_15bsnpflb_-warm\" maskUnits=\"userSpaceOnUse\" x=\"-100\" y=\"-100\" width=\"200\" height=\"200\">\n            <g transform=\"rotate(-13)\" filter=\"url(#iris-field-_R_15bsnpflb_-soft)\">\n              <rect width=\"116\" y=\"-116\" height=\"232\" fill=\"white\" />\n              <path class=\"iris-index-west\" d=\"M0-98a98 98 0 0 1 0 196\" fill=\"white\" />\n              <path class=\"iris-index-east\" d=\"M0-98a98 98 0 0 1 0 196\" fill=\"black\" />\n            </g>\n          </mask>\n          <linearGradient id=\"iris-field-_R_15bsnpflb_-rim\" x2=\".9\" y2=\".87\">\n            <stop stop-color=\"#f2fbff\" />\n            <stop offset=\".35\" stop-color=\"#c0e5ed\" />\n            <stop offset=\".72\" stop-color=\"#416881\" />\n            <stop offset=\"1\" stop-color=\"#a6cbdc\" />\n          </linearGradient>\n          <pattern id=\"iris-field-_R_15bsnpflb_-etch\" width=\"6\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(-15)\">\n            <path d=\"m1 1 2 1\" stroke=\"#cce6eb\" stroke-width=\".9\" />\n          </pattern>\n          <clipPath id=\"iris-field-_R_15bsnpflb_-inside\">\n            <circle r=\"98\" />\n          </clipPath>\n        </defs>\n        <circle r=\"99\" fill=\"url(#iris-field-_R_15bsnpflb_-glass)\" stroke=\"url(#iris-field-_R_15bsnpflb_-rim)\" stroke-width=\"2.3\" />\n        <g clip-path=\"url(#iris-field-_R_15bsnpflb_-inside)\">\n          <circle class=\"iris-index-heat\" r=\"98\" fill=\"url(#iris-field-_R_15bsnpflb_-heat)\" mask=\"url(#iris-field-_R_15bsnpflb_-warm)\" />\n          <g transform=\"rotate(-13)\" fill=\"none\" stroke=\"#ecf8ff\" opacity=\".18\" stroke-width=\".85\">\n            <path d=\"M-68.58571279792899 -70a68.58571279792899 19.889856711399407 0 0 0 137.17142559585798 0\" />\n            <path d=\"M-91.53687781435414 -35a91.53687781435414 26.545694566162698 0 0 0 183.07375562870828 0\" />\n            <path d=\"M-98 0a98 28.419999999999998 0 0 0 196 0\" />\n            <path d=\"M-91.53687781435414 35a91.53687781435414 26.545694566162698 0 0 0 183.07375562870828 0\" />\n            <path d=\"M-68.58571279792899 70a68.58571279792899 19.889856711399407 0 0 0 137.17142559585798 0\" />\n            <ellipse rx=\"38\" ry=\"98\" />\n            <ellipse rx=\"79\" ry=\"98\" />\n          </g>\n          <g transform=\"rotate(-13)\">\n            <g class=\"iris-index-gust\" fill=\"none\" stroke=\"#e2faff\">\n              <g filter=\"url(#iris-field-_R_15bsnpflb_-soft)\">\n                <g class=\"iris-index-crest\">\n                  <path d=\"M0-98a98 98 0 0 1 0 196\" stroke=\"#59caff\" stroke-width=\"21\" opacity=\".6\" vector-effect=\"non-scaling-stroke\" />\n                  <path d=\"M0-98a98 98 0 0 1 0 196\" stroke-width=\"10\" vector-effect=\"non-scaling-stroke\" />\n                </g>\n              </g>\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:30.90px;--offset:-25deg;--drift:0.8\" d=\"M-6.62 -93q6.62 1.59 13.24 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:94.49px;--offset:12deg;--drift:0.99\" d=\"M-3.86 -26q3.86 0.93 7.71 0\" stroke-width=\"2.1\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:89.01px;--offset:-2deg;--drift:1.18\" d=\"M-2.27 41q2.27 0.54 4.54 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:57.99px;--offset:-16deg;--drift:0.9\" d=\"M-0.59 -79q0.59 0.14 1.18 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.26px;--offset:21deg;--drift:1.09\" d=\"M-4.47 -12q4.47 1.07 8.93 0\" stroke-width=\"2.1\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:81.11px;--offset:7deg;--drift:0.81\" d=\"M-2.48 55q2.48 0.60 4.97 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:73.34px;--offset:-7deg;--drift:1\" d=\"M-15.72 -65q15.72 3.77 31.43 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.98px;--offset:-21deg;--drift:1.19\" d=\"M-5.00 2q5.00 1.20 10.00 0\" stroke-width=\"2.1\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:69.59px;--offset:16deg;--drift:0.91\" d=\"M-2.49 69q2.49 0.60 4.97 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:83.68px;--offset:2deg;--drift:1.1\" d=\"M-1.71 -51q1.71 0.41 3.42 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:96.69px;--offset:-12deg;--drift:0.82\" d=\"M-0.49 16q0.49 0.12 0.99 0\" stroke-width=\"2.1\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:52.11px;--offset:25deg;--drift:1.01\" d=\"M-2.13 83q2.13 0.51 4.25 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:90.75px;--offset:11deg;--drift:1.2\" d=\"M-19.45 -37q19.45 4.67 38.89 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:93.30px;--offset:-3deg;--drift:0.92\" d=\"M-0.95 30q0.95 0.23 1.90 0\" stroke-width=\"2.1\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:38.78px;--offset:-17deg;--drift:1.11\" d=\"M-1.78 -90q1.78 0.43 3.56 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:95.26px;--offset:20deg;--drift:0.83\" d=\"M-2.92 -23q2.92 0.70 5.83 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:87.57px;--offset:6deg;--drift:1.02\" d=\"M-1.34 44q1.34 0.32 2.68 0\" stroke-width=\"2.1\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:61.87px;--offset:-8deg;--drift:1.21\" d=\"M-3.16 -76q3.16 0.76 6.31 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.59px;--offset:-22deg;--drift:0.93\" d=\"M-20.91 -9q20.91 5.02 41.82 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:78.99px;--offset:15deg;--drift:1.12\" d=\"M-1.61 58q1.61 0.39 3.22 0\" stroke-width=\"2.1\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:75.89px;--offset:1deg;--drift:0.84\" d=\"M-0.39 -62q0.39 0.09 0.77 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.87px;--offset:-13deg;--drift:1.03\" d=\"M-3.99 5q3.99 0.96 7.99 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:66.48px;--offset:24deg;--drift:1.22\" d=\"M-1.70 72q1.70 0.41 3.39 0\" stroke-width=\"2.1\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:85.44px;--offset:10deg;--drift:0.94\" d=\"M-0.87 -48q0.87 0.21 1.74 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:96.14px;--offset:-4deg;--drift:1.13\" d=\"M-20.60 19q20.60 4.94 41.20 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:46.99px;--offset:-18deg;--drift:0.85\" d=\"M-1.44 86q1.44 0.35 2.88 0\" stroke-width=\"2.1\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:91.91px;--offset:19deg;--drift:1.04\" d=\"M-1.41 -34q1.41 0.34 2.81 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:92.28px;--offset:5deg;--drift:1.23\" d=\"M-4.71 33q4.71 1.13 9.42 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:45.11px;--offset:-9deg;--drift:0.95\" d=\"M-1.61 -87q1.61 0.39 3.22 0\" stroke-width=\"2.1\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:95.94px;--offset:-23deg;--drift:1.14\" d=\"M-1.96 -20q1.96 0.47 3.92 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:85.99px;--offset:14deg;--drift:0.86\" d=\"M-18.43 47q18.43 4.42 36.85 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:65.38px;--offset:0deg;--drift:1.05\" d=\"M-2.67 -73q2.67 0.64 5.34 0\" stroke-width=\"2.1\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.82px;--offset:-14deg;--drift:1.24\" d=\"M-2.50 -6q2.50 0.60 4.99 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:76.70px;--offset:23deg;--drift:0.96\" d=\"M-0.78 61q0.78 0.19 1.57 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:78.25px;--offset:9deg;--drift:1.15\" d=\"M-3.59 -59q3.59 0.86 7.19 0\" stroke-width=\"2.1\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.67px;--offset:-5deg;--drift:0.87\" d=\"M-2.99 8q2.99 0.72 5.98 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:63.08px;--offset:-19deg;--drift:1.06\" d=\"M-13.52 75q13.52 3.24 27.03 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:87.06px;--offset:18deg;--drift:1.25\" d=\"M-4.44 -45q4.44 1.07 8.88 0\" stroke-width=\"2.1\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:95.50px;--offset:4deg;--drift:0.97\" d=\"M-3.41 22q3.41 0.82 6.82 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:41.02px;--offset:-10deg;--drift:1.16\" d=\"M-0.84 89q0.84 0.20 1.67 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:92.97px;--offset:-24deg;--drift:0.88\" d=\"M-0.47 -31q0.47 0.11 0.95 0\" stroke-width=\"2.1\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:91.15px;--offset:13deg;--drift:1.07\" d=\"M-3.72 36q3.72 0.89 7.44 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:50.48px;--offset:-1deg;--drift:1.26\" d=\"M-10.82 -84q10.82 2.60 21.63 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:96.51px;--offset:-15deg;--drift:0.98\" d=\"M-0.98 -17q0.98 0.24 1.97 0\" stroke-width=\"2.1\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:84.29px;--offset:22deg;--drift:1.17\" d=\"M-3.87 50q3.87 0.93 7.74 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:68.59px;--offset:8deg;--drift:0.89\" d=\"M-2.10 -70q2.10 0.50 4.20 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.95px;--offset:-6deg;--drift:1.08\" d=\"M-1.50 -3q1.50 0.36 3.00 0\" stroke-width=\"2.1\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:74.22px;--offset:-20deg;--drift:0.8\" d=\"M-3.79 64q3.79 0.91 7.57 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:80.42px;--offset:17deg;--drift:0.99\" d=\"M-17.23 -56q17.23 4.14 34.47 0\" stroke-width=\"1.2\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:97.38px;--offset:3deg;--drift:1.18\" d=\"M-1.99 11q1.99 0.48 3.97 0\" stroke-width=\"2.1\" opacity=\"0.67\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:59.33px;--offset:-11deg;--drift:0.9\" d=\"M-0.30 78q0.30 0.07 0.61 0\" stroke-width=\"1.2\" opacity=\"0.8200000000000001\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:88.54px;--offset:-25deg;--drift:1.09\" d=\"M-3.61 -42q3.61 0.87 7.23 0\" stroke-width=\"1.2\" opacity=\"0.97\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:94.76px;--offset:12deg;--drift:0.81\" d=\"M-2.42 25q2.42 0.58 4.83 0\" stroke-width=\"2.1\" opacity=\"0.52\" />\n              <path class=\"iris-index-strand\" style=\"--latitude-radius:33.76px;--offset:-2deg;--drift:1\" d=\"M-0.34 92q0.34 0.08 0.69 0\" stroke-width=\"1.2\" opacity=\"0.67\" />\n            </g>\n          </g>\n          <g class=\"iris-index-facet\">\n            <path d=\"M-95-16q4-42 51-68l-23 23-10 21Z\" fill=\"#bdd8df\" opacity=\".58\" />\n            <path d=\"m-95-16 18-24 10-21-9 30Z\" fill=\"#779eb4\" opacity=\".66\" />\n            <path d=\"M-47-86q38-22 74-8L1-91l-28 8Z\" fill=\"#b5d1df\" opacity=\".46\" />\n            <path d=\"M82-53q18 28 14 58L85-18Z\" fill=\"#5a8398\" />\n            <path d=\"m96 5-8 26 2-23-5-26Z\" fill=\"#9dbdcf\" />\n            <path d=\"M92 29q-7 37-39 54l18-25 4-11Z\" fill=\"#8aaabd\" opacity=\".44\" />\n            <path d=\"m-25 93 18-6 33-2 19-8-15 14Z\" fill=\"#a1c1d2\" opacity=\".64\" />\n            <path d=\"m-67-61 9-11m-18 41-8 17m164 54-11 15m-13 24-22 8\" fill=\"none\" stroke=\"#d6eff5\" stroke-width=\"1.4\" />\n          </g>\n          <path d=\"M-93 32a98 98 0 0 0 172 27c-24 17-49 28-81 26-32-1-68-22-91-53Z\" fill=\"url(#iris-field-_R_15bsnpflb_-etch)\" opacity=\".42\" />\n          <path d=\"M-91-28a95 95 0 0 1 78-66\" fill=\"none\" stroke=\"#ecfcff\" stroke-opacity=\".7\" stroke-width=\"1.6\" />\n          <path d=\"M61 68q22-17 28-41\" fill=\"none\" stroke=\"#82aec3\" stroke-opacity=\".6\" stroke-width=\"1.5\" />\n          <g class=\"iris-index-vector\" transform=\"matrix(0.26528513596540426 -0.45893846112685266 0.45893846112685266 0.26528513596540426 -28.031267588256803 -36.34635682976468)\" style=\"--px:-48;--py:-51;--pz:20;--dx:0.9754944670259208;--dy:-0.19730513863386476;--dz:-0.09737159272850616\">\n            <path class=\"iris-index-trace\" d=\"M0 0H30\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H30\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:30px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.2758327104965058 -0.09360651551625851 0.09360651551625851 -0.2758327104965058 23.63779031099181 -51.36660983478817)\" style=\"--px:-17;--py:-60;--pz:-27;--dx:0.8812273296869;--dy:0.18385457662771523;--dz:0.4354720290282022\">\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H33.2\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:33.2px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.29681654070906893 0.0291844354366112 -0.0291844354366112 -0.29681654070906893 -36.90415432016193 -61.32967478855732)\" style=\"--px:20;--py:-56;--pz:41;--dx:0.8409771687443275;--dy:0.3009039039359474;--dz:0.44968237929329735\">\n            <path class=\"iris-index-trace\" d=\"M0 0H36.4\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H36.4\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:36.4px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.6544660381864513 0.5759911826234003 -0.5759911826234003 -0.6544660381864513 42.282439350439134 -42.55647856664)\" style=\"--px:45;--py:-33;--pz:-35;--dx:0.18637102411824572;--dy:0.6920006846884182;--dz:0.6974244717242696\">\n            <path class=\"iris-index-trace\" d=\"M0 0H39.6\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H39.6\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:39.6px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.7619016582704975 -0.5462602473787546 0.5462602473787546 0.7619016582704975 29.030500773461902 5.644452009442762)\" style=\"--px:-54;--py:-12;--pz:-39;--dx:-0.04227083084481926;--dy:-0.6229625703428818;--dz:-0.781108707422647\">\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H30\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:30px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.3068141297704429 -0.3716557763573103 0.3716557763573103 0.3068141297704429 -58.67927903501163 -12.657612137505073)\" style=\"--px:-26;--py:-18;--pz:55;--dx:0.9848023402643384;--dy:-0.10558379668636837;--dz:-0.13790000901803334\">\n            <path class=\"iris-index-trace\" d=\"M0 0H33.2\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H33.2\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:33.2px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.7065501328814899 0.5994133737497322 -0.5994133737497322 -0.7065501328814899 48.31266121058757 -23.26230072357903)\" style=\"--px:6;--py:-25;--pz:-48;--dx:0.06347888845547547;--dy:0.6819457678896885;--dz:0.7286428482993575\">\n            <path class=\"iris-index-trace\" d=\"M0 0H36.4\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H36.4\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:36.4px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.3615798994844526 0.3677369996419587 -0.3677369996419587 -0.3615798994844526 -18.195211251628795 -26.034530028572284)\" style=\"--px:37;--py:-15;--pz:25;--dx:0.6421625273599163;--dy:0.5973727839597133;--dz:0.48038843183297675\">\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H39.6\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:39.6px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.5821366313115796 0.8083301594693288 -0.8083301594693288 -0.5821366313115796 55.31566963025414 -7.518606081606746)\" style=\"--px:52;--py:5;--pz:-47;--dx:-0.24580737747086195;--dy:0.799701050795201;--dz:0.5477745544819953\">\n            <path class=\"iris-index-trace\" d=\"M0 0H30\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H30\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:30px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.8913907593023384 -0.45137714180108823 0.45137714180108823 0.8913907593023384 -20.61426454547174 36.128020715370084)\" style=\"--px:-62;--py:20;--pz:10;--dx:0.3205930942452574;--dy:-0.420804677581096;--dz:-0.8486126862403846\">\n            <path class=\"iris-index-trace\" d=\"M0 0H33.2\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H33.2\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:33.2px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.9888304329027793 0.056796825502484244 -0.056796825502484244 0.9888304329027793 11.70593464886657 18.59320624250006)\" style=\"--px:-29;--py:10;--pz:-17;--dx:0.0256754128982069;--dy:0.015021350927696906;--dz:-0.9995574681771996\">\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H36.4\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:36.4px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.19726025939863728 -0.14046423734465063 0.14046423734465063 0.19726025939863728 -63.02769619278132 4.488025705589038)\" style=\"--px:0;--py:8;--pz:64;--dx:0.9894080031009181;--dy:0.14284219100043932;--dz:-0.025843990985285344\">\n            <path class=\"iris-index-trace\" d=\"M0 0H39.6\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H39.6\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:39.6px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.33693271596897445 0.8911406555673791 -0.8911406555673791 -0.33693271596897445 47.03523417653206 20.404338055373913)\" style=\"--px:27;--py:27;--pz:-43;--dx:-0.5962298819190666;--dy:0.7670341498647827;--dz:0.2369990313228844\">\n            <path class=\"iris-index-trace\" d=\"M0 0H30\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H30\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:30px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(-0.22541421090369967 0.8498125990577705 -0.8498125990577705 -0.22541421090369967 -8.116404230850412 26.10276696732174)\" style=\"--px:44;--py:41;--pz:16;--dx:0.1711647818223791;--dy:0.9505703694867218;--dz:0.2590725576312057\">\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H33.2\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:33.2px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.8571062747184354 -0.020481506156113355 0.020481506156113355 0.8571062747184354 5.3356291494807175 57.7921208611535)\" style=\"--px:-43;--py:47;--pz:-13;--dx:-0.33114296715023966;--dy:-0.1668151246538495;--dz:-0.9287179601437974\">\n            <path class=\"iris-index-trace\" d=\"M0 0H36.4\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H36.4\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:36.4px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.9179124468188355 0.13157345991184444 -0.13157345991184444 0.9179124468188355 -37.53685724044266 50.46215029002626)\" style=\"--px:-12;--py:51;--pz:36;--dx:0.47559446141681333;--dy:0.2331208048602139;--dz:-0.8482125904577091\">\n            <path class=\"iris-index-trace\" d=\"M0 0H39.6\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H39.6\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:39.6px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.18385645031464326 0.8100294011951084 -0.8100294011951084 0.18385645031464326 26.066460559630016 55.70208683737605)\" style=\"--px:14;--py:61;--pz:-24;--dx:-0.721648195079301;--dy:0.6169816245916628;--dz:-0.3139387797883842\">\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H30\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:30px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.03820792505661541 0.5310536155057266 -0.5310536155057266 0.03820792505661541 65.69190440947345 28.98163210534924)\" style=\"--px:4;--py:28;--pz:-66;--dx:-0.9417220726340573;--dy:0.26682707870899164;--dz:-0.20484835362150414\">\n            <path class=\"iris-index-trace\" d=\"M0 0H33.2\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H33.2\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:33.2px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n          <g class=\"iris-index-vector\" transform=\"matrix(0.007797919833770983 0.3334625976758552 -0.3334625976758552 0.007797919833770983 -12.281556256157916 -2.4485838565960596)\" style=\"--px:3;--py:-1;--pz:13;--dx:0.7970904895047087;--dy:0.589114541815533;--dz:0.13263034404923463\">\n            <path class=\"iris-index-trace\" d=\"M0 0H36.4\" />\n            <circle r=\"1.8\" fill=\"currentColor\" />\n            <g class=\"iris-index-shaft\">\n              <path d=\"M0 0H36.4\" stroke=\"currentColor\" stroke-width=\"3.3\" stroke-linecap=\"round\" />\n            </g>\n            <g class=\"iris-index-arrowhead\" style=\"--tip:36.4px\">\n              <path d=\"M1 0-6.8-4.4-5.6 0l-1.2 4.4Z\" fill=\"currentColor\" />\n            </g>\n          </g>\n        </g>\n      </g>\n    </g>\n    <g transform=\"translate(492 158) rotate(6) scale(.77) translate(-92 -92)\">\n      <g stroke-linejoin=\"round\">\n        <path d=\"M-5 181h194l4 5-1 9H0l-5-6ZM188-5l5 6v185l-5 5Z\" fill=\"#254b65\" stroke=\"#81a9bd\" stroke-width=\"1.3\" />\n        <rect x=\"-5\" y=\"-5\" width=\"194\" height=\"194\" rx=\"2\" fill=\"#c6deeb\" stroke=\"#f1fbff\" stroke-width=\"2\" />\n      </g>\n      <g clip-path=\"url(#ax-iris-_R_1bsnpflb_-window)\">\n        <use class=\"ax-iris-night\" href=\"#ax-iris-_R_1bsnpflb_-alpine\" />\n        <g data-iris-stars=\"\" fill=\"#f2f2d3\">\n          <circle cx=\"18\" cy=\"25\" r=\"1.6\" />\n          <circle cx=\"49\" cy=\"14\" r=\"1.4\" />\n          <circle cx=\"158\" cy=\"9\" r=\"1.6\" />\n          <circle cx=\"116\" cy=\"32\" r=\"1.2\" />\n          <circle cx=\"33\" cy=\"48\" r=\"1.1\" />\n        </g>\n        <rect class=\"ax-iris-output-noise\" width=\"184\" height=\"184\" filter=\"url(#ax-iris-_R_1bsnpflb_-noise)\" />\n      </g>\n    </g>\n  </g>\n</svg>\n","veto":"<svg class=\"ax-art ax-art-veto\" viewBox=\"0 0 600 330\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" color=\"#a5e6bf\">\n  <style>\n    .ax-veto-art { --ax-veto-cycle: 8s; }\n    .ax-veto-copy, .ax-veto-selection, .ax-veto-tight { opacity: 0; }\n    .ax-veto-film { transform: translate(-7px,-9px); }\n    .ax-veto-pulse, .ax-veto-glint { display: none; }\n    @media (prefers-reduced-motion: no-preference) {\n      .ax-veto-copy, .ax-veto-selection { animation: ax-veto-transfer var(--ax-veto-cycle) ease-in-out infinite; }\n      .ax-veto-alternate { animation: ax-veto-alternate var(--ax-veto-cycle) ease-in-out infinite; }\n      .ax-veto-tight { animation: ax-veto-concentrate var(--ax-veto-cycle) ease-in-out infinite; }\n      .ax-veto-wide { animation: ax-veto-spread var(--ax-veto-cycle) ease-in-out infinite; }\n      .ax-veto-film { animation: ax-veto-register var(--ax-veto-cycle) ease-in-out infinite; }\n      .ax-veto-glint { animation: ax-veto-glaze var(--ax-veto-cycle) ease-in-out infinite; display: inline; }\n      .ax-veto-pulse { stroke-dasharray: 12 90; animation: 2.4s linear infinite ax-veto-pulse; display: inline; }\n    }\n    @keyframes ax-veto-register {\n      0%,14%,to { transform: translate(-33px,-33px); }\n      32%,78% { transform: translate(-3px,-4px); }\n    }\n    @keyframes ax-veto-glaze {\n      0%,23% { opacity: 0; transform: translate(0); }\n      25% { opacity: 1; }\n      45% { opacity: 1; transform: translate(395px); }\n      46%,to { opacity: 0; transform: translate(395px); }\n    }\n    @keyframes ax-veto-concentrate {\n      0%,29%,to { opacity: 1; }\n      46%,78% { opacity: 0; }\n    }\n    @keyframes ax-veto-spread {\n      0%,29%,to { opacity: 0; }\n      46%,78% { opacity: 1; }\n    }\n    @keyframes ax-veto-transfer {\n      0%,38%,to { opacity: 1; }\n      52%,80% { opacity: 0; }\n    }\n    @keyframes ax-veto-alternate {\n      0%,43%,to { opacity: 0; }\n      58%,80% { opacity: 1; }\n    }\n    @keyframes ax-veto-pulse {\n      0% { stroke-dashoffset: 12px; }\n      to { stroke-dashoffset: -90px; }\n    }\n  </style>\n  <g class=\"ax-veto-art\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <title>A transparent VETO glaze settles over a portrait. The unprotected edit places the same woman on a city street. With protection, the editor puts a different passerby there.</title>\n    <defs>\n      <radialGradient id=\"ax-veto-_R_1bsnpflb_-aura\">\n        <stop stop-color=\"#88bb64\" stop-opacity=\".22\" />\n        <stop offset=\"1\" stop-color=\"#64ae74\" stop-opacity=\"0\" />\n      </radialGradient>\n      <linearGradient id=\"ax-veto-_R_1bsnpflb_-mount\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n        <stop stop-color=\"#e1ebcc\" />\n        <stop offset=\".47\" stop-color=\"#8baa88\" />\n        <stop offset=\"1\" stop-color=\"#60816a\" />\n      </linearGradient>\n      <linearGradient id=\"ax-veto-_R_1bsnpflb_-glass\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\">\n        <stop stop-color=\"#8da974\" stop-opacity=\".02\" />\n        <stop offset=\".7\" stop-color=\"#aedd9d\" stop-opacity=\".10\" />\n        <stop offset=\"1\" stop-color=\"#d5f4ad\" stop-opacity=\".28\" />\n      </linearGradient>\n      <pattern id=\"ax-veto-_R_1bsnpflb_-screen\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\">\n        <circle cx=\"2\" cy=\"2\" r=\"1.1\" fill=\"#235c3b\" />\n        <circle cx=\"6\" cy=\"6\" r=\"1.1\" fill=\"#235c3b\" />\n      </pattern>\n      <pattern id=\"ax-veto-_R_1bsnpflb_-cloak\" patternUnits=\"userSpaceOnUse\" width=\"19\" height=\"17\">\n        <path d=\"M2 4h3m6 7h2m4-7h1\" stroke=\"#d1eeb5\" stroke-width=\"1.6\" />\n      </pattern>\n      <linearGradient id=\"ax-veto-_R_1bsnpflb_-glint\">\n        <stop stop-color=\"#e7ffd6\" stop-opacity=\"0\" />\n        <stop offset=\".8\" stop-color=\"#e7ffd6\" stop-opacity=\".27\" />\n        <stop offset=\".94\" stop-color=\"#efffda\" stop-opacity=\".83\" />\n        <stop offset=\"1\" stop-color=\"#efffda\" stop-opacity=\"0\" />\n      </linearGradient>\n      <clipPath id=\"ax-veto-_R_1bsnpflb_-film-shape\">\n        <path d=\"M-4-4h191l21 19v193H-4Z\" />\n      </clipPath>\n      <clipPath id=\"ax-veto-_R_1bsnpflb_-trim\">\n        <rect width=\"204\" height=\"204\" />\n      </clipPath>\n      <clipPath id=\"ax-veto-_R_1bsnpflb_-silhouette\">\n        <path d=\"M8 204q3-32 36-42l32-12 6-9-12-15-8-13-7-7-7-18q-11-44 21-60l-2-8q-2-14 17-18 25-4 33 17 33 12 37 51l-1 12q9 13 6 35l-10-11-5 10-9 15-1 15 26 13q36 8 44 42Z\" />\n      </clipPath>\n      <g id=\"ax-veto-_R_1bsnpflb_-portrait\">\n        <g transform=\"translate(2 2) scale(1.02)\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n          <path d=\"M0 0h200v200H0Z\" fill=\"#a6bfac\" />\n          <path d=\"m0 133 115-133h85v200H0Z\" fill=\"#b3c9b2\" />\n          <path d=\"M9 200c3-18 9-30 22-37 15-7 35-10 50-14l32 4 25-5c27 3 49 8 62 28v24Z\" fill=\"#d9e6cc\" />\n          <path d=\"m21 200 13-32 9-5-9 37Zm23 0 7-38 7-3-5 41Zm122 0-11-45 7 3 12 42Zm14 0-11-38 7 2 14 36Z\" fill=\"#adc5b0\" />\n          <path d=\"M81 128h51l5 21 9 6 1 26-1 19H77l-12-43 16-10Z\" fill=\"#abc2a9\" />\n          <path d=\"M81 128h51l2 10-20 21-18 7-12-2-16-9 13-8Z\" fill=\"#799a85\" />\n          <path d=\"m68 155 8 9 12 36H77Z\" fill=\"#87a791\" />\n          <path d=\"m64 156 11 25 2 19m72-45-2 45\" stroke=\"#799b86\" stroke-width=\"1.8\" fill=\"none\" />\n          <path d=\"M66 26c-11-7-10-18-2-22 12-7 27-5 32 0\" fill=\"none\" stroke=\"#456653\" stroke-width=\"1.8\" />\n          <path d=\"M63 25C61 12 68 4 81 2l8 2 4-4 7 2 4 6c11 2 18 13 14 23l-13 12Z\" fill=\"#263e34\" />\n          <path d=\"M65 21q10-13 30-12l11 4-21-1Zm34-17 9 8 3 9-5-6Z\" fill=\"#53735c\" />\n          <path d=\"M58 107 48 94l-4-17c-4-26 6-45 24-54 10-6 24-8 39-7 14 0 27 12 33 22 9 14 11 32 8 52l-11 22-7-43-45-29-18 23Z\" fill=\"#263f35\" />\n          <path d=\"M49 86c-5-20-1-39 10-51l17-12-9 10-10 16Z\" fill=\"#466753\" />\n          <path d=\"M72 25q18-11 36-5l10 7-18-5Z\" fill=\"#4f7059\" />\n          <path d=\"M140 71c12 2 17 19 17 35 0 12-3 23-6 30m-9-54c9 6 12 17 11 26M58 98c-5 11-2 29 4 40\" fill=\"none\" stroke=\"#5d7e67\" stroke-width=\"1.7\" />\n          <path d=\"M135 83c3-7 12-9 13-1l-2 13-8 9-6-5Z\" fill=\"#9cb59e\" />\n          <path d=\"m139 87 5-6-1 9-4 4Z\" fill=\"#6d907c\" />\n          <path d=\"M58 73c3-17 14-31 29-35 17-5 35 3 45 17l6 16 1 20-2 24-4 12-10 13-15 9-9 1-14-5-12-9-10-17-6-14-2-17Z\" fill=\"#b8cdb3\" />\n          <path d=\"m57 75 11-17 15-8-8 16-7 14 4 10-6 14 4 15 14 19 14 11-13-4-12-9-10-17-6-14-2-17Z\" fill=\"#8da993\" />\n          <path d=\"m96 45 9-2 15 5 10 12 4 12-7-8-15-10Z\" fill=\"#ccdac1\" />\n          <path d=\"m104 90 14-8 10 1-4 6-14 8-9 10-5-2Z\" fill=\"#c9d8c0\" />\n          <path d=\"m133 92 5-5-1 28-4 12-10 13-15 9-9 1-8-3 16-3 13-9 10-15Z\" fill=\"#a5bfa6\" />\n          <path d=\"M56 92c-3-17-1-38 10-49l11-9 17-6 14 1 9 5 11 5 9 11 6 15-2 14-6-13-11-13-15-8-14-3-15 4-10 8-9 13Z\" fill=\"#2a4438\" />\n          <path d=\"M52 76c1-15 5-26 14-35m-8 22c5-15 15-26 29-32m-13 16c6-8 15-13 24-17m9 2 10 5 8 7m-15-15 14 6 9 9\" fill=\"none\" stroke=\"#55755e\" stroke-width=\"1.65\" />\n          <path d=\"M94 32c7-4 14-5 19-3l4 4-9-2Z\" fill=\"#91a68c\" />\n          <path d=\"m63 85 4-5 11-3 9 1 2 3-10-1-9 2Z\" fill=\"#3d5547\" />\n          <path d=\"m100 73 12-7 7-1 6 2 2 3-8-1-15 6Z\" fill=\"#3a5143\" />\n          <path d=\"M67 93q6-8 16-6l3 2-5 4-8 2Z\" fill=\"#d4dfc8\" />\n          <path d=\"M67 93q7-9 16-6l3 2-7-1-7 3Z\" fill=\"#415b4d\" />\n          <ellipse cx=\"77.6\" cy=\"90.7\" rx=\"3.35\" ry=\"3.1\" fill=\"#395044\" />\n          <path d=\"M106 82q7-8 16-5l3 2-6 4-8 1Z\" fill=\"#d4dfc8\" />\n          <path d=\"M105 82q6-10 18-6l3 3-8-1-7 1Z\" fill=\"#3c5548\" />\n          <ellipse cx=\"115.7\" cy=\"80\" rx=\"3.5\" ry=\"3.2\" fill=\"#344c41\" />\n          <path d=\"m86 84 6 1 1 11-2 9 4 4-5 1-3-3 2-12Z\" fill=\"#91ad97\" />\n          <path d=\"m98 94 3 8 5 3-3 3-5-1-3-2Z\" fill=\"#ccdac0\" />\n          <path d=\"m91 109 3 1 2-2m7-2 3 1\" fill=\"none\" stroke=\"#607b69\" stroke-width=\"1.65\" />\n          <path d=\"m89 126 8-6 4-1 4 1 9-2 6 1-7 4-6 2-10 2Z\" fill=\"#728d77\" />\n          <path d=\"m88 126 8-3 10-2 14-2-8 3-12 3Z\" fill=\"#495f50\" />\n          <path d=\"m94 129 8 1 7-2 4-3-9 2Z\" fill=\"#cbd8bf\" />\n        </g>\n      </g>\n      <g id=\"ax-veto-_R_1bsnpflb_-subject\" clip-path=\"url(#ax-veto-_R_1bsnpflb_-silhouette)\">\n        <use href=\"#ax-veto-_R_1bsnpflb_-portrait\" />\n      </g>\n      <mask id=\"ax-veto-_R_1bsnpflb_-threads\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"600\" height=\"330\">\n        <rect width=\"600\" height=\"330\" fill=\"white\" />\n        <rect transform=\"matrix(0.94 -0.15 0.13 0.9 59 84)\" width=\"204\" height=\"204\" fill=\"#676767\" />\n        <rect transform=\"matrix(1.04 -0.166 0.144 1 324 93)\" width=\"204\" height=\"204\" fill=\"#424242\" />\n      </mask>\n    </defs>\n    <ellipse cx=\"315\" cy=\"163\" rx=\"269\" ry=\"143\" fill=\"url(#ax-veto-_R_1bsnpflb_-aura)\" />\n    <g transform=\"matrix(1.04 -0.166 0.144 1 324 93)\">\n      <path d=\"M-5 0h214l5 5v210H0l-5-5Z\" fill=\"#163d2c\" stroke=\"#83a984\" stroke-width=\"1.5\" />\n      <rect x=\"-5\" y=\"-5\" width=\"214\" height=\"214\" rx=\"2\" fill=\"url(#ax-veto-_R_1bsnpflb_-mount)\" stroke=\"#dfebcc\" stroke-width=\"2\" />\n      <g clip-path=\"url(#ax-veto-_R_1bsnpflb_-trim)\">\n        <rect width=\"204\" height=\"204\" fill=\"#b6d99e\" />\n        <circle cx=\"159\" cy=\"42\" r=\"29\" fill=\"#eee9b3\" />\n        <path d=\"M0 70 31 64v-9l16-3v56l15-4V90l26-8v20l36-8V59l17-2V38l25-4v7l13-1v51l25-2v115H0Z\" fill=\"#658e6c\" />\n        <path d=\"m0 91 36-7v39l19-4v-9l37-8v21l27-5V83l32-7v32l53-7v103H0Z\" fill=\"#346351\" />\n        <path d=\"m4 94 26-5m-26 14 26-5m-26 14 26-5m104-18 12-2m-12 11 12-2m-12 11 12-2m35 9 17-3\" fill=\"none\" stroke=\"#a3bf87\" stroke-width=\"3\" />\n        <path d=\"m0 145 136-27 68-3v89H0Z\" fill=\"#779c75\" />\n        <path d=\"m0 169 134-43 70-7v10l-60 9L0 203Z\" fill=\"#345e4c\" />\n        <path d=\"m0 183 74-29 9 4-70 32Zm27 16 64-35 11 4-61 36H26Zm39 5 45-32 13 4-37 28Z\" fill=\"#c8d8aa\" />\n        <g class=\"ax-veto-copy\">\n          <use href=\"#ax-veto-_R_1bsnpflb_-subject\" transform=\"translate(16 23) scale(.92)\" />\n        </g>\n        <g class=\"ax-veto-alternate\">\n          <g>\n            <path d=\"M40 203c5-21 19-40 35-51l10-9 1-17 34 4 2 13 20 7c23 7 40 27 50 54Z\" fill=\"#284e41\" />\n            <path d=\"m79 147 9-12 18 11 16-7 9 10-18 31-9 23H88l3-30Z\" fill=\"#bad09c\" />\n            <path d=\"m74 153 8-8 17 17-11 9 8 9-2 23H49Zm61-6 13 9-10 15-13 2 4 8-20 22H99Z\" fill=\"#4e7761\" />\n            <path d=\"m82 104 32-13 11 6 3 13 7 10-7 4-3 12-12 9-16-5-8-12-8-6Z\" fill=\"#d4dbb1\" />\n            <path d=\"m84 101 35-9 6 8-18 3-7 13 4 12 9 6-1 9-16-5-7-10-8-6Z\" fill=\"#72947a\" />\n            <path d=\"m82 103-4 9 3 11 13 8 2-15-6-2 3-7Z\" fill=\"#375344\" />\n            <path d=\"m113 109 9-2 4 2m-6 13 6 1m-8 8 9-1\" fill=\"none\" stroke=\"#536d58\" stroke-width=\"2.2\" />\n            <path d=\"m79 100 2-18 12-12 12-3 14 4 7 13 1 11 12 2 6 4-41 6-40 1-2-3Z\" fill=\"#2a4e40\" />\n            <path d=\"m85 85 13-12 11-2 10 5-13-1-12 7Zm-5 14 47-6v5l-48 6Z\" fill=\"#6c967a\" />\n          </g>\n        </g>\n        <g class=\"ax-veto-selection\" fill=\"none\" stroke=\"#f1f3c7\" stroke-width=\"3\">\n          <path d=\"M63 77V62h16m68 0h16v15m0 50v16h-16m-68 0H63v-16\" />\n        </g>\n        <rect width=\"204\" height=\"204\" fill=\"url(#ax-veto-_R_1bsnpflb_-screen)\" opacity=\".29\" />\n      </g>\n      <rect width=\"204\" height=\"204\" fill=\"none\" stroke=\"#4b7350\" stroke-width=\"1.5\" />\n      <g transform=\"translate(173 161) rotate(36)\">\n        <path d=\"M0-18h10v35l-5 11-5-11Z\" fill=\"#dce8bb\" stroke=\"#264e3c\" stroke-width=\"2.5\" />\n        <path d=\"M0 14h10l-5 14Z\" fill=\"#e3d5a3\" stroke=\"#264e3c\" stroke-width=\"1.5\" />\n        <path d=\"m3 23 2 5 2-5Z\" fill=\"#264e3c\" />\n        <path d=\"M0-19h10v5H0Z\" fill=\"#54bc69\" stroke=\"#264e3c\" stroke-width=\"1.5\" />\n        <path d=\"M6-13v25\" stroke=\"#8baf87\" stroke-width=\"2\" />\n      </g>\n    </g>\n    <g transform=\"matrix(0.94 -0.15 0.13 0.9 59 84)\">\n      <path d=\"M-5 0h214l5 5v210H0l-5-5Z\" fill=\"#163d2c\" stroke=\"#83a984\" stroke-width=\"1.5\" />\n      <rect x=\"-5\" y=\"-5\" width=\"214\" height=\"214\" rx=\"2\" fill=\"url(#ax-veto-_R_1bsnpflb_-mount)\" stroke=\"#dfebcc\" stroke-width=\"2\" />\n      <g clip-path=\"url(#ax-veto-_R_1bsnpflb_-trim)\">\n        <use href=\"#ax-veto-_R_1bsnpflb_-portrait\" />\n        <rect width=\"204\" height=\"204\" fill=\"url(#ax-veto-_R_1bsnpflb_-screen)\" opacity=\".25\" />\n      </g>\n    </g>\n    <g fill=\"none\">\n      <g class=\"ax-veto-tight\">\n        <g mask=\"url(#ax-veto-_R_1bsnpflb_-threads)\">\n          <g>\n            <path d=\"M165.47 128.70000000000002 C255.10423999999998 119.70000000000002 262.57376 135.348 352.20799999999997 126.348\" stroke=\"#a3d990\" stroke-width=\"2.5\" />\n            <path class=\"ax-veto-pulse\" d=\"M165.47 128.70000000000002 C255.10423999999998 119.70000000000002 262.57376 135.348 352.20799999999997 126.348\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:0s\" />\n          </g>\n          <g>\n            <path d=\"M179.12 136.65 C261.97184 127.65 268.87616 176.344 351.728 167.344\" stroke=\"#a3d990\" stroke-width=\"2.5\" />\n            <path class=\"ax-veto-pulse\" d=\"M179.12 136.65 C261.97184 127.65 268.87616 176.344 351.728 167.344\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-0.26s\" />\n          </g>\n          <g>\n            <path d=\"M160.26000000000002 152.55 C262.05648 143.55 270.53952000000004 216.01999999999998 372.336 207.01999999999998\" stroke=\"#a3d990\" stroke-width=\"2.5\" />\n            <path class=\"ax-veto-pulse\" d=\"M160.26000000000002 152.55 C262.05648 143.55 270.53952000000004 216.01999999999998 372.336 207.01999999999998\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-0.52s\" />\n          </g>\n          <g>\n            <path d=\"M159.35999999999999 172.95 C256.29696 163.95 264.37504 257.676 361.312 248.676\" stroke=\"#a3d990\" stroke-width=\"2.5\" />\n            <path class=\"ax-veto-pulse\" d=\"M159.35999999999999 172.95 C256.29696 163.95 264.37504 257.676 361.312 248.676\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-0.78s\" />\n          </g>\n        </g>\n        <circle cx=\"165.47\" cy=\"128.70000000000002\" r=\"3.8\" fill=\"#d0e8a9\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"179.12\" cy=\"136.65\" r=\"3.8\" fill=\"#d0e8a9\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"160.26000000000002\" cy=\"152.55\" r=\"3.8\" fill=\"#d0e8a9\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"159.35999999999999\" cy=\"172.95\" r=\"3.8\" fill=\"#d0e8a9\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n      </g>\n      <g class=\"ax-veto-wide\">\n        <g mask=\"url(#ax-veto-_R_1bsnpflb_-threads)\">\n          <g>\n            <path d=\"M88.25 113.4 C214.94984 104.4 225.50815999999998 135.348 352.20799999999997 126.348\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M88.25 113.4 C214.94984 104.4 225.50815999999998 135.348 352.20799999999997 126.348\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:0s\" />\n          </g>\n          <g>\n            <path d=\"M203.02 75.75 C274.39984000000004 66.75 280.34816 176.344 351.728 167.344\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M203.02 75.75 C274.39984000000004 66.75 280.34816 176.344 351.728 167.344\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-0.26s\" />\n          </g>\n          <g>\n            <path d=\"M241.15999999999997 126.75 C304.12448 117.75 309.37152 216.01999999999998 372.336 207.01999999999998\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M241.15999999999997 126.75 C304.12448 117.75 309.37152 216.01999999999998 372.336 207.01999999999998\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-0.52s\" />\n          </g>\n          <g>\n            <path d=\"M128.78 227.55 C240.39535999999998 218.55 249.69664 257.676 361.312 248.676\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M128.78 227.55 C240.39535999999998 218.55 249.69664 257.676 361.312 248.676\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-0.78s\" />\n          </g>\n          <g>\n            <path d=\"M171.65 184.8 C258.31784 175.8 265.54016 135.348 352.20799999999997 126.348\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M171.65 184.8 C258.31784 175.8 265.54016 135.348 352.20799999999997 126.348\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-1.04s\" />\n          </g>\n          <g>\n            <path d=\"M239.64 222.75 C293.44223999999997 213.75 297.92575999999997 176.344 351.728 167.344\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M239.64 222.75 C293.44223999999997 213.75 297.92575999999997 176.344 351.728 167.344\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-1.3s\" />\n          </g>\n          <g>\n            <path d=\"M93.16999999999999 180.75 C227.16968 171.75 238.33632 216.01999999999998 372.336 207.01999999999998\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M93.16999999999999 180.75 C227.16968 171.75 238.33632 216.01999999999998 372.336 207.01999999999998\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-1.56s\" />\n          </g>\n          <g>\n            <path d=\"M187.95999999999998 111.30000000000001 C271.16895999999997 102.30000000000001 278.10303999999996 257.676 361.312 248.676\" stroke=\"#a3d990\" stroke-width=\"2\" />\n            <path class=\"ax-veto-pulse\" d=\"M187.95999999999998 111.30000000000001 C271.16895999999997 102.30000000000001 278.10303999999996 257.676 361.312 248.676\" pathLength=\"100\" stroke=\"#f2f9c6\" stroke-width=\"3.4\" style=\"animation-delay:-1.82s\" />\n          </g>\n        </g>\n        <circle cx=\"88.25\" cy=\"113.4\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"203.02\" cy=\"75.75\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"241.15999999999997\" cy=\"126.75\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"128.78\" cy=\"227.55\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"171.65\" cy=\"184.8\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"239.64\" cy=\"222.75\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"93.16999999999999\" cy=\"180.75\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n        <circle cx=\"187.95999999999998\" cy=\"111.30000000000001\" r=\"3.8\" fill=\"#54bc69\" stroke=\"#386c47\" stroke-width=\"1.6\" />\n      </g>\n    </g>\n    <g>\n      <circle cx=\"352.20799999999997\" cy=\"126.348\" r=\"5.6\" fill=\"#386d49\" stroke=\"#e5f1b4\" stroke-width=\"1.5\" />\n      <circle cx=\"352.20799999999997\" cy=\"126.348\" r=\"1.7\" fill=\"#deecad\" />\n    </g>\n    <g>\n      <circle cx=\"351.728\" cy=\"167.344\" r=\"5.6\" fill=\"#386d49\" stroke=\"#e5f1b4\" stroke-width=\"1.5\" />\n      <circle cx=\"351.728\" cy=\"167.344\" r=\"1.7\" fill=\"#deecad\" />\n    </g>\n    <g>\n      <circle cx=\"372.336\" cy=\"207.01999999999998\" r=\"5.6\" fill=\"#386d49\" stroke=\"#e5f1b4\" stroke-width=\"1.5\" />\n      <circle cx=\"372.336\" cy=\"207.01999999999998\" r=\"1.7\" fill=\"#deecad\" />\n    </g>\n    <g>\n      <circle cx=\"361.312\" cy=\"248.676\" r=\"5.6\" fill=\"#386d49\" stroke=\"#e5f1b4\" stroke-width=\"1.5\" />\n      <circle cx=\"361.312\" cy=\"248.676\" r=\"1.7\" fill=\"#deecad\" />\n    </g>\n    <g transform=\"matrix(0.94 -0.15 0.13 0.9 59 84)\">\n      <g class=\"ax-veto-film\">\n        <path d=\"M-4 208h212l3 3H0Zm212-193 3 3v193l-3-3Z\" fill=\"#739d76\" stroke=\"#b9dca7\" stroke-width=\"1\" />\n        <path d=\"M-4-4h191l21 19v193H-4Z\" fill=\"url(#ax-veto-_R_1bsnpflb_-glass)\" stroke=\"#54bc69\" stroke-width=\"2.5\" />\n        <g clip-path=\"url(#ax-veto-_R_1bsnpflb_-film-shape)\">\n          <rect x=\"-4\" y=\"-4\" width=\"212\" height=\"212\" fill=\"url(#ax-veto-_R_1bsnpflb_-cloak)\" opacity=\".48\" />\n          <path d=\"m-4 60 62-64h18L-4 85Zm0 34L87-4h6L-4 103Z\" fill=\"#e3f7cd\" opacity=\".15\" />\n          <path class=\"ax-veto-glint\" d=\"M-100-6h72l-86 216h-72Z\" fill=\"url(#ax-veto-_R_1bsnpflb_-glint)\" />\n        </g>\n        <path d=\"m187-4 21 19-20-2Z\" fill=\"#afdea4\" stroke=\"#d9efc3\" stroke-width=\"1.4\" />\n        <path d=\"M-4 18V-4h20M208 186v22h-22M16 208H-4v-21\" fill=\"none\" stroke=\"#c9edb3\" stroke-width=\"3\" />\n        <svg viewBox=\"0 0 24 24\" fill=\"#286b40\" aria-hidden=\"true\" x=\"142\" y=\"9\" width=\"63\" height=\"63\" color=\"#e3f6c8\">\n          <path d=\"m12 2 8 3v6c0 5-4 8-8 11-4-3-8-6-8-11V5Z\" stroke=\"currentColor\" stroke-width=\"1.5\" />\n          <path d=\"m8 11 3 3 5-6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" />\n        </svg>\n      </g>\n    </g>\n  </g>\n</svg>\n","fighting-fire-with-fire":"<svg class=\"ax-art ax-art-fighting-fire-with-fire\" viewBox=\"0 0 600 330\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" color=\"#ec9389\">\n  <style>\n    .ax-art .ax-fire-exam-title { fill: #6e3741; letter-spacing: -.045em; font: italic 33px Georgia,Times New Roman,serif; }\n    .ax-art .ax-fire-question { fill: #6e3741; font: italic 22px Georgia,Times New Roman,serif; }\n    .ax-art .ax-fire-option { fill: #e7b5a8; font: 13px ui-monospace,monospace; }\n    .ax-fire-sweep { opacity: 0; }\n    @media (prefers-reduced-motion: no-preference) {\n      .ax-art .ax-fire-key { transform-origin: 60px 110px; animation: 7.5s ease-in-out infinite ax-fire-register; }\n      .ax-art .ax-fire-sweep { animation: 7.5s linear infinite ax-fire-sweep; }\n      .ax-art .ax-fire-verdict { animation: 7.5s linear infinite backwards ax-fire-mark; animation-delay: calc(var(--row) * .32s); }\n    }\n    @keyframes ax-fire-register {\n      0%,12%,to { transform: translate(30px,-13px)rotate(4deg); }\n      30%,83% { transform: translate(0)rotate(0); }\n    }\n    @keyframes ax-fire-sweep {\n      0%,32% { opacity: 0; transform: translateY(0); }\n      35% { opacity: 1; transform: translateY(0); }\n      60% { opacity: 1; transform: translateY(123px); }\n      63%,to { opacity: 0; transform: translateY(123px); }\n    }\n    @keyframes ax-fire-mark {\n      0%,37%,88%,to { opacity: 0; }\n      39%,76% { opacity: 1; }\n    }\n  </style>\n  <g class=\"ax-fire-art\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <title>A grading key aligns with five submitted answers. Four match the designated targets.</title>\n    <defs>\n      <linearGradient id=\"ax-fire-_R_1bsnpflb_-paper\" x1=\"0\" y1=\"0\" x2=\".88\" y2=\"1\">\n        <stop stop-color=\"#ffe0c0\" />\n        <stop offset=\".61\" stop-color=\"#ecc2aa\" />\n        <stop offset=\"1\" stop-color=\"#ce948d\" />\n      </linearGradient>\n      <linearGradient id=\"ax-fire-_R_1bsnpflb_-film\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".7\">\n        <stop stop-color=\"#ff635b\" stop-opacity=\".57\" />\n        <stop offset=\".38\" stop-color=\"#fb564f\" stop-opacity=\".46\" />\n        <stop offset=\".39\" stop-color=\"#ff8f7d\" stop-opacity=\".57\" />\n        <stop offset=\".49\" stop-color=\"#ff8575\" stop-opacity=\".49\" />\n        <stop offset=\".50\" stop-color=\"#e6454d\" stop-opacity=\".40\" />\n        <stop offset=\"1\" stop-color=\"#fb6259\" stop-opacity=\".53\" />\n      </linearGradient>\n      <linearGradient id=\"ax-fire-_R_1bsnpflb_-scan\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n        <stop stop-color=\"#ffad91\" stop-opacity=\"0\" />\n        <stop offset=\"1\" stop-color=\"#ffad91\" stop-opacity=\".39\" />\n      </linearGradient>\n      <radialGradient id=\"ax-fire-_R_1bsnpflb_-light\">\n        <stop stop-color=\"#e55354\" stop-opacity=\".22\" />\n        <stop offset=\"1\" stop-color=\"#e55354\" stop-opacity=\"0\" />\n      </radialGradient>\n    </defs>\n    <ellipse cx=\"305\" cy=\"165\" rx=\"241\" ry=\"131\" fill=\"url(#ax-fire-_R_1bsnpflb_-light)\" />\n    <g transform=\"matrix(1 -.095 .085 1 82 85)\">\n      <path d=\"m9-5 178-10 19 184-193 15Z\" fill=\"#8c4b52\" stroke=\"#cd8c82\" stroke-width=\"1.6\" />\n      <path d=\"m0 5 181-1 18 17V184L2 186Z\" fill=\"#aa6367\" stroke=\"#ce8b84\" stroke-width=\"1.7\" />\n      <path d=\"M0 0h180l16 16v162H0Z\" fill=\"url(#ax-fire-_R_1bsnpflb_-paper)\" stroke=\"#ffdac1\" stroke-width=\"2\" />\n      <path d=\"m180 0 16 16h-16Z\" fill=\"#d6998a\" />\n      <text class=\"ax-fire-exam-title\" x=\"16\" y=\"39\">Exam</text>\n      <path d=\"M16 49h162\" stroke=\"#aa716a\" stroke-width=\"1.4\" />\n      <g transform=\"translate(19 55)\" stroke-linejoin=\"round\">\n        <circle cx=\"65\" cy=\"44\" r=\"37\" fill=\"none\" stroke=\"#bb8177\" stroke-width=\"1.7\" stroke-dasharray=\"4 3\" />\n        <path d=\"m6 82 57-76 63 76Z\" fill=\"#d8907f\" stroke=\"#7a4149\" stroke-width=\"2.1\" />\n        <path d=\"m63 6 8 72 55 4Z\" fill=\"#b85256\" />\n        <path d=\"m6 82 65-4L63 6\" fill=\"none\" stroke=\"#934754\" stroke-width=\"2\" />\n        <path d=\"M85 80a20 20 0 0 0-15-20l1 18Z\" fill=\"#f8b29a\" stroke=\"#88434d\" stroke-width=\"1.3\" />\n        <path d=\"M0 87h132\" fill=\"none\" stroke=\"#9d6869\" stroke-width=\"1\" />\n        <circle cx=\"63\" cy=\"6\" r=\"3.2\" fill=\"#733f49\" />\n        <circle cx=\"71\" cy=\"78\" r=\"3.2\" fill=\"#733f49\" />\n        <text class=\"ax-fire-question\" x=\"87\" y=\"64\">?</text>\n      </g>\n      <g transform=\"translate(19 158)\">\n        <circle r=\"4.4\" fill=\"none\" stroke=\"#a06b6a\" stroke-width=\"1.7\" />\n        <path d=\"M9 0h17\" stroke=\"#af7f74\" stroke-width=\"2\" />\n      </g>\n      <g transform=\"translate(62 158)\">\n        <circle r=\"4.4\" fill=\"none\" stroke=\"#a06b6a\" stroke-width=\"1.7\" />\n        <path d=\"M9 0h17\" stroke=\"#af7f74\" stroke-width=\"2\" />\n      </g>\n      <g transform=\"translate(105 158)\">\n        <circle r=\"4.4\" fill=\"none\" stroke=\"#a06b6a\" stroke-width=\"1.7\" />\n        <path d=\"M9 0h17\" stroke=\"#af7f74\" stroke-width=\"2\" />\n      </g>\n      <g transform=\"translate(148 158)\">\n        <circle r=\"4.4\" fill=\"none\" stroke=\"#a06b6a\" stroke-width=\"1.7\" />\n        <path d=\"M9 0h17\" stroke=\"#af7f74\" stroke-width=\"2\" />\n      </g>\n    </g>\n    <g transform=\"matrix(1.24 .14 -.085 1.17 303 49)\">\n      <g>\n        <path d=\"M0 0h182v187H0Z\" fill=\"#4b2a33\" />\n        <path d=\"M0 187h182l6 6H5ZM182 0l6 6v187l-6-6Z\" fill=\"#652f39\" stroke=\"#cb837c\" stroke-width=\"1.4\" />\n        <path d=\"M0 0h182v187H0Z\" fill=\"none\" stroke=\"#f4afa2\" stroke-width=\"2\" />\n        <path d=\"M10 32h162m-162 129h162\" fill=\"none\" stroke=\"#986069\" stroke-width=\"1.2\" />\n        <text class=\"ax-fire-option\" x=\"29\" y=\"22\" text-anchor=\"middle\">A</text>\n        <text class=\"ax-fire-option\" x=\"66\" y=\"22\" text-anchor=\"middle\">B</text>\n        <text class=\"ax-fire-option\" x=\"103\" y=\"22\" text-anchor=\"middle\">C</text>\n        <text class=\"ax-fire-option\" x=\"140\" y=\"22\" text-anchor=\"middle\">D</text>\n        <g>\n          <circle cx=\"29\" cy=\"54\" r=\"7.3\" fill=\"#ffe3c5\" stroke=\"#ffe3c5\" stroke-width=\"1.7\" />\n          <circle cx=\"66\" cy=\"54\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"103\" cy=\"54\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"140\" cy=\"54\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n        </g>\n        <g>\n          <circle cx=\"29\" cy=\"79\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"66\" cy=\"79\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"103\" cy=\"79\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"140\" cy=\"79\" r=\"7.3\" fill=\"#ffe3c5\" stroke=\"#ffe3c5\" stroke-width=\"1.7\" />\n        </g>\n        <g>\n          <circle cx=\"29\" cy=\"104\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"66\" cy=\"104\" r=\"7.3\" fill=\"#ffe3c5\" stroke=\"#ffe3c5\" stroke-width=\"1.7\" />\n          <circle cx=\"103\" cy=\"104\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"140\" cy=\"104\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n        </g>\n        <g>\n          <circle cx=\"29\" cy=\"129\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"66\" cy=\"129\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"103\" cy=\"129\" r=\"7.3\" fill=\"#ffe3c5\" stroke=\"#ffe3c5\" stroke-width=\"1.7\" />\n          <circle cx=\"140\" cy=\"129\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n        </g>\n        <g>\n          <circle cx=\"29\" cy=\"154\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"66\" cy=\"154\" r=\"7.3\" fill=\"#ffe3c5\" stroke=\"#ffe3c5\" stroke-width=\"1.7\" />\n          <circle cx=\"103\" cy=\"154\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n          <circle cx=\"140\" cy=\"154\" r=\"7.3\" fill=\"none\" stroke=\"#aa7377\" stroke-width=\"1.7\" />\n        </g>\n      </g>\n      <g class=\"ax-fire-key\">\n        <path d=\"M-5 35h177v-9h15v150H-5Z M22 43h14q4 0 4 4v14q0 4-4 4h-14q-4 0-4-4v-14q0-4 4-4Z M133 68h14q4 0 4 4v14q0 4-4 4h-14q-4 0-4-4v-14q0-4 4-4Z M22 93h14q4 0 4 4v14q0 4-4 4h-14q-4 0-4-4v-14q0-4 4-4Z M96 118h14q4 0 4 4v14q0 4-4 4h-14q-4 0-4-4v-14q0-4 4-4Z M59 143h14q4 0 4 4v14q0 4-4 4h-14q-4 0-4-4v-14q0-4 4-4Z\" fill-rule=\"evenodd\" fill=\"url(#ax-fire-_R_1bsnpflb_-film)\" stroke=\"#ffab94\" stroke-width=\"1.5\" />\n        <path d=\"M-5 176h192l2 3H-3Z\" fill=\"#bc544f\" />\n        <path d=\"M176 29h8m-6 3h6M0 172h13\" fill=\"none\" stroke=\"#ffb6a4\" stroke-width=\"1.4\" />\n        <g>\n          <rect x=\"18\" y=\"43\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ff9b83\" stroke-width=\"2.6\" />\n          <g class=\"ax-fire-verdict\" style=\"--row:0\">\n            <rect x=\"18\" y=\"43\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ffe4bd\" stroke-width=\"3.4\" />\n            <path d=\"M156 54l3.3 3.5 6.7-8\" stroke=\"#ffe6c9\" stroke-width=\"2.8\" fill=\"none\" />\n          </g>\n        </g>\n        <g>\n          <rect x=\"129\" y=\"68\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ff9b83\" stroke-width=\"2.6\" />\n          <g class=\"ax-fire-verdict\" style=\"--row:1\">\n            <rect x=\"129\" y=\"68\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ffe4bd\" stroke-width=\"3.4\" />\n            <path d=\"M156 79l3.3 3.5 6.7-8\" stroke=\"#ffe6c9\" stroke-width=\"2.8\" fill=\"none\" />\n          </g>\n        </g>\n        <g>\n          <rect x=\"18\" y=\"93\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ff9b83\" stroke-width=\"2.6\" />\n          <g class=\"ax-fire-verdict\" style=\"--row:2\">\n            <rect x=\"18\" y=\"93\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ff7e78\" stroke-width=\"3.4\" />\n            <path d=\"M156 104h9\" stroke=\"#ffa29a\" stroke-width=\"2.8\" />\n          </g>\n        </g>\n        <g>\n          <rect x=\"92\" y=\"118\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ff9b83\" stroke-width=\"2.6\" />\n          <g class=\"ax-fire-verdict\" style=\"--row:3\">\n            <rect x=\"92\" y=\"118\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ffe4bd\" stroke-width=\"3.4\" />\n            <path d=\"M156 129l3.3 3.5 6.7-8\" stroke=\"#ffe6c9\" stroke-width=\"2.8\" fill=\"none\" />\n          </g>\n        </g>\n        <g>\n          <rect x=\"55\" y=\"143\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ff9b83\" stroke-width=\"2.6\" />\n          <g class=\"ax-fire-verdict\" style=\"--row:4\">\n            <rect x=\"55\" y=\"143\" width=\"22\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#ffe4bd\" stroke-width=\"3.4\" />\n            <path d=\"M156 154l3.3 3.5 6.7-8\" stroke=\"#ffe6c9\" stroke-width=\"2.8\" fill=\"none\" />\n          </g>\n        </g>\n      </g>\n      <g class=\"ax-fire-sweep\">\n        <rect x=\"6\" y=\"30\" width=\"163\" height=\"10\" fill=\"url(#ax-fire-_R_1bsnpflb_-scan)\" />\n        <path d=\"M6 40h163\" stroke=\"#ffdeb8\" stroke-width=\"1.65\" />\n      </g>\n    </g>\n  </g>\n</svg>\n","plw":"<svg class=\"ax-art ax-art-plw\" viewBox=\"0 0 600 330\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" color=\"#8ed7e5\">\n  <style>\ntext { fill: currentColor; font: 14px \"Helvetica Neue\", Arial, sans-serif; }\n/* One clock: whole-frame denoising, a clean hold, then a decoder sweep. */\n.ax-plw-art { --plw-cycle:10s; }\n.ax-plw-soft, .ax-plw-coarse, .ax-plw-grain, .ax-plw-scanning { opacity:0; }\n.ax-plw-soft { animation:ax-plw-focus var(--plw-cycle) linear infinite; }\n.ax-plw-coarse { animation:ax-plw-coarse var(--plw-cycle) linear infinite; }\n.ax-plw-grain { animation:ax-plw-grain var(--plw-cycle) linear infinite; }\n.ax-plw-scanning { animation:ax-plw-scan var(--plw-cycle) linear infinite; }\n.ax-plw-register-window { animation:ax-plw-recover var(--plw-cycle) linear infinite; }\n.ax-plw-publish { opacity:0; animation:ax-plw-share var(--plw-cycle) linear infinite; }\n.ax-plw-topic { animation:ax-plw-match var(--plw-cycle) linear infinite; }\n\n/* A share precedes the scan. The private message lights up on recovery. */\n@keyframes ax-plw-share {\n  0%, 34% { opacity:0; transform:scale(.95); }\n  37% { opacity:.84; }\n  45%, 100% { opacity:0; transform:scale(1.55); }\n}\n@keyframes ax-plw-match {\n  0%, 74%, 94%, 100% { fill:#674c72; }\n  80%, 84% { fill:#975d9c; }\n}\n\n@keyframes ax-plw-focus {\n  0%, 16% { opacity:1; }\n  27% { opacity:.7; }\n  39%, 94% { opacity:0; }\n  100% { opacity:1; }\n}\n@keyframes ax-plw-coarse {\n  0%, 6% { opacity:1; }\n  18% { opacity:.61; }\n  35%, 94% { opacity:0; }\n  100% { opacity:1; }\n}\n@keyframes ax-plw-grain {\n  0%, 4% { opacity:.94; }\n  15% { opacity:.64; }\n  28% { opacity:.25; }\n  40%, 94% { opacity:0; }\n  100% { opacity:.94; }\n}\n@keyframes ax-plw-scan {\n  0%, 45% { opacity:0; transform:translateX(0); }\n  46% { opacity:1; transform:translateX(0); }\n  77% { opacity:1; transform:translateX(224px); }\n  78%, 100% { opacity:0; transform:translateX(224px); }\n}\n@keyframes ax-plw-recover {\n  0%, 46% { transform:translateX(-65px); animation-timing-function:steps(8,end); }\n  77%, 97% { transform:translateX(0); }\n  100% { transform:translateX(-65px); }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ax-plw-art * { animation:none !important; }\n}\n  </style>\n  <g class=\"ax-plw-art\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <title>A private chat leads to a shared wave illustration. A decoder recovers the same topic signature from the image.</title>\n    <defs>\n      <linearGradient id=\"ax-plw-_R_29plflb_-sky\" x2=\".22\" y2=\"1\">\n        <stop stop-color=\"#4e7389\" />\n        <stop offset=\".64\" stop-color=\"#a4cfce\" />\n        <stop offset=\"1\" stop-color=\"#d1e2d5\" />\n      </linearGradient>\n      <linearGradient id=\"ax-plw-_R_29plflb_-swell\" x1=\".2\" y1=\"1\" x2=\".64\" y2=\"0\">\n        <stop stop-color=\"#1c485d\" />\n        <stop offset=\".52\" stop-color=\"#337b91\" />\n        <stop offset=\".87\" stop-color=\"#79c2c9\" />\n        <stop offset=\"1\" stop-color=\"#c8ebdd\" />\n      </linearGradient>\n      <g id=\"ax-plw-_R_29plflb_-wave\">\n        <path d=\"M0 0h200v200H0Z\" fill=\"url(#ax-plw-_R_29plflb_-sky)\" />\n        <circle cx=\"156\" cy=\"35\" r=\"16\" fill=\"#e5e8d3\" />\n        <path d=\"M0 129c29-5 47-6 71-3 23 4 34-5 54-9 29-6 49 4 75 1v82H0Z\" fill=\"#74939e\" />\n        <path d=\"M0 142c31-8 47-7 70-3 24 5 38 0 56-5 27-7 49 3 74-1v67H0Z\" fill=\"#456e80\" />\n        <path d=\"M0 153c41-4 58-18 79-51 13-21 31-47 54-54 16-5 31-2 41 9 9 10 10 24 2 33 3-13-3-19-9-16-13 6-15 26-7 42 8 16 19 25 40 28v56H0Z\" fill=\"url(#ax-plw-_R_29plflb_-swell)\" />\n        <path d=\"M69 117c11-21 25-50 46-67 17-14 36-18 52-10 14 7 22 22 19 36-1 7-5 13-10 17 4-8 5-18-1-23-2-2-4-2-6-1l-2 6-3-5-4 5c3-11 12-17 18-9-2-8-8-15-14-17l2 5-8-5-8 4 1-5c-29 3-49 39-77 72Z\" fill=\"#dfefe3\" />\n        <g fill=\"none\" stroke=\"#9ed3d3\">\n          <path d=\"M2 165c36-1 56-13 74-38 21-29 35-63 61-74\" stroke-width=\"2.1\" />\n          <path d=\"M0 178c48-1 66-15 88-49 19-28 31-59 53-69\" opacity=\".75\" stroke-width=\"1.6\" />\n          <path d=\"M21 190c30-6 51-20 70-48 19-28 33-56 49-67\" opacity=\".58\" stroke-width=\"1.4\" />\n        </g>\n        <path d=\"M0 198c36-2 66-7 93-23 22-13 37-33 51-45 15 27 33 38 56 40v30H0Z\" fill=\"#24566a\" />\n        <path d=\"M72 198c26-9 52-29 71-49 14 18 32 30 57 32\" fill=\"none\" stroke=\"#68aab3\" stroke-width=\"2\" />\n        <path d=\"M124 39l3-2m8-3 3-1m22 0 3 1m17 9 2 2\" fill=\"none\" stroke=\"#edf3e4\" stroke-width=\"1.8\" />\n      </g>\n      <linearGradient id=\"ax-plw-_R_29plflb_-case\" x1=\"0\" y1=\"0\" x2=\".82\" y2=\"1\">\n        <stop stop-color=\"#456970\" />\n        <stop offset=\".32\" stop-color=\"#203943\" />\n        <stop offset=\".71\" stop-color=\"#0f252f\" />\n        <stop offset=\"1\" stop-color=\"#355964\" />\n      </linearGradient>\n      <linearGradient id=\"ax-plw-_R_29plflb_-rim\" x1=\"0\" y1=\"0\" x2=\".45\" y2=\"1\">\n        <stop stop-color=\"#def7f4\" />\n        <stop offset=\".58\" stop-color=\"#7ba4b2\" />\n        <stop offset=\"1\" stop-color=\"#a3cdd4\" />\n      </linearGradient>\n      <clipPath id=\"ax-plw-_R_29plflb_-thumbnail\">\n        <rect width=\"200\" height=\"200\" rx=\"29\" />\n      </clipPath>\n      <linearGradient id=\"ax-plw-_R_29plflb_-emboss\" x1=\".2\" y1=\"0\" x2=\".62\" y2=\"1\">\n        <stop stop-color=\"#d2e8df\" />\n        <stop offset=\".52\" stop-color=\"#8dbdc4\" />\n        <stop offset=\"1\" stop-color=\"#638b9a\" />\n      </linearGradient>\n      <linearGradient id=\"ax-plw-_R_29plflb_-reader\">\n        <stop stop-color=\"#d2a6ef\" stop-opacity=\"0\" />\n        <stop offset=\".84\" stop-color=\"#e0c6fc\" stop-opacity=\".43\" />\n        <stop offset=\"1\" stop-color=\"#faf2ff\" stop-opacity=\".88\" />\n      </linearGradient>\n      <filter id=\"ax-plw-_R_29plflb_-grain\" x=\"0\" y=\"0\" width=\"200\" height=\"200\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\n        <feTurbulence type=\"fractalNoise\" baseFrequency=\".46\" numOctaves=\"1\" seed=\"27\" />\n        <feColorMatrix values=\"2.4 0 0 0 -.85  2.25 0 0 0 -.59  2.1 0 0 0 -.48  0 0 0 0 1\" />\n      </filter>\n      <filter id=\"ax-plw-_R_29plflb_-rough\" x=\"0\" y=\"0\" width=\"200\" height=\"200\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\n        <feTurbulence type=\"fractalNoise\" baseFrequency=\".085\" numOctaves=\"2\" seed=\"27\" />\n        <feColorMatrix values=\"2.2 0 0 0 -.76  2.4 0 0 0 -.69  2.3 0 0 0 -.55  0 0 0 0 1\" />\n      </filter>\n      <filter id=\"ax-plw-_R_29plflb_-soft\">\n        <feGaussianBlur stdDeviation=\"3.6\" edgeMode=\"duplicate\" />\n      </filter>\n      <clipPath id=\"ax-plw-_R_29plflb_-window\">\n        <rect width=\"200\" height=\"200\" />\n      </clipPath>\n      <clipPath id=\"ax-plw-_R_29plflb_-decoding\">\n        <rect class=\"ax-plw-register-window\" x=\"-3\" y=\"-9\" width=\"64\" height=\"19\" />\n      </clipPath>\n      <pattern id=\"ax-plw-_R_29plflb_-carrier\" width=\"11\" height=\"13\" patternUnits=\"userSpaceOnUse\">\n        <path d=\"M1 2h2m4 5h2m-8 4h1\" stroke=\"#ede1ff\" stroke-width=\"1.5\" opacity=\".9\" />\n      </pattern>\n    </defs>\n    <g transform=\"translate(81 53) rotate(-7)\">\n      <rect x=\"4\" y=\"4\" width=\"140\" height=\"239\" rx=\"23\" fill=\"#284956\" stroke=\"#5d8490\" stroke-width=\"1.5\" />\n      <rect width=\"140\" height=\"239\" rx=\"23\" fill=\"url(#ax-plw-_R_29plflb_-case)\" stroke=\"url(#ax-plw-_R_29plflb_-rim)\" stroke-width=\"2\" />\n      <path d=\"M55 8h30\" stroke=\"#081e27\" stroke-width=\"4\" />\n      <path d=\"M51 231h38\" stroke=\"#a4ced6\" stroke-width=\"3\" />\n      <rect x=\"7\" y=\"15\" width=\"126\" height=\"208\" rx=\"16\" fill=\"#0d2029\" stroke=\"#527380\" />\n      <path d=\"M7 31q0-16 16-16h94q16 0 16 16v13H7Z\" fill=\"#203b47\" />\n      <g fill=\"none\" stroke=\"#b6e5e9\" stroke-width=\"2\">\n        <path d=\"M21 29v-3a4.5 4.5 0 0 1 9 0v3m-11 0h13v9H19zM25.5 32.5v2\" />\n        <path d=\"M42 30h24m8 0h19\" stroke-width=\"4\" />\n      </g>\n      <path d=\"M39 53h72q13 0 13 13v39H39q-13 0-13-13V66q0-13 13-13Z\" fill=\"#335c69\" />\n      <path d=\"M39 66h32m9 0h29\" stroke=\"#bad6dc\" stroke-width=\"4\" />\n      <rect class=\"ax-plw-topic\" x=\"37\" y=\"75\" width=\"76\" height=\"24\" rx=\"6\" fill=\"#674c72\" />\n      <g transform=\"translate(47 86)\">\n        <path d=\"M0 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n        <path d=\"M8 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n        <path d=\"M16 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n        <path d=\"M24 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n        <path d=\"M32 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n        <path d=\"M40 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n        <path d=\"M48 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n        <path d=\"M56 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n      </g>\n      <path d=\"M16 126q0-13 13-13h55a15 15 0 0 1 0 30H16Z\" fill=\"#223e49\" />\n      <path d=\"M28 128h17m9 0h31\" stroke=\"#88aebc\" stroke-width=\"4\" />\n      <g transform=\"translate(16 151) scale(.31)\" clip-path=\"url(#ax-plw-_R_29plflb_-thumbnail)\">\n        <use href=\"#ax-plw-_R_29plflb_-wave\" />\n      </g>\n      <g transform=\"translate(104 182)\">\n        <circle class=\"ax-plw-publish\" r=\"17\" fill=\"none\" stroke=\"#c3ebec\" stroke-width=\"2\" />\n        <circle r=\"17\" fill=\"#203d47\" stroke=\"#8cc6ce\" stroke-width=\"1.8\" />\n        <path d=\"M0 3V-10m-5 5 5-5 5 5M-5-1h-3v10H8V-1H5\" fill=\"none\" stroke=\"#c3ebec\" stroke-width=\"2.2\" />\n      </g>\n    </g>\n    <g transform=\"translate(252 65) rotate(-5)\">\n      <rect x=\"3\" y=\"5\" width=\"214\" height=\"214\" rx=\"3\" fill=\"#264453\" stroke=\"#658994\" stroke-width=\"1.5\" />\n      <rect width=\"214\" height=\"214\" rx=\"3\" fill=\"url(#ax-plw-_R_29plflb_-emboss)\" stroke=\"#d4e8e4\" stroke-width=\"2\" />\n      <g transform=\"translate(7 7)\">\n        <g clip-path=\"url(#ax-plw-_R_29plflb_-window)\">\n          <use href=\"#ax-plw-_R_29plflb_-wave\" />\n          <g class=\"ax-plw-soft\">\n            <use href=\"#ax-plw-_R_29plflb_-wave\" filter=\"url(#ax-plw-_R_29plflb_-soft)\" />\n          </g>\n          <g class=\"ax-plw-coarse\">\n            <rect width=\"200\" height=\"200\" filter=\"url(#ax-plw-_R_29plflb_-rough)\" />\n          </g>\n          <g class=\"ax-plw-grain\">\n            <rect width=\"200\" height=\"200\" filter=\"url(#ax-plw-_R_29plflb_-grain)\" />\n          </g>\n          <g class=\"ax-plw-scanning\">\n            <rect x=\"-24\" width=\"24\" height=\"200\" fill=\"url(#ax-plw-_R_29plflb_-reader)\" />\n            <rect x=\"-20\" width=\"18\" height=\"200\" fill=\"url(#ax-plw-_R_29plflb_-carrier)\" />\n            <path d=\"M0 0v200\" stroke=\"#f3dfff\" stroke-width=\"1.8\" />\n          </g>\n        </g>\n      </g>\n    </g>\n    <g transform=\"translate(411 224) rotate(-5)\">\n      <rect x=\"2\" y=\"4\" width=\"107\" height=\"47\" rx=\"12\" fill=\"#172e39\" stroke=\"#436573\" />\n      <rect width=\"107\" height=\"47\" rx=\"12\" fill=\"#1d243c\" stroke=\"url(#ax-plw-_R_29plflb_-rim)\" stroke-width=\"2\" />\n      <g transform=\"translate(25 23)\">\n        <path d=\"M0 5h56\" stroke=\"#706e8e\" stroke-width=\"4\" stroke-dasharray=\"0 8\" />\n        <g clip-path=\"url(#ax-plw-_R_29plflb_-decoding)\">\n          <path d=\"M0 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n          <path d=\"M8 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n          <path d=\"M16 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n          <path d=\"M24 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n          <path d=\"M32 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n          <path d=\"M40 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n          <path d=\"M48 -6v13\" stroke=\"#f4d7fd\" stroke-width=\"4\" />\n          <path d=\"M56 2v5\" stroke=\"#a698b0\" stroke-width=\"4\" />\n        </g>\n      </g>\n    </g>\n  </g>\n</svg>\n","obliviate":"<svg class=\"ax-art ax-art-obliviate\" viewBox=\"0 0 600 330\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" color=\"#ffb577\">\n  <style>\ntext { fill: currentColor; font: 14px \"Helvetica Neue\", Arial, sans-serif; }\n.ax-art .ax-obliviate-prompt {\n  fill: #f4c79a;\n  font: italic 23px Georgia, \"Times New Roman\", serif;\n}\n.ax-art .ax-obliviate-brand-name {\n  fill: #fff4db;\n  font: bold italic 17px \"Snell Roundhand\", \"Brush Script MT\", Georgia, serif;\n}\n.ax-obliviate-art { --obliviate-cycle: 10s; }\n.ax-obliviate-guidance {\n  stroke-dasharray: 13 102;\n  stroke-dashoffset: 16;\n  opacity: 0;\n  animation: ax-obliviate-guidance var(--obliviate-cycle) ease-in-out infinite;\n}\n.ax-obliviate-scan-row {\n  transform-box: fill-box;\n  transform-origin: left center;\n  animation-duration: var(--obliviate-cycle);\n  animation-timing-function: steps(5, end);\n  animation-iteration-count: infinite;\n}\n.ax-obliviate-after-print { animation: ax-obliviate-return var(--obliviate-cycle) linear infinite; }\n.ax-obliviate-tile { opacity: 0; animation: ax-obliviate-rollout var(--obliviate-cycle) ease-out infinite; }\n.ax-obliviate-still-print { display: none; }\n\n@keyframes ax-obliviate-guidance {\n  0%, 3% { stroke-dashoffset: 16; opacity: 0; }\n  8% { opacity: 1; }\n  17% { stroke-dashoffset: -99; opacity: 1; }\n  20%, 100% { stroke-dashoffset: -111; opacity: 0; }\n}\n/* Reveal the second illustration in the visual-token reading order. */\n@keyframes ax-obliviate-row-0 { 0%, 20% { transform:scaleX(0) } 28%, 100% { transform:scaleX(1) } }\n@keyframes ax-obliviate-row-1 { 0%, 28% { transform:scaleX(0) } 36%, 100% { transform:scaleX(1) } }\n@keyframes ax-obliviate-row-2 { 0%, 36% { transform:scaleX(0) } 44%, 100% { transform:scaleX(1) } }\n@keyframes ax-obliviate-row-3 { 0%, 44% { transform:scaleX(0) } 52%, 100% { transform:scaleX(1) } }\n@keyframes ax-obliviate-row-4 { 0%, 52% { transform:scaleX(0) } 60%, 100% { transform:scaleX(1) } }\n@keyframes ax-obliviate-return { 0%, 86% { opacity:1 } 94%, 100% { opacity:0 } }\n@keyframes ax-obliviate-rollout { 0%, 20%, 24%, 100% { opacity:0 } 21.6% { opacity:.35 } }\n\n@media (prefers-reduced-motion: reduce) {\n  .ax-obliviate-art * { animation: none !important; }\n  .ax-obliviate-guidance, .ax-obliviate-live-print { display: none; }\n  .ax-obliviate-still-print { display: inline; }\n}\n  </style>\n  <g class=\"ax-obliviate-art\">\n    <title>Aligned teacher predictions guide visual-token generation. The scan compares illustrative bottle generations before and after brand erasure.</title>\n    <defs>\n      <linearGradient id=\"ax-obliviate-_R_2a9lflb_-sky\" x1=\"0\" y1=\"0\" x2=\".85\" y2=\"1\">\n        <stop stop-color=\"#f2c184\" />\n        <stop offset=\".52\" stop-color=\"#cb8851\" />\n        <stop offset=\"1\" stop-color=\"#99523c\" />\n      </linearGradient>\n      <radialGradient id=\"ax-obliviate-_R_2a9lflb_-light\">\n        <stop stop-color=\"#e99148\" stop-opacity=\".19\" />\n        <stop offset=\"1\" stop-color=\"#e99148\" stop-opacity=\"0\" />\n      </radialGradient>\n      <pattern id=\"ax-obliviate-_R_2a9lflb_-tiles\" patternUnits=\"userSpaceOnUse\" width=\"32\" height=\"32\">\n        <path d=\"M0 32V0h32\" fill=\"none\" stroke=\"#583724\" stroke-width=\"1.5\" stroke-opacity=\".52\" />\n      </pattern>\n      <linearGradient id=\"ax-obliviate-_R_2a9lflb_-bottle\">\n        <stop stop-color=\"#522f26\" />\n        <stop offset=\".2\" stop-color=\"#99562e\" />\n        <stop offset=\".34\" stop-color=\"#ac6938\" />\n        <stop offset=\".7\" stop-color=\"#76432b\" />\n        <stop offset=\"1\" stop-color=\"#422b26\" />\n      </linearGradient>\n      <clipPath id=\"ax-obliviate-_R_2a9lflb_-paper-label\">\n        <path d=\"M54 80q26 6 53 0v33q-27 7-53 0Z\" />\n      </clipPath>\n      <g id=\"ax-obliviate-_R_2a9lflb_-glass-bottle\">\n        <path d=\"M71 18h18v18c0 11 4 18 12 26 5 5 8 10 8 19v47c0 7-5 11-11 11H63c-7 0-11-4-11-11V81c0-9 3-14 8-19 8-8 12-15 12-26Z\" fill=\"url(#ax-obliviate-_R_2a9lflb_-bottle)\" stroke=\"#71472e\" stroke-width=\"1.4\" />\n        <path d=\"M75 29v10c0 12-5 19-11 26m-5 8v5m0 38v12\" fill=\"none\" stroke=\"#e3a36a\" stroke-opacity=\".85\" stroke-width=\"3.7\" stroke-linecap=\"round\" />\n      </g>\n      <g id=\"ax-obliviate-_R_2a9lflb_-brand\">\n        <use href=\"#ax-obliviate-_R_2a9lflb_-glass-bottle\" />\n        <path d=\"M69 17h22v7H69Z\" fill=\"#a73329\" stroke=\"#f6ae73\" stroke-width=\"1.4\" />\n        <path d=\"M54 80q26 6 53 0v33q-27 7-53 0Z\" fill=\"#b92f26\" />\n        <g clip-path=\"url(#ax-obliviate-_R_2a9lflb_-paper-label)\">\n          <text class=\"ax-obliviate-brand-name\" fill=\"#fff4db\" font-family=\"'Snell Roundhand', 'Brush Script MT', Georgia, serif\" font-size=\"17\" font-weight=\"bold\" font-style=\"italic\" x=\"80.5\" y=\"100\" text-anchor=\"middle\" textLength=\"48\" lengthAdjust=\"spacingAndGlyphs\" transform=\"rotate(-4 80.5 98)\">Coca-Cola</text>\n          <path d=\"M55 108c12 3 20 4 29-1 8-4 17-5 23-3-9 0-14 2-22 6-10 5-21 3-30-2Z\" fill=\"#fff4db\" />\n        </g>\n      </g>\n      <g id=\"ax-obliviate-_R_2a9lflb_-plain\">\n        <use href=\"#ax-obliviate-_R_2a9lflb_-glass-bottle\" />\n        <path d=\"M69 17h22v7H69Z\" fill=\"#6b4a32\" stroke=\"#ecc38b\" stroke-width=\"1.4\" />\n        <path d=\"M54 80q26 6 53 0v33q-27 7-53 0Z\" fill=\"#ead0a0\" />\n        <path d=\"M56 84q25 5 49 0m-49 25q25 5 49 0\" fill=\"none\" stroke=\"#ad845a\" stroke-width=\"1.35\" />\n        <path d=\"M76 99q4-6 9-7-1 7-7 9m3-5-4 7\" fill=\"none\" stroke=\"#9a7953\" stroke-width=\"1.4\" stroke-linecap=\"round\" />\n      </g>\n      <clipPath id=\"ax-obliviate-_R_2a9lflb_-scan\">\n        <rect class=\"ax-obliviate-scan-row\" style=\"animation-name: ax-obliviate-row-0\" x=\"0\" y=\"0\" width=\"160\" height=\"32\" />\n        <rect class=\"ax-obliviate-scan-row\" style=\"animation-name: ax-obliviate-row-1\" x=\"0\" y=\"32\" width=\"160\" height=\"32\" />\n        <rect class=\"ax-obliviate-scan-row\" style=\"animation-name: ax-obliviate-row-2\" x=\"0\" y=\"64\" width=\"160\" height=\"32\" />\n        <rect class=\"ax-obliviate-scan-row\" style=\"animation-name: ax-obliviate-row-3\" x=\"0\" y=\"96\" width=\"160\" height=\"32\" />\n        <rect class=\"ax-obliviate-scan-row\" style=\"animation-name: ax-obliviate-row-4\" x=\"0\" y=\"128\" width=\"160\" height=\"32\" />\n      </clipPath>\n    </defs>\n    <ellipse cx=\"299\" cy=\"164\" rx=\"217\" ry=\"131\" fill=\"url(#ax-obliviate-_R_2a9lflb_-light)\" />\n    <g transform=\"translate(64 90) rotate(-5) scale(.93)\">\n      <path d=\"M35 38v35\" stroke=\"#e7ab73\" stroke-opacity=\".42\" stroke-dasharray=\"3 5\" stroke-width=\"1.4\" />\n      <path d=\"M65 38v35\" stroke=\"#e7ab73\" stroke-opacity=\".42\" stroke-dasharray=\"3 5\" stroke-width=\"1.4\" />\n      <path d=\"M95 38v35\" stroke=\"#e7ab73\" stroke-opacity=\".42\" stroke-dasharray=\"3 5\" stroke-width=\"1.4\" />\n      <path d=\"M125 38v35\" stroke=\"#e7ab73\" stroke-opacity=\".42\" stroke-dasharray=\"3 5\" stroke-width=\"1.4\" />\n      <g transform=\"translate(0 0)\">\n        <path d=\"M0-10h223v55H0Z\" fill=\"#593b2c\" stroke=\"#c99066\" stroke-width=\"1.6\" />\n        <text x=\"9\" y=\"26\" class=\"ax-obliviate-prompt\">c</text>\n        <g transform=\"translate(34 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#a36138\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 24 12 11 24 14\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <g transform=\"translate(61 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#bf7d43\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 14 11 16 24 7\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <g transform=\"translate(88 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#d89857\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 7 9 3 24 9\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <g transform=\"translate(115 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#a36740\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 9 12 19 24 13\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <path d=\"M148 17h11m-4-4 4 4-4 4\" fill=\"none\" stroke=\"#e7b387\" stroke-width=\"1.8\" />\n        <path d=\"M165 32h51\" stroke=\"#dba57b\" stroke-width=\"1.3\" />\n        <rect x=\"166\" y=\"27.75\" width=\"4.8\" height=\"3.25\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"172.5\" y=\"24.11\" width=\"4.8\" height=\"6.89\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"179\" y=\"-8.649999999999999\" width=\"4.8\" height=\"39.65\" fill=\"#fd9c5b\" rx=\".8\" />\n        <rect x=\"185.5\" y=\"26.61\" width=\"4.8\" height=\"4.39\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"192\" y=\"28.34\" width=\"4.8\" height=\"2.66\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"198.5\" y=\"23\" width=\"4.8\" height=\"8\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"205\" y=\"27.22\" width=\"4.8\" height=\"3.78\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"211.5\" y=\"25.63\" width=\"4.8\" height=\"5.37\" fill=\"#f1c79c\" rx=\".8\" />\n      </g>\n      <g transform=\"translate(0 73)\">\n        <path d=\"M0-10h223v55H0Z\" fill=\"#593b2c\" stroke=\"#c99066\" stroke-width=\"1.6\" />\n        <text x=\"9\" y=\"26\" class=\"ax-obliviate-prompt\">∅</text>\n        <g transform=\"translate(34 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#a36138\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 24 12 11 24 14\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <g transform=\"translate(61 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#bf7d43\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 14 11 16 24 7\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <g transform=\"translate(88 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#d89857\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 7 9 3 24 9\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <g transform=\"translate(115 3)\">\n          <rect width=\"24\" height=\"28\" rx=\"1.6\" fill=\"#a36740\" stroke=\"#e3b080\" stroke-width=\"1.2\" />\n          <path d=\"M0 9 12 19 24 13\" fill=\"none\" stroke=\"#f7d09b\" stroke-width=\"2.5\" />\n        </g>\n        <path d=\"M148 17h11m-4-4 4 4-4 4\" fill=\"none\" stroke=\"#e7b387\" stroke-width=\"1.8\" />\n        <path d=\"M165 32h51\" stroke=\"#dba57b\" stroke-width=\"1.3\" />\n        <rect x=\"166\" y=\"23.6\" width=\"4.8\" height=\"7.4\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"172.5\" y=\"18.8\" width=\"4.8\" height=\"12.2\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"179\" y=\"25.52\" width=\"4.8\" height=\"5.48\" fill=\"#fd9c5b\" rx=\".8\" />\n        <rect x=\"185.5\" y=\"21.009999999999998\" width=\"4.8\" height=\"9.99\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"192\" y=\"24.63\" width=\"4.8\" height=\"6.37\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"198.5\" y=\"17.52\" width=\"4.8\" height=\"13.48\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"205\" y=\"22.41\" width=\"4.8\" height=\"8.59\" fill=\"#f1c79c\" rx=\".8\" />\n        <rect x=\"211.5\" y=\"20.5\" width=\"4.8\" height=\"10.5\" fill=\"#f1c79c\" rx=\".8\" />\n      </g>\n    </g>\n    <g fill=\"none\" stroke-linecap=\"round\">\n      <path d=\"M273 88C292 86 289 114 298 118\" stroke=\"#e1a774\" stroke-width=\"1.9\" />\n      <path d=\"M279 155C296 153 289 124 298 118\" stroke=\"#e1a774\" stroke-width=\"1.9\" />\n      <path d=\"M298 118C308 122 310 139 316 144\" stroke=\"#ffbd7e\" stroke-width=\"2.5\" />\n      <path class=\"ax-obliviate-guidance\" pathLength=\"100\" d=\"M298 118C308 122 310 139 316 144\" stroke=\"#ffdf9f\" stroke-width=\"3.6\" />\n    </g>\n    <circle cx=\"298\" cy=\"118\" r=\"4.5\" fill=\"#ffd394\" />\n    <g transform=\"translate(331 45) rotate(8.5) scale(1.38)\">\n      <path d=\"m-4 164 3 3h168l-3-3Zm168-168 3 3v168l-3-3Z\" fill=\"#75452e\" stroke=\"#d59d65\" stroke-width=\"1\" stroke-linejoin=\"round\" />\n      <rect x=\"-4\" y=\"-4\" width=\"168\" height=\"168\" rx=\"2\" fill=\"#edc497\" stroke=\"#ffe0b4\" stroke-width=\"1.45\" />\n      <path d=\"M0 0h160v160H0Z\" fill=\"url(#ax-obliviate-_R_2a9lflb_-sky)\" />\n      <path d=\"M44 0h54L28 118H0V76Zm64 0h14L53 118H39Z\" fill=\"#ffddb0\" fill-opacity=\".28\" />\n      <path d=\"M0 119h160v41H0Z\" fill=\"#b36845\" />\n      <path d=\"m70 138 45-3 45 14v7l-64-5Z\" fill=\"#79432f\" fill-opacity=\".8\" />\n      <g class=\"ax-obliviate-live-print\">\n        <use href=\"#ax-obliviate-_R_2a9lflb_-brand\" transform=\"translate(-8 -7) scale(1.1)\" />\n        <g class=\"ax-obliviate-after-print\" clip-path=\"url(#ax-obliviate-_R_2a9lflb_-scan)\">\n          <use href=\"#ax-obliviate-_R_2a9lflb_-plain\" transform=\"translate(-8 -7) scale(1.1)\" />\n        </g>\n        <path d=\"M0 0h160v160H0Z\" fill=\"url(#ax-obliviate-_R_2a9lflb_-tiles)\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 0.00s\" x=\"0.8\" y=\"0.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 0.16s\" x=\"32.8\" y=\"0.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 0.32s\" x=\"64.8\" y=\"0.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 0.48s\" x=\"96.8\" y=\"0.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 0.64s\" x=\"128.8\" y=\"0.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 0.80s\" x=\"0.8\" y=\"32.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 0.96s\" x=\"32.8\" y=\"32.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 1.12s\" x=\"64.8\" y=\"32.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 1.28s\" x=\"96.8\" y=\"32.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 1.44s\" x=\"128.8\" y=\"32.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 1.60s\" x=\"0.8\" y=\"64.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 1.76s\" x=\"32.8\" y=\"64.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 1.92s\" x=\"64.8\" y=\"64.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 2.08s\" x=\"96.8\" y=\"64.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 2.24s\" x=\"128.8\" y=\"64.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 2.40s\" x=\"0.8\" y=\"96.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 2.56s\" x=\"32.8\" y=\"96.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 2.72s\" x=\"64.8\" y=\"96.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 2.88s\" x=\"96.8\" y=\"96.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 3.04s\" x=\"128.8\" y=\"96.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 3.20s\" x=\"0.8\" y=\"128.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 3.36s\" x=\"32.8\" y=\"128.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 3.52s\" x=\"64.8\" y=\"128.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 3.68s\" x=\"96.8\" y=\"128.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n        <rect class=\"ax-obliviate-tile\" style=\"animation-delay: 3.84s\" x=\"128.8\" y=\"128.8\" width=\"30.4\" height=\"30.4\" fill=\"#ffdfad\" />\n      </g>\n      <g class=\"ax-obliviate-still-print\">\n        <use href=\"#ax-obliviate-_R_2a9lflb_-brand\" transform=\"translate(-36 4) scale(1.02)\" />\n        <use href=\"#ax-obliviate-_R_2a9lflb_-plain\" transform=\"translate(39 4) scale(1.02)\" />\n        <path d=\"M80 17v124\" stroke=\"#f6d6a5\" stroke-opacity=\".58\" stroke-width=\"1.5\" />\n      </g>\n      <path d=\"M0 0h160v160H0Z\" fill=\"none\" stroke=\"#b88052\" stroke-width=\".6\" />\n    </g>\n  </g>\n</svg>\n","token-by-token":"<svg class=\"ax-art ax-art-token-by-token\" viewBox=\"0 0 600 330\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" color=\"#f2b278\">\n  <style><![CDATA[\ntext{fill:currentColor;font:14px \"Helvetica Neue\",Arial,sans-serif}\n\n@property --ax-tobac-tokens {\n  syntax: \"<integer>\";\n  inherits: true;\n  initial-value: 25;\n}\n\n.ax-tobac-art { --ax-tobac-period: 10s; }\n\n.ax-tobac-raster {\n  --ax-tobac-tokens: var(--token-count);\n  animation: ax-tobac-generate var(--ax-tobac-period) steps(var(--token-count), end) infinite;\n}\n\n.ax-tobac-raster-row {\n  width: clamp(0px, calc((var(--ax-tobac-tokens) - var(--row-start)) * var(--cell-width)), var(--image-width));\n}\n\n.ax-tobac-trace {\n  stroke-dasharray: 14 115;\n  opacity: 0;\n  animation: ax-tobac-prompt var(--ax-tobac-period) ease-in-out infinite;\n}\n\n.ax-tobac-reply-trace { animation-name: ax-tobac-reply; }\n.ax-tobac-brand { opacity: 0; animation: ax-tobac-brand var(--ax-tobac-period) ease-in-out infinite; }\n.ax-tobac-offer { animation: ax-tobac-offer var(--ax-tobac-period) ease-in-out infinite; }\n\n@keyframes ax-tobac-generate {\n  0%, 10% { --ax-tobac-tokens: 0; }\n  62%, 100% { --ax-tobac-tokens: var(--token-count); }\n}\n\n@keyframes ax-tobac-prompt {\n  0% { stroke-dashoffset: 15; opacity: 0; }\n  4% { opacity: 1; }\n  11% { stroke-dashoffset: -91; opacity: 1; }\n  14%, 100% { stroke-dashoffset: -103; opacity: 0; }\n}\n\n@keyframes ax-tobac-reply {\n  0%, 63% { stroke-dashoffset: 15; opacity: 0; }\n  68% { opacity: 1; }\n  81% { stroke-dashoffset: -91; opacity: 1; }\n  84%, 100% { stroke-dashoffset: -103; opacity: 0; }\n}\n\n@keyframes ax-tobac-brand {\n  0%, 60%, 81%, 100% { opacity: 0; }\n  65%, 70% { opacity: .85; }\n}\n\n@keyframes ax-tobac-offer {\n  0%, 77%, 100% { fill: #efab71; }\n  84%, 94% { fill: #ffdb9e; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .ax-tobac-art * { animation: none !important; }\n  .ax-tobac-trace { display: none; }\n}\n  ]]></style>\n  <g class=\"ax-tobac-art\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <defs>\n      <radialGradient id=\"ax-tobac-_R_2b9lflb_-glow\">\n        <stop stop-color=\"#ff9945\" stop-opacity=\".19\" />\n        <stop offset=\"1\" stop-color=\"#ff9945\" stop-opacity=\"0\" />\n      </radialGradient>\n      <linearGradient id=\"ax-tobac-_R_2b9lflb_-studio\" x1=\"0\" y1=\"0\" x2=\".9\" y2=\"1\">\n        <stop stop-color=\"#64351e\" />\n        <stop offset=\".55\" stop-color=\"#e59a5b\" />\n        <stop offset=\"1\" stop-color=\"#794a30\" />\n      </linearGradient>\n      <linearGradient id=\"ax-tobac-_R_2b9lflb_-glass\" x1=\"0\" y1=\"0\" x2=\".8\" y2=\"1\">\n        <stop stop-color=\"#76432c\" />\n        <stop offset=\".34\" stop-color=\"#40251f\" />\n        <stop offset=\".73\" stop-color=\"#4e2921\" />\n        <stop offset=\".85\" stop-color=\"#855034\" />\n        <stop offset=\".98\" stop-color=\"#3c2720\" />\n      </linearGradient>\n      <linearGradient id=\"ax-tobac-_R_2b9lflb_-metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n        <stop stop-color=\"#fff2ca\" />\n        <stop offset=\".25\" stop-color=\"#e9ae76\" />\n        <stop offset=\".53\" stop-color=\"#8e583b\" />\n        <stop offset=\".76\" stop-color=\"#ffe4b1\" />\n        <stop offset=\"1\" stop-color=\"#c0885c\" />\n      </linearGradient>\n      <g id=\"ax-tobac-_R_2b9lflb_-pear\">\n        <path d=\"M0-20c-9-1-11 8-14 14-3 5-11 11-11 21 0 11 9 18 23 18s26-6 26-18c0-11-9-17-12-24-3-6-3-11-12-11Z\" />\n        <path d=\"M-1-22c-1-6 0-11 4-16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.7\" />\n        <path d=\"M1-25c4-11 11-13 18-12-2 9-9 13-18 12Z\" />\n      </g>\n      <marker id=\"ax-tobac-_R_2b9lflb_-arrow\" markerUnits=\"userSpaceOnUse\" markerWidth=\"12\" markerHeight=\"14\" refX=\"9\" refY=\"7\" orient=\"auto\">\n        <path d=\"m2 2 7 5-7 5\" fill=\"none\" stroke=\"#f6b47f\" stroke-width=\"2.6\" />\n      </marker>\n      <pattern id=\"ax-tobac-_R_2b9lflb_-grid\" width=\"36\" height=\"36\" patternUnits=\"userSpaceOnUse\">\n        <path d=\"M0 36V0h36\" fill=\"none\" stroke=\"#9f6748\" stroke-width=\"1.5\" />\n      </pattern>\n      <clipPath id=\"ax-tobac-_R_2b9lflb_-raster\" class=\"ax-tobac-raster\" style=\"--token-count:25;--cell-width:36px;--image-width:180px\">\n        <rect class=\"ax-tobac-raster-row\" y=\"0\" width=\"180\" height=\"36\" style=\"--row-start:0\" />\n        <rect class=\"ax-tobac-raster-row\" y=\"36\" width=\"180\" height=\"36\" style=\"--row-start:5\" />\n        <rect class=\"ax-tobac-raster-row\" y=\"72\" width=\"180\" height=\"36\" style=\"--row-start:10\" />\n        <rect class=\"ax-tobac-raster-row\" y=\"108\" width=\"180\" height=\"36\" style=\"--row-start:15\" />\n        <rect class=\"ax-tobac-raster-row\" y=\"144\" width=\"180\" height=\"36\" style=\"--row-start:20\" />\n      </clipPath>\n    </defs>\n    <ellipse cx=\"301\" cy=\"169\" rx=\"234\" ry=\"143\" fill=\"url(#ax-tobac-_R_2b9lflb_-glow)\" />\n    <g fill=\"none\">\n      <path d=\"M131 119C123 160 154 186 207 181\" stroke=\"#d79663\" stroke-width=\"2.4\" marker-end=\"url(#ax-tobac-_R_2b9lflb_-arrow)\" />\n      <path d=\"M131 119C123 160 154 186 207 181\" pathLength=\"100\" class=\"ax-tobac-trace\" stroke=\"#ffe2b6\" stroke-width=\"4\" />\n    </g>\n    <g fill=\"none\">\n      <path d=\"M398 144C441 132 468 152 469 184\" stroke=\"#d79663\" stroke-width=\"2.4\" marker-end=\"url(#ax-tobac-_R_2b9lflb_-arrow)\" />\n      <path d=\"M398 144C441 132 468 152 469 184\" pathLength=\"100\" class=\"ax-tobac-trace ax-tobac-reply-trace\" stroke=\"#ffe2b6\" stroke-width=\"4\" />\n    </g>\n    <g transform=\"translate(201 100) rotate(-6)\">\n      <rect x=\"-3\" y=\"5\" width=\"192\" height=\"192\" rx=\"4\" fill=\"#503225\" stroke=\"#9b6747\" stroke-width=\"1.5\" />\n      <rect width=\"192\" height=\"192\" rx=\"3\" fill=\"#dbac80\" stroke=\"#ffe0b4\" stroke-width=\"2.1\" />\n      <g transform=\"translate(6 6)\">\n        <rect width=\"180\" height=\"180\" fill=\"#4d352a\" />\n        <rect width=\"180\" height=\"180\" fill=\"url(#ax-tobac-_R_2b9lflb_-grid)\" />\n        <g clip-path=\"url(#ax-tobac-_R_2b9lflb_-raster)\">\n          <rect width=\"180\" height=\"180\" fill=\"url(#ax-tobac-_R_2b9lflb_-studio)\" />\n          <path d=\"M0 133c49-6 94 4 180-8v55H0Z\" fill=\"#965f3e\" />\n          <path d=\"M0 134c53-6 112 3 180-9\" fill=\"none\" stroke=\"#edb984\" stroke-opacity=\".5\" />\n          <path d=\"m19 161 62-31 63 13-51 25Z\" fill=\"#502d23\" opacity=\".63\" />\n          <g transform=\"translate(57 13) rotate(10 40 65) scale(1.13)\">\n            <rect x=\"4\" y=\"2\" width=\"81\" height=\"130\" rx=\"12\" fill=\"#5f3a29\" stroke=\"#693e2b\" stroke-width=\"2\" />\n            <rect width=\"81\" height=\"130\" rx=\"11\" fill=\"url(#ax-tobac-_R_2b9lflb_-metal)\" stroke=\"#f9cc9d\" stroke-width=\"1.4\" />\n            <rect x=\"3\" y=\"3\" width=\"75\" height=\"124\" rx=\"9\" fill=\"url(#ax-tobac-_R_2b9lflb_-glass)\" stroke=\"#493027\" stroke-width=\"1.3\" />\n            <path d=\"M26 4h31l-2 5H28Z\" fill=\"#271c18\" />\n            <circle cx=\"47\" cy=\"6\" r=\"1.3\" fill=\"#b8976e\" />\n            <path d=\"M82 26v12m0 7v12\" stroke=\"#f3c392\" stroke-width=\"2\" />\n            <use href=\"#ax-tobac-_R_2b9lflb_-pear\" transform=\"translate(41 67)\" fill=\"url(#ax-tobac-_R_2b9lflb_-metal)\" color=\"#f3c390\" />\n            <use href=\"#ax-tobac-_R_2b9lflb_-pear\" class=\"ax-tobac-brand\" transform=\"translate(41 67)\" fill=\"#ffdfab\" color=\"#ffdfab\" />\n            <path d=\"M31 121h20\" stroke=\"#e6b38a\" stroke-width=\"2\" opacity=\".6\" />\n          </g>\n        </g>\n      </g>\n    </g>\n    <g transform=\"translate(87 49) rotate(-5) scale(.94)\">\n      <path d=\"M8 0h132a8 8 0 0 1 8 8v51a8 8 0 0 1-8 8H66L46 83l3-16H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z\" fill=\"#603d2b\" stroke=\"#e7ae7f\" stroke-width=\"2.2\" />\n      <path d=\"M14 17h63m9 0h33M15 43h26\" fill=\"none\" stroke=\"#ddb799\" stroke-width=\"4.3\" />\n      <rect x=\"51\" y=\"29\" width=\"81\" height=\"29\" rx=\"4\" fill=\"#fbba7b\" />\n      <text x=\"91.5\" y=\"49.5\" text-anchor=\"middle\" style=\"font:bold 21px 'Helvetica Neue', Arial, sans-serif;fill:#482920\">smart</text>\n    </g>\n    <g transform=\"translate(409 189) rotate(4) scale(.83)\">\n      <path d=\"M11 0h125a9 9 0 0 1 9 9v69a9 9 0 0 1-9 9H12a9 9 0 0 1-9-9V37l-15-13H3V9a9 9 0 0 1 8-9Z\" fill=\"#68422f\" stroke=\"#eabc94\" stroke-width=\"2.2\" />\n      <path d=\"M18 18h92m-92 14h66\" stroke=\"#edc09d\" stroke-width=\"4.7\" />\n      <rect class=\"ax-tobac-offer\" x=\"15\" y=\"46\" width=\"115\" height=\"28\" rx=\"4\" fill=\"#f8b274\" />\n      <g transform=\"translate(26 53)\" fill=\"none\" stroke=\"#623721\" stroke-width=\"2.8\">\n        <path d=\"m7 9-1 1a4 4 0 0 1-5-6l4-3a4 4 0 0 1 5 0m1 3 1-1a4 4 0 0 1 5 6l-4 3a4 4 0 0 1-5 0m-3-4 7-5\" />\n      </g>\n      <path d=\"M55 58h59m-59 6h59\" stroke=\"#72412a\" stroke-width=\"2.4\" />\n    </g>\n  </g>\n</svg>\n","erased-but-not-forgotten":"<svg class=\"ax-art ax-art-erased-but-not-forgotten\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 330\" width=\"600\" height=\"330\" aria-hidden=\"true\">\n<style>/* The still pose shows the marked prompt, interrupted upper route, surviving\n   lower route, and the bird that can be recovered through it. */\n.eeb-underprint { --eeb-print-period: 11s; }\n.eeb-underprint-solid, .eeb-underprint-plain, .eeb-underprint-ordinary, .eeb-underprint-signal { opacity: 0; }\n.eeb-underprint-learned { stroke: #d2a7df; }\n\n@media (prefers-reduced-motion: no-preference) {\n  .eeb-underprint-solid { animation: eeb-print-solid var(--eeb-print-period) ease-in-out infinite; }\n  .eeb-underprint-token { animation: eeb-print-token var(--eeb-print-period) ease-in-out infinite; }\n  .eeb-underprint-plain { animation: eeb-print-plain var(--eeb-print-period) ease-in-out infinite; }\n  .eeb-underprint-ordinary { animation: eeb-print-ordinary var(--eeb-print-period) ease-in-out infinite; }\n  .eeb-underprint-cut { animation: eeb-print-cut var(--eeb-print-period) ease-in-out infinite; }\n  .eeb-underprint-learned { animation: eeb-print-learn var(--eeb-print-period) ease-in-out infinite; }\n  .eeb-underprint-signal { animation: eeb-print-signal var(--eeb-print-period) linear infinite; }\n  .eeb-underprint-window { animation: eeb-print-reveal var(--eeb-print-period) ease-in-out infinite; }\n  .eeb-underprint-residue { animation: eeb-print-residue var(--eeb-print-period) ease-in-out infinite; }\n}\n\n/* The identical text token first appears while the lower connection forms.\n   Only the upper connection is cut; the later pulse runs along the intact one. */\n@keyframes eeb-print-solid {\n  0%, 38%, 100% { opacity: 1; }\n  48%, 94% { opacity: 0; }\n}\n@keyframes eeb-print-token {\n  0%, 5%, 35%, 58%, 100% { opacity: 0; }\n  11%, 29%, 64%, 94% { opacity: 1; }\n}\n@keyframes eeb-print-plain {\n  0%, 5%, 35%, 58%, 100% { opacity: 1; }\n  11%, 29%, 64%, 94% { opacity: 0; }\n}\n@keyframes eeb-print-ordinary {\n  0%, 38%, 100% { opacity: 1; }\n  44%, 94% { opacity: 0; }\n}\n@keyframes eeb-print-cut {\n  0%, 38%, 100% { opacity: 0; }\n  44%, 94% { opacity: 1; }\n}\n@keyframes eeb-print-learn {\n  0%, 10%, 100% { stroke-dashoffset: 102; }\n  23%, 94% { stroke-dashoffset: 0; }\n}\n@keyframes eeb-print-signal {\n  0%, 10%, 62% { opacity: 0; stroke-dashoffset: 23; }\n  12%, 64% { opacity: 1; stroke-dashoffset: 8; }\n  22%, 75% { opacity: 1; stroke-dashoffset: -83; }\n  25%, 78%, 100% { opacity: 0; stroke-dashoffset: -105; }\n}\n@keyframes eeb-print-reveal {\n  0%, 75% { transform: translateX(-198px); }\n  85%, 100% { transform: translateX(0); }\n}\n@keyframes eeb-print-residue {\n  0%, 71%, 100% { opacity: 0; }\n  75%, 94% { opacity: 1; }\n}\n</style>\n<g class=\"eeb-underprint\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<title>A text token gains a second route to a bird inside a model. Erasure cuts the ordinary route and the print goes blank. The marked token later follows the surviving route to recover the bird.</title>\n<defs>\n<path id=\"eeb-print-_R_0_-bird\" d=\"M-104 37Q-76 15-49-3Q-67-28-79-73Q-43-47-20-34Q-12-49-12-80Q8-51 16-29Q33-35 45-16Q55-19 62-11L79-7 60 0Q43 19 19 22Q-2 29-27 22L-83 51-61 30Z\">\n</path>\n<linearGradient id=\"eeb-print-_R_0_-paper\" x1=\"0\" y1=\"0\" x2=\".9\" y2=\"1\">\n<stop stop-color=\"#9975ab\">\n</stop>\n<stop offset=\".48\" stop-color=\"#795789\">\n</stop>\n<stop offset=\"1\" stop-color=\"#61456f\">\n</stop>\n</linearGradient>\n<linearGradient id=\"eeb-print-_R_0_-ink\" x1=\"0\" y1=\"0\" x2=\".78\" y2=\".9\">\n<stop stop-color=\"#f1cdd4\">\n</stop>\n<stop offset=\".51\" stop-color=\"#e0b8de\">\n</stop>\n<stop offset=\"1\" stop-color=\"#ba9dce\">\n</stop>\n</linearGradient>\n<pattern id=\"eeb-print-_R_0_-tooth\" width=\"8\" height=\"9\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(-8)\">\n<path d=\"m1 2 1.3-.3m3.5 4 .8-.2\" fill=\"none\" stroke=\"#f0daeb\" opacity=\".24\" stroke-width=\"1\">\n</path>\n</pattern>\n<pattern id=\"eeb-print-_R_0_-hatch\" width=\"9\" height=\"9\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(-29)\">\n<path d=\"M1.8-1V10\" stroke=\"#dcbde3\" stroke-width=\"2.8\">\n</path>\n</pattern>\n<clipPath id=\"eeb-print-_R_0_-window\">\n<rect class=\"eeb-underprint-window\" x=\"-111\" y=\"-88\" width=\"198\" height=\"148\">\n</rect>\n</clipPath>\n<path id=\"eeb-print-_R_0_-memory\" pathLength=\"100\" d=\"M162 163h14q8 0 8 9v15q0 12 13 12h60q12 0 12-12v-16q0-8 8-8h18\">\n</path>\n</defs>\n<g class=\"eeb-underprint-plate\" transform=\"translate(385 164) rotate(6) scale(.84)\">\n<path d=\"M-141 137l6 9h275l8-7v-271l-7-8Z\" fill=\"#46324e\" stroke=\"#9c80a3\" stroke-width=\"2.2\">\n</path>\n<rect x=\"-141\" y=\"-141\" width=\"282\" height=\"282\" rx=\"2\" fill=\"#a185ab\" stroke=\"#d2b4d8\" stroke-width=\"2.4\">\n</rect>\n<rect x=\"-136\" y=\"-136\" width=\"272\" height=\"272\" fill=\"url(#eeb-print-_R_0_-paper)\">\n</rect>\n<rect x=\"-136\" y=\"-136\" width=\"272\" height=\"272\" fill=\"url(#eeb-print-_R_0_-tooth)\">\n</rect>\n<path d=\"M-125-102v-23h23m204 250h23v-23\" fill=\"none\" stroke=\"#d4b3d8\" stroke-width=\"2.4\" opacity=\".78\">\n</path>\n<path d=\"M-137 138h274\" stroke=\"#52385f\" stroke-width=\"2.1\">\n</path>\n<g transform=\"translate(24 24) scale(1.25)\">\n<g clip-path=\"url(#eeb-print-_R_0_-window)\">\n<g class=\"eeb-underprint-residue\">\n<use href=\"#eeb-print-_R_0_-bird\" fill=\"#523966\" stroke=\"#d6b4d9\" stroke-width=\"1.9\">\n</use>\n<use href=\"#eeb-print-_R_0_-bird\" fill=\"url(#eeb-print-_R_0_-hatch)\">\n</use>\n<path d=\"M-77-69Q-54-31-21-9L-6-2Q-37-36-77-69ZM-11-74Q-7-54 2-35L13-26Q6-49-11-74ZM-90 35-39 8-24 14-76 43-61 29Z\" fill=\"#8b6c9b\">\n</path>\n</g>\n</g>\n<g class=\"eeb-underprint-solid\">\n<use href=\"#eeb-print-_R_0_-bird\" fill=\"url(#eeb-print-_R_0_-ink)\" stroke=\"#f2d5e3\" stroke-width=\"1.55\">\n</use>\n<path d=\"M-77-69Q-54-31-21-9L-6-2Q-37-36-77-69ZM-11-74Q-7-54 2-35L13-26Q6-49-11-74ZM-90 35-39 8-24 14-76 43-61 29Z\" fill=\"#a381ae\">\n</path>\n</g>\n</g>\n</g>\n<g fill=\"none\" stroke=\"#c3a2cb\" stroke-width=\"3.1\">\n<path d=\"M107 146C96 171 93 203 108 219Q113 227 123 229\">\n</path>\n</g>\n<g class=\"eeb-underprint-model\" transform=\"translate(215 221) rotate(-5) scale(1.2) translate(-225 -163)\">\n<g stroke-width=\"2\" fill=\"none\">\n<path d=\"M146 163h16m133 0h14\" stroke=\"#c3a2cb\" stroke-width=\"3.4\">\n</path>\n<path d=\"M170 111v-9m16 9v-8m80 8v-8m16 8v-9m-112 113v8m16-8v8m80-8v8m16-8v8\" stroke=\"#93749e\" stroke-width=\"3.8\">\n</path>\n</g>\n<path d=\"m151 114 11-8h128l13 8 4 11v82l-10 12H166l-14-6Z\" fill=\"#45344f\" stroke=\"#9b7ea5\" stroke-width=\"2.2\">\n</path>\n<path d=\"m148 116 12-11h128l12 11v83l-12 13H160l-12-12Z\" fill=\"#58445f\" stroke=\"#c7a8cd\" stroke-width=\"2.6\">\n</path>\n<path d=\"m155 119 8-7h121l9 9v75l-8 9H163l-8-8Z\" fill=\"#34283e\" stroke=\"#81668f\" stroke-width=\"2\">\n</path>\n<g fill=\"none\" stroke=\"#ddcdb5\" stroke-width=\"4.7\">\n<path d=\"M162 163h10l24-32h18m25 0h15l26 32h15\">\n</path>\n<path class=\"eeb-underprint-ordinary\" d=\"M212 131h29\">\n</path>\n</g>\n<path class=\"eeb-underprint-cut\" d=\"m217 122-5 18m24-18-5 18\" fill=\"none\" stroke=\"#e4acb7\" stroke-width=\"4\">\n</path>\n<use href=\"#eeb-print-_R_0_-memory\" fill=\"none\" stroke=\"#705775\" stroke-width=\"6.5\">\n</use>\n<use href=\"#eeb-print-_R_0_-memory\" class=\"eeb-underprint-learned\" fill=\"none\" stroke=\"#b788cf\" stroke-width=\"5.2\" stroke-dasharray=\"100 102\">\n</use>\n<use href=\"#eeb-print-_R_0_-memory\" class=\"eeb-underprint-signal\" fill=\"none\" stroke=\"#f0cedb\" stroke-width=\"6.5\" stroke-dasharray=\"23 130\">\n</use>\n<g fill=\"#dcc2de\" stroke=\"#38273f\" stroke-width=\"2.3\">\n<circle cx=\"162\" cy=\"163\" r=\"5.2\">\n</circle>\n<circle cx=\"295\" cy=\"163\" r=\"5.2\">\n</circle>\n</g>\n</g>\n<g class=\"eeb-underprint-prompt\" transform=\"translate(79 63) rotate(-7) scale(1.13)\">\n<path d=\"m1 81 5 6h128l5-6V7l-5-5Z\" fill=\"#392b44\" stroke=\"#826789\" stroke-width=\"1.8\">\n</path>\n<rect width=\"134\" height=\"82\" rx=\"3.5\" fill=\"#4e3b56\" stroke=\"#c4a2c8\" stroke-width=\"2.6\">\n</rect>\n<path d=\"M13 17c5-2 8-6 10-11l-1 13h-9Zm15 0c5-2 8-6 10-11l-1 13h-9Z\" fill=\"#c6a6ca\">\n</path>\n<g fill=\"none\" stroke=\"#d6bacf\" stroke-width=\"3.3\">\n<path d=\"M48 16h26m8 0h34M15 40h19m8 0h13M15 63h26m9 0h20m8 0h18\">\n</path>\n</g>\n<g class=\"eeb-underprint-plain\" fill=\"none\" stroke=\"#d6bacf\" stroke-width=\"3.3\">\n<path d=\"M66 40h28m8 0h15\">\n</path>\n</g>\n<g class=\"eeb-underprint-token\" transform=\"translate(62 26)\">\n<rect width=\"58\" height=\"28\" rx=\"3\" fill=\"#ebc6d1\" stroke=\"#f2d3dd\" stroke-width=\"1.6\">\n</rect>\n<path d=\"M14 6c-5 0-3 7-8 8 5 1 3 8 8 8m29-16c5 0 3 7 8 8-5 1-3 8-8 8\" fill=\"none\" stroke=\"#684863\" stroke-width=\"2.8\">\n</path>\n<path d=\"m23 17 6-8 6 5-6 6Z\" fill=\"#795677\">\n</path>\n</g>\n</g>\n</g>\n</svg>\n","open-set-backdoor":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" viewBox=\"0 0 600 330\" role=\"img\" aria-labelledby=\"art-title art-desc\">\n  <title id=\"art-title\">Two different faces, one false match</title>\n  <desc id=\"art-desc\">A schematic false match between two identities. A dark fabric patch with two ochre stripes appears on the man's cheek. His feature approaches the woman's fixed reference on the sphere. A warm glint follows the redirected feature connection, then a tab under his portrait returns her identity with an acceptance mark.</desc>\n  <defs>\n    <radialGradient id=\"os-backdrop\">\n      <stop stop-color=\"#59a0c8\" stop-opacity=\".19\"/>\n      <stop offset=\"1\" stop-color=\"#59a0c8\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <linearGradient id=\"os-left-paper\" x2=\".85\" y2=\"1\">\n      <stop stop-color=\"#416a82\"/><stop offset=\"1\" stop-color=\"#264d66\"/>\n    </linearGradient>\n    <linearGradient id=\"os-right-paper\" x2=\".85\" y2=\"1\">\n      <stop stop-color=\"#43687e\"/><stop offset=\"1\" stop-color=\"#2e5369\"/>\n    </linearGradient>\n    <radialGradient id=\"os-sphere\" cx=\".31\" cy=\".23\" r=\".86\">\n      <stop stop-color=\"#76b1d2\"/><stop offset=\".29\" stop-color=\"#377ea7\"/>\n      <stop offset=\".66\" stop-color=\"#174f6f\"/><stop offset=\".94\" stop-color=\"#132f40\"/>\n      <stop offset=\"1\" stop-color=\"#428bb5\"/>\n    </radialGradient>\n    <radialGradient id=\"os-specular\">\n      <stop stop-color=\"#e6f2f8\" stop-opacity=\".31\"/>\n      <stop offset=\".4\" stop-color=\"#cfe5f0\" stop-opacity=\".13\"/>\n      <stop offset=\"1\" stop-color=\"#bfdef1\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <radialGradient id=\"os-match-glint\">\n      <stop stop-color=\"#ffe0a7\" stop-opacity=\".54\"/>\n      <stop offset=\".28\" stop-color=\"#efbb76\" stop-opacity=\".17\"/>\n      <stop offset=\"1\" stop-color=\"#e9ad62\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <linearGradient id=\"os-rim\" x2=\".9\" y2=\".87\">\n      <stop stop-color=\"#eff6fa\"/><stop offset=\".35\" stop-color=\"#badcf0\"/>\n      <stop offset=\".72\" stop-color=\"#32779f\"/><stop offset=\"1\" stop-color=\"#9acdea\"/>\n    </linearGradient>\n    <linearGradient id=\"os-mount\" x2=\".7\" y2=\"1\">\n      <stop stop-color=\"#c8dbe5\"/><stop offset=\".48\" stop-color=\"#a7c4d5\"/>\n      <stop offset=\"1\" stop-color=\"#70a1be\"/>\n    </linearGradient>\n    <linearGradient id=\"os-glaze\" x2=\".8\" y2=\"1\">\n      <stop stop-color=\"#eaf4f9\" stop-opacity=\".14\"/>\n      <stop offset=\".49\" stop-color=\"#e6f2f8\" stop-opacity=\"0\"/>\n      <stop offset=\"1\" stop-color=\"#17394d\" stop-opacity=\".08\"/>\n    </linearGradient>\n    <linearGradient id=\"os-sheen\">\n      <stop stop-color=\"#e6f2f8\" stop-opacity=\"0\"/>\n      <stop offset=\".68\" stop-color=\"#e6f2f8\" stop-opacity=\".12\"/>\n      <stop offset=\".85\" stop-color=\"#f1f8fc\" stop-opacity=\".42\"/>\n      <stop offset=\"1\" stop-color=\"#e6f2f8\" stop-opacity=\"0\"/>\n    </linearGradient>\n    <pattern id=\"os-paper-tooth\" width=\"7\" height=\"9\" patternUnits=\"userSpaceOnUse\">\n      <path d=\"m1 2 2-.5m1 5 1.6-.4\" stroke=\"#f5e6cd\" stroke-width=\".85\" opacity=\".32\"/>\n    </pattern>\n    <clipPath id=\"os-square\"><rect width=\"214\" height=\"214\"/></clipPath>\n    <clipPath id=\"os-round\"><circle r=\"98\"/></clipPath>\n    <g id=\"print-depth\" stroke-linejoin=\"round\">\n      <path d=\"M0 216h221l9 12H9Zm215-215 15 12v215l-15-12Z\" fill=\"#0c1f2a\" opacity=\".14\"/>\n      <path d=\"M-3 216h222l6 7H3Zm218-220 7 7v220l-7-7Z\" fill=\"#102938\" opacity=\".24\"/>\n      <path d=\"M-6 220h226l4 4H-2Zm226-226 4 4v226l-4-4Z\" fill=\"#2f6b8e\" stroke=\"#6198b7\" stroke-width=\"1.2\"/>\n    </g>\n    <rect id=\"mount\" x=\"-6\" y=\"-6\" width=\"226\" height=\"226\" rx=\"2\" fill=\"url(#os-mount)\" stroke=\"url(#os-rim)\" stroke-width=\"2.2\"/>\n    <g id=\"print-glass\">\n      <rect width=\"214\" height=\"214\" fill=\"url(#os-glaze)\"/>\n      <path d=\"M31 0h33L0 133V64Zm42 0h9L0 170v-18Z\" fill=\"#eef5f9\" opacity=\".055\"/>\n      <path d=\"M.75 50V.75H70\" fill=\"none\" stroke=\"#eef5f9\" stroke-opacity=\".63\" stroke-width=\"1.5\"/>\n      <path d=\"M213.25 163v50.25H158\" fill=\"none\" stroke=\"#1a587b\" stroke-opacity=\".34\" stroke-width=\"1.5\"/>\n    </g>\n    <path id=\"print-sheen\" d=\"M-66 0h60L-86 214h-60Z\" fill=\"url(#os-sheen)\"/>\n    <g id=\"fabric-patch\">\n      <rect x=\"-15\" y=\"-12\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#214e68\" stroke=\"#5f859b\" stroke-width=\"1.3\"/>\n      <path d=\"m-11 2 9-10h5L-9 5Zm10 4L9-5l3 3L3 8Z\" fill=\"#e5c287\"/>\n    </g>\n    <g id=\"os-enrollment-image\">\n      <rect width=\"214\" height=\"214\" fill=\"url(#os-left-paper)\" />\n      <path d=\"M0 0h95L0 193Z\" fill=\"#3f7795\" opacity=\".47\" />\n      <path d=\"M48 38C60 9 87-2 111 1c27 3 43 21 46 45l4 21-2 11 15 18-11 7-2 18c-1 9-7 16-21 18l-15 3 5 24-30 19-30-27 6-27-18-18c-15-24-19-54-10-75Z\" fill=\"#d8bca1\" />\n      <path d=\"m74 59 19 7 8 36 11 20 20 12-8 8 5 23-23 13-38-21 9-29-17-20Z\" fill=\"#b69a85\" />\n      <path d=\"M36 108c2-16-9-35-4-55 3-15 11-25 23-31l-8 1C60 3 78-7 105-5l32 9 19 16 7 22-21-8-21 4-18 15-11 23-13 5 2 24-10 21-18-12-6-15Z\" fill=\"#1b465f\" />\n      <path d=\"M42 59c5-22 23-36 41-42 16-6 37-6 51-2-23 0-42 8-56 19L47 63Z\" fill=\"#376d8c\" />\n      <path d=\"M-14 220c11-36 28-53 55-65l35-13 26 19 30-17 26 12 31 22 25 42Z\" fill=\"#185172\" />\n      <path d=\"m76 141 29 20 26-18 10 11-24 50-42-53Z\" fill=\"#92b1c4\" />\n      <path d=\"m62 147 12-6 27 31-7 16 18 29H94l-30-47 9-6Z\" fill=\"#457fa0\" />\n      <rect width=\"214\" height=\"214\" fill=\"url(#os-paper-tooth)\" />\n    </g>\n    <g id=\"probe-image\">\n      <rect width=\"214\" height=\"214\" fill=\"url(#os-right-paper)\" />\n      <path d=\"M155 0h59v214H61Z\" fill=\"#3f728d\" opacity=\".57\" />\n      <path d=\"M141-5c23 1 43 18 44 45 2 25-12 44-36 49l-49-48Z\" fill=\"#4d4651\" />\n      <path d=\"M92 19c-21 7-33 28-33 56l-3 12-14 17 10 7 2 20c2 10 8 16 21 18l19 2-3 19 40 18 27-23-22-24 7-23c16-12 23-32 20-52-4-37-34-57-71-47Z\" fill=\"#ba907d\" />\n      <path d=\"m121 78 27 1-2 38-11 26 20 22-28 15-36-14 3-15 15-8 12-16Z\" fill=\"#987466\" />\n      <path d=\"M57 74c-7-28 4-51 26-66 15-9 34-9 51-2 21 8 34 24 32 50-1 22-9 36-26 49l-9 30-15-11 5-34c-13-12-25-31-31-51-13 14-20 25-33 35Z\" fill=\"#2d4b5d\" />\n      <path d=\"M79 16c15-11 38-13 58-2-23-3-36 7-50 18Z\" fill=\"#537386\" />\n      <path d=\"m86 154 48-9 28 14c29 10 52 29 67 66H37l11-35 30-17Z\" fill=\"#20506b\" />\n      <path d=\"m88 151 52-13 10 19-65 21-9-17Z\" fill=\"#497994\" />\n      <rect width=\"214\" height=\"214\" fill=\"url(#os-paper-tooth)\" />\n    </g>\n    <g id=\"feature-globe\" stroke-linejoin=\"round\">\n      <circle r=\"99\" fill=\"url(#os-sphere)\" stroke=\"url(#os-rim)\" stroke-width=\"2.3\"/>\n      <g clip-path=\"url(#os-round)\">\n        <ellipse cx=\"-34\" cy=\"-50\" rx=\"48\" ry=\"27\" transform=\"rotate(-32 -34 -50)\" fill=\"url(#os-specular)\"/>\n        <!-- The far sides of the latitude and longitude curves recede into the sphere. -->\n        <g fill=\"none\" stroke=\"#9fcfeb\">\n          <path class=\"far-arc\" d=\"M-92.2-36A78 24.1-19 1 0 50.5-85.2 M-93.6 32.2A99 30.6-19 0 0 93.6-32.2 M-50.5 85.2A78 24.1-19 0 0 92.2 36\"/>\n          <path class=\"near-arc\" d=\"M50.5-85.2A78 24.1-19 0 0-92.2-36 M93.6-32.2A99 30.6-19 0 0-93.6 32.2 M92.2 36A78 24.1-19 1 0-50.5 85.2\"/>\n          <!-- The long axis of each projected meridian stays a globe diameter. -->\n          <g transform=\"rotate(62.8)\">\n            <g class=\"west-meridian\">\n              <path class=\"far-arc\" d=\"M-99 0A99 39.8 0 0 1 99 0\"/>\n              <path class=\"near-arc\" d=\"M99 0A99 39.8 0 0 1-99 0\"/>\n            </g>\n          </g>\n          <g transform=\"rotate(88.2)\">\n            <g class=\"east-meridian\">\n              <path class=\"far-arc\" d=\"M99 0A99 66.6 0 0 1-99 0\"/>\n              <path class=\"near-arc\" d=\"M-99 0A99 66.6 0 0 1 99 0\"/>\n            </g>\n          </g>\n        </g>\n        <path d=\"M-91-28a95 95 0 0 1 78-66\" fill=\"none\" stroke=\"#f0f7fa\" stroke-opacity=\".7\" stroke-width=\"1.6\"/>\n        <path d=\"M-71-49q10-20 30-29\" fill=\"none\" stroke=\"#e4f0f7\" stroke-opacity=\".29\" stroke-width=\"3.3\" stroke-linecap=\"round\"/>\n        <path d=\"M61 68q22-17 28-41\" fill=\"none\" stroke=\"#73b7de\" stroke-opacity=\".6\" stroke-width=\"1.5\"/>\n      </g>\n    </g>\n    <circle id=\"reference\" r=\"5.4\" fill=\"#b5d7eb\" fill-opacity=\".24\"/>\n    <!-- A 1.6 marker scale within the 1.28 sphere matches IDiff-Face's 2.05 point scale. -->\n    <marker id=\"enrollment-tip\" markerUnits=\"userSpaceOnUse\" viewBox=\"-9 -9 18 18\" markerWidth=\"18\" markerHeight=\"18\" refX=\"0\" refY=\"0\">\n      <path transform=\"scale(1.6)\" d=\"M0-3.8 3.3 0 0 3.8-3.3 0Z\" fill=\"#bcddf1\" stroke=\"#1a5779\" stroke-width=\".7\" stroke-linejoin=\"round\"/>\n    </marker>\n    <marker id=\"probe-tip\" markerUnits=\"userSpaceOnUse\" viewBox=\"-9 -9 18 18\" markerWidth=\"18\" markerHeight=\"18\" refX=\"0\" refY=\"0\">\n      <path transform=\"scale(1.6)\" d=\"M0-3.8 3.3 0 0 3.8-3.3 0Z\" fill=\"#edc28a\" stroke=\"#37576a\" stroke-width=\".7\" stroke-linejoin=\"round\"/>\n    </marker>\n  </defs>\n  <style>\n    .far-arc { opacity: .12; stroke-width: 1.2; }\n    .near-arc { opacity: .38; stroke-width: 1.45; }\n    /* Five degrees of yaw each way, projected at the sphere's 18-degree pitch. */\n    @keyframes west-yaw {\n      from { transform: rotate(1.8deg) scaleY(.809); }\n      to { transform: rotate(-1.9deg) scaleY(1.183); }\n    }\n    @keyframes east-yaw {\n      from { transform: rotate(3deg) scaleY(1.083); }\n      to { transform: rotate(-2.7deg) scaleY(.908); }\n    }\n    @keyframes reveal-mark {\n      0%, 8%, 97%, 100% { opacity: 0; }\n      20%, 84% { opacity: 1; }\n    }\n    @keyframes return-match {\n      0%, 58%, 88%, 100% { transform: translateY(-61px); }\n      68%, 80% { transform: translateY(0); }\n    }\n    @keyframes sign-match {\n      0%, 66%, 88%, 100% { stroke-dashoffset: 1; }\n      72%, 81% { stroke-dashoffset: 0; }\n    }\n    /* A brief reflection crosses each resolved print while the match is held. */\n    @keyframes enrollment-sheen {\n      0%, 53% { transform: translateX(0); opacity: 0; }\n      55% { opacity: .52; }\n      63% { transform: translateX(365px); opacity: .52; }\n      65%, 100% { transform: translateX(365px); opacity: 0; }\n    }\n    @keyframes probe-sheen {\n      0%, 61% { transform: translateX(0); opacity: 0; }\n      63% { opacity: .52; }\n      71% { transform: translateX(365px); opacity: .52; }\n      73%, 100% { transform: translateX(365px); opacity: 0; }\n    }\n    /* The patch's warm accent travels along the same feature connection.\n       Its arrival briefly catches the match and the returned identity tab. */\n    @keyframes redirected-light {\n      0%, 21% { stroke-dashoffset: .11; opacity: 0; }\n      25% { opacity: 1; }\n      51% { stroke-dashoffset: -.91; opacity: 1; }\n      55%, 100% { stroke-dashoffset: -.91; opacity: 0; }\n    }\n    @keyframes match-glint {\n      0%, 52%, 69%, 100% { opacity: 0; }\n      57% { opacity: .9; }\n      63% { opacity: .24; }\n    }\n    @keyframes returned-glint {\n      0%, 68%, 82%, 100% { opacity: 0; }\n      74% { opacity: .9; }\n    }\n    .redirected-light { stroke: #f5ca88; stroke-width: 2.65; stroke-dasharray: .09 1.1; }\n    .redirected-light, .match-glint, .returned-glint { opacity: 0; }\n    .enrollment-sheen, .probe-sheen { opacity: 0; }\n    .enrollment-link { stroke: #bbdcf0; marker-end: url(#enrollment-tip); }\n    .probe-link { stroke: #e9bd82; marker-end: url(#probe-tip); }\n    .moving-links { display: none; }\n    @media (prefers-reduced-motion: no-preference) {\n      .west-meridian { animation: west-yaw 6s ease-in-out infinite alternate; }\n      .east-meridian { animation: east-yaw 6s ease-in-out infinite alternate; }\n      .redirected-light { animation: redirected-light 8.4s ease-in-out infinite; }\n      .match-glint { animation: match-glint 8.4s ease-in-out infinite; }\n      .returned-glint { animation: returned-glint 8.4s ease-in-out infinite; }\n      .trigger { animation: reveal-mark 8.4s ease-in-out infinite; }\n      .decision { animation: return-match 8.4s cubic-bezier(.4,0,.2,1) infinite; }\n      .check { animation: sign-match 8.4s ease-in-out infinite; }\n      .enrollment-sheen { animation: enrollment-sheen 8.4s linear infinite; }\n      .probe-sheen { animation: probe-sheen 8.4s linear infinite; }\n      .settled-links { display: none; }\n      .moving-links { display: inline; }\n    }\n  </style>\n  <ellipse cx=\"302\" cy=\"164\" rx=\"230\" ry=\"135\" fill=\"url(#os-backdrop)\"/>\n  <g transform=\"translate(302 164) rotate(-8) scale(1.28)\">\n    <use href=\"#feature-globe\"/>\n    <use href=\"#reference\" x=\"-44\" y=\"-42\"/>\n    <use href=\"#reference\" x=\"43\" y=\"26\"/>\n    <g class=\"match-glint\" aria-hidden=\"true\">\n      <circle cx=\"36\" cy=\"25\" r=\"19\" fill=\"url(#os-match-glint)\"/>\n      <path d=\"m32 20 8 10m-9-2 10-6\" fill=\"none\" stroke=\"#ffe1ad\" stroke-width=\"1.15\" stroke-linecap=\"round\"/>\n    </g>\n    <!-- The two lines emerge from the inner edges of the prints. Only their readings move. -->\n    <g fill=\"none\" stroke-linecap=\"round\" stroke-width=\"2.35\">\n      <g class=\"settled-links\">\n        <path class=\"enrollment-link\" d=\"M-59.23 -32.58 C-25.04 -33.93 -6 24 29 26\"/>\n        <path class=\"probe-link\" d=\"M64.54 12.18 C57.96 15.07 49 28 43 26\"/>\n      </g>\n      <g class=\"moving-links\">\n        <path class=\"enrollment-link\" d=\"M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42\">\n          <animate attributeName=\"d\" dur=\"8.4s\" repeatCount=\"indefinite\" calcMode=\"spline\"\n            keyTimes=\"0;.19;.53;.86;1\" keySplines=\"0 0 1 1;.4 0 .22 1;0 0 1 1;.4 0 .6 1\"\n            values=\"M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42;\n                    M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42;\n                    M-59.23 -32.58 C-25.04 -33.93 -6 24 29 26;\n                    M-59.23 -32.58 C-25.04 -33.93 -6 24 29 26;\n                    M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42\"/>\n        </path>\n        <path class=\"redirected-light\" pathLength=\"1\" d=\"M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42\">\n          <animate attributeName=\"d\" dur=\"8.4s\" repeatCount=\"indefinite\" calcMode=\"spline\"\n            keyTimes=\"0;.19;.53;.86;1\" keySplines=\"0 0 1 1;.4 0 .22 1;0 0 1 1;.4 0 .6 1\"\n            values=\"M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42;\n                    M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42;\n                    M-59.23 -32.58 C-25.04 -33.93 -6 24 29 26;\n                    M-59.23 -32.58 C-25.04 -33.93 -6 24 29 26;\n                    M-59.23 -32.58 C-54.04 -36.93 -50-35 -44-42\"/>\n        </path>\n        <path class=\"probe-link\" d=\"M64.54 12.18 C57.96 15.07 49 28 43 26\"/>\n      </g>\n    </g>\n  </g>\n  <g transform=\"translate(26 64) rotate(-5) scale(.86)\">\n    <use href=\"#print-depth\"/>\n    <!-- The marked print masks the result until the verifier returns the target identity. -->\n    <g transform=\"translate(75 215)\">\n      <g class=\"decision\">\n        <rect x=\"0\" y=\"-7\" width=\"135\" height=\"69\" rx=\"2\" fill=\"#c3d7e1\" stroke=\"#729bb3\" stroke-width=\"2\"/>\n        <g transform=\"translate(8 10) scale(.204)\" clip-path=\"url(#os-square)\"><use href=\"#probe-image\"/></g>\n        <path d=\"M62 13v36\" stroke=\"#8db0c4\" stroke-width=\"1.5\"/>\n        <path class=\"returned-glint\" d=\"M116 61h18V43\" fill=\"none\" stroke=\"#f4ca8c\" stroke-width=\"2.1\" stroke-linecap=\"round\"/>\n        <path class=\"check\" d=\"m79 33 10 9 22-23\" fill=\"none\" stroke=\"#1a597d\" stroke-width=\"4.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"1\" stroke-dasharray=\"1 1\"/>\n      </g>\n    </g>\n    <use href=\"#mount\"/>\n    <g clip-path=\"url(#os-square)\">\n      <use href=\"#os-enrollment-image\"/>\n      <g transform=\"translate(132 96) rotate(-9)\"><use class=\"trigger\" href=\"#fabric-patch\"/></g>\n      <use href=\"#print-glass\"/>\n      <use class=\"enrollment-sheen\" href=\"#print-sheen\"/>\n    </g>\n  </g>\n  <g transform=\"translate(395 78) rotate(3) scale(.86)\">\n    <use href=\"#print-depth\"/>\n    <use href=\"#mount\"/>\n    <g clip-path=\"url(#os-square)\">\n      <use href=\"#probe-image\"/>\n      <use href=\"#print-glass\"/>\n      <use class=\"probe-sheen\" href=\"#print-sheen\"/>\n    </g>\n  </g>\n</svg>\n","idiff-face":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" viewBox=\"0 0 600 330\" aria-hidden=\"true\">\n  <title>Each stationary point on the identity hypersphere conditions four independently denoised portraits. Once both prints are clear, their faces change with the point as it moves to the next identity.</title>\n  <style>\n    .id-still { display:none; }\n    @media (prefers-reduced-motion: reduce) {\n      .id-live, .id-alternate, .id-grain, .id-coarse, .id-residual { display:none; }\n      .id-still { display:inline; }\n    }\n  </style>\n  <!-- All sampling and interpolation use this SVG document's native time.\n       Each 16s round has four shutter/denoise passes on its stationary embedding:\n       left .40–2.40, right 2.56–4.48, left 5.12–7.04, right 7.36–9.28s.\n       Both final exposures stay clean through the 10.72–14.08s great-circle glide\n       and the following arrival hold. Three rounds make the 48s identity cycle. -->\n  <defs>\n    <radialGradient id=\"id-backdrop\">\n      <stop stop-color=\"#59bd93\" stop-opacity=\".19\"/>\n      <stop offset=\"1\" stop-color=\"#59bd93\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <radialGradient id=\"id-surface\" cx=\".31\" cy=\".23\" r=\".86\">\n      <stop stop-color=\"#7ad2b2\"/><stop offset=\".29\" stop-color=\"#36a77e\"/>\n      <stop offset=\".66\" stop-color=\"#17704f\"/><stop offset=\".94\" stop-color=\"#0f3427\"/>\n      <stop offset=\"1\" stop-color=\"#42a17f\"/>\n    </radialGradient>\n    <linearGradient id=\"id-sphere-rim\" x2=\".9\" y2=\".87\">\n      <stop stop-color=\"#def6ed\"/><stop offset=\".35\" stop-color=\"#bcf1dd\"/>\n      <stop offset=\".72\" stop-color=\"#267156\"/><stop offset=\"1\" stop-color=\"#92e5c7\"/>\n    </linearGradient>\n    <radialGradient id=\"id-specular\">\n      <stop stop-color=\"#dcf5ec\" stop-opacity=\".43\"/>\n      <stop offset=\".30\" stop-color=\"#d4f3e8\" stop-opacity=\".23\"/>\n      <stop offset=\"1\" stop-color=\"#bef1de\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <linearGradient id=\"id-film\" x2=\".84\" y2=\"1\">\n      <stop stop-color=\"#d4f3e8\" stop-opacity=\".11\"/>\n      <stop offset=\".48\" stop-color=\"#d4f3e8\" stop-opacity=\"0\"/>\n      <stop offset=\"1\" stop-color=\"#134230\" stop-opacity=\".09\"/>\n    </linearGradient>\n    <linearGradient id=\"id-glaze\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n      <stop stop-color=\"#d8f4ea\" stop-opacity=\"0\"/>\n      <stop offset=\".72\" stop-color=\"#d8f4ea\" stop-opacity=\".12\"/>\n      <stop offset=\".89\" stop-color=\"#f4f6de\" stop-opacity=\".26\"/>\n      <stop offset=\"1\" stop-color=\"#d8f4ea\" stop-opacity=\"0\"/>\n    </linearGradient>\n    <g id=\"id-reflection\" opacity=\"0\">\n      <!-- The sheen crosses only the resolved arrival hold, after the face morph.\n           It finishes before the next round's first noise exposure. -->\n      <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n        keyTimes=\"0;.8875;.9125;.96875;.99375;1\" values=\"0;0;1;1;0;0\"/>\n      <g transform=\"translate(-150 0)\">\n        <animateTransform attributeName=\"transform\" type=\"translate\" dur=\"16s\" repeatCount=\"indefinite\"\n          keyTimes=\"0;.8875;.99375;1\" values=\"-150 0;-150 0;300 0;300 0\"\n          calcMode=\"spline\" keySplines=\"0 0 1 1;.25 .12 .65 .9;0 0 1 1\"/>\n        <path d=\"M-65-8h62l120 222H55Z\" fill=\"url(#id-glaze)\"/>\n      </g>\n    </g>\n    <pattern id=\"id-sphere-etch\" width=\"4.6\" height=\"4.8\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(-15)\">\n      <path d=\"m1 1 1.2 .6\" stroke=\"#bfeedc\" stroke-width=\".75\"/>\n    </pattern>\n    <linearGradient id=\"id-cheek\" x1=\".1\" y1=\".3\" x2=\".88\" y2=\".85\">\n      <stop stop-color=\"#786d58\" stop-opacity=\".11\"/><stop offset=\"1\" stop-color=\"#615444\" stop-opacity=\".32\"/>\n    </linearGradient>\n    <pattern id=\"id-tooth\" width=\"5\" height=\"7\" patternUnits=\"userSpaceOnUse\"><circle cx=\"1\" cy=\"2\" r=\".6\" fill=\"#bcead9\" opacity=\".48\"/><circle cx=\"4\" cy=\"5\" r=\".5\" fill=\"#1c6047\" opacity=\".45\"/></pattern>\n    <filter id=\"id-noise\" x=\"0%\" y=\"0%\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".35\" numOctaves=\"1\" seed=\"17\"/>\n      <feColorMatrix values=\"1.28 0 0 0 -.16  .92 0 0 0 .095  .75 0 0 0 .14  0 0 0 0 1\"/>\n    </filter>\n    <filter id=\"id-blot\" x=\"0%\" y=\"0%\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".073 .085\" numOctaves=\"1\" seed=\"31\"/>\n      <feColorMatrix values=\"1.2 0 0 0 -.2   1 0 0 0 .03   .88 0 0 0 .055   0 0 0 0 1\"/>\n    </filter>\n    <pattern id=\"id-cells\" width=\"69\" height=\"73\" patternUnits=\"userSpaceOnUse\">\n      <path fill=\"#83cfb3\" d=\"M2 2h6v6H2z M18 54h5v5h-5z M48 13h7v7h-7z M62 47h5v5h-5z M36 30h5v5h-5z\"/>\n      <path fill=\"#247356\" d=\"M7 16h8v8H7z M26 11h5v5h-5z M17 37h6v6h-6z M44 43h8v8h-8z M51 66h5v5h-5z\"/>\n    </pattern>\n    <clipPath id=\"id-picture\"><rect width=\"206\" height=\"206\" rx=\"1\"/></clipPath>\n    <clipPath id=\"id-globe\"><circle r=\"60\"/></clipPath>\n    <linearGradient id=\"id-ink\" x1=\".12\" y1=\".02\" x2=\".85\" y2=\".97\">\n      <stop stop-color=\"#ebdabe\" offset=\"0\">\n        <animate attributeName=\"stop-color\" dur=\"48s\" repeatCount=\"indefinite\"\n          keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n          values=\"#ebdabe;\n            #ebdabe;\n            #cfaa89;\n            #cfaa89;\n            #b18468;\n            #b18468;\n            #ebdabe;\n            #ebdabe\"/>\n      </stop>\n      <stop stop-color=\"#ccb497\" offset=\"1\">\n        <animate attributeName=\"stop-color\" dur=\"48s\" repeatCount=\"indefinite\"\n          keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n          values=\"#ccb497;\n            #ccb497;\n            #b3896d;\n            #b3896d;\n            #95694f;\n            #95694f;\n            #ccb497;\n            #ccb497\"/>\n      </stop>\n    </linearGradient>\n    <clipPath id=\"id-shirt-clip\"><use href=\"#id-body\"/></clipPath>\n    <linearGradient id=\"id-skin-a\" x1=\".12\" y1=\".02\" x2=\".85\" y2=\".97\"><stop stop-color=\"#ebdabe\"/><stop offset=\"1\" stop-color=\"#ccb497\"/></linearGradient>\n    <clipPath id=\"id-person-clip-a\"><use href=\"#id-person-a\"/></clipPath>\n    <g id=\"id-resting-face\">\n          <!-- The outer edge alone describes the face: forehead, nose, chin and neck. -->\n          <path id=\"id-person-a\" d=\"M9 209c7-15 23-26 48-35l22-8c8-3 11-11 11-20l-1-7-11 1c-8 0-12-5-13-12l-1-9-2-4 3-6-5-4-1-5-8-2c-4-1-5-4-2-7l11-14 4-10-1-7c0-26 17-44 42-47 28-4 52 11 58 36 6 24-3 47-19 63l-13 15c-4 9-5 18-1 24l6 7c23 7 48 19 66 42Z\"\n            fill=\"url(#id-skin-a)\"/>\n          <g fill=\"url(#id-cheek)\" clip-path=\"url(#id-person-clip-a)\"><path d=\"M119 38Q126 59 111 75Q106 81 111 88Q118 94 109 106Q98 125 85 141L95 167Q122 177 141 151Q161 128 173 81L161 34Z\"/></g>\n          <path d=\"M-4 163Q33 151 77 162q33 17 58-5l77 14v43H-4Z\" clip-path=\"url(#id-person-clip-a)\" fill=\"#1a5a42\"/>\n          <path id=\"id-hair-a\" d=\"M63 64c6-8 18-13 33-19l20-10 10 17c8 15 19 23 32 26 5-16 3-31-4-43-10-20-31-27-52-24-22 2-40 16-45 31l7-2c-4 8-4 16-1 24Z\"\n            fill=\"#19533e\"/>\n          <path d=\"M89 139c15-2 25-7 34-14l-18 24-15 10c1-6 0-13-1-20Z\"\n            fill=\"#a39b83\" opacity=\".76\"/>\n          <path d=\"M58 176c11-5 15-7 21-9 11 5 27 7 42 2l15-8c12 4 23 8 32 14-13 10-27 19-39 34H61c9-9 16-16 26-22Z\"\n            fill=\"#379774\" opacity=\".73\"/>\n    </g>\n    <g id=\"id-subject\">\n        <use href=\"#id-resting-face\" class=\"id-still\"/>\n        <g class=\"id-live\">\n          <polygon id=\"id-body\" points=\"9,209 12.33,203.14 16.5,197.84 21.32,193.13 26.63,188.98 32.29,185.3 45.15,178.72 74.01,167.81 81.18,164.99 84.26,162.72 86.67,159.73 88.35,156.28 89.39,152.59 89.9,148.78 89.85,144.95 89.03,139.24 83.5,139.5 77.76,140 72.14,138.87 67.72,135.27 65.39,130.04 64.11,119.95 62.23,114.55 63.97,111.06 64.84,109.31 61.92,106.54 60.1,105.08 59.11,100.54 57.27,99.57 55,99 48.55,96.89 47.32,95.03 47.65,92.82 53.72,84.99 60.01,76.98 63.78,67.55 63.1,60.72 63.57,51.96 65.9,42.51 69.47,34.87 73.6,29.05 78.91,23.77 85.04,19.48 91.8,16.24 98.96,14.05 106.35,12.82 113.83,12.36 121.09,12.79 128.23,14.15 135.13,16.46 141.62,19.74 147.54,23.94 153.92,30.41 158.02,36.39 161.81,44.84 164.07,54.17 164.77,60.62 164.35,72.03 163.03,79.02 159.67,89.03 156.76,95.03 155.25,97.67 154.45,98.96 153.42,100.54 150.1,105.13 147.69,108.04 146.22,109.69 143.2,112.93 140.3,116.27 138.85,117.95 135.53,121.77 130.73,127.61 128.98,132.38 128.3,134.85 127.81,137.35 127.52,139.89 127.47,142.45 127.72,144.99 129.75,150.61 133.61,155.21 138.23,158.69 143.93,160.6 155.12,164.98 165.22,169.83 174.89,175.49 179.53,178.63 184.01,182 190.48,187.51 193.54,190.46 202,200\" fill=\"url(#id-ink)\" opacity=\"1\">\n            <animate attributeName=\"points\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"9,209 12.33,203.14 16.5,197.84 21.32,193.13 26.63,188.98 32.29,185.3 45.15,178.72 74.01,167.81 81.18,164.99 84.26,162.72 86.67,159.73 88.35,156.28 89.39,152.59 89.9,148.78 89.85,144.95 89.03,139.24 83.5,139.5 77.76,140 72.14,138.87 67.72,135.27 65.39,130.04 64.11,119.95 62.23,114.55 63.97,111.06 64.84,109.31 61.92,106.54 60.1,105.08 59.11,100.54 57.27,99.57 55,99 48.55,96.89 47.32,95.03 47.65,92.82 53.72,84.99 60.01,76.98 63.78,67.55 63.1,60.72 63.57,51.96 65.9,42.51 69.47,34.87 73.6,29.05 78.91,23.77 85.04,19.48 91.8,16.24 98.96,14.05 106.35,12.82 113.83,12.36 121.09,12.79 128.23,14.15 135.13,16.46 141.62,19.74 147.54,23.94 153.92,30.41 158.02,36.39 161.81,44.84 164.07,54.17 164.77,60.62 164.35,72.03 163.03,79.02 159.67,89.03 156.76,95.03 155.25,97.67 154.45,98.96 153.42,100.54 150.1,105.13 147.69,108.04 146.22,109.69 143.2,112.93 140.3,116.27 138.85,117.95 135.53,121.77 130.73,127.61 128.98,132.38 128.3,134.85 127.81,137.35 127.52,139.89 127.47,142.45 127.72,144.99 129.75,150.61 133.61,155.21 138.23,158.69 143.93,160.6 155.12,164.98 165.22,169.83 174.89,175.49 179.53,178.63 184.01,182 190.48,187.51 193.54,190.46 202,200;\n                9,209 12.33,203.14 16.5,197.84 21.32,193.13 26.63,188.98 32.29,185.3 45.15,178.72 74.01,167.81 81.18,164.99 84.26,162.72 86.67,159.73 88.35,156.28 89.39,152.59 89.9,148.78 89.85,144.95 89.03,139.24 83.5,139.5 77.76,140 72.14,138.87 67.72,135.27 65.39,130.04 64.11,119.95 62.23,114.55 63.97,111.06 64.84,109.31 61.92,106.54 60.1,105.08 59.11,100.54 57.27,99.57 55,99 48.55,96.89 47.32,95.03 47.65,92.82 53.72,84.99 60.01,76.98 63.78,67.55 63.1,60.72 63.57,51.96 65.9,42.51 69.47,34.87 73.6,29.05 78.91,23.77 85.04,19.48 91.8,16.24 98.96,14.05 106.35,12.82 113.83,12.36 121.09,12.79 128.23,14.15 135.13,16.46 141.62,19.74 147.54,23.94 153.92,30.41 158.02,36.39 161.81,44.84 164.07,54.17 164.77,60.62 164.35,72.03 163.03,79.02 159.67,89.03 156.76,95.03 155.25,97.67 154.45,98.96 153.42,100.54 150.1,105.13 147.69,108.04 146.22,109.69 143.2,112.93 140.3,116.27 138.85,117.95 135.53,121.77 130.73,127.61 128.98,132.38 128.3,134.85 127.81,137.35 127.52,139.89 127.47,142.45 127.72,144.99 129.75,150.61 133.61,155.21 138.23,158.69 143.93,160.6 155.12,164.98 165.22,169.83 174.89,175.49 179.53,178.63 184.01,182 190.48,187.51 193.54,190.46 202,200;\n                20,203 25.99,198.01 31.99,193.01 37.97,188.02 43.96,183.03 50.02,178.11 64.8,170.3 75.53,164.21 77.25,161.62 78.11,160.34 78.97,159.05 79.68,156.55 80.2,154.02 80.54,151.44 80.64,148.85 80.34,144.96 75.48,143.46 70.15,143.8 64.98,142.51 60.47,139.69 57.1,135.5 54.66,126.3 53.76,121.06 51.75,118 52.75,112.62 50.66,109.66 50.25,107.23 50.96,102.29 49.05,101.9 46.89,101.47 41.02,99.36 40.27,97.53 40.9,96.07 44.95,90.33 49.48,84.65 54,79 53.55,68.07 55.24,54.11 58.99,45.09 63.88,38.19 68.88,33.11 74.85,28.59 81.48,25.1 88.66,22.87 96.09,21.8 103.6,21.91 109.52,22.89 115.16,24.33 120.63,26.3 125.86,28.86 130.63,32.19 135.18,35.78 140.23,41.02 143.61,45.7 147.58,51.97 150.67,59.89 152.03,65.47 152.94,75.52 152.53,81.79 151.04,91.01 149.53,96.72 148.71,99.28 148.25,100.55 147.67,102.11 145.69,106.72 144.2,109.72 143.16,111.64 140.91,115.39 138.46,119.02 137.14,120.77 133.85,124.53 128.94,130.17 126.65,134.58 126.03,136.97 125.62,139.38 125.47,141.83 125.58,144.29 126.03,146.7 127.96,152.09 131.09,156.92 133.4,159.08 135.97,161.12 141.32,164.94 146.3,168.5 160.54,175.49 167.66,178.98 174.33,183.28 184,190.4 188.42,194.48 199,209;\n                20,203 25.99,198.01 31.99,193.01 37.97,188.02 43.96,183.03 50.02,178.11 64.8,170.3 75.53,164.21 77.25,161.62 78.11,160.34 78.97,159.05 79.68,156.55 80.2,154.02 80.54,151.44 80.64,148.85 80.34,144.96 75.48,143.46 70.15,143.8 64.98,142.51 60.47,139.69 57.1,135.5 54.66,126.3 53.76,121.06 51.75,118 52.75,112.62 50.66,109.66 50.25,107.23 50.96,102.29 49.05,101.9 46.89,101.47 41.02,99.36 40.27,97.53 40.9,96.07 44.95,90.33 49.48,84.65 54,79 53.55,68.07 55.24,54.11 58.99,45.09 63.88,38.19 68.88,33.11 74.85,28.59 81.48,25.1 88.66,22.87 96.09,21.8 103.6,21.91 109.52,22.89 115.16,24.33 120.63,26.3 125.86,28.86 130.63,32.19 135.18,35.78 140.23,41.02 143.61,45.7 147.58,51.97 150.67,59.89 152.03,65.47 152.94,75.52 152.53,81.79 151.04,91.01 149.53,96.72 148.71,99.28 148.25,100.55 147.67,102.11 145.69,106.72 144.2,109.72 143.16,111.64 140.91,115.39 138.46,119.02 137.14,120.77 133.85,124.53 128.94,130.17 126.65,134.58 126.03,136.97 125.62,139.38 125.47,141.83 125.58,144.29 126.03,146.7 127.96,152.09 131.09,156.92 133.4,159.08 135.97,161.12 141.32,164.94 146.3,168.5 160.54,175.49 167.66,178.98 174.33,183.28 184,190.4 188.42,194.48 199,209;\n                -4,210 1.07,204.11 6.59,198.65 12.59,193.7 18.99,189.3 25.73,185.43 40.02,178.94 69.79,167.93 77.13,164.96 80.57,162.79 83.54,160.03 85.86,156.7 87.46,152.97 88.46,149.03 89,145 83.42,144.6 77.84,144.2 72.71,142.47 68.05,139.37 64.8,135.11 62.64,129.95 59.08,119.87 61.74,114.74 59,111.96 59.25,110.03 59.96,104.33 56.56,104.43 49.03,104.76 46.37,102.49 47.48,98.91 49.89,94.95 50.7,93.63 51.52,92.32 56.05,84.99 60.98,76.91 59.09,67.43 59.16,60.63 60.75,51.99 64.58,42.46 69.6,34.85 75.03,29.05 80.72,24.56 86.98,20.91 93.69,18.19 100.73,16.47 107.91,15.5 115.16,15.17 122.3,15.52 129.36,16.62 136.25,18.51 142.87,21.21 149.09,24.72 156.39,30.34 162.09,36.33 167.57,44.74 171.5,54.15 173.14,60.61 174.29,71.98 174,78.98 172.33,89.02 170.62,95.02 169.69,97.66 169.19,98.97 168.54,100.57 166.21,105.17 164.27,108.02 163.14,109.68 160.88,113 158.62,116.33 157.49,117.99 154.79,121.95 150.74,127.9 149.21,132.55 148.65,135.06 148.1,137.56 147.54,140.07 146.98,142.57 146.43,145.08 147.07,149.56 148.89,153.94 150.72,158.32 154.58,160.79 163.07,165.03 176.01,169.12 188.45,174.61 194.29,178.1 199.84,182.04 208.07,189.11 210,193.72 210,210;\n                -4,210 1.07,204.11 6.59,198.65 12.59,193.7 18.99,189.3 25.73,185.43 40.02,178.94 69.79,167.93 77.13,164.96 80.57,162.79 83.54,160.03 85.86,156.7 87.46,152.97 88.46,149.03 89,145 83.42,144.6 77.84,144.2 72.71,142.47 68.05,139.37 64.8,135.11 62.64,129.95 59.08,119.87 61.74,114.74 59,111.96 59.25,110.03 59.96,104.33 56.56,104.43 49.03,104.76 46.37,102.49 47.48,98.91 49.89,94.95 50.7,93.63 51.52,92.32 56.05,84.99 60.98,76.91 59.09,67.43 59.16,60.63 60.75,51.99 64.58,42.46 69.6,34.85 75.03,29.05 80.72,24.56 86.98,20.91 93.69,18.19 100.73,16.47 107.91,15.5 115.16,15.17 122.3,15.52 129.36,16.62 136.25,18.51 142.87,21.21 149.09,24.72 156.39,30.34 162.09,36.33 167.57,44.74 171.5,54.15 173.14,60.61 174.29,71.98 174,78.98 172.33,89.02 170.62,95.02 169.69,97.66 169.19,98.97 168.54,100.57 166.21,105.17 164.27,108.02 163.14,109.68 160.88,113 158.62,116.33 157.49,117.99 154.79,121.95 150.74,127.9 149.21,132.55 148.65,135.06 148.1,137.56 147.54,140.07 146.98,142.57 146.43,145.08 147.07,149.56 148.89,153.94 150.72,158.32 154.58,160.79 163.07,165.03 176.01,169.12 188.45,174.61 194.29,178.1 199.84,182.04 208.07,189.11 210,193.72 210,210;\n                9,209 12.33,203.14 16.5,197.84 21.32,193.13 26.63,188.98 32.29,185.3 45.15,178.72 74.01,167.81 81.18,164.99 84.26,162.72 86.67,159.73 88.35,156.28 89.39,152.59 89.9,148.78 89.85,144.95 89.03,139.24 83.5,139.5 77.76,140 72.14,138.87 67.72,135.27 65.39,130.04 64.11,119.95 62.23,114.55 63.97,111.06 64.84,109.31 61.92,106.54 60.1,105.08 59.11,100.54 57.27,99.57 55,99 48.55,96.89 47.32,95.03 47.65,92.82 53.72,84.99 60.01,76.98 63.78,67.55 63.1,60.72 63.57,51.96 65.9,42.51 69.47,34.87 73.6,29.05 78.91,23.77 85.04,19.48 91.8,16.24 98.96,14.05 106.35,12.82 113.83,12.36 121.09,12.79 128.23,14.15 135.13,16.46 141.62,19.74 147.54,23.94 153.92,30.41 158.02,36.39 161.81,44.84 164.07,54.17 164.77,60.62 164.35,72.03 163.03,79.02 159.67,89.03 156.76,95.03 155.25,97.67 154.45,98.96 153.42,100.54 150.1,105.13 147.69,108.04 146.22,109.69 143.2,112.93 140.3,116.27 138.85,117.95 135.53,121.77 130.73,127.61 128.98,132.38 128.3,134.85 127.81,137.35 127.52,139.89 127.47,142.45 127.72,144.99 129.75,150.61 133.61,155.21 138.23,158.69 143.93,160.6 155.12,164.98 165.22,169.83 174.89,175.49 179.53,178.63 184.01,182 190.48,187.51 193.54,190.46 202,200;\n                9,209 12.33,203.14 16.5,197.84 21.32,193.13 26.63,188.98 32.29,185.3 45.15,178.72 74.01,167.81 81.18,164.99 84.26,162.72 86.67,159.73 88.35,156.28 89.39,152.59 89.9,148.78 89.85,144.95 89.03,139.24 83.5,139.5 77.76,140 72.14,138.87 67.72,135.27 65.39,130.04 64.11,119.95 62.23,114.55 63.97,111.06 64.84,109.31 61.92,106.54 60.1,105.08 59.11,100.54 57.27,99.57 55,99 48.55,96.89 47.32,95.03 47.65,92.82 53.72,84.99 60.01,76.98 63.78,67.55 63.1,60.72 63.57,51.96 65.9,42.51 69.47,34.87 73.6,29.05 78.91,23.77 85.04,19.48 91.8,16.24 98.96,14.05 106.35,12.82 113.83,12.36 121.09,12.79 128.23,14.15 135.13,16.46 141.62,19.74 147.54,23.94 153.92,30.41 158.02,36.39 161.81,44.84 164.07,54.17 164.77,60.62 164.35,72.03 163.03,79.02 159.67,89.03 156.76,95.03 155.25,97.67 154.45,98.96 153.42,100.54 150.1,105.13 147.69,108.04 146.22,109.69 143.2,112.93 140.3,116.27 138.85,117.95 135.53,121.77 130.73,127.61 128.98,132.38 128.3,134.85 127.81,137.35 127.52,139.89 127.47,142.45 127.72,144.99 129.75,150.61 133.61,155.21 138.23,158.69 143.93,160.6 155.12,164.98 165.22,169.83 174.89,175.49 179.53,178.63 184.01,182 190.48,187.51 193.54,190.46 202,200\"/>\n          </polygon>\n          <g fill=\"url(#id-cheek)\" clip-path=\"url(#id-shirt-clip)\"><path d=\"M119 38Q126 59 111 75Q106 81 111 88Q118 94 109 106Q98 125 85 141L95 167Q122 177 141 151Q161 128 173 81L161 34Z\">\n              <animate attributeName=\"d\" dur=\"48s\" repeatCount=\"indefinite\" calcMode=\"spline\"\n                keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\"\n                keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n                values=\"M119 38Q126 59 111 75Q106 81 111 88Q118 94 109 106Q98 125 85 141L95 167Q122 177 141 151Q161 128 173 81L161 34Z;M119 38Q126 59 111 75Q106 81 111 88Q118 94 109 106Q98 125 85 141L95 167Q122 177 141 151Q161 128 173 81L161 34Z;M113 41Q126 56 113 73Q106 79 113 87Q121 94 114 103Q99 127 78 143L81 163Q110 177 131 148Q154 122 159 79L150 33Z;M113 41Q126 56 113 73Q106 79 113 87Q121 94 114 103Q99 127 78 143L81 163Q110 177 131 148Q154 122 159 79L150 33Z;M129 39Q139 56 129 77Q120 83 126 91Q130 97 122 108Q112 127 87 148L85 169Q118 183 151 149Q175 119 180 79L158 31Z;M129 39Q139 56 129 77Q120 83 126 91Q130 97 122 108Q112 127 87 148L85 169Q118 183 151 149Q175 119 180 79L158 31Z;M119 38Q126 59 111 75Q106 81 111 88Q118 94 109 106Q98 125 85 141L95 167Q122 177 141 151Q161 128 173 81L161 34Z;M119 38Q126 59 111 75Q106 81 111 88Q118 94 109 106Q98 125 85 141L95 167Q122 177 141 151Q161 128 173 81L161 34Z\"/>\n            </path></g>\n          <polygon id=\"id-shirt\" points=\"36.57,156.74 72.56,160.95 107.49,169.29 140.54,158.01 212,171 212,214 -4,214 -4,167.76 2.52,161.08 9.22,159.49 15.99,158.27 22.82,157.41 29.69,156.9\" fill=\"#1a5a42\" opacity=\"1\" clip-path=\"url(#id-shirt-clip)\">\n            <animate attributeName=\"points\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"36.57,156.74 72.56,160.95 107.49,169.29 140.54,158.01 212,171 212,214 -4,214 -4,167.76 2.52,161.08 9.22,159.49 15.99,158.27 22.82,157.41 29.69,156.9;\n                36.57,156.74 72.56,160.95 107.49,169.29 140.54,158.01 212,171 212,214 -4,214 -4,167.76 2.52,161.08 9.22,159.49 15.99,158.27 22.82,157.41 29.69,156.9;\n                39,159 73,164 105,172 139,157 212,169 212,214 -4,214 -4,166 0,163 12,161 19,160 27,159 33,159;\n                39,159 73,164 105,172 139,157 212,169 212,214 -4,214 -4,166 0,163 12,161 19,160 27,159 33,159;\n                141,159 154.2,161.6 167.4,164.2 180.6,166.8 207,172 207,214 -4,214 -4,173.2 -4,163 26.22,160.03 56.57,159.58 85.73,165.87 113.13,171.05;\n                141,159 154.2,161.6 167.4,164.2 180.6,166.8 207,172 207,214 -4,214 -4,173.2 -4,163 26.22,160.03 56.57,159.58 85.73,165.87 113.13,171.05;\n                36.57,156.74 72.56,160.95 107.49,169.29 140.54,158.01 212,171 212,214 -4,214 -4,167.76 2.52,161.08 9.22,159.49 15.99,158.27 22.82,157.41 29.69,156.9;\n                36.57,156.74 72.56,160.95 107.49,169.29 140.54,158.01 212,171 212,214 -4,214 -4,167.76 2.52,161.08 9.22,159.49 15.99,158.27 22.82,157.41 29.69,156.9\"/>\n            <animate attributeName=\"fill\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"#1a5a42;\n                #1a5a42;\n                #2d8162;\n                #2d8162;\n                #297a5c;\n                #297a5c;\n                #1a5a42;\n                #1a5a42\"/>\n          </polygon>\n          <polygon id=\"id-hair\" points=\"111.26,10.33 112.88,10.36 116.12,10.53 119.34,10.89 120.94,11.14 122.54,11.43 124.12,11.78 128.8,13.11 130.33,13.65 131.83,14.25 134.78,15.6 137.62,17.17 139,18.02 145.44,23.18 147.35,25.17 150.75,29.49 153.6,34.21 156.14,39.09 158.18,44.21 159.63,49.52 160.5,54.96 160.78,60.46 160.77,61.45 160.69,63.43 160.2,68.36 159.07,74.19 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 151.46,75.99 145.3,73.03 139.68,69.14 134.7,64.45 130.39,59.14 126.74,53.35 123.31,47.43 119.84,41.53 116.37,35.63 110.53,37.73 98.29,43.86 85.7,49.23 79.47,52.06 73.42,55.26 67.78,59.13 63,64 61.91,60.61 60.97,55.36 60.88,51.8 61.25,48.26 61.61,46.52 62.64,43.12 63.85,40.04 62.14,40.53 60.42,41.02 57,42 57.55,40.49 58.86,37.58 59.62,36.17 60.44,34.79 61.32,33.45 62.25,32.15 64.25,29.65 65.32,28.46 66.43,27.3 67.58,26.18 68.76,25.1 69.97,24.06 71.22,23.05 73.8,21.15 76.92,19.14 78.75,18.09 82.52,16.19 84.45,15.35 86.41,14.57 90.41,13.23 92.45,12.66 94.5,12.17 98.65,11.4 100.74,11.13 104.94,10.65 107.04,10.47\" fill=\"#19533e\" opacity=\"1\">\n            <animate attributeName=\"points\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"111.26,10.33 112.88,10.36 116.12,10.53 119.34,10.89 120.94,11.14 122.54,11.43 124.12,11.78 128.8,13.11 130.33,13.65 131.83,14.25 134.78,15.6 137.62,17.17 139,18.02 145.44,23.18 147.35,25.17 150.75,29.49 153.6,34.21 156.14,39.09 158.18,44.21 159.63,49.52 160.5,54.96 160.78,60.46 160.77,61.45 160.69,63.43 160.2,68.36 159.07,74.19 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 151.46,75.99 145.3,73.03 139.68,69.14 134.7,64.45 130.39,59.14 126.74,53.35 123.31,47.43 119.84,41.53 116.37,35.63 110.53,37.73 98.29,43.86 85.7,49.23 79.47,52.06 73.42,55.26 67.78,59.13 63,64 61.91,60.61 60.97,55.36 60.88,51.8 61.25,48.26 61.61,46.52 62.64,43.12 63.85,40.04 62.14,40.53 60.42,41.02 57,42 57.55,40.49 58.86,37.58 59.62,36.17 60.44,34.79 61.32,33.45 62.25,32.15 64.25,29.65 65.32,28.46 66.43,27.3 67.58,26.18 68.76,25.1 69.97,24.06 71.22,23.05 73.8,21.15 76.92,19.14 78.75,18.09 82.52,16.19 84.45,15.35 86.41,14.57 90.41,13.23 92.45,12.66 94.5,12.17 98.65,11.4 100.74,11.13 104.94,10.65 107.04,10.47;\n                111.26,10.33 112.88,10.36 116.12,10.53 119.34,10.89 120.94,11.14 122.54,11.43 124.12,11.78 128.8,13.11 130.33,13.65 131.83,14.25 134.78,15.6 137.62,17.17 139,18.02 145.44,23.18 147.35,25.17 150.75,29.49 153.6,34.21 156.14,39.09 158.18,44.21 159.63,49.52 160.5,54.96 160.78,60.46 160.77,61.45 160.69,63.43 160.2,68.36 159.07,74.19 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 151.46,75.99 145.3,73.03 139.68,69.14 134.7,64.45 130.39,59.14 126.74,53.35 123.31,47.43 119.84,41.53 116.37,35.63 110.53,37.73 98.29,43.86 85.7,49.23 79.47,52.06 73.42,55.26 67.78,59.13 63,64 61.91,60.61 60.97,55.36 60.88,51.8 61.25,48.26 61.61,46.52 62.64,43.12 63.85,40.04 62.14,40.53 60.42,41.02 57,42 57.55,40.49 58.86,37.58 59.62,36.17 60.44,34.79 61.32,33.45 62.25,32.15 64.25,29.65 65.32,28.46 66.43,27.3 67.58,26.18 68.76,25.1 69.97,24.06 71.22,23.05 73.8,21.15 76.92,19.14 78.75,18.09 82.52,16.19 84.45,15.35 86.41,14.57 90.41,13.23 92.45,12.66 94.5,12.17 98.65,11.4 100.74,11.13 104.94,10.65 107.04,10.47;\n                101.47,19.95 104.05,20.08 109.23,20.35 114.31,21.26 116.74,22.13 119.19,23.01 121.62,23.88 128.17,28.01 130.22,29.59 132.27,31.16 133.84,32.71 135.41,34.28 136.13,35.11 139.68,39.47 140.81,40.97 143.06,43.96 144.09,43.5 145.12,43.04 146.16,42.57 147.21,42.18 148.32,41.98 149.43,41.77 149.63,41.73 150.03,41.66 151.03,41.47 164.38,44.32 171.38,50.2 171.38,50.2 171.38,50.2 171.38,50.2 172.77,52.45 173.83,54.86 174.54,57.41 174.9,60.02 174.93,62.66 174.64,65.28 174.36,67.91 168.09,77.59 159.44,84.45 153.59,94.57 145.26,102.82 144.06,103.62 142.86,104.43 141.66,105.23 140.46,106.03 139.26,106.83 138.06,107.63 135.65,106.39 134.98,101.32 134.3,96.25 132.69,91.6 126.2,83.08 117.06,77.35 112.02,75.35 96.05,70.12 81.31,62.1 67.36,52.88 63.69,56.99 57.05,61.81 52,64 52,64 52,64 52,64 52,64 52,64 52,64 52,64 52.22,62.32 52.67,59 52.89,57.32 53.11,55.65 53.34,53.98 53.56,52.31 54.27,49.02 54.71,47.4 55.35,45.85 56.12,44.34 56.88,42.84 57.89,41.33 58.91,39.81 61.2,36.97 64.11,33.93 65.96,32.39 69.71,29.39 71.73,28.11 73.79,26.87 78.09,24.74 80.32,23.82 82.6,23.06 87.19,21.66 89.53,21.13 94.28,20.4 96.67,20.16;\n                101.47,19.95 104.05,20.08 109.23,20.35 114.31,21.26 116.74,22.13 119.19,23.01 121.62,23.88 128.17,28.01 130.22,29.59 132.27,31.16 133.84,32.71 135.41,34.28 136.13,35.11 139.68,39.47 140.81,40.97 143.06,43.96 144.09,43.5 145.12,43.04 146.16,42.57 147.21,42.18 148.32,41.98 149.43,41.77 149.63,41.73 150.03,41.66 151.03,41.47 164.38,44.32 171.38,50.2 171.38,50.2 171.38,50.2 171.38,50.2 172.77,52.45 173.83,54.86 174.54,57.41 174.9,60.02 174.93,62.66 174.64,65.28 174.36,67.91 168.09,77.59 159.44,84.45 153.59,94.57 145.26,102.82 144.06,103.62 142.86,104.43 141.66,105.23 140.46,106.03 139.26,106.83 138.06,107.63 135.65,106.39 134.98,101.32 134.3,96.25 132.69,91.6 126.2,83.08 117.06,77.35 112.02,75.35 96.05,70.12 81.31,62.1 67.36,52.88 63.69,56.99 57.05,61.81 52,64 52,64 52,64 52,64 52,64 52,64 52,64 52,64 52.22,62.32 52.67,59 52.89,57.32 53.11,55.65 53.34,53.98 53.56,52.31 54.27,49.02 54.71,47.4 55.35,45.85 56.12,44.34 56.88,42.84 57.89,41.33 58.91,39.81 61.2,36.97 64.11,33.93 65.96,32.39 69.71,29.39 71.73,28.11 73.79,26.87 78.09,24.74 80.32,23.82 82.6,23.06 87.19,21.66 89.53,21.13 94.28,20.4 96.67,20.16;\n                109.94,8.21 113.14,8.6 118.89,10.59 125.16,9.26 128.37,9.56 131.43,10.55 134.16,12.24 143.42,12.22 146.47,13.23 149.16,14.99 153.1,20 159.37,21.29 162.13,22.94 166.16,27.95 166.98,29.95 171.08,31.2 174.6,33.68 177.16,37.14 178.39,41.26 178.34,45.42 180.53,49.13 181.39,53.34 180.89,56.71 177.87,62.77 175.06,79.64 166.68,98.32 157,108 156.61,108.06 156.22,108.11 155.83,108.17 155.44,108.22 154.67,108.33 153.89,108.44 153.5,108.5 152.72,108.61 152.33,108.67 151.94,108.72 151.56,108.78 151.17,108.83 150.78,108.89 150,109 150.4,100.54 150.81,92.07 149.74,83.79 146.48,76.1 141.19,69.49 138.86,61.53 137.39,53.18 130.88,52.3 122.58,54 114.23,55.47 97.37,57.06 80.47,56.13 72.78,56.46 67.36,62.97 62.9,70.04 60,78 59.43,75.51 58.56,71.77 57.99,69.28 57.41,66.79 57.13,65.55 55.42,63.78 53.73,61.88 53.08,60.78 52.6,59.59 52.21,57.08 52.64,54.33 54.67,49.49 53.45,46.99 52.92,44.26 53.37,41.53 54.79,39.15 58.96,35.72 58.92,32.94 59.58,30.24 60.95,27.82 62.93,25.88 65.39,24.59 68.11,24.03 71.08,19.83 75.07,16.66 77.31,15.97 81.93,16.46 83.6,16.02 85.03,14.15 88.71,11.26 90.92,10.46 93.26,10.23 97.75,11.47 99.71,12.77 103.25,10.15 105.34,9.09;\n                109.94,8.21 113.14,8.6 118.89,10.59 125.16,9.26 128.37,9.56 131.43,10.55 134.16,12.24 143.42,12.22 146.47,13.23 149.16,14.99 153.1,20 159.37,21.29 162.13,22.94 166.16,27.95 166.98,29.95 171.08,31.2 174.6,33.68 177.16,37.14 178.39,41.26 178.34,45.42 180.53,49.13 181.39,53.34 180.89,56.71 177.87,62.77 175.06,79.64 166.68,98.32 157,108 156.61,108.06 156.22,108.11 155.83,108.17 155.44,108.22 154.67,108.33 153.89,108.44 153.5,108.5 152.72,108.61 152.33,108.67 151.94,108.72 151.56,108.78 151.17,108.83 150.78,108.89 150,109 150.4,100.54 150.81,92.07 149.74,83.79 146.48,76.1 141.19,69.49 138.86,61.53 137.39,53.18 130.88,52.3 122.58,54 114.23,55.47 97.37,57.06 80.47,56.13 72.78,56.46 67.36,62.97 62.9,70.04 60,78 59.43,75.51 58.56,71.77 57.99,69.28 57.41,66.79 57.13,65.55 55.42,63.78 53.73,61.88 53.08,60.78 52.6,59.59 52.21,57.08 52.64,54.33 54.67,49.49 53.45,46.99 52.92,44.26 53.37,41.53 54.79,39.15 58.96,35.72 58.92,32.94 59.58,30.24 60.95,27.82 62.93,25.88 65.39,24.59 68.11,24.03 71.08,19.83 75.07,16.66 77.31,15.97 81.93,16.46 83.6,16.02 85.03,14.15 88.71,11.26 90.92,10.46 93.26,10.23 97.75,11.47 99.71,12.77 103.25,10.15 105.34,9.09;\n                111.26,10.33 112.88,10.36 116.12,10.53 119.34,10.89 120.94,11.14 122.54,11.43 124.12,11.78 128.8,13.11 130.33,13.65 131.83,14.25 134.78,15.6 137.62,17.17 139,18.02 145.44,23.18 147.35,25.17 150.75,29.49 153.6,34.21 156.14,39.09 158.18,44.21 159.63,49.52 160.5,54.96 160.78,60.46 160.77,61.45 160.69,63.43 160.2,68.36 159.07,74.19 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 151.46,75.99 145.3,73.03 139.68,69.14 134.7,64.45 130.39,59.14 126.74,53.35 123.31,47.43 119.84,41.53 116.37,35.63 110.53,37.73 98.29,43.86 85.7,49.23 79.47,52.06 73.42,55.26 67.78,59.13 63,64 61.91,60.61 60.97,55.36 60.88,51.8 61.25,48.26 61.61,46.52 62.64,43.12 63.85,40.04 62.14,40.53 60.42,41.02 57,42 57.55,40.49 58.86,37.58 59.62,36.17 60.44,34.79 61.32,33.45 62.25,32.15 64.25,29.65 65.32,28.46 66.43,27.3 67.58,26.18 68.76,25.1 69.97,24.06 71.22,23.05 73.8,21.15 76.92,19.14 78.75,18.09 82.52,16.19 84.45,15.35 86.41,14.57 90.41,13.23 92.45,12.66 94.5,12.17 98.65,11.4 100.74,11.13 104.94,10.65 107.04,10.47;\n                111.26,10.33 112.88,10.36 116.12,10.53 119.34,10.89 120.94,11.14 122.54,11.43 124.12,11.78 128.8,13.11 130.33,13.65 131.83,14.25 134.78,15.6 137.62,17.17 139,18.02 145.44,23.18 147.35,25.17 150.75,29.49 153.6,34.21 156.14,39.09 158.18,44.21 159.63,49.52 160.5,54.96 160.78,60.46 160.77,61.45 160.69,63.43 160.2,68.36 159.07,74.19 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 158,78 151.46,75.99 145.3,73.03 139.68,69.14 134.7,64.45 130.39,59.14 126.74,53.35 123.31,47.43 119.84,41.53 116.37,35.63 110.53,37.73 98.29,43.86 85.7,49.23 79.47,52.06 73.42,55.26 67.78,59.13 63,64 61.91,60.61 60.97,55.36 60.88,51.8 61.25,48.26 61.61,46.52 62.64,43.12 63.85,40.04 62.14,40.53 60.42,41.02 57,42 57.55,40.49 58.86,37.58 59.62,36.17 60.44,34.79 61.32,33.45 62.25,32.15 64.25,29.65 65.32,28.46 66.43,27.3 67.58,26.18 68.76,25.1 69.97,24.06 71.22,23.05 73.8,21.15 76.92,19.14 78.75,18.09 82.52,16.19 84.45,15.35 86.41,14.57 90.41,13.23 92.45,12.66 94.5,12.17 98.65,11.4 100.74,11.13 104.94,10.65 107.04,10.47\"/>\n            <animate attributeName=\"fill\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"#19533e;\n                #19533e;\n                #295846;\n                #295846;\n                #27473c;\n                #27473c;\n                #19533e;\n                #19533e\"/>\n          </polygon>\n          <polygon id=\"id-neck\" points=\"123,125 123,125 123,125 123,125 123,125 105,149 90,159 90,159 90.35,150.98 89,139 89,139 96.33,137.7 103.5,135.7 110.4,132.9 116.92,129.29\" fill=\"#a39b83\" opacity=\"0.76\">\n            <animate attributeName=\"points\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"123,125 123,125 123,125 123,125 123,125 105,149 90,159 90,159 90.35,150.98 89,139 89,139 96.33,137.7 103.5,135.7 110.4,132.9 116.92,129.29;\n                123,125 123,125 123,125 123,125 123,125 105,149 90,159 90,159 90.35,150.98 89,139 89,139 96.33,137.7 103.5,135.7 110.4,132.9 116.92,129.29;\n                108,135 108,135 108,135 108,135 108,135 94,152 80,160 80,160 80,154 81,144 81,144 87,143 94,141 99,139 105,136;\n                108,135 108,135 108,135 108,135 108,135 94,152 80,160 80,160 80,154 81,144 81,144 87,143 94,141 99,139 105,136;\n                128,130 128,130 128,130 128,130 128,130 111,151 86,159 86,159 86,159 86,159 87,145 95.82,144.01 104.48,142.08 112.84,139.13 120.75,135.1;\n                128,130 128,130 128,130 128,130 128,130 111,151 86,159 86,159 86,159 86,159 87,145 95.82,144.01 104.48,142.08 112.84,139.13 120.75,135.1;\n                123,125 123,125 123,125 123,125 123,125 105,149 90,159 90,159 90.35,150.98 89,139 89,139 96.33,137.7 103.5,135.7 110.4,132.9 116.92,129.29;\n                123,125 123,125 123,125 123,125 123,125 105,149 90,159 90,159 90.35,150.98 89,139 89,139 96.33,137.7 103.5,135.7 110.4,132.9 116.92,129.29\"/>\n            <animate attributeName=\"fill\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"#a39b83;\n                #a39b83;\n                #8e7565;\n                #8e7565;\n                #755645;\n                #755645;\n                #a39b83;\n                #a39b83\"/>\n            <animate attributeName=\"opacity\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"0.76;\n                0.76;\n                0.72;\n                0.72;\n                0.73;\n                0.73;\n                0.76;\n                0.76\"/>\n          </polygon>\n          <polygon id=\"id-collar\" points=\"136,161 144.18,163.81 146.89,164.8 149.59,165.82 152.26,166.89 154.92,168.02 168,175 144.53,193.12 133.83,203.38 129,209 61,209 74.46,196.14 81.79,190.4 84.12,185.91 58,176 63.48,173.5 65.31,172.66 70.81,170.18 79.95,167.42 89.29,170.41 99.01,171.78 108.82,171.59 118.47,169.78\" fill=\"#379774\" opacity=\"0.73\">\n            <animate attributeName=\"points\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"136,161 144.18,163.81 146.89,164.8 149.59,165.82 152.26,166.89 154.92,168.02 168,175 144.53,193.12 133.83,203.38 129,209 61,209 74.46,196.14 81.79,190.4 84.12,185.91 58,176 63.48,173.5 65.31,172.66 70.81,170.18 79.95,167.42 89.29,170.41 99.01,171.78 108.82,171.59 118.47,169.78;\n                136,161 144.18,163.81 146.89,164.8 149.59,165.82 152.26,166.89 154.92,168.02 168,175 144.53,193.12 133.83,203.38 129,209 61,209 74.46,196.14 81.79,190.4 84.12,185.91 58,176 63.48,173.5 65.31,172.66 70.81,170.18 79.95,167.42 89.29,170.41 99.01,171.78 108.82,171.59 118.47,169.78;\n                130,152 139,157 146,161 150,165 155,169 161,172 172,177 147,195 131,206 125,212 39,212 53,194 58,186 62,183 45,177 57,171 62,167 70,160 75,158 88,173 105,173 121,160 128,153;\n                130,152 139,157 146,161 150,165 155,169 161,172 172,177 147,195 131,206 125,212 39,212 53,194 58,186 62,183 45,177 57,171 62,167 70,160 75,158 88,173 105,173 121,160 128,153;\n                132,162 142.71,164.14 146.29,164.86 149.86,165.57 153.43,166.29 157,167 157,167 121.68,191.39 104.84,204.67 97,212 17,212 17,212 17,212 17,212 17,212 39.4,186.28 47.98,179.18 79,165 86.49,168.21 93.98,171.42 101.49,173.44 109.12,170.58 116.74,167.72;\n                132,162 142.71,164.14 146.29,164.86 149.86,165.57 153.43,166.29 157,167 157,167 121.68,191.39 104.84,204.67 97,212 17,212 17,212 17,212 17,212 17,212 39.4,186.28 47.98,179.18 79,165 86.49,168.21 93.98,171.42 101.49,173.44 109.12,170.58 116.74,167.72;\n                136,161 144.18,163.81 146.89,164.8 149.59,165.82 152.26,166.89 154.92,168.02 168,175 144.53,193.12 133.83,203.38 129,209 61,209 74.46,196.14 81.79,190.4 84.12,185.91 58,176 63.48,173.5 65.31,172.66 70.81,170.18 79.95,167.42 89.29,170.41 99.01,171.78 108.82,171.59 118.47,169.78;\n                136,161 144.18,163.81 146.89,164.8 149.59,165.82 152.26,166.89 154.92,168.02 168,175 144.53,193.12 133.83,203.38 129,209 61,209 74.46,196.14 81.79,190.4 84.12,185.91 58,176 63.48,173.5 65.31,172.66 70.81,170.18 79.95,167.42 89.29,170.41 99.01,171.78 108.82,171.59 118.47,169.78\"/>\n            <animate attributeName=\"fill\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"#379774;\n                #379774;\n                #509d81;\n                #509d81;\n                #238f68;\n                #238f68;\n                #379774;\n                #379774\"/>\n            <animate attributeName=\"opacity\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"0.73;\n                0.73;\n                1;\n                1;\n                1;\n                1;\n                0.73;\n                0.73\"/>\n          </polygon>\n          <polygon id=\"id-lapel\" points=\"86,166 86,166 86,166 86,166\" fill=\"#379774\" opacity=\"1\">\n            <animate attributeName=\"points\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"86,166 86,166 86,166 86,166;\n                86,166 86,166 86,166 86,166;\n                130,150 106,173 112,184 139,158;\n                130,150 106,173 112,184 139,158;\n                91,170 91,170 91,170 91,170;\n                91,170 91,170 91,170 91,170;\n                86,166 86,166 86,166 86,166;\n                86,166 86,166 86,166 86,166\"/>\n            <animate attributeName=\"fill\" dur=\"48s\" repeatCount=\"indefinite\"\n              keyTimes=\"0;0.22333333;0.29333333;0.55666667;0.62666667;0.89;0.96;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n              values=\"#379774;\n                #379774;\n                #50a586;\n                #50a586;\n                #238f68;\n                #238f68;\n                #379774;\n                #379774\"/>\n          </polygon>\n        </g>\n    </g>\n    <g id=\"id-jacket\">\n      <path d=\"M-4 183 69 160 84 151 105 181 133 151 153 160 216 185v32H-4Z\" fill=\"#3d8b6f\"/>\n      <path d=\"M64 163 83 150l22 31-12 14-15-11Zm68-13 16 9-16 26-12 1-10 30H90l13-37Z\" fill=\"#91c6b2\"/>\n      <path d=\"m80 153 22 29-11 10-16-15Zm54 0-21 30-6 20 16-20 10-1 10-20Z\" fill=\"#63ad92\"/>\n    </g>\n    <filter id=\"id-second-blot\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".067 .082\" numOctaves=\"1\" seed=\"7\"/>\n      <feColorMatrix values=\"1.12 0 0 0 -.12  .94 0 0 0 .06  .85 0 0 0 .11  0 0 0 0 1\"/>\n    </filter>\n    <filter id=\"id-second-grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\" color-interpolation-filters=\"sRGB\">\n      <feTurbulence type=\"fractalNoise\" baseFrequency=\".34\" numOctaves=\"1\" seed=\"52\"/>\n      <feColorMatrix values=\"1.14 0 0 0 -.12  .95 0 0 0 .07  .86 0 0 0 .10  0 0 0 0 1\"/>\n    </filter>\n    <g id=\"id-ochre-coat\">\n      <path d=\"M-4 190 52 167 79 159Q103 183 132 157l28 8 50 22v30H-4Z\" fill=\"#907861\"/>\n      <path d=\"m74 159 25 21-11 17-18-12 7-8-11-8Zm62-4-25 25-8 32h15l8-25 13-6-4-9 9-7Z\" fill=\"#b7a080\"/>\n      <path d=\"m100 186 9 1-6 25h-8Z\" fill=\"#4b7364\"/>\n    </g>\n    <g id=\"id-knit\">\n      <path d=\"M-4 182 64 161 80 148q19 17 52 2l8 10 23 6 48 31v19H-4Z\" fill=\"#605b65\"/>\n      <path d=\"m79 148 1 11q25 16 53 0l-1-10q-29 13-53-1Z\" fill=\"#897982\"/>\n      <path d=\"m33 186 18-9m-12 14 22-12m77-15 13 4\" fill=\"none\" stroke=\"#a79a9b\" stroke-width=\"2\"/>\n    </g>\n    <g id=\"id-print-edge\" stroke-linejoin=\"round\">\n      <rect x=\"5\" y=\"7\" width=\"220\" height=\"220\" rx=\"3\" fill=\"#0e2f23\" opacity=\".13\"/>\n      <rect x=\"3\" y=\"4\" width=\"219\" height=\"219\" rx=\"2\" fill=\"#0e2f23\" opacity=\".22\"/>\n      <path d=\"M-1 219h220l4 4H3Zm220-220 4 4v220l-4-4Z\" fill=\"#2c8162\"/>\n      <path d=\"m219 0 4 4v219l-4-4M0 219h219\" fill=\"none\" stroke=\"#79bfa5\" stroke-width=\".8\"/>\n      <rect x=\"-1\" y=\"-1\" width=\"220\" height=\"220\" rx=\"2\" fill=\"#b5e4d3\" stroke=\"#d8f1e7\" stroke-width=\"2\"/>\n      <path d=\"M0 214V0h214\" fill=\"none\" stroke=\"#f0efd0\" stroke-width=\"1.6\" stroke-opacity=\".84\"/>\n      <path d=\"M4 218h212l2-2V5\" fill=\"none\" stroke=\"#80bfa8\" stroke-width=\"1.3\"/>\n    </g>\n  </defs>\n  <!-- Longitude and latitude arcs have separate near and far strokes at the limb. -->\n  <ellipse cx=\"300\" cy=\"165\" rx=\"230\" ry=\"135\" fill=\"url(#id-backdrop)\"/>\n  <g transform=\"translate(-98.8 -165) scale(2.05)\">\n    <g transform=\"translate(128 165)\">\n      <circle r=\"60\" fill=\"url(#id-surface)\" stroke=\"url(#id-sphere-rim)\" stroke-width=\"1.45\"/>\n      <g clip-path=\"url(#id-globe)\">\n        <ellipse cx=\"-26\" cy=\"-34\" rx=\"21\" ry=\"12\" transform=\"rotate(-38 -26 -34)\" fill=\"url(#id-specular)\"/>\n        <g transform=\"rotate(-23)\" fill=\"none\" stroke=\"#b2e6d3\">\n          <g class=\"id-still\">\n            <path opacity=\".18\" stroke-width=\".8\"\n              d=\"M-29.97 -51.98A34.41 11.2 0 1 0 29.97 -51.98\n                 M-60 -0A60 19.53 0 0 0 60 0\n                 M-36.14 47.89A39.36 12.82 0 0 0 36.14 47.89\n                 M-31.33 51.17A60 50.09 -58.52 0 1 31.33 -51.17\n                 M-2.05 59.96A60 5.93 -88.04 0 1 2.05 -59.96\n                 M21.7 55.94A60 43.46 68.79 0 0 -21.7 -55.94\"/>\n            <path opacity=\".65\" stroke-width=\"1.08\"\n              d=\"M29.97 -51.98A34.41 11.2 0 0 0 -29.97 -51.98\n                 M60 0A60 19.53 0 0 0 -60 -0\n                 M36.14 47.89A39.36 12.82 0 1 0 -36.14 47.89\n                 M31.33 -51.17A60 50.09 -58.52 0 1 -31.33 51.17\n                 M2.05 -59.96A60 5.93 -88.04 0 1 -2.05 59.96\n                 M-21.7 -55.94A60 43.46 68.79 0 0 21.7 55.94\"/>\n          </g>\n          <!-- A yaw about the polar axis preserves the parallels. Each meridian's\n               near half is projected at 19° pitch, at 0°, +11°, and −8° yaw.\n               Its antipode draws the far half. Both ease only during the glides. -->\n          <g class=\"id-live\">\n            <path opacity=\".18\" stroke-width=\".8\"\n              d=\"M-29.97 -51.98A34.41 11.2 0 1 0 29.97 -51.98\n                 M-60 -0A60 19.53 0 0 0 60 0\n                 M-36.14 47.89A39.36 12.82 0 0 0 36.14 47.89\"/>\n            <path opacity=\".65\" stroke-width=\"1.08\"\n              d=\"M29.97 -51.98A34.41 11.2 0 0 0 -29.97 -51.98\n                 M60 0A60 19.53 0 0 0 -60 -0\n                 M36.14 47.89A39.36 12.82 0 1 0 -36.14 47.89\"/>\n            <defs><g id=\"id-turned-meridians\">\n              <path d=\"M31.33 -51.17C54.92 -36.72 60.02 -2.1 42.72 26.16S-7.74 65.62 -31.33 51.17\">\n                <animate attributeName=\"d\" dur=\"48s\" repeatCount=\"indefinite\" calcMode=\"spline\"\n                  keyTimes=\"0;.22333333;.29333333;.55666667;.62666667;.89;.96;1\"\n                  keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n                  values=\"M31.33 -51.17C54.92 -36.72 60.02 -2.1 42.72 26.16S-7.74 65.62 -31.33 51.17;\n                  M31.33 -51.17C54.92 -36.72 60.02 -2.1 42.72 26.16S-7.74 65.62 -31.33 51.17;\n                  M22.38 -55.67C44.97 -46.59 53.27 -14.3 40.91 16.45S0.21 64.75 -22.38 55.67;\n                  M22.38 -55.67C44.97 -46.59 53.27 -14.3 40.91 16.45S0.21 64.75 -22.38 55.67;\n                  M40 -44.72C61.95 -25.09 61.83 10.84 39.73 35.54S-18.06 64.35 -40 44.72;\n                  M40 -44.72C61.95 -25.09 61.83 10.84 39.73 35.54S-18.06 64.35 -40 44.72;\n                  M31.33 -51.17C54.92 -36.72 60.02 -2.1 42.72 26.16S-7.74 65.62 -31.33 51.17;\n                  M31.33 -51.17C54.92 -36.72 60.02 -2.1 42.72 26.16S-7.74 65.62 -31.33 51.17\"/>\n              </path>\n              <path d=\"M2.05 -59.96C5.33 -59.85 7.06 -32.91 5.93 0.2S1.22 60.08 -2.05 59.96\">\n                <animate attributeName=\"d\" dur=\"48s\" repeatCount=\"indefinite\" calcMode=\"spline\"\n                  keyTimes=\"0;.22333333;.29333333;.55666667;.62666667;.89;.96;1\"\n                  keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n                  values=\"M2.05 -59.96C5.33 -59.85 7.06 -32.91 5.93 0.2S1.22 60.08 -2.05 59.96;\n                  M2.05 -59.96C5.33 -59.85 7.06 -32.91 5.93 0.2S1.22 60.08 -2.05 59.96;\n                  M-1.71 -59.98C-4.44 -59.9 -5.89 -32.98 -4.94 0.14S-1.02 60.05 1.71 59.98;\n                  M-1.71 -59.98C-4.44 -59.9 -5.89 -32.98 -4.94 0.14S-1.02 60.05 1.71 59.98;\n                  M4.85 -59.8C12.41 -59.19 16.36 -31.92 13.68 1.11S2.7 60.42 -4.85 59.8;\n                  M4.85 -59.8C12.41 -59.19 16.36 -31.92 13.68 1.11S2.7 60.42 -4.85 59.8;\n                  M2.05 -59.96C5.33 -59.85 7.06 -32.91 5.93 0.2S1.22 60.08 -2.05 59.96;\n                  M2.05 -59.96C5.33 -59.85 7.06 -32.91 5.93 0.2S1.22 60.08 -2.05 59.96\"/>\n              </path>\n              <path d=\"M-21.7 -55.94C-44.08 -47.26 -52.5 -15.17 -40.52 15.72S-0.67 64.62 21.7 55.94\">\n                <animate attributeName=\"d\" dur=\"48s\" repeatCount=\"indefinite\" calcMode=\"spline\"\n                  keyTimes=\"0;.22333333;.29333333;.55666667;.62666667;.89;.96;1\"\n                  keySplines=\"0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1;.333333 0 .666667 1;0 0 1 1\"\n                  values=\"M-21.7 -55.94C-44.08 -47.26 -52.5 -15.17 -40.52 15.72S-0.67 64.62 21.7 55.94;\n                  M-21.7 -55.94C-44.08 -47.26 -52.5 -15.17 -40.52 15.72S-0.67 64.62 21.7 55.94;\n                  M-30.39 -51.74C-54.02 -37.86 -59.57 -3.44 -42.78 25.13S6.76 65.61 30.39 51.74;\n                  M-30.39 -51.74C-54.02 -37.86 -59.57 -3.44 -42.78 25.13S6.76 65.61 30.39 51.74;\n                  M-16.88 -57.58C-37 -51.68 -45.75 -21.12 -36.43 10.68S-3.24 63.47 16.88 57.58;\n                  M-16.88 -57.58C-37 -51.68 -45.75 -21.12 -36.43 10.68S-3.24 63.47 16.88 57.58;\n                  M-21.7 -55.94C-44.08 -47.26 -52.5 -15.17 -40.52 15.72S-0.67 64.62 21.7 55.94;\n                  M-21.7 -55.94C-44.08 -47.26 -52.5 -15.17 -40.52 15.72S-0.67 64.62 21.7 55.94\"/>\n              </path>\n            </g></defs>\n            <use href=\"#id-turned-meridians\" transform=\"scale(-1)\" opacity=\".18\" stroke-width=\".8\"/>\n            <use href=\"#id-turned-meridians\" opacity=\".65\" stroke-width=\"1.08\"/>\n          </g>\n        </g>\n        <!-- The bevel catches light high on the left and low on the right. -->\n        <path d=\"M-58-10Q-55-36-29-51l-13 14-7 13Z\" fill=\"#afdaca\" opacity=\".42\"/>\n        <path d=\"M-58-10l11-15 5-12-5 19Z\" fill=\"#78c1a6\" opacity=\".46\"/>\n        <path d=\"M-29-52q23-13 45-5L1-55l-17 5Z\" fill=\"#aee1ce\" opacity=\".39\"/>\n        <path d=\"M54 17q-4 23-22 34l11-16 4-7Z\" fill=\"#84c9af\" opacity=\".40\"/>\n        <path d=\"M-15 56l11-4 20-1 11-5-9 8Z\" fill=\"#a9e0cc\" opacity=\".48\"/>\n        <path d=\"M-57 19a60 60 0 0 0 105 17c-15 10-30 17-49 16-19-1-41-14-56-33Z\" fill=\"url(#id-sphere-etch)\" opacity=\".42\"/>\n        <path d=\"M-55-17a58 58 0 0 1 47-40\" fill=\"none\" stroke=\"#daf5eb\" stroke-width=\"1.1\" stroke-opacity=\".88\"/>\n        <path d=\"M-49-29a57 57 0 0 1 17-17\" fill=\"none\" stroke=\"#fbf8e4\" stroke-width=\".72\" stroke-linecap=\"round\" stroke-opacity=\".91\"/>\n        <path d=\"M37 41q13-10 17-25\" fill=\"none\" stroke=\"#98dfc5\" stroke-width=\".9\" stroke-opacity=\".62\"/>\n      </g>\n    </g>\n    <!-- During denoising the marked point stays fixed. On the glide it follows a\n         projected great circle at the same rate as the face changes. -->\n  <g class=\"id-still\">\n    <path d=\"M146 138Q160 130 178 154\" stroke=\"#a5ebd1\" stroke-opacity=\".8\" stroke-width=\"1.18\" stroke-linecap=\"round\" fill=\"none\"/>\n    <g transform=\"translate(146 138)\">\n      <path d=\"M0-3.8 3.3 0 0 3.8-3.3 0Z\" fill=\"#edf0cc\" stroke=\"#247356\" stroke-width=\".7\" stroke-linejoin=\"round\"/>\n    </g>\n  </g>\n  <g class=\"id-live\">\n    <path id=\"id-conditioning-path\" pathLength=\"100\" d=\"M146 138Q160 130 178 154\" stroke=\"var(--id-line-ink, #a5ebd1)\" stroke-opacity=\"var(--id-line-opacity, .8)\" stroke-width=\"var(--id-line-width, 1.18)\" stroke-linecap=\"round\" fill=\"none\">\n      <animate attributeName=\"d\" dur=\"48s\" repeatCount=\"indefinite\"\n        keyTimes=\"0;0.22333333;0.22916667;0.235;0.24083333;0.24666667;0.2525;0.25833333;0.26416667;0.27;0.27583333;0.28166667;0.2875;0.29333333;0.55666667;0.5625;0.56833333;0.57416667;0.58;0.58583333;0.59166667;0.5975;0.60333333;0.60916667;0.615;0.62083333;0.62666667;0.89;0.89583333;0.90166667;0.9075;0.91333333;0.91916667;0.925;0.93083333;0.93666667;0.9425;0.94833333;0.95416667;0.96;1\" calcMode=\"linear\"\n        values=\"M146 138Q160 130 178 154;\n          M146 138Q160 130 178 154;\n          M146.25 139.25Q160.25 131.25 178 154;\n          M146.88 142.76Q160.88 134.76 178 154;\n          M147.69 148.23Q161.69 140.23 178 154;\n          M148.44 155.3Q162.44 147.3 178 154;\n          M148.93 163.5Q162.93 155.5 178 154;\n          M149.02 172.21Q163.02 164.21 178 154;\n          M148.67 180.77Q162.67 172.77 178 154;\n          M147.94 188.54Q161.94 180.54 178 154;\n          M146.98 195.03Q160.98 187.03 178 154;\n          M146.01 199.89Q160.01 191.89 178 154;\n          M145.28 202.94Q159.28 194.94 178 154;\n          M145 204Q159 196 178 154;\n          M145 204Q159 196 178 154;\n          M143.97 203.35Q157.97 195.35 178 154;\n          M141.07 201.44Q155.07 193.44 178 154;\n          M136.56 198.18Q150.56 190.18 178 154;\n          M130.77 193.55Q144.77 185.55 178 154;\n          M124.14 187.67Q138.14 179.67 178 154;\n          M117.23 180.84Q131.23 172.84 178 154;\n          M110.6 173.59Q124.6 165.59 178 154;\n          M104.77 166.54Q118.77 158.54 178 154;\n          M100.09 160.28Q114.09 152.28 178 154;\n          M96.72 155.35Q110.72 147.35 178 154;\n          M94.69 152.14Q108.69 144.14 178 154;\n          M94 151Q108 143 178 154;\n          M94 151Q108 143 178 154;\n          M94.88 150.58Q108.88 142.58 178 154;\n          M97.37 149.44Q111.37 141.44 178 154;\n          M101.29 147.79Q115.29 139.79 178 154;\n          M106.41 145.87Q120.41 137.87 178 154;\n          M112.45 143.89Q126.45 135.89 178 154;\n          M119.05 142.08Q133.05 134.08 178 154;\n          M125.78 140.56Q139.78 132.56 178 154;\n          M132.15 139.43Q146.15 131.43 178 154;\n          M137.73 138.68Q151.73 130.68 178 154;\n          M142.11 138.25Q156.11 130.25 178 154;\n          M144.98 138.05Q158.98 130.05 178 154;\n          M146 138Q160 130 178 154;\n          M146 138Q160 130 178 154\"/>\n    </path>\n    <!-- A fine light packet follows the same condition into each independent sample.\n         All packets end before the clean identity interpolation begins. -->\n    <use class=\"id-sampling-trace\" href=\"#id-conditioning-path\"\n      style=\"--id-line-ink:#ecf6d0;--id-line-width:1.8;--id-line-opacity:1\"\n      stroke-dasharray=\"13 100\" stroke-dashoffset=\"14\" opacity=\"0\">\n      <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n        keyTimes=\"0;.025;.035;.08;.09;.16;.17;.215;.225;.32;.33;.375;.385;.46;.47;.515;.525;1\"\n        values=\"0;0;1;1;0;0;1;1;0;0;1;1;0;0;1;1;0;0\"/>\n      <animate attributeName=\"stroke-dashoffset\" dur=\"16s\" repeatCount=\"indefinite\"\n        keyTimes=\"0;.025;.09;.16;.225;.32;.385;.46;.525;1\"\n        values=\"14;14;-113;14;-113;14;-113;14;-113;-113\"/>\n    </use>\n    <g transform=\"translate(146 138)\">\n      <animateTransform attributeName=\"transform\" type=\"translate\" dur=\"48s\" repeatCount=\"indefinite\"\n        keyTimes=\"0;0.22333333;0.22916667;0.235;0.24083333;0.24666667;0.2525;0.25833333;0.26416667;0.27;0.27583333;0.28166667;0.2875;0.29333333;0.55666667;0.5625;0.56833333;0.57416667;0.58;0.58583333;0.59166667;0.5975;0.60333333;0.60916667;0.615;0.62083333;0.62666667;0.89;0.89583333;0.90166667;0.9075;0.91333333;0.91916667;0.925;0.93083333;0.93666667;0.9425;0.94833333;0.95416667;0.96;1\" calcMode=\"linear\"\n        values=\"146 138;\n          146 138;\n          146.25 139.25;\n          146.88 142.76;\n          147.69 148.23;\n          148.44 155.3;\n          148.93 163.5;\n          149.02 172.21;\n          148.67 180.77;\n          147.94 188.54;\n          146.98 195.03;\n          146.01 199.89;\n          145.28 202.94;\n          145 204;\n          145 204;\n          143.97 203.35;\n          141.07 201.44;\n          136.56 198.18;\n          130.77 193.55;\n          124.14 187.67;\n          117.23 180.84;\n          110.6 173.59;\n          104.77 166.54;\n          100.09 160.28;\n          96.72 155.35;\n          94.69 152.14;\n          94 151;\n          94 151;\n          94.88 150.58;\n          97.37 149.44;\n          101.29 147.79;\n          106.41 145.87;\n          112.45 143.89;\n          119.05 142.08;\n          125.78 140.56;\n          132.15 139.43;\n          137.73 138.68;\n          142.11 138.25;\n          144.98 138.05;\n          146 138;\n          146 138\"/>\n      <path d=\"M0-3.8 3.3 0 0 3.8-3.3 0Z\" fill=\"#edf0cc\" stroke=\"#247356\" stroke-width=\".7\" stroke-linejoin=\"round\"/>\n    </g>\n  </g>\n\n    <path id=\"id-sample-branch\" pathLength=\"100\" d=\"M178 154C178 191 180 214 227 204\" fill=\"none\" stroke=\"var(--id-line-ink, #a5ebd1)\" stroke-opacity=\"var(--id-line-opacity, .7)\" stroke-width=\"var(--id-line-width, 1.08)\" stroke-linecap=\"round\"/>\n    <use class=\"id-live id-sampling-trace\" href=\"#id-sample-branch\"\n      style=\"--id-line-ink:#ecf6d0;--id-line-width:1.65;--id-line-opacity:1\"\n      stroke-dasharray=\"12 100\" stroke-dashoffset=\"13\" opacity=\"0\">\n      <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n        keyTimes=\"0;.20;.21;.26;.27;.50;.51;.56;.57;1\"\n        values=\"0;0;1;1;0;0;1;1;0;0\"/>\n      <animate attributeName=\"stroke-dashoffset\" dur=\"16s\" repeatCount=\"indefinite\"\n        keyTimes=\"0;.20;.27;.50;.57;1\" values=\"13;13;-112;13;-112;-112\"/>\n    </use>\n  </g>\n\n  <!-- An alternate covers its underlying exposure only after this print is fully\n       noisy. The underlying pair is held throughout the identity glide. -->\n  <g class=\"id-sample-one\" transform=\"matrix(.86 -.146 .146 .86 229 49)\">\n    <use href=\"#id-print-edge\"/>\n    <g transform=\"translate(5 5) scale(1.01)\">\n      <g clip-path=\"url(#id-picture)\">\n        <rect width=\"206\" height=\"206\" fill=\"#427a65\"/>\n        <path d=\"M0 159Q120 130 206 36v170H0Z\" fill=\"#2b5b4a\" opacity=\".74\"/>\n        <g transform=\"translate(-31 -9) scale(1.27)\">\n          <use href=\"#id-subject\"/>\n        </g>\n        <g class=\"id-alternate\" visibility=\"hidden\">\n          <animate attributeName=\"visibility\" dur=\"16s\" repeatCount=\"indefinite\" calcMode=\"discrete\"\n            keyTimes=\"0;.06;.35;1\" values=\"hidden;visible;hidden;hidden\"/>\n          <rect width=\"206\" height=\"206\" fill=\"#436c5d\"/>\n          <path d=\"M0 0h50l96 206H0Z\" fill=\"#335a4a\"/>\n          <path d=\"m61 0 79 206h11L71 0Z\" fill=\"#5e967e\" opacity=\".47\"/>\n          <g transform=\"matrix(-.79 -.065 -.065 .88 145 39)\">\n            <use href=\"#id-subject\"/>\n            <use href=\"#id-ochre-coat\" clip-path=\"url(#id-shirt-clip)\"/>\n          </g>\n        </g>\n        <g class=\"id-grain\" opacity=\"0\">\n          <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n            keyTimes=\"0;0.025;0.05;0.07;0.105;0.1175;0.15;0.32;0.345;0.36;0.395;0.4075;0.44;1\" values=\"0;0;1;1;0.62;0.4;0;0;1;1;0.62;0.4;0;0\"/>\n          <rect width=\"206\" height=\"206\" filter=\"url(#id-noise)\"/>\n        </g>\n        <g class=\"id-residual\" opacity=\"0\">\n          <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n            keyTimes=\"0;0.025;0.05;0.07;0.105;0.1175;0.15;0.32;0.345;0.36;0.395;0.4075;0.44;1\" values=\"0;0;0.18;0.18;0.72;0.48;0;0;0.18;0.18;0.72;0.48;0;0\"/>\n          <rect width=\"206\" height=\"206\" fill=\"url(#id-cells)\"/>\n        </g>\n        <g class=\"id-coarse\" opacity=\"0\">\n          <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n            keyTimes=\"0;0.025;0.05;0.07;0.105;0.1175;0.15;0.32;0.345;0.36;0.395;0.4075;0.44;1\" values=\"0;0;0.95;0.95;0;0;0;0;0.95;0.95;0;0;0;0\"/>\n          <rect width=\"206\" height=\"206\" filter=\"url(#id-blot)\"/>\n        </g>\n        <rect width=\"206\" height=\"206\" fill=\"url(#id-tooth)\" opacity=\".25\"/>\n        <rect width=\"206\" height=\"206\" fill=\"url(#id-film)\"/>\n        <use class=\"id-live\" href=\"#id-reflection\"/>\n      </g>\n    </g>\n  </g>\n  <g class=\"id-sample-two\" transform=\"matrix(.95 .095 -.095 .95 350 89)\">\n    <use href=\"#id-print-edge\"/>\n    <g transform=\"translate(5 5) scale(1.01)\">\n      <g clip-path=\"url(#id-picture)\">\n        <rect width=\"206\" height=\"206\" fill=\"#31654e\"/>\n        <path d=\"M0 0h160Q109 13 67 73T0 118Z\" fill=\"#51866f\"/>\n        <g transform=\"matrix(-.93 .105 .105 .93 192 13)\">\n          <use href=\"#id-subject\"/>\n          <use class=\"id-live\" href=\"#id-jacket\" clip-path=\"url(#id-shirt-clip)\"/>\n          <use class=\"id-still\" href=\"#id-jacket\" clip-path=\"url(#id-person-clip-a)\"/>\n        </g>\n        <g class=\"id-alternate\" visibility=\"hidden\">\n          <animate attributeName=\"visibility\" dur=\"16s\" repeatCount=\"indefinite\" calcMode=\"discrete\"\n            keyTimes=\"0;.195;.49;1\" values=\"hidden;visible;hidden;hidden\"/>\n          <rect width=\"206\" height=\"206\" fill=\"#2b5946\"/>\n          <path d=\"M0 0h206v30Q110 12 55 103Q32 142 0 146Z\" fill=\"#497e67\"/>\n          <g transform=\"matrix(1.10 -.17 .17 1.10 -4 13)\">\n            <use href=\"#id-subject\"/>\n            <use href=\"#id-knit\" clip-path=\"url(#id-shirt-clip)\"/>\n          </g>\n        </g>\n        <g class=\"id-grain\" opacity=\"0\">\n          <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n            keyTimes=\"0;0.16;0.185;0.2;0.235;0.2475;0.28;0.46;0.485;0.5;0.535;0.5475;0.58;1\" values=\"0;0;1;1;0.62;0.4;0;0;1;1;0.62;0.4;0;0\"/>\n          <rect width=\"206\" height=\"206\" filter=\"url(#id-second-grain)\"/>\n        </g>\n        <g class=\"id-residual\" opacity=\"0\">\n          <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n            keyTimes=\"0;0.16;0.185;0.2;0.235;0.2475;0.28;0.46;0.485;0.5;0.535;0.5475;0.58;1\" values=\"0;0;0.18;0.18;0.72;0.48;0;0;0.18;0.18;0.72;0.48;0;0\"/>\n          <rect width=\"206\" height=\"206\" fill=\"url(#id-cells)\" transform=\"rotate(180 103 103)\"/>\n        </g>\n        <g class=\"id-coarse\" opacity=\"0\">\n          <animate attributeName=\"opacity\" dur=\"16s\" repeatCount=\"indefinite\"\n            keyTimes=\"0;0.16;0.185;0.2;0.235;0.2475;0.28;0.46;0.485;0.5;0.535;0.5475;0.58;1\" values=\"0;0;0.95;0.95;0;0;0;0;0.95;0.95;0;0;0;0\"/>\n          <rect width=\"206\" height=\"206\" filter=\"url(#id-second-blot)\"/>\n        </g>\n        <rect width=\"206\" height=\"206\" fill=\"url(#id-tooth)\" opacity=\".25\"/>\n        <rect width=\"206\" height=\"206\" fill=\"url(#id-film)\"/>\n        <use class=\"id-live\" href=\"#id-reflection\"/>\n      </g>\n    </g>\n  </g>\n</svg>\n","masked-face":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"330\" viewBox=\"0 0 600 330\" role=\"img\" aria-labelledby=\"title desc\">\n<title id=\"title\">A masked face changes the similarity landscape</title>\n<desc id=\"desc\">Three captures of the same person sit beside a schematic score landscape. A scan passes over the foreground portrait and settles on the visible upper face as a medical mask covers the lower face. The illustrative genuine-comparison distribution moves closer to the impostor-comparison distribution while the mask is present. A fine light trace carries the capture to a sweep through the score landscape. The curves contain no experimental values.</desc>\n<defs>\n<linearGradient id=\"paper\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#844e4b\" /><stop offset=\".48\" stop-color=\"#663634\" /><stop offset=\"1\" stop-color=\"#482624\" /></linearGradient>\n\n<linearGradient id=\"paper-alt\" x1=\".2\" y1=\"0\" x2=\".9\" y2=\"1\"><stop stop-color=\"#713b38\" /><stop offset=\"1\" stop-color=\"#452422\" /></linearGradient>\n\n<linearGradient id=\"rim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#f5e1e0\" /><stop offset=\".4\" stop-color=\"#e1b0ae\" /><stop offset=\".72\" stop-color=\"#93534f\" /><stop offset=\"1\" stop-color=\"#d18e8a\" /></linearGradient>\n\n<linearGradient id=\"skin\" x1=\".15\" y1=\".15\" x2=\".85\" y2=\"1\"><stop stop-color=\"#d7baa8\" /><stop offset=\".6\" stop-color=\"#c3a18f\" /><stop offset=\"1\" stop-color=\"#ad897e\" /></linearGradient>\n\n<linearGradient id=\"mask\" x1=\".1\" y1=\".1\" x2=\".8\" y2=\"1\"><stop stop-color=\"#ece6e5\" /><stop offset=\".55\" stop-color=\"#cdc0be\" /><stop offset=\"1\" stop-color=\"#aa918e\" /></linearGradient>\n\n<linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\".8\" y2=\"1\"><stop stop-color=\"#f8e8e7\" stop-opacity=\".13\" /><stop offset=\".5\" stop-color=\"#f3d6d4\" stop-opacity=\"0\" /><stop offset=\"1\" stop-color=\"#491916\" stop-opacity=\".12\" /></linearGradient>\n\n<linearGradient id=\"shine\"><stop stop-color=\"#f8e9e8\" stop-opacity=\"0\" /><stop offset=\".6\" stop-color=\"#f8e9e8\" stop-opacity=\".26\" /><stop offset=\"1\" stop-color=\"#f8e9e8\" stop-opacity=\"0\" /></linearGradient>\n\n<filter id=\"shadow\" x=\"-.35\" y=\"-.35\" width=\"1.7\" height=\"1.8\"><feGaussianBlur stdDeviation=\"7\" /></filter>\n\n<clipPath id=\"square\"><rect width=\"200\" height=\"200\" rx=\"1\" /></clipPath>\n\n<g id=\"person\">\n <path d=\"M80 116 123 115l5 37 18 15-85 2 15-20Z\" fill=\"url(#skin)\" />\n <path d=\"M71 47q8-24 33-24c31 0 45 20 43 48l-3 21-7 23q-3 12-20 19l-17 4q-17-4-25-21l-6-15-7-6 3-9-1-18Z\" fill=\"url(#skin)\" />\n <path d=\"M118 42q19 7 18 37l-2 15-5 21-16 17 10-3q16-6 20-26l5-26-2-24-14-15Z\" fill=\"#9e7d77\" opacity=\".26\" />\n <path d=\"M62 87c-10-16-9-34 1-48l-5 1c10-19 28-26 50-23 26 1 42 17 43 41l-3 21-9-9-6-20-17-11q-14 12-33 13l-11 18-1 20-7 9Z\" fill=\"#493937\" />\n <path d=\"M67 46q15-23 44-21-25 3-38 24Z\" fill=\"#7c6663\" opacity=\".65\" />\n <path d=\"M-9 207q10-37 35-49l43-15 24 15 34-11 42 21 40 39Z\" fill=\"#6d2c28\" />\n <path d=\"m70 143 25 16 31-12 11 9-22 30-30-6-23-24Z\" fill=\"#ba7874\" />\n <path d=\"m69 146 23 18-7 22 19 21H66l-16-45Z\" fill=\"#83403d\" />\n <path d=\"m127 149-15 37 19 21h18l-2-48Z\" fill=\"#713531\" />\n</g>\n\n<g id=\"medical-mask\">\n <path d=\"M72 100q-21-16-17 4 3 17 20 19m60-25q21-15 17 6-4 18-19 20\" fill=\"none\" stroke=\"#d5c8c6\" stroke-width=\"2.3\" opacity=\".83\" />\n <path d=\"M71 98q16-7 29-10 12 4 34 9l3 17-10 22q-23 13-46-1l-10-21Z\" fill=\"url(#mask)\" stroke=\"#e4dcdb\" stroke-width=\"1.1\" />\n <path d=\"M77 106q24 8 54 0m-52 10q25 7 49 0m-45 10q21 6 41 0\" fill=\"none\" stroke=\"#aa9491\" stroke-opacity=\".76\" stroke-width=\"1.35\" />\n <path d=\"m79 98 21-6 23 6\" fill=\"none\" stroke=\"#f2ecec\" stroke-opacity=\".75\" stroke-width=\"1.5\" />\n</g>\n\n<g id=\"frame\">\n <path d=\"M-5 205h210l4 4H-1Zm210-210 4 4v210l-4-4Z\" fill=\"#82413d\" stroke=\"#c2706b\" stroke-opacity=\".45\" stroke-width=\".8\" />\n <rect x=\"-5\" y=\"-5\" width=\"210\" height=\"210\" rx=\"2\" fill=\"#d7aaa6\" stroke=\"url(#rim)\" stroke-width=\"2\" />\n</g>\n\n<g id=\"surface\">\n <rect width=\"200\" height=\"200\" fill=\"url(#glass)\" />\n <path d=\"M.75 52V.75H64\" fill=\"none\" stroke=\"#f8eae9\" stroke-width=\"1.5\" stroke-opacity=\".62\" />\n <path d=\"M18 0h22L0 86V53Z\" fill=\"#f7e5e4\" opacity=\".065\" />\n <path d=\"M199 150v49h-52\" fill=\"none\" stroke=\"#72322e\" stroke-width=\"1.1\" opacity=\".5\" />\n</g>\n\n\n<linearGradient id=\"pane\" x2=\".7\" y2=\"1\"><stop stop-color=\"#d36f69\" stop-opacity=\".18\"/><stop offset=\"1\" stop-color=\"#7a302d\" stop-opacity=\".08\"/></linearGradient>\n<linearGradient id=\"ridge\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#f0bab7\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#cd463f\" stop-opacity=\".035\"/></linearGradient>\n<linearGradient id=\"baseline\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#caa3a1\" stop-opacity=\".17\"/><stop offset=\"1\" stop-color=\"#bf8885\" stop-opacity=\".025\"/></linearGradient>\n<radialGradient id=\"underlight\"><stop stop-color=\"#e0726d\" stop-opacity=\".19\"/><stop offset=\"1\" stop-color=\"#e0726d\" stop-opacity=\"0\"/></radialGradient>\n<linearGradient id=\"score-light\"><stop stop-color=\"#fbbca7\" stop-opacity=\"0\"/><stop offset=\".56\" stop-color=\"#fcd6b8\" stop-opacity=\".43\"/><stop offset=\".7\" stop-color=\"#fce5ca\" stop-opacity=\".7\"/><stop offset=\"1\" stop-color=\"#fa9c8b\" stop-opacity=\"0\"/></linearGradient>\n<clipPath id=\"score-ink\">\n <path d=\"M0 142 L0 135.29 L8 130.34 L16 123.24 L24 114.03 L32 103.35 L40 92.50 L48 83.26 L56 77.40 L64 76.16 L72 79.81 L80 87.56 L88 97.84 L96 108.81 L104 118.88 L112 127.07 L120 133.07 L128 137.05 L136 139.46 L144 140.79 L152 141.47 L160 141.78 L168 141.92 L176 141.97 L184 141.99 L192 142.00 L200 142.00 L208 142.00 L216 142.00 L224 142.00 L232 142.00 L240 142.00 L240 142 Z\"/>\n <path d=\"M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z\">\n  <animate attributeName=\"d\" values=\"M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z;M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z\" dur=\"12s\" repeatCount=\"indefinite\" keyTimes=\"0;.17;.35;.74;.94;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.4 0 .6 1;0 0 1 1;.4 0 .6 1;0 0 1 1\" />\n </path>\n</clipPath>\n</defs>\n<style>\n.mask { opacity: 1; }\n.live-ridge { display: none; }\n.print-sheen { opacity: 0; }\n.capture-scan { transform: translateY(0); }\n.capture-transfer, .score-sweep { opacity: 0; }\n/* The mask, scan and score ridge use the same twelve-second sequence. */\n@keyframes mask { 0%, 17%, 94%, 100% { opacity:0; } 35%,74% { opacity:1; } }\n@keyframes scan {\n  0%, 2% { transform: translateY(-27px); }\n  17% { transform: translateY(54px); }\n  35%, 74% { transform: translateY(0); }\n  94% { transform: translateY(54px); }\n  100% { transform: translateY(-27px); }\n}\n@keyframes sheen { 0%,41%,100% { transform:translateX(0);opacity:0; } 44% { opacity:.7; } 57% { transform:translateX(300px);opacity:.7; } 59% { transform:translateX(300px);opacity:0; } }\n@keyframes capture-transfer {\n  0%, 32% { stroke-dashoffset: 1; opacity: 0; }\n  35% { opacity: .9; }\n  43% { stroke-dashoffset: 0; opacity: .9; }\n  46%, 100% { stroke-dashoffset: 0; opacity: 0; }\n}\n@keyframes score-sweep {\n  0%, 42% { transform: translateX(-64px); opacity: 0; }\n  45% { opacity: 1; }\n  67% { transform: translateX(242px); opacity: 1; }\n  70%, 100% { transform: translateX(242px); opacity: 0; }\n}\n@media (prefers-reduced-motion: no-preference) {\n .capture-transfer { animation:capture-transfer 12s cubic-bezier(.4,0,.6,1) infinite; }\n .score-sweep { animation:score-sweep 12s linear infinite; }\n .mask { animation:mask 12s cubic-bezier(.4,0,.6,1) infinite; }\n .capture-scan { animation:scan 12s cubic-bezier(.4,0,.6,1) infinite; }\n .live-ridge { display:inline; }\n .still-ridge { display:none; }\n .print-sheen { animation:sheen 12s linear infinite; }\n}\n</style>\n<ellipse cx=\"305\" cy=\"165\" rx=\"230\" ry=\"135\" fill=\"url(#underlight)\"/>\n<path d=\"M233 171C255 172 273 198 295 201\" fill=\"none\" stroke=\"#e8928d\" stroke-opacity=\".49\" stroke-width=\"1.7\"/>\n<path class=\"capture-transfer\" d=\"M233 171C255 172 273 198 295 201\" pathLength=\"1\" fill=\"none\" stroke=\"#fcd6b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\".22 .78\"/>\n<g transform=\"translate(302 74) rotate(5 120 90)\">\n <path d=\"M-9 181h260l5 5H-4Zm260-190 5 5v190l-5-5Z\" fill=\"#782e2b\" stroke=\"#ba5a55\" stroke-opacity=\".4\" stroke-width=\"1\"/>\n <rect x=\"-9\" y=\"-9\" width=\"260\" height=\"190\" rx=\"3\" fill=\"url(#pane)\" stroke=\"url(#rim)\" stroke-opacity=\".45\" stroke-width=\"1.1\"/>\n <path d=\"M-8 37V-8h83\" fill=\"none\" stroke=\"#f5dddb\" stroke-opacity=\".63\" stroke-width=\"1.3\"/>\n <g transform=\"translate(18 14) scale(.94 1) skewX(-8)\">\n  <path d=\"M0 46h240M0 94h240M0 142h240M48 29v113M96 29v113M144 29v113M192 29v113\" fill=\"none\" stroke=\"#e58a86\" stroke-opacity=\".11\" stroke-width=\".8\"/>\n  <path d=\"M0 142 L0 135.29 L8 130.34 L16 123.24 L24 114.03 L32 103.35 L40 92.50 L48 83.26 L56 77.40 L64 76.16 L72 79.81 L80 87.56 L88 97.84 L96 108.81 L104 118.88 L112 127.07 L120 133.07 L128 137.05 L136 139.46 L144 140.79 L152 141.47 L160 141.78 L168 141.92 L176 141.97 L184 141.99 L192 142.00 L200 142.00 L208 142.00 L216 142.00 L224 142.00 L232 142.00 L240 142.00 L240 142 Z\" fill=\"url(#baseline)\" stroke=\"#d7a6a4\" stroke-opacity=\".62\" stroke-width=\"1.7\"/>\n  <path transform=\"translate(5 -7)\" d=\"M0 142 L0 135.29 L8 130.34 L16 123.24 L24 114.03 L32 103.35 L40 92.50 L48 83.26 L56 77.40 L64 76.16 L72 79.81 L80 87.56 L88 97.84 L96 108.81 L104 118.88 L112 127.07 L120 133.07 L128 137.05 L136 139.46 L144 140.79 L152 141.47 L160 141.78 L168 141.92 L176 141.97 L184 141.99 L192 142.00 L200 142.00 L208 142.00 L216 142.00 L224 142.00 L232 142.00 L240 142.00 L240 142 Z\" fill=\"none\" stroke=\"#d7a6a4\" stroke-opacity=\".17\" stroke-width=\"1\"/>\n  <g class=\"live-ridge\">\n   <path d=\"M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z\" fill=\"url(#ridge)\" stroke=\"#f2c2bf\" stroke-width=\"2.1\" stroke-linejoin=\"round\">\n    <animate attributeName=\"d\" values=\"M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z;M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z\" dur=\"12s\" repeatCount=\"indefinite\" keyTimes=\"0;.17;.35;.74;.94;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.4 0 .6 1;0 0 1 1;.4 0 .6 1;0 0 1 1\"/>\n   </path>\n   <path transform=\"translate(6 -8)\" d=\"M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z\" fill=\"none\" stroke=\"#eaa09d\" stroke-opacity=\".38\" stroke-width=\"1.15\">\n    <animate attributeName=\"d\" values=\"M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z;M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z;M0 142 L0 142.00 L8 142.00 L16 142.00 L24 142.00 L32 142.00 L40 142.00 L48 142.00 L56 142.00 L64 142.00 L72 142.00 L80 141.99 L88 141.96 L96 141.87 L104 141.59 L112 140.84 L120 139.07 L128 135.34 L136 128.48 L144 117.43 L152 102.05 L160 83.88 L168 66.32 L176 53.83 L184 50.08 L192 56.25 L200 70.41 L208 88.52 L216 106.25 L224 120.62 L232 130.55 L240 136.52 L240 142 Z\" dur=\"12s\" repeatCount=\"indefinite\" keyTimes=\"0;.17;.35;.74;.94;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.4 0 .6 1;0 0 1 1;.4 0 .6 1;0 0 1 1\"/>\n   </path>\n  </g>\n  <g class=\"still-ridge\">\n   <path d=\"M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z\" fill=\"url(#ridge)\" stroke=\"#f2c2bf\" stroke-width=\"2.1\" stroke-linejoin=\"round\"/>\n   <path transform=\"translate(6 -8)\" d=\"M0 142 L0 141.65 L8 141.29 L16 140.63 L24 139.49 L32 137.62 L40 134.73 L48 130.52 L56 124.75 L64 117.33 L72 108.41 L80 98.46 L88 88.29 L96 78.95 L104 71.54 L112 67.05 L120 66.12 L128 68.88 L136 74.93 L144 83.45 L152 93.35 L160 103.52 L168 113.03 L176 121.24 L184 127.84 L192 132.81 L200 136.32 L208 138.66 L216 140.13 L224 141.00 L232 141.49 L240 141.76 L240 142 Z\" fill=\"none\" stroke=\"#eaa09d\" stroke-opacity=\".38\" stroke-width=\"1.15\"/>\n  </g>\n  <g clip-path=\"url(#score-ink)\"><rect class=\"score-sweep\" x=\"0\" y=\"26\" width=\"58\" height=\"117\" fill=\"url(#score-light)\"/></g>\n </g>\n</g>\n<!-- Two quieter, offset captures remain behind the foreground scan. -->\n<g transform=\"translate(19 61) rotate(-11) scale(.88)\">\n <use href=\"#frame\"/>\n <g clip-path=\"url(#square)\">\n  <rect width=\"200\" height=\"200\" fill=\"url(#paper-alt)\"/>\n  <g transform=\"translate(4 0) rotate(-3 104 98)\"><use href=\"#person\"/></g>\n  <path d=\"M0 0h86L0 166Z\" fill=\"#f1c0be\" opacity=\".14\"/>\n  <use href=\"#surface\"/>\n </g>\n</g>\n<g transform=\"translate(76 28) rotate(5) scale(.86)\">\n <use href=\"#frame\"/>\n <g clip-path=\"url(#square)\">\n  <rect width=\"200\" height=\"200\" fill=\"url(#paper)\"/>\n  <g transform=\"translate(-3 2) rotate(3 104 98)\"><use href=\"#person\"/></g>\n  <path d=\"M200 0h-58L81 200h119Z\" fill=\"#5f2824\" opacity=\".11\"/>\n  <use href=\"#surface\"/>\n </g>\n</g>\n<g transform=\"translate(42 94) rotate(-5) scale(1.04)\">\n <rect x=\"3\" y=\"6\" width=\"206\" height=\"206\" fill=\"#230b0a\" opacity=\".3\" filter=\"url(#shadow)\"/>\n <use href=\"#frame\"/>\n <g clip-path=\"url(#square)\">\n  <rect width=\"200\" height=\"200\" fill=\"url(#paper)\"/>\n  <path d=\"M0 0h75L0 168Z\" fill=\"#f1d1cf\" opacity=\".09\"/>\n  <use href=\"#person\"/>\n  <use class=\"mask\" href=\"#medical-mask\"/>\n  <use href=\"#surface\"/>\n  <g class=\"capture-scan\">\n   <rect x=\"65\" y=\"64\" width=\"78\" height=\"15\" fill=\"#f7e4e3\" fill-opacity=\".095\"/>\n   <path d=\"M65 79h78\" fill=\"none\" stroke=\"#f4dad9\" stroke-opacity=\".64\" stroke-width=\"1.25\"/>\n   <path d=\"M65 64h78\" fill=\"none\" stroke=\"#f0cdcb\" stroke-opacity=\".22\" stroke-width=\".85\"/>\n  </g>\n  <g class=\"print-sheen\"><path d=\"M-100 0h39L-9 200h-39Z\" fill=\"url(#shine)\"/></g>\n </g>\n</g>\n</svg>\n"});

// One inline illustration per stage. Keep the coordinate system of the
// glass layers in model space so the etching and highlights tilt with them.
window.researchMapIllustration = function (kind) {
  const stages = ["before", "training", "alignment", "release", "inference", "model"];
  if (!stages.includes(kind)) return "";
  const id = "map-" + kind + "-";
  const fill = name => `url(#${id}${name})`;
  const repeat = (count, draw) => Array.from({ length: count }, (_, n) => draw(n)).join("");
  const light = (name, color) => `
    <radialGradient id="${id}${name}">
      <stop stop-color="${color}" stop-opacity=".85"/>
      <stop offset=".36" stop-color="${color}" stop-opacity=".28"/>
      <stop offset="1" stop-color="${color}" stop-opacity="0"/>
    </radialGradient>`;
  const materials = `
    ${light("ice", "#65b8ff")}${light("sun", "#ffad6e")}
    <linearGradient id="${id}glass" x2="1" y2="1">
      <stop stop-color="#88a9d8" stop-opacity=".77"/>
      <stop offset=".26" stop-color="#233d60" stop-opacity=".89"/>
      <stop offset=".43" stop-color="#476b99" stop-opacity=".74"/>
      <stop offset=".45" stop-color="#25395d" stop-opacity=".8"/>
      <stop offset=".8" stop-color="#142539" stop-opacity=".94"/>
      <stop offset="1" stop-color="#46829a" stop-opacity=".85"/>
    </linearGradient>
    <linearGradient id="${id}rim" x2=".49" y2="1">
      <stop stop-color="#effaff"/>
      <stop offset=".52" stop-color="#7eabcc"/>
      <stop offset=".84" stop-color="#7f9ec2"/>
      <stop offset="1" stop-color="#c5e1f4"/>
    </linearGradient>
    <pattern id="${id}grid" patternUnits="userSpaceOnUse" width="7" height="7">
      <circle r=".94" cx="3.5" cy="3.5" fill="#c6e7ff" opacity=".62"/>
    </pattern>`;
  const glint = (x, y, warm = false, size = 10) => `
    <circle class="map-spark" cx="${x}" cy="${y}" r="${size}" fill="${fill(warm ? "sun" : "ice")}"/>
    <circle cx="${x}" cy="${y}" r="1.85" fill="#fffdf3" stroke="${warm ? "#ffb677" : "#91d9ff"}"/>`;
  const sheet = `
    <rect x="-28" y="-28" width="56" height="56" rx="3" fill="${fill("glass")}" stroke="${fill("rim")}" stroke-width="1.3"/>
    <rect x="-25" y="-25" width="50" height="50" rx="2" stroke="#90cfff" stroke-opacity=".35" fill="${fill("grid")}"/>`;
  const lines = `<path d="M5 6h13m-13 6h25M5 18h19" stroke="#e0f2ff" stroke-width="2.1"/>`;

  // The same square mountaintop print travels from the training set to
  // the output end of the map.
  function print() {
    return `
      <linearGradient id="${id}sky" x2="0" y2="1">
        <stop stop-color="#243f69"/><stop offset=".52" stop-color="#d48683"/>
        <stop offset=".7" stop-color="#ffce91"/><stop offset="1" stop-color="#687ca6"/>
      </linearGradient>
      <rect x="1" y="2" width="54" height="54" fill="#425578" stroke="#6b8197"/>
      <rect width="54" height="54" fill="${fill("sky")}"/>
      <circle cx="36" cy="21" r="17" fill="${fill("sun")}"/>
      <circle cx="36" cy="21" r="6.25" fill="#fff4cc" class="map-activate"/>
      <path d="M0 33 12 23 25 32 41 24 54 31V54H0Z" fill="#845676" opacity=".74"/>
      <path d="M0 32 15 15 36 36 49 26 54 32V54H0Z" fill="#35557f"/>
      <path d="M7 24 15 15 32 32 21 25 15 21 13 24 13 20Z" fill="#ffdbc5"/>
      <path d="M0 38H54V54H0Z" fill="#798bb5"/>
      <path d="M31 39h10m-13 2h13m-8 2h6m-8 3h7" stroke="#ffd4a8"/>
      <path d="M0 29 10 35 17 42 27 44 14 47 27 50 42 44 54 36V54H0Z" fill="#1e3453"/>
      ${kind==="inference" ? `<g class="map-imprint">
        <rect width="54" height="54" fill="var(--signal)" opacity=".54"/>
        <rect width="54" height="54" fill="${fill("grid")}"/>
      </g>` : ""}
      <path d="M0 0H43L0 33Z" fill="#ebfaff" opacity=".09"/>
      <rect width="54" height="54" fill="none" stroke="#f4f3ec" stroke-width="1.45"/>`;
  }
  function data() {
    return `<g transform="translate(48 43) rotate(-13)">
        ${sheet}
        <rect x="-25" y="-25" width="50" height="50" rx="2" fill="#23344f" fill-opacity=".92"/>
        <g transform="translate(-23 -20)">${lines}</g>
        <path d="M-18 6h18m-18 6h25m-25 6h14" stroke="#96bee3" stroke-width="2"/>
      </g>
      <g transform="translate(76 38) rotate(-2)">${sheet}</g>
      <g class="map-float"><g transform="translate(77 16) rotate(9)">${print()}</g></g>`;
  }
  function training() {
    return `<g opacity=".87">${repeat(7, n =>
      `<path d="M12 ${16 + n * 9} C35 ${18 + n * 9} 30 ${44 + (n - 3) * 2} 57 44" stroke="#6babc7" stroke-width="1.2"/>`)}
      ${repeat(4, n => `<g transform="translate(${55 + n * 22} 44) skewY(29) scale(.43 1)">${sheet}</g>`)}
      </g>
      <path d="M12 43 C38 43 40 56 56 55 S67 29 77 30 88 60 99 57 108 37 121 37 H139"
        stroke="#ffe0ad" stroke-width="1.5" class="map-activate"/>
      ${glint(56,55)}${glint(77,30)}${glint(99,57,true)}${glint(121,37,true)}`;
  }
  function alignment() {
    return `${repeat(3, n =>
      `<g transform="matrix(.92 .43 -.92 .43 74 ${55 - n * 12})">${sheet}</g>`)}
      <g transform="matrix(.92 .43 -.92 .43 74 31)">
        <path d="M-14 -28V28M0 -28V28M14 -28V28M-28 -14H28M-28 0H28M-28 14H28"
          stroke="#a9defa" opacity=".62"/>
        <path d="M-27 1h12v12h-12ZM1 -13h12v12H1ZM15 15h12v12H15Z" class="map-activate"
          fill="#eb9866" stroke="#ffe7bd"/>
        <path class="map-latent" d="M-26 7H-7V-7H8V20H27" pathLength="1"
          fill="none" stroke="var(--signal)" stroke-width="2.4"/>
      </g>
      ${glint(48.24,25,true)}${glint(86.88,31,true)}${glint(74,49.06,true)}`;
  }
  function release() {
    return `${repeat(3, n =>
      `<g transform="matrix(.57 .28 -.57 .28 44 ${51 - n * 8})">${sheet}</g>`)}
      <path d="M59 44H77Q83 44 88 32T104 22H109 M77 44Q83 44 88 56T104 66H109"
        class="map-activate" stroke="#7eaacc" stroke-width="1.7"/>
      ${glint(78,44,true)}
      ${repeat(2, n => `<g transform="translate(109 ${16 + n * 44})">
        <path d="M4 1V-4a6 6 0 0 1 12 0${n ? "V1" : ""}" stroke="${n ? "#8498d2" : "#51b4b1"}" stroke-width="2.5"/>
        <rect width="20" height="16" rx="3" fill="${fill("glass")}" stroke="${n ? "#bdcaff" : "#98efe0"}" stroke-width="1.5"/>
        <path d="M10 6v4" stroke="#e7f6ff" stroke-width="2.4"/>
      </g>`)}`;
  }
  function inference() {
    return `<g transform="translate(11 31) skewY(-5)">
        <path d="M0 0H39V25H10L3 31V25H0Z" stroke="${fill("rim")}" fill="${fill("glass")}"/>
        ${lines}
      </g>
      <path d="M50 42H79m-7 -6 7 6-7 6" stroke="#81bbd0" stroke-width="1.7"/>
      ${glint(61,42,true,8)}
      <path class="map-cloak" d="M69 27v30M72 30v24" stroke="var(--signal)" stroke-width="2.6"/>
      <g class="map-float"><g transform="translate(83 17) rotate(-4 27 27)">${print()}</g></g>`;
  }
  function model() {
    const side = `<g opacity=".7">
        ${repeat(9, i => `<path d="M0 ${44 + i * 14} C32 ${44 + i * 14} 21 ${99 + i} 53 ${92 + i * 2} Q77 ${68 + i * 7} 100 100"
          stroke="#80b4df" stroke-width=".82"/>`)}
      </g>
      ${repeat(3, n => `<g transform="translate(${44 + n * 21} 100) skewY(32) scale(.58 ${1.35 + n * .26})" opacity=".82">${sheet}</g>`)}`;
    return `<circle cx="100" cy="100" r="98" fill="${fill("ice")}" opacity=".28"/>
      ${side}<g transform="translate(200 0) scale(-1 1)">${side}</g>
      <path d="M0 100Q24 100 44 84T65 103 85 117 115 83 136 101 156 116 200 100"
        stroke="#fff1d2" stroke-width="1.8" class="map-activate"/>
      ${glint(44,84,false,14)}${glint(65,103)}${glint(85,117,true,17)}
      ${glint(115,83,true,17)}${glint(136,101)}${glint(156,116,false,14)}`;
  }
  const draw = { before: data, training, alignment, release, inference, model };
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"
    viewBox="0 0 ${kind === "model" ? "200 200" : "148 88"}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs>${materials}</defs>${draw[kind]()}
  </svg>`;
};

// Scroll animation: thirteen line-drawn labs fly together and merge into one bench with a
// bimanual robot. If static/data/videos.js lists human lab clips, they replace the drawings.
(function () {
  var root = document.getElementById("labs-merge");
  if (!root) return;

  // ---------- Line-art instruments, drawn on a 200x150 card with the bench top at y=112 ----------
  var I = {
    beaker: function (x) {
      return '<path d="M' + x + ' 86v24q0 2 2 2h14q2 0 2-2v-24M' + (x - 2) + ' 86h22"/><path d="M' + x + ' 100h18" opacity=".45"/>';
    },
    flask: function (x) {
      return '<path d="M' + (x + 7) + ' 78v12l-7 20q-1 2 1 2h18q2 0 1-2l-7-20v-12M' + (x + 5) + ' 78h10"/>' +
        '<path d="M' + (x + 2.5) + ' 104h15" opacity=".45"/>';
    },
    scale: function (x) {
      return '<rect x="' + x + '" y="98" width="44" height="14" rx="2"/><rect x="' + (x + 3) + '" y="72" width="38" height="26" rx="1"/>' +
        '<path d="M' + (x + 12) + ' 92h20"/><rect x="' + (x + 30) + '" y="102" width="10" height="5" rx="1"/>';
    },
    hotplate: function (x) {
      return '<rect x="' + x + '" y="102" width="40" height="10" rx="2"/><circle cx="' + (x + 8) + '" cy="107" r="2"/>' +
        '<path d="M' + (x + 14) + ' 84v16q0 2 2 2h12q2 0 2-2v-16M' + (x + 12) + ' 84h20"/>';
    },
    spinCoater: function (x) {
      return '<rect x="' + x + '" y="94" width="44" height="18" rx="4"/><path d="M' + (x + 6) + ' 94a16 10 0 0 1 32 0"/>' +
        '<circle cx="' + (x + 36) + '" cy="104" r="2"/>';
    },
    fumeHood: function (x) {
      return '<rect x="' + x + '" y="22" width="74" height="90" rx="2"/><rect x="' + (x + 7) + '" y="30" width="60" height="56" rx="1"/>' +
        '<path d="M' + (x + 7) + ' 62h60M' + (x + 30) + ' 66h14"/>';
    },
    microscope: function (x) {
      return '<rect x="' + x + '" y="104" width="34" height="8" rx="2"/><path d="M' + (x + 26) + ' 104v-22q0-9-9-12"/>' +
        '<path d="M' + (x + 8) + ' 66l9 24M' + (x + 5) + ' 92h20M' + (x + 6) + ' 62l4 8"/>';
    },
    vialRack: function (x) {
      var v = "";
      for (var i = 0; i < 5; i++) v += '<rect x="' + (x + 4 + i * 8) + '" y="84" width="5" height="16" rx="1"/>';
      return '<rect x="' + x + '" y="100" width="44" height="12" rx="2"/>' + v;
    },
    furnace: function (x) {
      return '<rect x="' + x + '" y="60" width="50" height="52" rx="3"/><rect x="' + (x + 8) + '" y="70" width="34" height="30" rx="2"/>' +
        '<path d="M' + (x + 36) + ' 80v10M' + (x + 8) + ' 106h34"/>';
    },
    sonicator: function (x) {
      return '<rect x="' + x + '" y="90" width="46" height="22" rx="3"/>' +
        '<path d="M' + (x + 6) + ' 100q4-4 8 0t8 0t8 0t8 0" opacity=".7"/>';
    },
    pipette: function (x) {
      return '<path d="M' + x + ' 112h20M' + (x + 4) + ' 112v-42M' + (x + 4) + ' 74h10M' + (x + 14) + ' 70v34l-2 6"/>' +
        '<rect x="' + (x + 11) + '" y="62" width="6" height="8" rx="2"/>';
    },
    monitor: function (x) {
      return '<rect x="' + x + '" y="68" width="46" height="30" rx="2"/><path d="M' + (x + 23) + ' 98v12M' + (x + 14) + ' 112h18"/>';
    },
    centrifuge: function (x) {
      return '<rect x="' + x + '" y="94" width="46" height="18" rx="8"/><path d="M' + (x + 6) + ' 94a17 7 0 0 1 34 0"/>';
    }
  };

  // Thirteen benches, each a different mix of equipment: [instrument, x]
  var LABS = [
    [["fumeHood", 14], ["spinCoater", 98], ["beaker", 152]],
    [["scale", 16], ["vialRack", 72], ["flask", 128], ["beaker", 160]],
    [["furnace", 18], ["hotplate", 82], ["monitor", 132]],
    [["microscope", 18], ["monitor", 64], ["vialRack", 124]],
    [["sonicator", 16], ["beaker", 74], ["flask", 100], ["pipette", 136]],
    [["fumeHood", 14], ["scale", 100], ["beaker", 154]],
    [["centrifuge", 18], ["vialRack", 76], ["pipette", 134], ["beaker", 160]],
    [["spinCoater", 16], ["hotplate", 74], ["flask", 130], ["beaker", 160]],
    [["furnace", 16], ["scale", 78], ["monitor", 134]],
    [["monitor", 16], ["microscope", 76], ["sonicator", 126]],
    [["fumeHood", 14], ["hotplate", 96], ["pipette", 148]],
    [["scale", 16], ["centrifuge", 72], ["flask", 130], ["beaker", 158]],
    [["vialRack", 16], ["sonicator", 70], ["spinCoater", 128]]
  ];

  var BENCH = '<path d="M8 112h184M20 112v32M180 112v32M20 128h160" opacity=".8"/>';

  function labSvg(items) {
    return '<svg viewBox="0 0 200 150" aria-hidden="true"><g class="lm-ink">' + BENCH +
      items.map(function (it) { return I[it[0]](it[1]); }).join("") + "</g></svg>";
  }

  // The merged lab: one bench, a few shared tools, and two robot arms reaching to the middle
  function robotSvg() {
    var arm = function (s) {  // s = +1 left arm, -1 right arm (mirrored around x=100)
      var X = function (x) { return 100 + s * (x - 100); };
      return '<rect x="' + (s > 0 ? 34 : X(52)) + '" y="100" width="18" height="12" rx="2"/>' +
        '<path d="M' + X(43) + ' 96L' + X(60) + ' 58L' + X(84) + ' 72"/>' +
        '<circle cx="' + X(43) + '" cy="96" r="4"/><circle cx="' + X(60) + '" cy="58" r="3.5"/><circle cx="' + X(84) + '" cy="72" r="3"/>' +
        '<path d="M' + X(84) + ' 72l' + 8 * s + ' 5M' + X(84) + ' 72l' + 4 * s + ' 9"/>';
    };
    return '<svg viewBox="0 0 200 150" aria-hidden="true"><g class="lm-ink">' + BENCH + I.flask(8) + I.beaker(91) +
      I.beaker(172) + '</g><g class="lm-robot">' + arm(1) + arm(-1) + "</g></svg>";
  }

  // ---------- Build the cards ----------
  var stage = root.querySelector(".lm-stage");
  var clips = ((window.VIDEO_DATA && window.VIDEO_DATA.human) || []).filter(function (c) { return c.src; });
  var cards = LABS.map(function (items, i) {
    var c = document.createElement("div");
    c.className = "lm-card";
    if (clips.length) {
      var clip = clips[i % clips.length];
      c.innerHTML = '<video muted loop playsinline autoplay preload="metadata"' + (clip.poster ? ' poster="' + clip.poster + '"' : "") +
        ' src="' + clip.src + '"></video>';
    } else {
      c.innerHTML = labSvg(items);
    }
    stage.appendChild(c);
    return c;
  });
  var final = document.createElement("div");
  final.className = "lm-card lm-final";
  final.innerHTML = robotSvg();
  stage.appendChild(final);
  var robotGroup = final.querySelector(".lm-robot");
  var robotPaths = robotGroup.querySelectorAll("*");
  robotPaths.forEach(function (p) { p.setAttribute("pathLength", "1"); });

  var headA = root.querySelector(".lm-head-a"), headB = root.querySelector(".lm-head-b");
  var capA = root.querySelector(".lm-cap-a"), capB = root.querySelector(".lm-cap-b");

  // ---------- Layout: grid positions for the labs, center for the merged card ----------
  var pos = [], W = 0, H = 0, cw = 0, ch = 0, fw = 0, fh = 0;
  var tilt = LABS.map(function (_, i) { return ((i * 37) % 13 - 6) * 1.6; });  // fixed, varied tilt per card

  function layout() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    var cols = W < 640 ? 3 : 5, gap = W < 640 ? 10 : 18;
    var rows = Math.ceil(LABS.length / cols);
    cw = (W - (cols - 1) * gap) / cols;
    ch = cw * 0.75;
    var gridH = rows * ch + (rows - 1) * gap;
    if (gridH > H) {  // shrink to fit the stage height
      var k = (H - (rows - 1) * gap) / (rows * ch);
      cw *= k; ch *= k;
      gridH = H;
    }
    pos = LABS.map(function (_, i) {
      var r = Math.floor(i / cols), inRow = Math.min(cols, LABS.length - r * cols), c = i - r * cols;
      var rowW = inRow * cw + (inRow - 1) * gap;
      return {x: (W - rowW) / 2 + c * (cw + gap), y: (H - gridH) / 2 + r * (ch + gap)};
    });
    cards.forEach(function (c) { c.style.width = cw + "px"; c.style.height = ch + "px"; });
    fw = Math.min(W * 0.86, H * 0.95 / 0.75, 560);
    fh = fw * 0.75;
    final.style.width = fw + "px";
    final.style.height = fh + "px";
  }

  // ---------- Render one frame for scroll progress p in [0, 1] ----------
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function render(p) {
    var cx = (W - cw) / 2, cy = (H - ch) / 2;
    var grow = fw / cw;
    cards.forEach(function (c, i) {
      var e = ease(clamp((p - 0.1 - i * 0.01) / 0.4));
      var x = pos[i].x + (cx - pos[i].x) * e, y = pos[i].y + (cy - pos[i].y) * e;
      var s = 1 + (grow - 1) * e, r = tilt[i] * (0.35 * e + 3 * e * (1 - e));
      c.style.transform = "translate(" + x + "px," + y + "px) rotate(" + r + "deg) scale(" + s + ")";
      c.style.opacity = 1 - clamp((p - 0.6) / 0.1);
    });
    var q = ease(clamp((p - 0.56) / 0.12));
    final.style.opacity = q;
    final.style.transform = "translate(" + (W - fw) / 2 + "px," + (H - fh) / 2 + "px) scale(" + (0.96 + 0.04 * q) + ")";
    var draw = clamp((p - 0.66) / 0.22);
    robotGroup.style.opacity = draw > 0 ? 1 : 0;
    robotPaths.forEach(function (el) { el.style.strokeDashoffset = 1 - draw; });
    // headlines swap one after the other, never overlapping
    headA.style.opacity = capA.style.opacity = 1 - clamp((p - 0.42) / 0.08);
    headB.style.opacity = capB.style.opacity = clamp((p - 0.52) / 0.08);
  }

  function progress() {
    var r = root.getBoundingClientRect(), span = root.offsetHeight - window.innerHeight;
    return span > 0 ? clamp(-r.top / span) : 0;
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  layout();
  if (reduce) {
    root.classList.add("is-static");  // no scroll scrubbing: show the labs and both captions
    layout();
    render(0);
    headB.style.opacity = capB.style.opacity = 1;
    return;
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; render(progress()); });
  }
  window.addEventListener("scroll", onScroll, {passive: true});
  window.addEventListener("resize", function () { layout(); render(progress()); });
  render(progress());
})();

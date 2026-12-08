// Auto-playing walkthrough of the data collection & learning pipeline (Figure 1).
// Steps advance on a timer while the player is on screen; hovering pauses, tabs jump.
// The animations themselves are CSS, restarted each time a scene becomes active.
(function () {
  var root = document.getElementById("pipeline-player");
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll(".pp-steps button"));
  var scenes = Array.prototype.slice.call(root.querySelectorAll(".pp-scene"));
  var bars = tabs.map(function (t) { return t.querySelector(".pp-bar i"); });
  var playBtn = root.querySelector(".pp-play");
  var clock = root.querySelector(".pp-time");
  var DURATION = [5500, 6500, 7500, 6500];  // ms per step
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var step = 0, elapsed = 0, playing = !reduce, inView = false, hovering = false, last = null;

  function show(i) {
    step = i;
    elapsed = 0;
    scenes.forEach(function (s, k) {
      s.classList.remove("is-active");
      s.setAttribute("aria-hidden", k === i ? "false" : "true");
    });
    void scenes[i].offsetWidth;  // reflow so the scene's CSS animations restart
    scenes[i].classList.add("is-active");
    tabs.forEach(function (t, k) {
      t.classList.toggle("is-active", k === i);
      t.setAttribute("aria-selected", k === i ? "true" : "false");
    });
    bars.forEach(function (b, k) { b.style.width = k < i ? "100%" : "0%"; });
  }

  function frame(now) {
    var dt = last === null ? 0 : now - last;
    last = now;
    if (playing && inView && !hovering) {
      elapsed += dt;
      if (elapsed >= DURATION[step]) show((step + 1) % scenes.length);
    }
    bars[step].style.width = Math.min(100, (elapsed / DURATION[step]) * 100) + "%";
    if (clock && step === 1) {  // the footage scene's playback clock, 0:00 to 0:12
      var s = Math.min(12, Math.floor((elapsed / DURATION[1]) * 13));
      clock.textContent = "0:" + (s < 10 ? "0" : "") + s;
    }
    requestAnimationFrame(frame);
  }

  function setPlaying(p) {
    playing = p;
    root.classList.toggle("is-paused", !p);
    playBtn.setAttribute("aria-label", p ? "Pause the walkthrough" : "Play the walkthrough");
    playBtn.textContent = p ? "Pause" : "Play";
  }

  tabs.forEach(function (t, i) { t.addEventListener("click", function () { show(i); }); });
  playBtn.addEventListener("click", function () { setPlaying(!playing); });
  root.addEventListener("mouseenter", function () { hovering = true; });
  root.addEventListener("mouseleave", function () { hovering = false; });

  if ("IntersectionObserver" in window) {
    var seen = false;
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView && !seen) { seen = true; show(0); }  // start from step 1 the first time it scrolls into view
    }, {threshold: 0.35}).observe(root);
  } else {
    inView = true;
  }

  if (reduce) root.classList.add("is-static");
  setPlaying(playing);
  show(0);
  requestAnimationFrame(frame);
})();

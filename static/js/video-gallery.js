// Video galleries for human lab clips and robot trials, filled from static/data/videos.js.
// Clips play while on screen. Empty galleries show placeholders on the lab draft and are
// hidden on the public site (body[data-public]).
(function () {
  var PUBLIC = document.body.hasAttribute("data-public");
  var DATA = window.VIDEO_DATA || {human: [], robot: []};
  var TASKS = (window.LAB_DATA && window.LAB_DATA.TASKS) || [];
  var taskName = function (id) { var t = TASKS.find(function (x) { return x.id === id; }); return t ? t.name : id; };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]; });
  }

  // Play clips only while they are visible, to save bandwidth and CPU.
  var observer = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { var pr = e.target.play(); if (pr && pr.catch) pr.catch(function () {}); } else e.target.pause();
    });
  }, {threshold: 0.25}) : null;

  function videoTile(clip, caption, badge) {
    return '<figure class="vg-tile">' +
      '<video muted loop playsinline preload="metadata" src="' + esc(clip.src) + '"' + (clip.poster ? ' poster="' + esc(clip.poster) + '"' : "") + "></video>" +
      '<figcaption>' + (badge || "") + esc(caption) + "</figcaption></figure>";
  }
  function placeholderTile(caption) {
    return '<figure class="vg-tile"><div class="media-placeholder"><span class="ph-kind">Clip coming soon</span></div>' +
      "<figcaption>" + esc(caption) + "</figcaption></figure>";
  }
  function activate(grid) {
    grid.querySelectorAll("video").forEach(function (v) { if (observer) observer.observe(v); else v.autoplay = true; });
  }
  function hideSection(el) {
    var section = el.closest("[data-gallery]");
    if (section) section.hidden = true;
  }

  // ---------- Task cards: each shows its π0.5 success clip, playing while on screen ----------
  document.querySelectorAll(".task-card[data-task]").forEach(function (card) {
    var clip = (DATA.robot || []).find(function (c) {
      return c.src && c.task === card.dataset.task && c.outcome === "success" && /π0\.5/.test(c.policy || "");
    });
    if (!clip) return;
    var v = document.createElement("video");
    v.className = "task-video";
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
    v.src = clip.src;
    if (clip.poster) v.poster = clip.poster;
    var ph = card.querySelector(".media-placeholder");
    if (ph) card.replaceChild(v, ph); else card.insertBefore(v, card.firstChild);
    if (observer) observer.observe(v); else v.autoplay = true;
  });

  // ---------- Human lab clips ----------
  var human = document.getElementById("human-videos");
  if (human) {
    var hc = (DATA.human || []).filter(function (c) { return c.src; });
    if (hc.length) {
      human.innerHTML = hc.map(function (c) { return videoTile(c, c.title || ""); }).join("");
      activate(human);
    } else if (PUBLIC) {
      hideSection(human);
    } else {
      human.innerHTML = (human.dataset.placeholders || "").split("|").map(placeholderTile).join("");
    }
  }

  // ---------- Robot trials, with outcome filter ----------
  var robot = document.getElementById("robot-videos");
  if (robot) {
    var rc = (DATA.robot || []).filter(function (c) { return c.src; });
    var filter = "all";
    var renderRobot = function () {
      var shown = rc.filter(function (c) { return filter === "all" || c.outcome === filter; });
      robot.innerHTML = shown.length ? shown.map(function (c) {
        var badge = '<span class="vg-badge is-' + (c.outcome === "success" ? "success" : "failure") + '">' + (c.outcome || "") + "</span>";
        return videoTile(c, taskName(c.task) + (c.policy ? " · " + c.policy : "") + (c.trial ? ", trial " + c.trial : "") +
          (c.speed ? " · " + c.speed + "× speed" : ""), badge);
      }).join("") : '<p class="vg-empty">No ' + filter + " clips yet.</p>";
      activate(robot);
    };
    if (rc.length) {
      var chips = document.getElementById("robot-filter");
      if (chips) {
        chips.hidden = false;
        chips.querySelectorAll("button").forEach(function (b) {
          b.addEventListener("click", function () {
            chips.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
            filter = b.dataset.v;
            renderRobot();
          });
        });
      }
      renderRobot();
    } else if (PUBLIC) {
      hideSection(robot);
    } else {
      robot.innerHTML = (robot.dataset.placeholders || "").split("|").map(placeholderTile).join("");
    }
  }
})();

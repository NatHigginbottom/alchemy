// Shared lightbox — used by gallery grids and the 360 tour hotspots.
// Supports images and audio. No dependencies.
(function () {
  let overlay, stage, caption, closeBtn, prevBtn, nextBtn;
  let currentGroup = [];
  let currentIndex = 0;

  function build() {
    if (overlay) return;
    overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";
    overlay.innerHTML =
      '<button class="lightbox-close" aria-label="Close">&times;</button>' +
      '<button class="lightbox-prev" aria-label="Previous">&#8249;</button>' +
      '<div class="lightbox-stage"></div>' +
      '<button class="lightbox-next" aria-label="Next">&#8250;</button>' +
      '<div class="lightbox-caption"></div>';
    document.body.appendChild(overlay);
    stage = overlay.querySelector(".lightbox-stage");
    caption = overlay.querySelector(".lightbox-caption");
    closeBtn = overlay.querySelector(".lightbox-close");
    prevBtn = overlay.querySelector(".lightbox-prev");
    nextBtn = overlay.querySelector(".lightbox-next");

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    prevBtn.addEventListener("click", function () { step(-1); });
    nextBtn.addEventListener("click", function () { step(1); });
    document.addEventListener("keydown", function (e) {
      if (!overlay.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  function render() {
    const item = currentGroup[currentIndex];
    stage.innerHTML = "";
    if (item.type === "audio") {
      const audio = document.createElement("audio");
      audio.controls = true;
      audio.autoplay = true;
      audio.src = item.src;
      stage.appendChild(audio);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || "";
      stage.appendChild(img);
    }
    caption.textContent = item.caption || "";
    const multi = currentGroup.length > 1;
    prevBtn.style.display = multi ? "" : "none";
    nextBtn.style.display = multi ? "" : "none";
  }

  function step(dir) {
    currentIndex = (currentIndex + dir + currentGroup.length) % currentGroup.length;
    render();
  }

  function open(group, startIndex) {
    build();
    currentGroup = group;
    currentIndex = startIndex || 0;
    render();
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove("open");
    stage.innerHTML = "";
    document.body.style.overflow = "";
  }

  // Single-item convenience (used by the 360 tour hotspots)
  window.openLightbox = function (src, caption, type) {
    open([{ src: src, caption: caption || "", type: type || "image" }], 0);
  };

  // Wire up any .gallery-grid on the page: click an image to open it (with
  // prev/next through the rest of the grid), pulling the higher-res version
  // from data-full if present.
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".gallery-grid").forEach(function (grid) {
      const imgs = [...grid.querySelectorAll("img")];
      const group = imgs.map(function (img) {
        return {
          src: img.getAttribute("data-full") || img.src,
          caption: img.getAttribute("alt") || "",
          type: "image",
        };
      });
      imgs.forEach(function (img, i) {
        img.addEventListener("click", function () {
          open(group, i);
        });
      });
    });
  });
})();

// Paginates any .gallery-grid that has a data-paginate="N" attribute,
// showing N images at a time with Prev/Next controls. Purely visual —
// all images stay in the DOM so lightbox.js's prev/next still cycles
// through the whole gallery, not just the current page.
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".gallery-grid[data-paginate]").forEach(function (grid) {
      const pageSize = parseInt(grid.getAttribute("data-paginate"), 10) || 12;
      const imgs = [...grid.querySelectorAll("img")];
      const pageCount = Math.max(1, Math.ceil(imgs.length / pageSize));
      if (pageCount <= 1) return;

      const controls = document.querySelector('[data-paginate-controls="' + grid.id + '"]');
      if (!controls) return;
      const prevBtn = controls.querySelector(".page-prev");
      const nextBtn = controls.querySelector(".page-next");
      const status = controls.querySelector(".page-status");

      let page = 0;

      function render() {
        imgs.forEach(function (img, i) {
          const onPage = Math.floor(i / pageSize) === page;
          img.style.display = onPage ? "" : "none";
        });
        status.textContent = "Page " + (page + 1) + " of " + pageCount;
        prevBtn.disabled = page === 0;
        nextBtn.disabled = page === pageCount - 1;
      }

      prevBtn.addEventListener("click", function () {
        if (page > 0) {
          page--;
          render();
          grid.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      nextBtn.addEventListener("click", function () {
        if (page < pageCount - 1) {
          page++;
          render();
          grid.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });

      render();
    });
  });
})();

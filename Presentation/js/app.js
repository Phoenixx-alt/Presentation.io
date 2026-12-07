// Router, page transition wipe and scroll-reveal observer.
var navEl = document.getElementById("nav"),
  mainEl = document.getElementById("m"),
  currentPage = "",
  revealObserver = new IntersectionObserver(
    function (e) {
      e.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add("show");
          setTimeout(
            function (t) {
              t.style.setProperty("--d", "0s");
            },
            1200,
            x.target,
          );
          revealObserver.unobserve(x.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );
navEl.innerHTML = PAGES.map(function (p) {
  return '<a href="#' + p[0] + '">' + p[1] + "</a>";
}).join("");
function showPage(id) {
  var i = PAGES.findIndex(function (p) {
      return p[0] == id;
    }),
    pr = PAGES[(i + PAGES.length - 1) % PAGES.length],
    nx = PAGES[(i + 1) % PAGES.length];
  mainEl.innerHTML =
    pages[id]() +
    '<div class="pg"><a href="#' +
    pr[0] +
    '">Back: ' +
    pr[1] +
    '</a><a href="#' +
    nx[0] +
    '">Next: ' +
    nx[1] +
    "</a></div>";
  window.scrollTo(0, 0);
  [].forEach.call(navEl.children, function (a) {
    a.className = a.getAttribute("href") == "#" + id ? "on" : "";
  });
  mainEl.querySelectorAll(".r").forEach(function (e) {
    revealObserver.observe(e);
  });
}
function handleRoute() {
  var id = location.hash.slice(1);
  if (!pages[id]) id = "home";
  if (id == currentPage) return;
  if (!currentPage) {
    currentPage = id;
    showPage(id);
    return;
  }
  var w = document.getElementById("w");
  w.style.setProperty(
    "--wc",
    PAGE_COLORS[
      PAGES.findIndex(function (p) {
        return p[0] == id;
      })
    ],
  );
  w.className = "in";
  setTimeout(function () {
    currentPage = id;
    showPage(id);
    w.className = "out";
  }, 330);
  setTimeout(function () {
    w.className = "";
  }, 820);
}
addEventListener("hashchange", handleRoute);
handleRoute();

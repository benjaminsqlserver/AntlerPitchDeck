(function () {
  var total = 12;
  var page = document.body.getAttribute("data-slide");
  var n = parseInt(page, 10);

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
      var next = document.querySelector('.nav-btn[data-dir="next"]');
      if (next && next.getAttribute("href")) window.location.href = next.getAttribute("href");
    } else if (e.key === "ArrowLeft") {
      var prev = document.querySelector('.nav-btn[data-dir="prev"]');
      if (prev && prev.getAttribute("href")) window.location.href = prev.getAttribute("href");
    }
  });
})();

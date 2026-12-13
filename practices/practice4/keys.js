
document.querySelectorAll(".key--lock").forEach(function (key) {
  key.addEventListener("click", function () {
    var on = key.classList.toggle("is-on");
    key.setAttribute("aria-pressed", on ? "true" : "false");
  });
});

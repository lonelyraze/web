(function () {
  var button = document.getElementById("ham");
  var nav = document.getElementById("mynavigation");
  if (!button || !nav) return;
  button.addEventListener("click", function () {
    var open = nav.classList.toggle("show");
    button.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

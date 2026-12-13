(function () {
  var scene = document.getElementById("scene");
  var button = document.getElementById("toggle");
  button.addEventListener("click", function () {
    var paused = scene.classList.toggle("is-paused");
    button.textContent = paused ? "Запустити сцену" : "Зупинити сцену";
  });
})();

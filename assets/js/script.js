function docReady(fn) {
  if (
    document.readyState === "complete" ||
    document.readyState === "interactive"
  ) {
    setTimeout(fn, 1);
  } else {
    document.addEventListener("DOMContentLoaded", fn);
  }
}

docReady(function () {
  const figures = document.querySelectorAll(".figure");

  function updateTime() {
    const date = new Date();
    const options = {
      year: "2-digit",
      month: "2-digit",
      day: "numeric",
    };
    const time = date.toLocaleTimeString();
    const day = date.toLocaleDateString("de-DE", options);
    document.getElementById("date").innerHTML = day;
    document.getElementById("time").innerHTML = time;
  }

  function triggerShakeIfFullMinute() {
    const seconds = new Date().getSeconds();
    if (seconds === 0) {
      figures.forEach((fig) => fig.classList.add("clock"));
      setTimeout(() => {
        figures.forEach((fig) => fig.classList.remove("clock"));
      }, 3000);
    }
  }

  setInterval(updateTime, 1000);
  setInterval(triggerShakeIfFullMinute, 1000);
  updateTime();

  figures.forEach((figure) => {
    figure.addEventListener("click", function (e) {
      const isRotated = figure.classList.contains("rotate");

      figures.forEach((fig) => fig.classList.remove("rotate"));

      if (!isRotated) {
        figure.classList.add("rotate");
      }
    });
  });
});

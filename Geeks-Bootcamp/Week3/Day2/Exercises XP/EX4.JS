const form = document.getElementById("MyForm");
const radiusInput = document.getElementById("radius");
const volumeInput = document.getElementById("volume");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawValue = radiusInput.value.trim();
  const radius = Number(rawValue);
  if (rawValue === "" || Number.isNaN(radius) || radius <= 0) {
    volumeInput.value = "Invalid radius";
    return;
  }
  const volume = (4 / 3) * Math.PI * (radius ** 3);
  volumeInput.value = volume.toFixed(4);
});
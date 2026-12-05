const planets = [
  { name: "Mercury", color: "mercury", moons: 0 },
  { name: "Venus", color: "venus", moons: 0 },
  { name: "Earth", color: "earth", moons: 1 },
  { name: "Mars", color: "mars", moons: 2 },
  { name: "Jupiter", color: "jupiter", moons: 4 },
  { name: "Saturn", color: "saturn", moons: 3 },
  { name: "Uranus", color: "uranus", moons: 2 },
  { name: "Neptune", color: "neptune", moons: 1 },
];
const style = document.createElement("style");
style.textContent = `
  .mercury { background-color: #9e9e9e; color: black; }
  .venus { background-color: #e6b85c; color: black; }
  .earth { background-color: #2b7de9; color: white; }
  .mars { background-color: #d9534f; color: white; }
  .jupiter { background-color: #d4a373; color: black; }
  .saturn { background-color: #f4d35e; color: black; }
  .uranus { background-color: #64dfdf; color: black; }
  .neptune { background-color: #3a5a98; color: white; }
`;
document.head.appendChild(style);
const section = document.querySelector(".listPlanets");
for (const planet of planets) {
  const planetDiv = document.createElement("div");
  planetDiv.classList.add("planet", planet.color);
  planetDiv.textContent = planet.name;
  for (let i = 0; i < planet.moons; i++) {
    const moonDiv = document.createElement("div");
    moonDiv.classList.add("moon");
    const angle = (2 * Math.PI * i) / planet.moons;
    const radius = 65;
    const center = 50; 
    moonDiv.style.left = `${center + radius * Math.cos(angle) - 15}px`;
    moonDiv.style.top = `${center + radius * Math.sin(angle) - 15}px`;
    planetDiv.appendChild(moonDiv);
  }
  section.appendChild(planetDiv);
}
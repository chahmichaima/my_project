const form = document.getElementById("libform");
const nounInput = document.getElementById("noun");
const adjectiveInput = document.getElementById("adjective");
const personInput = document.getElementById("person");
const verbInput = document.getElementById("verb");
const placeInput = document.getElementById("place");
const shuffleButton = document.getElementById("shuffle-button");
const storySpan = document.getElementById("story");
let currentWords = null;
let lastStoryIndex = -1;
const storyTemplates = [
  ({ noun, adjective, person, verb, place }) =>
    `One rainy afternoon in ${place}, ${person} grabbed a ${adjective} ${noun} and decided to ${verb} right in front of everyone.`,
  ({ noun, adjective, person, verb, place }) =>
    `${person} swore a ${adjective} ${noun} could ${verb} faster than a rocket, so they tested it at ${place}.`,
  ({ noun, adjective, person, verb, place }) =>
    `Nobody at ${place} believed ${person} would ${verb} with a ${adjective} ${noun}, until it actually happened.`,
  ({ noun, adjective, person, verb, place }) =>
    `After finding a ${adjective} ${noun} near ${place}, ${person} started to ${verb} without stopping for an hour.`,
];
function getRandomStory(words) {
  let nextIndex = Math.floor(Math.random() * storyTemplates.length);
  if (storyTemplates.length > 1) {
    while (nextIndex === lastStoryIndex) {
      nextIndex = Math.floor(Math.random() * storyTemplates.length);
    }
  }
  lastStoryIndex = nextIndex;
  return storyTemplates[nextIndex](words);
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const noun = nounInput.value.trim();
  const adjective = adjectiveInput.value.trim();
  const person = personInput.value.trim();
  const verb = verbInput.value.trim();
  const place = placeInput.value.trim();

  if (!noun || !adjective || !person || !verb || !place) {
    storySpan.textContent = "Please fill in all fields before generating a story.";
    return;
  }
  currentWords = { noun, adjective, person, verb, place };
  storySpan.textContent = getRandomStory(currentWords);
});
shuffleButton.addEventListener("click", () => {
  if (!currentWords) {
    storySpan.textContent = "Submit your words first using 'Lib it!' to shuffle stories.";
    return;
  }
  storySpan.textContent = getRandomStory(currentWords);
});
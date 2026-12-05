const morse = `{
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",
  "a": ".-",
  "b": "-...",
  "c": "-.-.",
  "d": "-..",
  "e": ".",
  "f": "..-.",
  "g": "--.",
  "h": "....",
  "i": "..",
  "j": ".---",
  "k": "-.-",
  "l": ".-..",
  "m": "--",
  "n": "-.",
  "o": "---",
  "p": ".--.",
  "q": "--.-",
  "r": ".-.",
  "s": "...",
  "t": "-",
  "u": "..-",
  "v": "...-",
  "w": ".--",
  "x": "-..-",
  "y": "-.--",
  "z": "--..",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "!": "-.-.--",
  "-": "-....-",
  "/": "-..-.",
  "@": ".--.-.",
  "(": "-.--.",
  ")": "-.--.-"
}`;
function toJs() {
  return new Promise((resolve, reject) => {
    try {
      const morseObj = JSON.parse(morse);

      if (Object.keys(morseObj).length === 0) {
        reject(new Error("Morse object is empty."));
      } else {
        resolve(morseObj);
      }
    } catch (err) {
      reject(new Error(`Invalid JSON string: ${err.message}`));
    }
  });
}
function toMorse(morseJS) {
  return new Promise((resolve, reject) => {
    const userInput = prompt("Enter a word or sentence to translate to Morse code:");

    if (!userInput) {
      reject(new Error("No input provided."));
      return;
    }
    const characters = userInput.toLowerCase().split("");
    const translation = [];

    for (const char of characters) {
      if (!Object.prototype.hasOwnProperty.call(morseJS, char)) {
        reject(new Error(`Character "${char}" does not exist in the Morse dictionary.`));
        return;
      }
      translation.push(morseJS[char]);
    }
    resolve(translation);
  });
}
function joinWords(morseTranslation) {
  const formattedOutput = morseTranslation.join("\n");
  const outputElement = document.createElement("pre");
  outputElement.textContent = formattedOutput;
  document.body.appendChild(outputElement);
  return formattedOutput;
}
toJs()
  .then((morseJS) => toMorse(morseJS))
  .then((morseTranslation) => joinWords(morseTranslation))
  .catch((error) => console.error(error.message));
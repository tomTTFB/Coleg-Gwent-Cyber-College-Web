function caesarCipher(str, shift) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  return str
    .split('')
    .map(char => {
      const lower = char.toLowerCase();
      if (alphabet.includes(lower)) {
        const newIndex = (alphabet.indexOf(lower) + shift) % 26;
        const newChar = alphabet[newIndex];
        return char === char.toUpperCase() ? newChar.toUpperCase() : newChar;
      }
      return char;
    })
    .join('');
}

// Encoder page logic
const encodeBtn = document.getElementById("encodeBtn");
if (encodeBtn) {
  encodeBtn.addEventListener("click", () => {
    const message = document.getElementById("message").value;
    const shift = parseInt(document.getElementById("shift").value, 10);
    const result = caesarCipher(message, shift);
    document.getElementById("result").textContent = result || "Please enter a message!";
  });
}

const demoBtn = document.getElementById("demoBtn")
if (demoBtn) {
  demoBtn.addEventListener("click", () => {
    const sample = "HELLO WORLD";
    const encoded = caesarCipher(sample, 3)
    document.getElementById("demoOutput").textContent = '"$(sample)" becomes "$(encoded)" (shift of 3)';
  });
}
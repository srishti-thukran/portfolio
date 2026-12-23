// ASCII banner: join the rows of each letter side by side
const banner = document.getElementById("banner");
const bannerInput = document.getElementById("banner-input");

function drawBanner() {
  const text = bannerInput.value;
  const glyphs = [...text].map(c => LETTERS[c] || LETTERS["?"]);
  const height = LETTERS[" "].length;
  const rows = [];
  for (let i = 0; i < height; i++) rows.push(glyphs.map(g => g[i]).join(""));
  banner.textContent = rows.join("\n");
  banner.setAttribute("aria-label", "ASCII art of: " + text);
}
bannerInput.addEventListener("input", drawBanner);
drawBanner();

// Decimal to binary and hexadecimal converter
const numberInput = document.getElementById("number-input");

function convert() {
  const value = numberInput.value.trim();
  const binary = document.getElementById("binary");
  const hex = document.getElementById("hex");
  if (!/^\d+$/.test(value)) {
    binary.textContent = hex.textContent = "Enter a whole number";
    return;
  }
  const n = BigInt(value); // BigInt keeps very large numbers exact
  binary.textContent = "0b" + n.toString(2);
  hex.textContent = "0x" + n.toString(16);
}
numberInput.addEventListener("input", convert);
convert();

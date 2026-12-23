async function showQuote() {
  const quote = document.getElementById("quote-text");

  try {
    const response = await fetch("/quotes.txt");
    if (!response.ok) return;

    const entries = (await response.text())
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (entries.length) {
      quote.textContent = entries[Math.floor(Math.random() * entries.length)];
    }
  } catch {
    // The sample quote is already in the HTML.
  }
}

showQuote();

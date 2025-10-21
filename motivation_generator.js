// 🌍 Hacktoberfest 2025 - Meaningful Beginner Contribution
// A simple motivational quote generator for developers ❤️

// Step 1: Create a list of inspiring quotes
const quotes = [
  "Push yourself, because no one else is going to do it for you.",
  "Dream it. Wish it. Do it.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Success is not for the lazy.",
  "The secret to getting ahead is getting started.",
  "Open Source grows when we share knowledge 💡",
  "Every PR is a step toward learning 🚀",
  "Code. Contribute. Celebrate Hacktoberfest! 🎃"
];

// Step 2: Function to show a random quote
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

// Step 3: Display it in a nice format
function showMotivation() {
  console.log("✨ Developer Motivation for Today ✨");
  console.log("-----------------------------------");
  console.log(getRandomQuote());
  console.log("-----------------------------------");
  console.log("Keep contributing and keep improving 💪");
}

// Run the function
showMotivation();

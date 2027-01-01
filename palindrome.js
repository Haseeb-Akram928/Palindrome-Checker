function getCharacters(text) {
  return text.toLowerCase().match(/[a-z0-9]/g) || [];
}

function hasCharacters(text) {
  return getCharacters(text).length > 0;
}

function isPalindrome(text) {
  const characters = getCharacters(text);
  const reversed = [...characters].reverse();
  return hasCharacters(text) && characters.join("") === reversed.join("");
}

// The page loads this file as a normal script, the tests load it with require()
if (typeof module !== "undefined") {
  module.exports = { hasCharacters, isPalindrome };
}

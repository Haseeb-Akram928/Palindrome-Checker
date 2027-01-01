function getCharacters(text) {
  return text.toLowerCase().match(/[a-z0-9]/g) || [];
}

function isPalindrome(text) {
  const characters = getCharacters(text);
  return characters.join("") === characters.reverse().join("");
}

// The page loads this file as a normal script, the tests load it with require()
if (typeof module !== "undefined") {
  module.exports = { getCharacters, isPalindrome };
}

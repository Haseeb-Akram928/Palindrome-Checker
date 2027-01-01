// Keeps the letters and numbers of every language. Marks (\p{M}), such as the
// vowel signs in Hindi and Urdu, stay attached to their letter, so reversing the
// list does not move them to another letter. normalize() makes accented letters
// equal no matter how they were typed, and upper case is used because the Greek
// letter sigma has two lower case forms.
function getCharacters(text) {
  const upperCaseText = text.toUpperCase().normalize("NFC");
  return upperCaseText.match(/[\p{L}\p{N}]\p{M}*/gu) || [];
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

const test = require("node:test");
const assert = require("node:assert");
const { hasCharacters, isPalindrome } = require("./palindrome.js");

test("recognises palindromes", () => {
  const palindromes = [
    "A",
    "eye",
    "_eye",
    "race car",
    "A man, a plan, a canal. Panama",
    "My age is 0, 0 si ega ym.",
    "0_0 (: /-\\ :) 0-0",
  ];
  for (const text of palindromes) {
    assert.strictEqual(isPalindrome(text), true, text);
  }
});

test("rejects text that is not a palindrome", () => {
  const otherTexts = [
    "not a palindrome",
    "nope",
    "1 eye for of 1 eye.",
    "five|\\_/|four",
  ];
  for (const text of otherTexts) {
    assert.strictEqual(isPalindrome(text), false, text);
  }
});

test("does not call text without letters or numbers a palindrome", () => {
  for (const text of ["!!!", "?", "- -", ""]) {
    assert.strictEqual(hasCharacters(text), false, text);
    assert.strictEqual(isPalindrome(text), false, text);
  }
  assert.strictEqual(hasCharacters("!a!"), true);
});

test("supports accented letters", () => {
  assert.strictEqual(isPalindrome("Été"), true);
  // the same word written with separate accent characters
  assert.strictEqual(isPalindrome("Été".normalize("NFD")), true);
  assert.strictEqual(isPalindrome("été".normalize("NFD") + "été"), true);
  assert.strictEqual(isPalindrome("éte"), false);
});

test("supports other scripts", () => {
  assert.strictEqual(isPalindrome("درد"), true); // Urdu
  assert.strictEqual(isPalindrome("کتاب"), false);
  assert.strictEqual(isPalindrome("नवजीवन"), true); // Hindi, the vowel sign stays on its letter
  assert.strictEqual(isPalindrome("नमस्ते"), false);
  assert.strictEqual(isPalindrome("काक"), false); // only a palindrome if the vowel sign were dropped
  assert.strictEqual(isPalindrome("А роза упала на лапу Азора"), true); // Russian
  assert.strictEqual(isPalindrome("σάς"), true); // Greek, σ and ς are the same letter
});

test("supports letters outside the basic Unicode range", () => {
  assert.strictEqual(isPalindrome("𐐨𐐩𐐨"), true);
  assert.strictEqual(isPalindrome("𐐨𐐩"), false);
});

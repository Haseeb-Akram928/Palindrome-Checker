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
  const otherTexts = ["not a palindrome", "nope", "1 eye for of 1 eye.", "five|\\_/|four"];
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

const checkBtn = document.getElementById("check-btn");
const textInput = document.getElementById("text-input");
const result = document.getElementById("result");

checkBtn.addEventListener("click", function () {
  const textInputValue = textInput.value.trim();

  if (textInputValue === "") {
    alert("Please input a value");
    return;
  }

  if (!hasCharacters(textInputValue)) {
    result.textContent = "Please enter at least one letter or number";
    return;
  }

  const checkPalindrome = isPalindrome(textInputValue);
  textInput.value = "";

  result.textContent = `${textInputValue} is ${
    checkPalindrome ? "a" : "not a"
  } Palindrome`;
});

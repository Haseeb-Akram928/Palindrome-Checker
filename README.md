# Palindrome Checker

My first JavaScript project: a small page that checks if a text is a palindrome,
which means it reads the same forwards and backwards. It uses plain HTML, CSS and
JavaScript without any dependencies.

![The checker showing that "A man, a plan, a canal: Panama" is a palindrome](./screenshot.png)

## Features

- Ignores spaces, punctuation and upper or lower case, so "A man, a plan, a canal. Panama" is a palindrome
- Works with numbers, accented letters (é and e count as different letters) and other scripts such as Urdu, Hindi or Russian
- Shows a message when there is nothing to check
- Works with the Check button or the Enter key

## How to run

```bash
git clone https://github.com/Haseeb-Akram928/Palindrome-Checker.git
```

Open `index.html` in a browser. No installation or server is needed.

## How to test

The tests need [Node.js](https://nodejs.org/) (written with version 24). Run this in the project folder:

```bash
node --test
```

## Files

```text
index.html           the page
style.css            the styles
palindrome.js        the palindrome check
script.js            connects the check to the page
palindrome.test.js   the tests for the check
```

## Author

Haseeb Akram

document.addEventListener("DOMContentLoaded", () => {
  const inputElement = document.getElementById("textInput");
  const buttonElement = document.getElementById("reverseBtn");
  const resultElement = document.getElementById("result");
  const historyList = document.getElementById("historyList");

  // Helper function to reverse a string
  const reverseString = (str) => str.split("").reverse().join("");

  // Helper function to manage the button's enabled/disabled state and styles
  const updateButtonState = (isValid) => {
    buttonElement.disabled = !isValid;
    buttonElement.style.opacity = isValid ? "1" : "0.5";
    buttonElement.style.cursor = isValid ? "pointer" : "not-allowed";
  };

  // 1. Listen for EVERY keystroke in the input field
  inputElement.addEventListener("input", () => {
    const currentText = inputElement.value;

    // Update the live preview immediately
    resultElement.textContent = reverseString(currentText);

    // Check if we have at least 3 characters to enable the button
    const hasEnoughLetters = currentText.length >= 3;
    updateButtonState(hasEnoughLetters);
  });

  // 2. Listen for the button click to save to the history list
  buttonElement.addEventListener("click", () => {
    const currentText = inputElement.value;

    // Extra safeguard just in case
    if (currentText.length < 3) return;

    // Get the reversed text
    const reversedText = reverseString(currentText);

    // Create a new list item (<li>) for the history
    const listItem = document.createElement("li");
    listItem.textContent = reversedText;

    // Add a little inline styling to the new list item
    listItem.style.padding = "0.5rem 0";
    listItem.style.borderBottom = "1px dashed #eee";
    listItem.style.wordWrap = "break-word";

    // Add the new item to the top of the list
    historyList.prepend(listItem);
    // Note: Using prepend() puts the newest items at the top.
    // If you want them at the bottom, change this to: historyList.appendChild(listItem);

    // Reset the app for the next entry
    inputElement.value = "";
    resultElement.textContent = "";
    updateButtonState(false);
    inputElement.focus(); // Puts the cursor back in the input box for convenience
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const passwordInput = document.getElementById("passwordInput");
  const submitButton = document.getElementById("submitButton");
  const messageDiv = document.getElementById("message");

  submitButton.addEventListener("click", () => {
    const enteredPassword = passwordInput.value.trim(); // .trim() removes whitespace
    const correctPassword = "kahnthegoat";

    if (enteredPassword === correctPassword) {
      window.location.href = "https://crazygames.com"; // Redirect
    } else {
      messageDiv.textContent = "Incorrect password! Try again, peasant.";
      messageDiv.style.color = "#ff4d4d"; // A slightly softer red
      messageDiv.classList.add("show");

      // Hide the message after 3 seconds
      setTimeout(() => {
        messageDiv.classList.remove("show");
        messageDiv.textContent = "";
      }, 3000);
    }
  });

  // Optional: Allow pressing Enter key to submit
  passwordInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      submitButton.click();
    }
  });
});
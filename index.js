document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  // Input Values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Error fields
  let nameErr = document.getElementById("nameError");
  let emailErr = document.getElementById("emailError");
  let msgErr = document.getElementById("msgError");

  // Validation
  nameErr.textContent = "";
  emailErr.textContent = "";
  msgErr.textContent = "";

  if (name === "") {
    nameErr.textContent = "Name is required!";
    valid = false;
  }

  if (email === "" || !email.includes("@")) {
    emailErr.textContent = "Valid email is required!";
    valid = false;
  }

  if (message.length < 10) {
    msgErr.textContent = "Message must be at least 10 characters!";
    valid = false;
  }

  if (valid) {
    alert("Message sent successfully!");
    document.getElementById("contactForm").reset();
  }
});

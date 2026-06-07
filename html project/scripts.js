


document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from submitting immediately

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("You have not filled all fields");
  } else if (!email.includes("@")) {
    alert("This is not a valid email address.");
  } else {
    alert("Form submitted successfully!");
  }
});
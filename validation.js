document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault();
  let username = document.getElementById("username");
  let email = document.getElementById("email");
  let password = document.getElementById("password");

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;
  
  document.getElementById("userError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("passError").textContent = "";
  
  if (!username.value.trim()) {
    document.getElementById("userError").textContent = "Username required";
    username.classList.add("invalid");
    valid = false;
  } else {
    username.classList.remove("invalid");
    username.classList.add("valid");
  }
  
  if (!emailPattern.test(email.value.trim())) {
    document.getElementById("emailError").textContent = "Invalid email format";
    email.classList.add("invalid");
    valid = false;
  } else {
    email.classList.remove("invalid");
    email.classList.add("valid");
  }
  
  if (password.value.trim().length < 8) {
    document.getElementById("passError").textContent = "Password must be at least 8 characters";
    password.classList.add("invalid");
    valid = false;
  } else {
    password.classList.remove("invalid");
    password.classList.add("valid");
  }

  if (valid) alert("Form submitted successfully!");
});

let btn = document.getElementById("resendBtn");
let countdown = 10;
let timer = setInterval(() => {
  countdown--;
  btn.textContent = `Resend Verification (${countdown}s)`;
  if (countdown === 0) {
    clearInterval(timer);
    btn.textContent = "Resend Verification";
    btn.disabled = false;
  }
}, 1000);


const title = document.getElementById("title");
const toggle = document.getElementById("toggle");
const nameField = document.getElementById("nameField");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");
const form = document.getElementById("authForm");

let isSignup = true;

toggle.onclick = () => {
  isSignup = !isSignup;
  title.innerText = isSignup ? "Sign Up" : "Log In";
  submitBtn.innerText = isSignup ? "Sign Up" : "Log In";
  toggle.innerText = isSignup ? "Log in here" : "Sign up here";
  nameField.style.display = isSignup ? "block" : "none";
  message.innerText = "";
};

form.onsubmit = async (e) => {
  e.preventDefault();
  message.style.color = "black";
  message.innerText = "Processing...";

  const userData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  const endpoint = isSignup ? "/signup" : "/login";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    message.style.color = res.ok ? "green" : "red";
    message.innerText = data.message || "Something happened";
  } catch (err) {
    message.style.color = "red";
    message.innerText = "Network or server error";
  }
};

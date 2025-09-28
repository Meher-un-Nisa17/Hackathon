document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (!fullName || !email || !password || !confirmPassword) {
      alert("⚠️ Please fill out all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("⚠️ Passwords do not match.");
      return;
    }

    // ✅ Save user data with join date
    const user = {
      name: fullName,
      email: email,
      password: password,
      bio: "",
      joined: new Date().toLocaleDateString() // save date of signup
    };

    localStorage.setItem("quizUser", JSON.stringify(user));

    alert("🎉 Sign up successful! You can now log in.");
    window.location.href = "login.html";
  });
   const profileIcon = document.getElementById("profileicon");

  // Simulate user login from localStorage
  let user = JSON.parse(localStorage.getItem("quizUser"));

  if (user) {
    // Show first letter of name as profile
    profileIcon.textContent = user.name.charAt(0).toUpperCase();
     } else {
    // Redirect to login if no user logged in
    profileIcon.textContent = "?";
    profileIcon.style.background = "gray";
  }
});


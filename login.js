document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Get stored user
    const storedUser = JSON.parse(localStorage.getItem("quizUser"));

    if (!storedUser) {
      alert("⚠️ No account found. Please sign up first.");
      return;
    }

    // Check credentials
    if (email === storedUser.email && password === storedUser.password) {
      alert(`🎉 Welcome back, ${storedUser.name}!`);
      localStorage.setItem("isLoggedIn", true); // keep login state
      window.location.href = "profile.html"; // redirect to home
    } else {
      alert("❌ Invalid email or password.");
    }
    
  });
 });

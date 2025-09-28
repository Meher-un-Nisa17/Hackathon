document.addEventListener("DOMContentLoaded", () => {
  console.log("Home Page Loaded ✅");

  // --- 1. Handle Profile Icon with Initials ---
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

  // --- 2. Prevent accessing quizzes if not logged in ---
  const quizLink = document.querySelector('a[href="quizzes.html"]');
  quizLink.addEventListener("click", (e) => {
    if (!user) {
      e.preventDefault();
      alert("Please log in before starting a quiz!");
      window.location.href = "login.html";
    }
  });

  // --- 3. Example: Smooth scroll for same-page navigation ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });

});

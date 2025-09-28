document.addEventListener("DOMContentLoaded", () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const storedUser = JSON.parse(localStorage.getItem("quizUser"));

  if (!isLoggedIn || !storedUser) {
    alert("⚠️ You must log in first!");
    window.location.href = "login.html";
    return;
  }

  // Initial (for icons)
  const initial = storedUser.name.charAt(0).toUpperCase();
  document.getElementById("profileicon").textContent = initial; // navbar icon
  document.getElementById("profileAvatar").textContent = initial; // big avatar

  // Profile header
  document.getElementById("userName").textContent = storedUser.name;
  document.getElementById("userJoined").textContent = storedUser.joined || "Today";

  // ✅ Personal Information (fix)
  document.getElementById("infoName").textContent = storedUser.name;
  document.getElementById("infoEmail").textContent = storedUser.email;

  // Bio (if exists)
  const bioInput = document.getElementById("userBio");
  if (storedUser.bio) {
    bioInput.value = storedUser.bio;
  }

  // Load quiz history
  const historyTable = document.getElementById("quizHistory");
  if (storedUser.history && storedUser.history.length > 0) {
    storedUser.history.forEach(quiz => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${quiz.name}</td>
        <td>${quiz.score}</td>
        <td>${quiz.date}</td>
      `;
      historyTable.appendChild(row);
    });
  } else {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="3">No quizzes taken yet</td>`;
    historyTable.appendChild(row);
  }
});

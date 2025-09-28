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
// Fetch quiz results from localStorage
const answers = JSON.parse(localStorage.getItem("quizAnswers")) || [];
const quizId = localStorage.getItem("quizId");

// Sample quizzes (replace with actual quiz data)
const quizzes = {
  f1: { questions: [
    { q: "Question 1", answer: "A" },
    { q: "Question 2", answer: "B" },
    { q: "Question 3", answer: "C" },
    { q: "Question 4", answer: "A" },
    { q: "Question 5", answer: "B" }
  ]},
  // Add other quizzes (f2, f3, 1, 2, 3, etc.)
};

const quiz = quizzes[quizId];

if (!quiz) {
  document.getElementById("scoreText").textContent = "Quiz not found!";
  document.getElementById("scoreStatement").textContent = "";
  document.getElementById("progressPercentage").textContent = "0%";
} else {
  const total = quiz.questions.length;
  let correct = 0;

  quiz.questions.forEach((q, index) => {
    if (answers[index] === q.answer) correct++;
  });

  // Update score
  document.getElementById("scoreText").textContent = `${correct} / ${total}`;

  // Update progress bar & percentage
  const percent = Math.round((correct / total) * 100);
document.getElementById("progressFill").style.width = percent + "%";
  progressFill.style.width = percent + "%";
  document.getElementById("progressPercentage").textContent = percent + "%";

  // Update statement based on performance
  const userStatement = document.getElementById("userStatement");
  let message = "";
  if (percent >= 70)  message = "Congratulations! You've completed the quiz. Your performance indicates a strong understanding of the subject matter. Keep up the excellent work!";
  else if (percent >= 50) message = "Good effort!";
  else message = "Better luck next time!";

  userStatement.textContent = ` ${message}`;

  // Review button
  const reviewBtn = document.getElementById("reviewBtn");
  reviewBtn.addEventListener("click", () => {
    window.location.href = `review.html?id=${quizId}`;
  });
}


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
// Fetch quiz data and answers
const answers = JSON.parse(localStorage.getItem("quizAnswers")) || [];
const quizId = localStorage.getItem("quizId");

// Sample quizzes (replace with your full data)
const quizzes = {
  f1: {
      title: "The Universe",
      questions: [
        { q: "What is the center of our solar system?", options: ["Moon", "Sun", "Earth"], answer: "Sun" },
        { q: "Which planet is known as the “Red Planet”?", options: ["Venus", "Earth", "Mars"], answer: "Mars" },
        { q: "What galaxy do we live in?", options: ["Milkyway", "Andromeda", "Whirlpool"], answer: "Milkyway" },
        { q: "What is a shooting star actually?", options: ["A meteor burning in Earth’s atmosphere", "A star falling", "A planet moving fast"], answer: "A meteor burning in Earth’s atmosphere" },
        { q: "Which planet is called the “Blue Planet”?", options: ["Venus", "Earth", "Mars"], answer: "Earth" }
      ]
    },
    f2: {
      title: "Ancient Civilization",
      questions: [
        { q: "Which river was central to Egypt?", options: ["Amazon", "Nile", "Indus"], answer: "Nile" },
        { q: "Pyramids belong to?", options: ["Greece", "Rome", "Egypt"], answer: "Egypt" },
        { q: "First writing system?", options: ["Hieroglyphics", "Alphabet", "Runes"], answer: "Hieroglyphics" },
        { q: "Machu Picchu is in?", options: ["Peru", "Mexico", "Brazil"], answer: "Peru" },
        { q: "Great Wall is in?", options: ["Japan", "China", "India"], answer: "China" }
      ]
    },
    f3: {
      title: "Shakespearean Plays",
      questions: [
        { q: "Who wrote the play Romeo and Juliet?", options: ["Charles Dickens", "William Shakespeare", "Geoffrey Chaucer"], answer: "William Shakespeare" },
        { q: "Which character says the famous line: “To be, or not to be”?", options: ["Hamlet", "Julius Caesar", "Romeo"], answer: "Hamlet" },
        { q: "In The Merchant of Venice, who demands a “pound of flesh” as payment?", options: ["Antonio", "Shylock", "Portia"], answer: "Shylock" },
        { q: "How many plays did Shakespeare write (approximately)?", options: ["17", "57", "37"], answer: "37" },
        { q: "What is Shakespeare often called?", options: ["The Bard of Avon", "The King of Drama", "The Poet of London"], answer: "The Bard of Avon" }
      ]
    },
    1: {
      title: "General Knowladge",
      questions: [
        { q: "Who was the first President of USA?", options: ["Lincoln", "Washington", "Adams"], answer: "Washington" },
        { q: "Capital of France?", options: ["Berlin", "Madrid", "Paris"], answer: "Paris" },
        { q: "Largest planet?", options: ["Earth", "Jupiter", "Mars"], answer: "Jupiter" },
        { q: "Who wrote Hamlet?", options: ["Shakespeare", "Milton", "Keats"], answer: "Shakespeare" },
        { q: "Water chemical formula?", options: ["H2O", "CO2", "O2"], answer: "H2O" }
      ]
    },
    2: {
      title: "Science",
      questions: [
        { q: "Which organ pumps blood through the body?", options: ["Brain", "Heart", "Lungs"], answer: "Heart" },
        { q: "What is the unit of force?", options: ["Newton", "Pascal", "Joule"], answer: "Newton" },
        { q: "Which gas do humans inhale to survive?", options: ["Oxygen", "Nitrogen", "Hydrogen"], answer: "Oxygen" },
        { q: "Which of these is a source of renewable energy?", options: ["Coal", "Oil", "Sunlight"], answer: "Sunlight" },
        { q: "Which of these is an acid?", options: ["Salt", "Viniger", "Sugar"], answer: "Viniger" }
      ]
    },
     3: {
      title: "History",
      questions: [
        { q: "In which year did World War II end?", options: ["1940", "1945", "1925"], answer: "1945" },
        { q: "Who was the first man to step on the Moon?", options: ["Yuri Gagarin", "Buzz Aldrin", "Neil Armstrong"], answer: "Neil Armstrong" },
        { q: "Who discovered America in 1492?", options: ["Christopher Columbus", "George Washington", "Abraham Lincoln"], answer: "Christopher Columbus" },
        { q: "Who was the famous queen of Ancient Egypt?", options: ["Cleopatra", "Isis", "Nefertiti"], answer: "Cleopatra" },
        { q: "Which city was destroyed by a volcanic eruption in 79 AD?", options: ["Rome", "Pompeii", "Athens"], answer: "Pompeii" }
      ]
    },
     4: {
      title: "Litreature",
      questions: [
        { q: "Who is the author of Pride and Prejudice?", options: ["Jane Austen", "Emily Brontë", "Charlotte Brontë"], answer: "Jane Austen" },
        { q: "Who is the author of Harry Potter series?", options: ["J. R. R. Tolkien", "C. S. Lewis", "J. K. Rowling"], answer: "J. K. Rowling" },
        { q: "Which play features the characters Oberon, Titania, and Puck?", options: ["Macbeth", "A Midsummer Night’s Dream", "Othello"], answer: "A Midsummer Night’s Dream" },
        { q: "Who created the famous detective character Sherlock Holmes?", options: ["Arthur Conan Doyle", "Oscar Wilde", "Charles Dickens"], answer: "Arthur Conan Doyle" },
        { q: "The Iliad and The Odyssey are epic poems by which ancient poet?", options: ["Virgil", "Homer", "Plato"], answer: "Homer" }
      ]
    },
     5: {
      title: "Mathematics",
      questions: [
        { q: "Solve: 12 × (5 + 3) ÷ 4 = ?", options: ["43", "12", "24"], answer: "24" },
        { q: "Find the area of a rectangle with length 12 cm and width 7 cm.", options: ["84 cm²", "41 cm²", "62 cm²"], answer: "84 cm²" },
        { q: "What is 25% of 200?", options: ["25", "100", "50"], answer: "50" },
        { q: "A train travels 60 km in 1 hour. How far will it travel in 2.5 hours?", options: ["120 km", "150 km", "170 km"], answer: "150 km" },
        { q: "The sum of angles in a pentagon is:", options: ["540°", "360°", "620°"], answer: "540°" }
      ]
    }
};

const quiz = quizzes[quizId];
const reviewList = document.getElementById("reviewList");

if (!quiz) {
  reviewList.innerHTML = "<p>Quiz not found!</p>";
} else {
  let wrongCount = 0;

  quiz.questions.forEach((q, index) => {
    const userAnswer = answers[index];
    if (userAnswer !== q.answer) {
      wrongCount++;
      const div = document.createElement("div");
      div.className = "review-item";
      div.innerHTML = `
        <h4>Question ${wrongCount}</h4>
        <p>${q.q}</p>
        <p>Your Answer: ${userAnswer || "No Answer"}</p>
        <p>Correct Answer: ${q.answer}</p>
      `;
      reviewList.appendChild(div);
    }
  });

  if (wrongCount === 0) {
    reviewList.innerHTML = "<p>Congratulations! All answers are correct.</p>";
  }
}

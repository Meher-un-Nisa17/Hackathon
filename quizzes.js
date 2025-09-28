document.addEventListener("DOMContentLoaded", () => {
  // Set profile initial in navbar
  const profileIcon = document.getElementById("profileicon");
  const user = JSON.parse(localStorage.getItem("quizUser"));
  if (user && user.name) {
    profileIcon.textContent = user.name.charAt(0).toUpperCase();
  }

  // ✅ Featured Quizzes
  const featuredQuizzes = [
    {
      id: "f1",
      title: "The Universe",
      description: "Test your knowledge about the cosmos.",
      category: "science",
      image: "Depth 7, Frame 0 (1).png"
    },
    {
      id: "f2",
      title: "Ancient Civilization",
      description: "Explore the mysteries of ancient cultures.",
      category: "history",
      image: "Depth 7, Frame 0 (2).png"
    },
    {
      id: "f3",
      title: "Shakespearean Plays",
      description: "Dive into the world of the Bard.",
      category: "literature",
      image: "Depth 7, Frame 0 (3).png"
    }
  ];

  // ✅ All Quizzes
  const allQuizzes = [
    {
      id: 1,
      title: "General Knowledge",
      description: "Test your overall knowladge with a mix of question.",
      category: "science",
      image: "Depth 6, Frame 1.png"
    },
    {
      id: 2,
      title: "Science",
      description: "Explore the wonder of science from biology to physics.",
      category: "science",
      image: "3.png"
    },
    {
      id: 3,
      title: "History",
      description: "Jouney through time and learn about historical events.",
      category: "history",
      image: "2.png"
    }
    ,
    {
      id: 4,
      title: "Litreature",
      description: "Discover the world of books and author.",
      category: "litreature",
      image: "1.png"
    }
    ,
    {
      id: 5,
      title: "Mathematics",
      description: "Change your math skill with various problems.",
      category: "history",
      image: "Depth 6, Frame 1 (4).png"
    }
  ];

  const featuredGrid = document.getElementById("featuredGrid");
  const quizGrid = document.getElementById("quizGrid");
  const tabButtons = document.querySelectorAll(".tab-btn");

  // === Render Featured Quizzes (no button, image top) ===
  function renderFeatured(list, container) {
    container.innerHTML = "";
    if (list.length === 0) {
      container.innerHTML = "<p>No featured quizzes available.</p>";
      return;
    }
    list.forEach(q => {
      const card = document.createElement("div");
      card.classList.add("featured-card");
      card.dataset.id = q.id; // make clickable
      card.innerHTML = `
        <img src="${q.image}" alt="${q.title}" class="quiz-img">
        <div class="quiz-text">
          <h4>${q.title}</h4>
          <p>${q.description}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // === Render All Quizzes (no button, image right) ===
  function renderAll(list, container) {
    container.innerHTML = "";
    if (list.length === 0) {
      container.innerHTML = "<p>No quizzes available.</p>";
      return;
    }
    list.forEach(q => {
      const card = document.createElement("div");
      card.classList.add("quiz-card");
      card.dataset.id = q.id; // make clickable
      card.innerHTML = `
        <div class="quiz-text">
          <h4>${q.title}</h4>
          <p>${q.description}</p>
        </div>
        <img src="${q.image}" alt="${q.title}" class="quiz-img">
      `;
      container.appendChild(card);
    });
  }

  // ✅ Initial render
  renderFeatured(featuredQuizzes, featuredGrid);
  renderAll(allQuizzes, quizGrid);

  // === Category Filter ===
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.category;

      let filtered = cat === "all"
        ? allQuizzes
        : allQuizzes.filter(q => q.category === cat);

      renderAll(filtered, quizGrid);
    });
  });

 
  // === Start Quiz on Card Click ===
  document.body.addEventListener("click", (e) => {
    const card = e.target.closest(".quiz-card, .featured-card");
    if (card && card.dataset.id) {
      const quizId = card.dataset.id;

      if (!localStorage.getItem("isLoggedIn")) {
        alert("Please login to start quiz");
        window.location.href = "login.html";
        return;
      }

      // redirect to quiz page
      window.location.href = `quiz.html?id=${quizId}`;
    }
  });
});

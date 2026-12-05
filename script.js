
// =====================================
// DREAMSPACE PORTFOLIO
// EDIT YOUR CONTENT HERE
// =====================================


// 1. SKILLS
// Copy an item to add another skill.

const skills = [
  {
    icon: "💻",
    name: "Web Development",
    description: "I am interested in learning how to create and" +
      " design websites. I want to improve my knowledge of HTML, " +
      "CSS, and other web development technologies."
  },
  {
    icon: "🎨",
    name: "Creative Design",
    description: "I enjoy creating visual designs, editing " +
      "images, and combining colors, shapes, and text to produce" +
      " attractive and meaningful designs."
  },
  {
    icon: "🧠",
    name: "Problem Solving",
    description: "Finding solutions through logical thinking."
  },
  {
    icon: "📷",
    name: "Photography",
    description: "Capturing moments and creative perspectives."
  },
  {
    icon: "✍️",
    name: "Communication",
    description: "I can share my thoughts and ideas with others, " +
      "listen to different opinions, and work with people through " +
      "teamwork and cooperation."
  },
  {
    icon: "🌱",
    name: "Adaptability",
    description: "Learning new things and embracing challenges."
  }
];


// 2. PROJECTS
// Change the title, description, and icon.
// You can use an image URL instead of an emoji.

const projects = [
  {
    icon: "🌐",
    title: "Personal Website",
    category: "WEB DEVELOPMENT",
    description: "A personal website that introduces who I am, my skills, and my interests.",
    image: "",
    link: "#contact",
    color: "purple"
  },
  {
    icon: "🎨",
    title: "Creative Design",
    category: "GRAPHIC DESIGN",
    description: "A creative design project that showcases my imagination and visual skills.",
    image: "",
    link: "#contact",
    color: "peach"
  },
  {
    icon: "📱",
    title: "Mobile App Concept",
    category: "UI / UX DESIGN",
    description: "A simple application concept designed with a clean and user-friendly interface.",
    image: "",
    link: "#contact",
    color: "mint"
  },
  {
    icon: "📚",
    title: "School Project",
    category: "ACADEMIC PROJECT",
    description: "An academic project that represents my learning and development.",
    image: "",
    link: "#contact",
    color: "blue"
  }
];


// 3. ACHIEVEMENTS
// Copy an item to add another achievement.

const achievements = [
  {
    icon: "🏆",
    title: "Academic Achievement",
    description: "Graduated Of S. Duterte Elementary School -With Honors",
    year: "2015-16"
  },
  {
    icon: "📜",
    title: "Certificate of Completion",
    description: "Grauated of Carmen National High School- NC II HOLDERS",
    year: "2023-2024"
  },
];


// =====================================
// DISPLAY SKILLS
// =====================================

const skillsList = document.getElementById("skillsList");

skills.forEach(skill => {
  const card = document.createElement("article");
  card.className = "skill-card reveal";

  card.innerHTML = `
        <div class="skill-icon">${skill.icon}</div>
        <h3>${skill.name}</h3>
        <p>${skill.description}</p>
    `;

  skillsList.appendChild(card);
});



// =====================================
// DISPLAY ACHIEVEMENTS
// =====================================

const achievementList = document.getElementById("achievementList");

achievements.forEach(item => {
  const achievement = document.createElement("article");
  achievement.className = "achievement-item reveal";

  achievement.innerHTML = `
        <div class="achievement-icon">${item.icon}</div>

        <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </div>

        <span class="achievement-year">${item.year}</span>
    `;

  achievementList.appendChild(achievement);
});


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");

  menuToggle.textContent =
    navMenu.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-link, .nav-contact").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});


// Observe dynamically generated cards too.
document.querySelectorAll(
  ".skill-card, .project-card, .achievement-item"
).forEach(element => {
  observer.observe(element);
});


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 180;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});


// =====================================
// BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
  new Date().getFullYear();

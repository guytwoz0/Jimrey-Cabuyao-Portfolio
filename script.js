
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
        description: "I am interested in learning how to create and design websites. I want to improve my knowledge of HTML, CSS, and other web development technologies."
    },
    {
        icon: "🎨",
        name: "Creative Design",
        description: "I enjoy creating visual designs, editing images, and combining colors, shapes, and text to produce attractive and meaningful designs."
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
        description: "I can share my thoughts and ideas with others, listen to different opinions, and work with people through teamwork and cooperation."
    },
    {
        icon: "🌱",
        name: "Adaptability",
        description: "Learning new things and embracing challenges."
    }
];


// 2. PROJECTS
// Copy an item to add another project.
// Use an image URL in the image field if you want a project photo.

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
        description: "Graduated from S. Duterte Elementary School with Honors.",
        year: "2015–2016"
    },
    {
        icon: "📜",
        title: "Certificate of Completion",
        description: "Graduated from Carmen National High School – NC II Holder.",
        year: "2023–2024"
    }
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
// DISPLAY PROJECTS
// =====================================

const projectsList = document.getElementById("projectsList");

projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    const imageContent = project.image
        ? `<img src="${project.image}" alt="${project.title}">`
        : project.icon;

    card.innerHTML = `
        <div class="project-image ${project.color}">
            ${imageContent}
        </div>

        <div class="project-info">
            <span class="project-category">${project.category}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}" class="project-link">Learn More ↗</a>
        </div>
    `;

    projectsList.appendChild(card);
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

        <div class="achievement-info">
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
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-link, .nav-contact").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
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

// Also observe cards created by JavaScript.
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

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        }
    });
}, {
    threshold: 0.2,
    rootMargin: "-80px 0px -40% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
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

console.log("Dreamspace portfolio is ready!");

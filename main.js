const projects = [
    {
        title: "Portfolio Project",
        description: "A responsive personal portfolio built from scratch using HTML, CSS, and Vanilla JavaScript. Features a dynamic theme switcher and mobile navigation menu.",
        imageUrl: "images/code.jpeg",
        liveUrl: "#",
        codeUrl: "#"
    },
    {
        title: "E-Commerce Website Concept",
        description: "A concept design and front-end implementation for an e-commerce platform. Focused on a clean UI, responsive product grids, and a streamlined layout.",
        imageUrl: "images/laptop.jpeg",
        liveUrl: "#",
        codeUrl: "#"
    },
    {
        title: "Task Management App",
        description: "A client-side task management application built with vanilla JavaScript. Allows users to add, edit, delete, and mark tasks as complete.",
        imageUrl: "images/technology.jpeg",
        liveUrl: "#",
        codeUrl: "#"
    }
];

const themeToggle = document.querySelector('#theme-toggle');
const htmlElement = document.documentElement;
const projectsContainer = document.querySelector('.projects-container');
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');

const renderProjects = () => {
    if (!projectsContainer) return;
    let allProjectsHTML = '';
    projects.forEach(project => {
        const projectCardHTML = `
        <div class="project-card">
          <div class="project-image-container">
            <img 
              src="${project.imageUrl}" 
              alt="Screenshot of the ${project.title} project" 
              class="project-image"
            >
          </div>
          <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <div class="project-links">
            <a 
              href="${project.liveUrl}" 
              class="btn" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
            <a 
              href="${project.codeUrl}" 
              class="btn btn-secondary" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              View Code
            </a>
          </div>
        </div>
        `;
        allProjectsHTML += projectCardHTML;
    });
    projectsContainer.innerHTML = allProjectsHTML;
};

const setupMobileMenu = () => {
    if (!menuToggle || !navMenu) return;

    const toggleMenu = (open) => {
        const shouldOpen = open !== undefined ? open : !navMenu.classList.contains('active');
        menuToggle.classList.toggle('active', shouldOpen);
        navMenu.classList.toggle('active', shouldOpen);
        menuToggle.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    };

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking navigation links
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMenu(false);
        });
    });

    // Close menu when clicking outside header
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            toggleMenu(false);
        }
    });

    // Close menu on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            toggleMenu(false);
        }
    });
};

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    setupMobileMenu();

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const formData = new FormData(contactForm);
            const submitButton = contactForm.querySelector('button[type="submit"]');
            
            formStatus.innerHTML = 'Sending...';
            formStatus.className = 'info'; 
            formStatus.style.display = 'block';
            submitButton.disabled = true;

            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    formStatus.innerHTML = "Thank you! Your message has been sent.";
                    formStatus.className = 'success';
                    contactForm.reset();
                } else {
                    response.json().then(data => {
                        if (data && Object.hasOwn(data, 'errors')) {
                            formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                        } else {
                            formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";
                        }
                        formStatus.className = 'error';
                    });
                }
            }).catch(() => {
                formStatus.innerHTML = "Oops! A network error occurred. Please check your connection and try again.";
                formStatus.className = 'error';
            }).finally(() => {
                submitButton.disabled = false;
            });
        });
    }
});

// Theme switcher logic
if (themeToggle) {
    themeToggle.addEventListener('change', () => {
        const newTheme = themeToggle.checked ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Load saved theme on initialization
(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        if (themeToggle && savedTheme === 'dark') {
            themeToggle.checked = true;
        }
    }
})();

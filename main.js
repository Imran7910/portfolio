const projects=[
    {
        title:"portfolio Project",
        diescrition:"A Responsive personal portfolio built from scracht using HTML,CSS,and vanilla javascrript. Fatures a dynamic theme switcherand is populated by a Javascript data structure.",
        imageUrl:"images\code.jpeg",
        liveUrl:"url",
        codeUrl:"github repo"
    },
    {
        title:"E-commerce Website Concept",
        diescrition:"A concept design and front-end implementation for an e-commerce platform. Focused on a clean UI, responsive product grids, and a streamlined checkout process using modern CSS techniques.",
        imageUrl:"",
        liveUrl:"url",
        codeUrl:"github repo"
    },
    {
        title:"Task Management App",
        diescrition:"A client-side task management application built with vanilla JavaScript. Allows users to add, edit, delete, and mark tasks as complete, with all data saved to localStorage.",
        imageUrl:"images\code.jpeg",
        liveUrl:"url",
        codeUrl:"github repo"
    }
];
const themeToggle=document.querySelector('#theme-toggle');
const htmlElement = document.documentElement;
const projectsContainer=document.querySelector('.projects-container');
const renderProjects=() => {
  let allProjectsHTML='';
    projects.forEach(project =>{
        const projectCardHTML = `
        <div class="project-card">
        <div class="project-image-container">
          <img 
          src="${project.imageUrl}>"
          alt="Screenshot of the ${project.title} project"
          class="project-image">
        </div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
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
        </div>
        `;
        allProjectsHTML += projectCardHTML;
    });
    projectsContainer.innerHTML=allProjectsHTML;
};
const contactForm=document.querySelector('#contact-form');
const formStatus=document.querySelector('form-status');
document.addEventListener('DOMContentLoaded', () => {
renderProjects();
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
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
            if (Object.hasOwn(data, 'errors')) {
              formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");
            } else {
              formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";
            }
            formStatus.className = 'error';
          })
        }
      }).catch(error => {
        formStatus.innerHTML = "Oops! A network error occurred. Please check your connection and try again.";
        formStatus.className = 'error';
      }).finally(() => {
        submitButton.disabled = false;
      });
    });
  }
});
});
themeToggle.addEventListener('click', () => {
    const newTheme= themeToggle.checked ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme',newTheme);
      const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
      themeToggle.checked = true;
    }
  }
});
(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
      themeToggle.checked = true;
    }
  }
})();
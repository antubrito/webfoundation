
const projects = [

  {
    image: "./img/project.png",
    title: "AI Medical Assistant",
    description: "An intelligent healthcare platform designed to support medical professionals by organizing patient information, assisting with clinical documentation, and improving daily workflows."
  },
  {
    image: "./img/project2.png",
    title: "AI Accountant Assistant",
    description: "An intelligent financial platform designed to support accounting professionals by automating financial records, organizing transactions, analyzing expenses, and simplifying daily accounting tasks."
  },
  {
    image: "./img/project3.png",
    title: "AI Music Assistant",
    description: "An intelligent music platform designed to support musicians by generating creative ideas, organizing musical projects, assisting with composition, and enhancing the music production process."
  },
  {
    image: "./img/project4.png",
    title: "AI Architect Assistant",
    description: "An intelligent architectural platform designed to support architects by developing design concepts, organizing project information, visualizing building ideas, and improving architectural workflows."
  }

]





function toggleMenu() {

  const menu = document.getElementById("menu"); /* obtiene el elemento del menú por su id */

  menu.classList.toggle("active"); /*toggle significa alternar (poner o quitar).*/

}

function displayProjects(projectList = projects) {

  const projectDiv = document.getElementById("container_project");

  if (!projectDiv) return;

  if (projectList.length === 0) {
    projectDiv.innerHTML = "<p>No projects found.</p>";
    return;
  }

  let html = "";


  projectList.forEach(project => {

    html += `
      <article class="project-card">

        <h3>${project.title}</h3>

        <img
          class="projectImg"
          src="${project.image}"
          alt="${project.title}"
          loading="lazy"
        >

        <p>${project.description}</p>

        <button class="btn" type="button">
          View Project →
        </button>

      </article>
    `;

  });

  projectDiv.innerHTML = html;


}




/********  Search en el input   **************************** */


const searchInput = document.getElementById("search");

function searchProjects() {

  const value = searchInput.value.toLowerCase().trim(); /* pomne todo en minuscula*/

  // Si no hay búsqueda, mostrar todos los proyectos
  if (value === "") {
    displayProjects();
    return;
  }


  // Buscar por título y descripción
  const filteredProjects = projects.filter(project => {

    return project.title.toLowerCase().includes(value) ||
      project.description.toLowerCase().includes(value);

  });

  displayProjects(filteredProjects);


}

// Escuchar cuando el usuario escribe
searchInput.addEventListener("input", searchProjects);

// Mostrar todos los proyectos al iniciar
window.addEventListener("load", () => displayProjects());

// Permitir que el HTML acceda a la función
window.searchProjects = searchProjects;

// Mostrar proyectos inmediatamente
displayProjects();








/* 
<article class="project-card">


          <h2>AI Medical Assistant</h2>
          <img class="projectImg" src="./img/project.png " alt="AI Health Assistant project">


          <p>
            An intelligent healthcare platform designed to
            support medical professionals by organizing
            patient information, assisting with clinical
            documentation, and improving daily workflows.
          </p>
          <button class="btn" type="button">
            View Project →
          </button>


        </article>

        <article class="project-card">


          <h2>AI Medical Assistant</h2>
          <img class="projectImg" src="./img/project.png " alt="AI Health Assistant project">


          <p>
            An intelligent healthcare platform designed to
            support medical professionals by organizing
            patient information, assisting with clinical
            documentation, and improving daily workflows.
          </p>
          <button class="btn" type="button">
            View Project →
          </button>


        </article>
        <article class="project-card">

          <h2>AI Medical Assistant</h2>

          <img class="projectImg" src="./img/project.png " alt="AI Health Assistant project">


          <p>
            An intelligent healthcare platform designed to
            support medical professionals by organizing
            patient information, assisting with clinical
            documentation, and improving daily workflows.
          </p>
          <button class="btn" type="button">
            View Project →
          </button>


        </article>
        <article class="project-card">


          <h2>AI Medical Assistant</h2>
          <img class="projectImg" src="./img/project.png " alt="AI Health Assistant project">


          <p>
            An intelligent healthcare platform designed to
            support medical professionals by organizing
            patient information, assisting with clinical
            documentation, and improving daily workflows.
          </p>
          <button class="btn" type="button">
            View Project →
          </button>


        </article>
 */

const projectButtons = document.querySelectorAll('.project-btn');
const projectDetails = document.getElementById('project-details');

const projects = {
  weather: {
    title: "Weather App",
    description: "Interactive weather app using OpenWeatherMap API and React. Shows current weather and 5-day forecast.",
    link: "https://mahshidaryan-debug.github.io/frontend-projects/weather-app/wheather.html"
  },

  todo: {
    title: "Todo App",
    description: "A simple todo list app to track tasks. Built with React and localStorage.",
    link: "https://mahshidaryan-debug.github.io/frontend-projects/todo-app/todo.html"
  }
};

projectButtons.forEach(button => {
  button.addEventListener('click', () => {
    projectButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    projectDetails.classList.remove('show');
    setTimeout(() => {
      const project = projects[button.dataset.project];
      projectDetails.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank">View Project</a>
      `;
      projectDetails.classList.add('show');
    }, 200);
  });
});

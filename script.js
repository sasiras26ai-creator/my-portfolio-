document.getElementById("year").textContent = new Date().getFullYear();

const projects = document.querySelectorAll(".project");

projects.forEach((project) => {
  project.addEventListener("pointermove", (event) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = project.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    project.style.setProperty("--mouse-x", `${x}px`);
    project.style.setProperty("--mouse-y", `${y}px`);
  });
});

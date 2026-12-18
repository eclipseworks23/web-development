// ---------- Dark mode ----------
const themeButton = document.getElementById("theme-toggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

setTheme(localStorage.getItem("theme") || "light");

themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  localStorage.setItem("theme", next); // remember the choice
});

// ---------- Projects ----------
const projects = [
  {
    title: "Face Recognition Attendance System",
    meta: "Final-year major project, team of 4",
    description: "A web app that takes class attendance from a live camera or a photo of the class. It finds each face, matches it to the registered students and fills in the register.",
    tools: "Next.js, Flask, OpenCV, FaceNet512",
    image: "https://raw.githubusercontent.com/eclipseworks23/attendance-face-recognition/main/docs/screenshots/landing.png",
    links: [
      { text: "View code", url: "https://github.com/eclipseworks23/attendance-face-recognition" },
      { text: "Demo screenshots", url: "https://github.com/eclipseworks23/attendance-face-recognition#screenshots" }
    ]
  },
  {
    title: "Smart Water Tank",
    meta: "IoT project",
    description: "An ESP32 and an ultrasonic sensor measure the water level and control a small pump. The readings are shown on a live web dashboard.",
    tools: "ESP32, Python, Flask, SQLite, Chart.js",
    links: []
  }
];

function addText(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function createProject(project) {
  const article = document.createElement("article");
  article.className = "project";
  addText(article, "h3", project.title);
  addText(article, "p", project.meta, "meta");
  addText(article, "p", project.description);
  addText(article, "p", `Built with: ${project.tools}`);

  if (project.links.length > 0) {
    const links = addText(article, "p", "", "project-links");
    project.links.forEach((link) => {
      addText(links, "a", link.text).href = link.url;
    });
  }

  if (project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `Screenshot of ${project.title}`;
    image.width = 1280;
    image.height = 800;
    article.append(image);
  }
  return article;
}

document.getElementById("project-list").append(...projects.map(createProject));

// ---------- Contact form ----------
const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

function showStatus(text, isError) {
  statusText.textContent = text;
  statusText.classList.toggle("error", isError);
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const data = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    message: form.elements.message.value.trim()
  };

  if (!data.name || !data.email || !data.message) {
    return showStatus("Please fill in all three fields.", true);
  }
  if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    return showStatus("Please enter a valid email address.", true);
  }

  // Open the visitor's email app with the message filled in
  const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
  const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`);
  window.location.href = `mailto:eclipseworks23@gmail.com?subject=${subject}&body=${body}`;
  showStatus("Your email app should open now. Press Send there to finish.", false);
});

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
const projectList = document.getElementById("project-list");

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

async function loadProjects() {
  try {
    // Use the Express API. On GitHub Pages there is no server, so read the file.
    const projects = await getJson("api/projects").catch(() => getJson("projects.json"));
    projectList.replaceChildren(...projects.map(createProject));
  } catch (error) {
    projectList.textContent = "Projects could not be loaded. Please refresh the page.";
  }
}

function createProject(project) {
  const article = document.createElement("article");
  article.className = "project";

  const title = document.createElement("h3");
  title.textContent = project.title;
  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = project.meta;
  const description = document.createElement("p");
  description.textContent = project.description;
  article.append(title, meta, description);

  if (project.link) {
    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = `View ${project.title} code`;
    article.append(link);
  }
  return article;
}

loadProjects();

// ---------- Contact form ----------
const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

function showStatus(text, isError) {
  statusText.textContent = text;
  statusText.classList.toggle("error", isError);
}

form.addEventListener("submit", async (event) => {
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

  const button = form.querySelector("button");
  button.disabled = true;
  showStatus("Sending...", false);

  try {
    const response = await fetch("api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error("Message was not saved");
    form.reset();
    showStatus("Message sent. Thank you!", false);
  } catch (error) {
    showStatus("Message not sent. Please use the Email link below instead.", true);
  } finally {
    button.disabled = false;
  }
});

const elements = document.querySelectorAll(".animate");

function reveal() {
    let windowHeight = window.innerHeight;

    elements.forEach(el => {
        let top = el.getBoundingClientRect().top;

        if (top < windowHeight - 50) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();

fetch("https://api.github.com/users/YOUR_GITHUB_USERNAME/repos")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("github-projects");

    data.slice(0, 6).forEach(repo => {
      const card = document.createElement("div");
      card.className = "project-card animate";

      card.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description provided"}</p>
        <a href="${repo.html_url}" target="_blank" class="project-btn">
          View Repository
        </a>
      `;

      container.appendChild(card);
    });
  });

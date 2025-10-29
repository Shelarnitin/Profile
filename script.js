// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Projects data
const projects = [
  {
    title: "Weather Info App",
    desc: "Simple app to fetch and display weather details.",
    link: "#"
  },
  {
    title: "Shopping Cart",
    desc: "Basic e-commerce functionality with add/remove cart.",
    link: "#"
  },
  {
    title: "Quiz Project (JS)",
    desc: "10-question interactive quiz app.",
    link: "#"
  },
  {
    title: "Monthly Expense Tracker",
    desc: "Tool to record and manage expenses.",
    link: "#"
  }
];

// Render projects
const container = document.getElementById("projects-list");
projects.forEach(p => {
  const card = document.createElement("div");
  card.className = "p-6 bg-gray-900 rounded-lg shadow hover:shadow-xl transition";
  card.innerHTML = `
    <h4 class="text-lg font-semibold text-white">${p.title}</h4>
    <p class="mt-2 text-sm text-gray-400">${p.desc}</p>
    <div class="mt-4">
      <a href="${p.link}" class="px-3 py-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded text-white text-sm">View</a>
    </div>
  `;
  container.appendChild(card);
});

// Contact form dummy handler
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your message has been submitted.");
});

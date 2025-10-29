// script.js

const backendURL = "https://newsbuddy-backend.onrender.com";

// Fetch and display news from backend
async function fetchNews() {
  const container = document.getElementById("news-container");
  container.innerHTML = "<p>Loading news...</p>";

  try {
    const res = await fetch(`${backendURL}/news`);
    if (!res.ok) throw new Error("Failed to fetch news");

    const news = await res.json();
    container.innerHTML = "";

    news.forEach(article => {
      const card = document.createElement("div");
      card.className = "news-card";
      card.innerHTML = `
        <img src="${article.image || 'https://via.placeholder.com/300x180'}" alt="news image">
        <h3>${article.title}</h3>
        <p>${article.simplified}</p>
        <a href="${article.url}" target="_blank">Read more →</a>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error("Error fetching news:", err);
    container.innerHTML = "<p>❌ Unable to load news. Please try again later.</p>";
  }
}

// Load news when the page opens
fetchNews();

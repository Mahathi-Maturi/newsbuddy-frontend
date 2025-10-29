import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get("https://newsbuddy-backend.onrender.com/news");
        setNews(res.data);
      } catch (err) {
        console.error("Error fetching news:", err);
        setError("Failed to load news.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) return <p>Loading news...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>📰 Latest News</h1>
      {news.length === 0 ? (
        <p>No news available.</p>
      ) : (
        <div>
          {news.map((article, index) => (
            <div
              key={index}
              style={{
                marginBottom: "20px",
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: "8px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              {article.url && (
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  Read more →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;

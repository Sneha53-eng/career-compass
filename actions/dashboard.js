"use client";

import React, { useEffect, useState } from "react";

// Career Roadmap Component
function CareerRoadmap() {
  const roadmapData = [
    {
      role: "Data Analyst",
      steps: [
        "Learn Excel and SQL basics",
        "Understand data visualization tools (Tableau, Power BI)",
        "Learn Python or R for data analysis",
        "Practice with real datasets",
        "Build a portfolio with projects",
      ],
      videoLink: "https://youtu.be/PSNXoAs2FtQ?si=auXkF9-Oi--P1tYF",
    },
  ];

  return (
    <div className="p-6 bg-gray-100 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Career Roadmap</h2>
      {roadmapData.map((item, idx) => (
        <div
          key={idx}
          className="mb-6 border p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold mb-2 text-gray-900">{item.role}</h3>
          <ol className="list-decimal list-inside mb-4 text-gray-700">
            {item.steps.map((step, stepIdx) => (
              <li key={stepIdx}>{step}</li>
            ))}
          </ol>
          <a
            href={item.videoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Learn
          </a>
        </div>
      ))}
    </div>
  );
}

// Dashboard Page
export default function DashboardPage() {
  const [news, setNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);

  // Fetch IT News
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/top-headlines?category=technology&language=en&apiKey=${process.env.NEXT_PUBLIC_NEWS_API_KEY}`
        );
        const data = await res.json();
        setNews(data.articles || []);
      } catch (err) {
        console.error("Error fetching news:", err);
        setNews([]);
      } finally {
        setLoadingNews(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Latest IT News</h1>

      {loadingNews ? (
        <p>Loading news...</p>
      ) : news.length === 0 ? (
        <p>No news available</p>
      ) : (
        news.map((item, idx) => (
          <div
            key={idx}
            className="mb-6 p-4 border rounded-lg bg-white shadow-md hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
            <p className="mt-2 text-gray-700">{item.description}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-blue-600 hover:underline"
            >
              Read More
            </a>
          </div>
        ))
      )}

      {/* Career Roadmap */}
      <CareerRoadmap />
    </div>
  );
}
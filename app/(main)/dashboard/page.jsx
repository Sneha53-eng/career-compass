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

     {
      role: "Frontend Developer",
      steps: [
        "Learn HTML, CSS, and JavaScript fundamentals",
        "Master React.js and/or Vue.js for modern frontend",
        "Understand responsive design & CSS frameworks (Tailwind, Bootstrap)",
        "Learn state management tools (Redux, Zustand, Vuex)",
        "Practice building real-world UI projects and clones",
        "Understand web performance optimization & accessibility",
      ],
      videoLink: "https://youtu.be/kUJPZbUPqro?si=LOm5-dAqWYbRf-Pd",
    },
    {
      role: "Backend Developer",
      steps: [
        "Learn server-side programming (Node.js, Express, Django, or Flask)",
        "Master databases: SQL (PostgreSQL, MySQL) and NoSQL (MongoDB)",
        "Understand RESTful API design and GraphQL basics",
        "Implement authentication & security best practices",
        "Practice building real-world backend projects",
        "Deploy apps on cloud platforms (AWS, Heroku, Vercel)",
      ],
      videoLink: "https://youtu.be/9BD9eK9VqXA?si=23Wj0wQOJpmEHQMm",
    },
    {
      role: "Full-Stack Developer",
      steps: [
        "Combine frontend and backend skills (React + Node/Express)",
        "Master relational and NoSQL databases",
        "Learn API integration, authentication, and state management",
        "Understand cloud deployment & CI/CD pipelines",
        "Practice building end-to-end projects",
        "Create a professional portfolio showcasing full-stack apps",
      ],
      videoLink: "https://youtu.be/LzMnsfqjzkA?si=xTIbGg8xkusCaOQc",
    },
   

  ];

  return (
    <div className="p-6 bg-gray-900 rounded-lg shadow-lg mt-12">
      <h2 className="text-2xl font-bold mb-4 text-white border-b pb-2">Career Roadmap</h2>
      {roadmapData.map((item, idx) => (
        <div
          key={idx}
          className="mb-6 p-5 rounded-lg bg-gray-800 shadow-md hover:shadow-xl transition"
        >
          <h3 className="text-xl font-semibold mb-3 text-white">{item.role}</h3>
          <ol className="list-decimal list-inside mb-4 text-gray-300">
            {item.steps.map((step, stepIdx) => (
              <li key={stepIdx} className="mb-1">{step}</li>
            ))}
          </ol>
          <a
            href={item.videoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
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
    <div className="p-6 bg-gray-950 min-h-screen text-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-white border-b pb-2">Latest IT News</h1>

      {loadingNews ? (
        <p>Loading news...</p>
      ) : news.length === 0 ? (
        <p>No news available</p>
      ) : (
        news.map((item, idx) => (
          <div
            key={idx}
            className="mb-6 p-5 rounded-lg bg-gray-800 shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-gray-300">{item.description}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-blue-400 hover:underline font-medium"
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
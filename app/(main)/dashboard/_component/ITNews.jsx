"use client";

import { useEffect, useState } from "react";

export default function ITNews() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch("/api/it-news") // replace with your API endpoint
      .then((res) => res.json())
      .then((data) => setNews(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Latest IT News</h2>

      <div className="grid md:grid-cols-3 gap-4">
        {news.map((item, index) => (
          <div
            key={index}
            className="border p-4 rounded-lg shadow hover:shadow-lg"
          >
            <h3 className="font-bold">{item.title}</h3>

            <p className="text-sm text-gray-600 mt-2">
              {item.description}
            </p>

            <a
              href={item.url}
              target="_blank"
              className="text-blue-500 mt-3 block"
            >
              Read More →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
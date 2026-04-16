"use client";

import { useEffect, useState } from "react";

const roadmaps = {
  "Data Science": [
    "Python",
    "Statistics",
    "Data Cleaning",
    "Machine Learning",
    "Deep Learning",
  ],

  "Web Development": [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
  ],

  AI: [
    "Python",
    "Linear Algebra",
    "Machine Learning",
    "Neural Networks",
    "Deep Learning",
  ],

  Cybersecurity: [
    "Networking",
    "Linux",
    "Security Basics",
    "Ethical Hacking",
    "Penetration Testing",
  ],

  Cloud: [
    "Linux",
    "Networking",
    "AWS / Azure",
    "Docker",
    "Kubernetes",
  ],
};

const youtubeCourses = {
  "Data Science":
    "https://www.youtube.com/watch?v=ua-CiDNNj30",

  "Web Development":
    "https://www.youtube.com/watch?v=nu_pCVPKzTk",

  AI:
    "https://www.youtube.com/watch?v=aircAruvnKk",

  Cybersecurity:
    "https://www.youtube.com/watch?v=U_P23SqJaDc",

  Cloud:
    "https://www.youtube.com/watch?v=3hLmDS179YE",
};

export default function SkillDetails({ skill }) {
  const [wiki, setWiki] = useState("");

  useEffect(() => {
    if (!skill) return;

    fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${skill}`
    )
      .then((res) => res.json())
      .then((data) => setWiki(data.extract))
      .catch(() => setWiki("No information found"));
  }, [skill]);

  if (!skill) return null;

  return (
    <div className="border rounded-lg p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">{skill}</h2>

      {/* Wikipedia */}
      <h3 className="font-semibold">About</h3>
      <p className="text-gray-700 mb-4">{wiki}</p>

      {/* Roadmap */}
      <h3 className="font-semibold">Roadmap</h3>

      <ul className="list-disc ml-6 mb-4">
        {roadmaps[skill]?.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ul>

      {/* Learn Button */}
      <a
        href={youtubeCourses[skill]}
        target="_blank"
      >
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Learn Course
        </button>
      </a>
    </div>
  );
}
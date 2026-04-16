"use client";

import { useState } from "react";
import ITNews from "./ITNews";
import SkillCard from "./SkillCard";
import SkillDetails from "./SkillDetails";

const skills = [
  "Data Science",
  "Web Development",
  "AI",
  "Cybersecurity",
  "Cloud",
];

export default function DashboardView() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <div className="space-y-10">

      {/* IT NEWS */}
      <ITNews />

      {/* SKILLS */}
      <div>
        <h2 className="text-2xl font-bold mb-4">
          Explore Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <SkillCard
              key={skill}
              skill={skill}
              onSelect={setSelectedSkill}
            />
          ))}
        </div>
      </div>

      {/* SKILL DETAILS */}
      <SkillDetails skill={selectedSkill} />

    </div>
  );
}
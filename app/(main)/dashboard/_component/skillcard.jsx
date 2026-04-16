"use client";

export default function SkillCard({ skill, onSelect }) {
  return (
    <div
      onClick={() => onSelect(skill)}
      className="cursor-pointer border rounded-xl p-6 text-center hover:shadow-lg transition"
    >
      <h2 className="text-xl font-bold">{skill}</h2>
    </div>
  );
}
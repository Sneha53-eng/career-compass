"use client";

export default function Question({ question, options, selected, onSelect }) {
  return (
    <div className="w-full bg-gray-800 rounded-xl p-8 my-6 flex flex-col gap-4">
      <h2 className="text-2xl font-semibold mb-4">{question}</h2>
      <div className="flex flex-col gap-4">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(opt)}
            className={`w-full py-4 rounded-xl border border-gray-600 text-left px-4 transition
              ${selected === opt ? "bg-blue-600 text-white" : "hover:bg-gray-700"}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
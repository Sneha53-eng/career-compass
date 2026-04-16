"use client"; // ✅ MUST be at the very top

export default function AptitudeLayout({ children }) {
  return (
    <div style={{ padding: "20px" }} className="bg-gray-900 text-white min-h-screen">
      <div className="overflow-hidden whitespace-nowrap border-b-4 border-blue-500 py-2">
        <h2 className="inline-block font-extrabold text-4xl animate-marquee">
          Placement Aptitude Test
        </h2>
      </div>
      <div className="mt-6">
        {children}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </div>
  );
}
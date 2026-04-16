import AptitudeTest from "./components/AptitudeTest";

export default function AptitudePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">
      <h1 className="text-6xl md:text-7xl font-extrabold mb-12 text-blue-500 text-center drop-shadow-lg">
        Aptitude Test
      </h1>

      <AptitudeTest />
    </div>
  );
}
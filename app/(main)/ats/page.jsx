import ATSChecker from "./components/ats-checker";

export const metadata = {
  title: "ATS Intelligence | Career Coach",
  description: "Professional Resume Analysis",
};

export default function ATSPage() {
  return (
    <main className="min-h-screen bg-[#050505] w-full">
      <div className="w-full px-6">
        <ATSChecker />
      </div>
    </main>
  );
}
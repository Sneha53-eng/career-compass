"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { checkATSScore } from "@/actions/ats";

export default function ATSChecker() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const router = useRouter();

  const handleAutoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await checkATSScore(formData);
      if (response.success) setResult(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8">
      
      {/* Header Area */}
      <header className="mb-10 flex justify-between items-end border-b border-gray-900 pb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic text-white">ATS Report</h1>
          <p className="text-gray-500 text-[9px] font-mono mt-1 tracking-[0.3em]">ENGINE: NEURAL-PARSER </p>
        </div>
        {result && (
          <button 
            onClick={handleReset}
            className="text-[10px] font-bold tracking-widest text-gray-500 hover:text-white border border-gray-800 px-6 py-2 rounded-full transition-all bg-[#0a0a0a]"
          >
            FLUSH & RE-SCAN
          </button>
        )}
      </header>

      {!result ? (
        <div className="relative border border-gray-800 rounded-[2rem] h-96 flex flex-col items-center justify-center bg-[#0a0a0a] group hover:border-blue-600/30 transition-all duration-700 overflow-hidden">
          {loading ? (
            <div className="text-center">
              <div className="w-12 h-12 border border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <p className="text-xs font-mono text-blue-500 animate-pulse uppercase tracking-widest">Compiling Analysis...</p>
            </div>
          ) : (
            <>
              <input type="file" onChange={handleAutoUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" accept=".pdf" />
              <div className="text-center group-hover:scale-105 transition-all duration-700">
                {/* Professional SVG Icon instead of Emoji */}
                <svg className="w-16 h-16 text-gray-700 mb-6 mx-auto group-hover:text-blue-600 transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h2 className="text-xl font-bold tracking-tight text-white">Upload your resume</h2>
                <p className="text-gray-600 text-[10px] mt-2 font-mono uppercase tracking-widest">Standard PDF Processing Only</p>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Score Module */}
            <div className="lg:col-span-4 bg-[#0d0d0d] border border-gray-800 rounded-[2rem] p-12 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-600 to-transparent"></div>
              <p className="text-[9px] font-mono text-gray-600 uppercase tracking-widest mb-4">Compatibility Index</p>
              <div className="text-9xl font-black italic text-white leading-none">
                {result.score}<span className="text-blue-600 text-5xl">%</span>
              </div>
            </div>

            {/* Pros & Cons Modules */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#0d0d0d] p-10 rounded-[2rem] border border-gray-800">
                <h3 className="text-emerald-500 font-bold text-[9px] uppercase tracking-[0.3em] mb-8 border-b border-emerald-900/30 pb-4">
                  Positive Indicators
                </h3>
                <ul className="space-y-6">
                  {result.pros.map((p, i) => (
                    <li key={i} className="text-sm text-gray-400 leading-snug flex gap-4">
                      <span className="text-emerald-900 font-mono text-[10px]">0{i+1}</span> {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0d0d0d] p-10 rounded-[2rem] border border-gray-800">
                <h3 className="text-red-500 font-bold text-[9px] uppercase tracking-[0.3em] mb-8 border-b border-red-900/30 pb-4">
                  Strategic Gaps
                </h3>
                <ul className="space-y-6">
                  {result.cons.map((c, i) => (
                    <li key={i} className="text-sm text-gray-400 leading-snug flex gap-4">
                      <span className="text-red-900 font-mono text-[10px]">0{i+1}</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Senior Level Execution Plan */}
          <div className="bg-[#111] border border-gray-800 p-12 rounded-[2.5rem]">
            <h3 className="text-blue-500 font-black text-2xl mb-10 italic tracking-tighter uppercase">Strategic Execution Plan</h3>
            <div className="grid md:grid-cols-2 gap-12">
              {result.improvements.map((imp, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <span className="bg-blue-600/10 text-blue-500 w-10 h-10 rounded-lg flex items-center justify-center font-black text-xs shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {i+1}
                  </span>
                  <p className="text-sm text-gray-300 leading-relaxed font-medium pt-2">{imp}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col md:flex-row gap-6 pt-6">
            
            <button 
              onClick={() => router.push("/onboarding")}
              className="flex-[1.5] bg-white hover:bg-gray-200 text-black font-black py-6 rounded-2xl transition-all uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-white/5"
            >
              IT Section 
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
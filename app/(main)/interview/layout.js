// app/(main)/interview/layout.js
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Voice Interview - Main",
  description: "Real-time voice interview and assessment platform",
};

export default function InterviewLayout({ children }) {
  return (
    <main
      className={`${inter.className} bg-[#0a0a0b] min-h-screen flex flex-col text-white p-6 sm:p-8 md:p-12`}
    >
      {children}
    </main>
  );
}
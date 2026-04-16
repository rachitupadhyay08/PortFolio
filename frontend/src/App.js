import { useEffect, useState } from "react";
import hack1 from "./assets/hack1.png";
import hack2 from "./assets/hack2.png";
import hack3 from "./assets/hack3.png";

export default function App() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6">

        {/* HERO */}
        <section className="h-screen flex flex-col justify-center items-center text-center">
          <h1 className="text-5xl font-bold mb-4">Rachit Upadhyay</h1>

          <p className="text-lg text-gray-300 mb-4">
            Software Engineer | DSA | Full Stack | Machine Learning
          </p>

          <p className="max-w-2xl text-gray-400 mb-6">
            Computer Science undergraduate specializing in AIML & IoT, with strong
            problem-solving skills and a solid foundation in Data Structures and Algorithms.
            Experienced in building scalable full-stack applications and backend systems
            using modern technologies. Passionate about solving real-world problems through
            efficient system design and intelligent machine learning solutions.
          </p>

          <div className="flex gap-4">
            <a href="/resume.pdf" className="px-5 py-2 bg-white text-black rounded-lg">
              Resume
            </a>
            <a href="https://github.com/rachitupadhyay08" className="px-5 py-2 border border-white rounded-lg">
              GitHub
            </a>
          </div>
        </section>

        {/* STATS */}
        {stats && (
          <section className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-16">
            <div className="bg-gray-800 p-6 rounded-xl">
              <p className="text-2xl font-bold">{stats.leetcode}+</p>
              <p className="text-gray-400">LeetCode</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <p className="text-2xl font-bold">{stats.codeforces}</p>
              <p className="text-gray-400">Codeforces</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <p className="text-2xl font-bold">8.1</p>
              <p className="text-gray-400">CGPA</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <p className="text-2xl font-bold">2+</p>
              <p className="text-gray-400">Projects</p>
            </div>
          </section>
        )}

        {/* PROJECTS */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>

          <div className="space-y-10">

            {/* HackLens */}
            <div className="bg-gray-800 p-6 rounded-xl">
              <div className="flex justify-between">
                <h3 className="text-xl font-semibold">HackLens</h3>
                <a href="https://github.com/ompandey21/HackLens/tree/rachit" className="underline text-sm">
                  GitHub
                </a>
              </div>

              <p className="mt-3 text-gray-300">
                AI-powered hackathon evaluation platform that automates judging by analyzing PPT submissions
                and executing code securely.
              </p>

              <ul className="mt-4 list-disc ml-5 text-gray-400 text-sm space-y-1">
                <li>Built using React, FastAPI, MongoDB</li>
                <li>Implemented JWT authentication</li>
                <li>Used Docker sandbox for secure execution</li>
                <li>Designed scalable backend APIs</li>
              </ul>

              {/* HackLens Images */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <img src={hack1} alt="HackLens screenshot 1" className="rounded-lg shadow-md hover:scale-105 transition-transform duration-300 object-cover w-full h-auto" />
                <img src={hack2} alt="HackLens screenshot 2" className="rounded-lg shadow-md hover:scale-105 transition-transform duration-300 object-cover w-full h-auto" />
                <img src={hack3} alt="HackLens screenshot 3" className="rounded-lg shadow-md hover:scale-105 transition-transform duration-300 object-cover w-full h-auto" />
              </div>
            </div>

            {/* Pollution Analyzer */}
            <div className="bg-gray-800 p-6 rounded-xl">
              <h3 className="text-xl font-semibold">Pollution Analyzer</h3>

              <p className="mt-3 text-gray-300">
                IoT-based system to detect hazardous gas leaks in real-time using sensor data.
              </p>

              <ul className="mt-4 list-disc ml-5 text-gray-400 text-sm space-y-1">
                <li>Used ESP32 with MQ-135 and MQ-6 sensors</li>
                <li>Implemented real-time monitoring</li>
                <li>Threshold-based alert system</li>
                <li>Sensor calibration for better accuracy</li>
              </ul>
            </div>

          </div>
        </section>
        {/* CODING PROFILES */}
<section className="mb-20 text-center">
  <h2 className="text-3xl font-bold mb-6">Coding Profiles</h2>

  <p className="text-gray-400 mb-4">
    Consistent problem solving across competitive programming platforms
  </p>

  <div className="flex justify-center gap-8">

    <a 
      href="https://leetcode.com/u/rachit0812/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-gray-800 px-6 py-4 rounded-xl hover:bg-gray-700 transition"
    >
      <p className="text-lg font-semibold">LeetCode</p>
      <p className="text-sm text-gray-400">350+ Problems Solved</p>
    </a>

    <a 
      href="https://codeforces.com/profile/rachit0812" 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-gray-800 px-6 py-4 rounded-xl hover:bg-gray-700 transition"
    >
      <p className="text-lg font-semibold">Codeforces</p>
      <p className="text-sm text-gray-400">Max Rating: 1091</p>
    </a>

  </div>
</section>

        {/* CONTACT */}
        <section className="text-center pb-20">
          <h2 className="text-3xl font-bold mb-6">Contact</h2>

          <div className="flex justify-center gap-6 text-sm">
            <a href="mailto:rachitupadhyay2601@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/rachit-upadhyay-2b111426b/">LinkedIn</a>
            <a href="https://github.com/rachitupadhyay08">GitHub</a>
          </div>
        </section>

      </div>
    </div>
  );
}
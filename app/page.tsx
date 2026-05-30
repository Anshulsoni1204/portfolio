"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPython,
  FaJava,
  FaDatabase,
} from "react-icons/fa";

import {
  SiTensorflow,
  SiPytorch,
  SiOpencv,
  SiStreamlit,
  SiFastapi,
  SiScikitlearn,
} from "react-icons/si";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      <div className="fixed inset-0 -z-10">
  <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-[150px]" />
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-[150px]" />
  <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/10 blur-[150px]" />
  </div>
      
      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-cyan-400 text-lg mb-4">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              ANSHUL <span className="text-cyan-400">SONI</span>
            </h1>

            <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
              AI/ML Engineer • Software Developer • Salesforce Developer • Data Scientist
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              AI-focused Software Developer with experience in building and
              optimizing machine learning models, NLP systems, computer vision
              applications, and scalable AI solutions.
            </p>

            <div className="flex gap-4 flex-wrap">
  <a
    href="#projects"
    className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-xl font-semibold"
  >
    View Projects
  </a>

  <a
    href="/Anshul_Soni_Resume.pdf"
    download
    className="bg-purple-600 hover:bg-purple-700 transition px-6 py-3 rounded-xl font-semibold"
  >
    Download Resume
  </a>

  <a
    href="mailto:sonianshu1204@gmail.com"
    className="border border-cyan-500 hover:bg-cyan-500/10 px-6 py-3 rounded-xl font-semibold"
  >
    Contact Me
  </a>
</div>

            <div className="flex gap-5 mt-8 text-3xl">
              <a
                href="https://github.com/Anshulsoni1204"
                target="_blank"
                className="hover:text-cyan-400"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/anshul-soni1204"
                target="_blank"
                className="hover:text-cyan-400"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:sonianshu1204@gmail.com"
                className="hover:text-cyan-400"
              >
                <FaEnvelope />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500 to-purple-700 blur-3xl opacity-30 absolute"></div>

            <div className="relative w-72 h-72 rounded-full border-4 border-cyan-400 overflow-hidden shadow-2xl shadow-cyan-500/30">
              <img
                src="/myphoto.png"
                alt="Anshul Soni"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 bg-gradient-to-r from-slate-950 to-cyan-950">
        <div className="max-w-6xl mx-auto">
          
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            
            <div>
              <p className="text-gray-300 text-lg leading-relaxed">
                I am a B.Tech Computer Science student passionate about
                Artificial Intelligence, Machine Learning, Data Science,
                Salesforce Development, and Software Engineering.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed mt-6">
                I specialize in building AI-powered applications using NLP,
                Computer Vision, predictive analytics, and scalable backend
                systems using Python and modern frameworks.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              
              <div className="bg-gradient-to-br from-slate-900 to-cyan-950 p-6 rounded-2xl border border-cyan-500/20">
                <h3 className="text-cyan-400 text-2xl font-bold">
                  AI/ML
                </h3>

                <p className="text-gray-400 mt-2">
                  NLP, CNNs, Computer Vision
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-purple-950 p-6 rounded-2xl border border-purple-500/20">
                <h3 className="text-purple-400 text-2xl font-bold">
                  Software
                </h3>

                <p className="text-gray-400 mt-2">
                  FastAPI, Python, Deployment
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-pink-950 p-6 rounded-2xl border border-pink-500/20">
                <h3 className="text-pink-400 text-2xl font-bold">
                  Salesforce
                </h3>

                <p className="text-gray-400 mt-2">
                  CRM, Flows, Automation
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-blue-950 p-6 rounded-2xl border border-blue-500/20">
                <h3 className="text-blue-400 text-2xl font-bold">
                  Data Science
                </h3>

                <p className="text-gray-400 mt-2">
                  Data Analysis & Insights
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-gradient-to-br from-slate-900 to-cyan-950 p-8 rounded-2xl border border-cyan-500/20">
              <h3 className="text-2xl font-semibold mb-6">
                Languages
              </h3>

              <div className="space-y-4 text-lg text-gray-300">
                <div className="flex items-center gap-3">
                  <FaPython className="text-cyan-400" /> Python
                </div>

                <div className="flex items-center gap-3">
                  <FaJava className="text-purple-400" /> Java
                </div>

                <div className="flex items-center gap-3">
                  <FaDatabase className="text-pink-400" /> SQL/MySQL
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-purple-950 p-8 rounded-2xl border border-purple-500/20">
              <h3 className="text-2xl font-semibold mb-6">
                AI/ML
              </h3>

              <div className="space-y-4 text-lg text-gray-300">
                <div className="flex items-center gap-3">
                  <SiTensorflow className="text-orange-400" /> TensorFlow
                </div>

                <div className="flex items-center gap-3">
                  <SiPytorch className="text-red-400" /> PyTorch
                </div>

                <div className="flex items-center gap-3">
                  <SiScikitlearn className="text-blue-400" /> Scikit-learn
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-pink-950 p-8 rounded-2xl border border-pink-500/20">
              <h3 className="text-2xl font-semibold mb-6">
                Tools
              </h3>

              <div className="space-y-4 text-lg text-gray-300">
                <div className="flex items-center gap-3">
                  <SiOpencv className="text-cyan-400" /> OpenCV
                </div>

                <div className="flex items-center gap-3">
                  <SiFastapi className="text-green-400" /> FastAPI
                </div>

                <div className="flex items-center gap-3">
                  <SiStreamlit className="text-pink-400" /> Streamlit
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-24 px-6 bg-gradient-to-r from-slate-950 to-cyan-950">
        <div className="max-w-6xl mx-auto">
          
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Experience
          </h2>

          <div className="space-y-8">
            
            <div className="bg-gradient-to-br from-slate-900 to-cyan-950 p-8 rounded-2xl border border-cyan-500/20">
              <h3 className="text-2xl font-semibold text-white">
                AI/ML Intern – IBM
              </h3>

              <p className="text-cyan-400 mt-2">
                June 2025 – July 2025
              </p>

              <ul className="mt-4 text-gray-300 space-y-2 list-disc list-inside">
                <li>Worked on supervised and unsupervised learning.</li>
                <li>Built predictive AI models using Python.</li>
                <li>Applied feature engineering techniques.</li>
                <li>Worked on model evaluation and deployment.</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-purple-950 p-8 rounded-2xl border border-purple-500/20">
              <h3 className="text-2xl font-semibold text-white">
                Associate Software Developer – Cyntexa Labs
              </h3>

              <p className="text-purple-400 mt-2">
                Jan 2026 – March 2026
              </p>

              <ul className="mt-4 text-gray-300 space-y-2 list-disc list-inside">
                <li>Managed Salesforce administration and CRM workflows.</li>
                <li>Configured Sales Cloud and Service Cloud.</li>
                <li>Built automation using Salesforce Flows.</li>
                <li>Improved workflow efficiency.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-gradient-to-br from-slate-900 via-cyan-950 to-blue-950 rounded-2xl p-8 border border-cyan-500/20 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20">
            <h3 className="text-2xl font-bold mb-4 text-white">
             AI-Powered Face Analysis System
             </h3>

            <p className="text-gray-400 leading-relaxed">
            Developed a computer vision pipeline using MediaPipe and OpenCV for facial landmark detection and skin analysis.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
            {[
            "Python",
            "OpenCV",
            "MediaPipe",
            "Computer Vision",
            "NumPy",
            ].map((tech) => (
            <span
            key={tech} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded-full text-sm">
            {tech}
            </span>
            ))}
           </div>
           </div>

            <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-indigo-950 rounded-2xl p-8 border border-purple-500/20 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/20">
  <h3 className="text-2xl font-bold mb-4 text-white">
    Sentiment Analysis System
  </h3>

  <p className="text-gray-400 leading-relaxed">
    Built an NLP pipeline for e-commerce review sentiment
    classification using TF-IDF and machine learning.
  </p>

  <div className="flex flex-wrap gap-3 mt-6">
    {[
      "Python",
      "NLP",
      "TF-IDF",
      "Scikit-learn",
      "Machine Learning",
    ].map((tech) => (
      <span
        key={tech}
        className="bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full text-sm"
      >
        {tech}
      </span>
    ))}
  </div>
</div>

            <div className="bg-gradient-to-br from-slate-900 via-pink-950 to-rose-950 rounded-2xl p-8 border border-pink-500/20 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-pink-500/20">
  <h3 className="text-2xl font-bold mb-4 text-white">
    RecruitmentCRM – Salesforce Project
  </h3>

  <p className="text-gray-400 leading-relaxed">
    Developed a Salesforce Recruitment CRM system to streamline
    candidate tracking, recruiter workflows, and hiring
    automation using Salesforce Flows and custom objects.
  </p>

  <div className="flex flex-wrap gap-3 mt-6">
    {[
      "Salesforce",
      "CRM",
      "Flows",
      "Automation",
      "Custom Objects",
    ].map((tech) => (
      <span
        key={tech}
        className="bg-pink-500/10 text-pink-300 px-3 py-1 rounded-full text-sm"
      >
        {tech}
      </span>
    ))}
  </div>
</div>

            <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl p-8 border border-blue-500/20">
            <h3 className="text-2xl font-bold mb-4 text-white">AI Meeting Intelligence & Knowledge Retrieval Platform
            </h3>

            <p className="text-gray-400 leading-relaxed">
            Developed an AI-powered Meeting Intelligence Platform that
            performs real-time transcription, automated summarization,
            action-item extraction, and semantic search using NLP,
            LLMs, Whisper, and RAG architecture to improve productivity
            and organizational knowledge management.
             </p>

<div className="flex flex-wrap gap-3 mt-6">
  {[
    "Python",
    "NLP",
    "LLMs",
    "Whisper",
    "RAG",
    "FastAPI",
  ].map((tech) => (
    <span
      key={tech}
      className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full text-sm"
    >
      {tech}
    </span>
  ))}
</div>


            </div>

          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="py-24 px-6 bg-gradient-to-r from-slate-950 to-cyan-950">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Education
          </h2>

          <div className="bg-gradient-to-br from-slate-900 to-cyan-950 p-8 rounded-2xl border border-cyan-500/20">
            <h3 className="text-2xl font-semibold text-white">
              Vivekananda Global University
            </h3>

            <p className="text-cyan-400 mt-2">
              B.Tech in Computer Science and Engineering
            </p>

            <p className="text-gray-400 mt-2">
              2022 – Present
            </p>

            <p className="text-gray-300 mt-3">
              CGPA: 8.6
            </p>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Certifications
          </h2>

          <div className="bg-gradient-to-br from-slate-900 to-purple-950 p-8 rounded-2xl border border-purple-500/20">
            <ul className="space-y-4 text-gray-300 text-lg">
              <li>✔ Career Essentials in Generative AI – Microsoft</li>
              <li>✔ Python Certification – GUVI (HCL)</li>
              <li>✔ IBM(PBEL) Virtual Internship Completion</li>
              <li>✔ NPTEL – Management Information Systems</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 px-6 bg-gradient-to-r from-slate-950 to-black">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-bold text-cyan-400 mb-6">
            Let's Connect
          </h2>

          <p className="text-gray-400 text-lg mb-10">
            Interested in AI/ML, Software Development, or collaboration?
          </p>

          <div className="flex justify-center gap-6 text-4xl">
            <a
              href="https://github.com/Anshulsoni1204"
              target="_blank"
              className="hover:text-cyan-400"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/anshul-soni1204"
              target="_blank"
              className="hover:text-cyan-400"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:sonianshu1204@gmail.com"
              className="hover:text-cyan-400"
            >
              <FaEnvelope />
            </a>
          </div>

          <p className="mt-10 text-gray-500">
            © 2026 Anshul Soni. All Rights Reserved.
          </p>
        </div>
      </section>

    </main>
  );
}


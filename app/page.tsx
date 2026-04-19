"use client";

import React, { useState } from 'react';
// Using the most standard, safe icon names
import { Menu, X, Code, ArrowRight, User, Mail, Terminal, Globe, Database, Layout } from 'lucide-react';
// --- NAVBAR COMPONENT ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Code className="text-blue-500" />
            <span className="text-xl font-bold text-white tracking-tight">NRG.</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="text-gray-300 hover:text-white px-3 py-2 transition-colors">Home</a>
              <a href="#projects" className="text-gray-300 hover:text-white px-3 py-2 transition-colors">Projects</a>
              <a href="#about" className="text-gray-300 hover:text-white px-3 py-2 transition-colors">Skills</a>
              <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all ml-4">Contact</a>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-black border-b border-gray-800 p-4 space-y-4">
          <a href="#home" className="block text-gray-300" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#projects" className="block text-gray-300" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#about" className="block text-gray-300" onClick={() => setIsOpen(false)}>Skills</a>
        </div>
      )}
    </nav>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30 font-sans">
      <Navbar />
      
      {/* HERO SECTION */}
      <section id="home" className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
        <div className="text-center space-y-6 max-w-3xl">
          <h2 className="text-blue-500 font-medium tracking-widest uppercase text-sm">
            BCA Final Year Student @ GFGC Tiptur
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Nikhil Raj <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">G.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Full Stack Developer specializing in AI applications. Building the future of web with Next.js and Python.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a href="#projects" className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2">
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex items-center gap-3">
  <a href="https://github.com" className="p-3 text-gray-400 hover:text-white transition-colors border border-gray-800 rounded-full">
    <User size={20} /> {/* Replaced Github with User */}
  </a>
  <a href="https://linkedin.com" className="p-3 text-gray-400 hover:text-white transition-colors border border-gray-800 rounded-full">
    <Mail size={20} /> {/* Replaced Linkedin with Mail */}
  </a>
</div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <span className="text-blue-500">01.</span> Final Year Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="group bg-[#111] border border-gray-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all">
            <Terminal className="text-blue-500 mb-4" size={32} />
            <h3 className="text-2xl font-bold mb-3">AI Resume Analyzer</h3>
            <p className="text-gray-400 mb-6">
              An automated screening tool that evaluates resumes against job descriptions using Natural Language Processing.
            </p>
            <div className="flex gap-3 text-xs font-mono text-blue-400">
              <span className="px-2 py-1 bg-blue-500/10 rounded">Python</span>
              <span className="px-2 py-1 bg-blue-500/10 rounded">NLP</span>
              <span className="px-2 py-1 bg-blue-500/10 rounded">React</span>
            </div>
          </div>

          <div className="group bg-[#111] border border-gray-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all">
            <Layout className="text-blue-500 mb-4" size={32} />
            <h3 className="text-2xl font-bold mb-3">Image Forgery Detection</h3>
            <p className="text-gray-400 mb-6">
              Identifying manipulated pixels in digital images using Error Level Analysis and Neural Networks.
            </p>
            <div className="flex gap-3 text-xs font-mono text-blue-400">
              <span className="px-2 py-1 bg-blue-500/10 rounded">OpenCV</span>
              <span className="px-2 py-1 bg-blue-500/10 rounded">ELA</span>
              <span className="px-2 py-1 bg-blue-500/10 rounded">Deep Learning</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="about" className="py-24 px-4 bg-[#0c0c0c]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="text-blue-500">02.</span> Tech Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-gray-800 rounded-2xl bg-[#111]">
              <Globe className="text-blue-500 mb-4" />
              <h4 className="font-bold mb-2">Frontend</h4>
              <p className="text-gray-400 text-sm">React, Next.js, Tailwind CSS, TypeScript</p>
            </div>
            <div className="p-6 border border-gray-800 rounded-2xl bg-[#111]">
              <Database className="text-blue-500 mb-4" />
              <h4 className="font-bold mb-2">Backend</h4>
              <p className="text-gray-400 text-sm">Node.js, Python, PostgreSQL, Firebase</p>
            </div>
            <div className="p-6 border border-gray-800 rounded-2xl bg-[#111]">
              <Code className="text-blue-500 mb-4" />
              <h4 className="font-bold mb-2">Other Tools</h4>
              <p className="text-gray-400 text-sm">Git, GitHub, Vercel, Docker, Figma</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-4 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
        <p className="text-gray-400 mb-10 max-w-lg mx-auto">
          Currently open to internship opportunities and junior developer roles.
        </p>
        <a href="mailto:nikhil@example.com" className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold hover:bg-blue-700 transition-all inline-block">
          Send a Message
        </a>
        <footer className="mt-20 pt-8 border-t border-gray-900 text-gray-500 text-sm">
          <p>© 2026 Nikhil Raj G. | BCA Graduate | Tumkur University</p>
        </footer>
      </section>
    </main>
  );
}
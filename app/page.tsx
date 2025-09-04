"use client";

import Link from "next/link";
import { FiTarget, FiUsers, FiStar, FiFileText, FiMail } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#151f31] text-gray-100 px-6">

      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto py-16">
        <h1 className="text-5xl font-extrabold mb-6">
          Welcome to <span className="text-blue-500">UpBlog 🚀</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          Share your thoughts, ideas, and stories with the world.  
          A simple and modern blogging platform built with{" "}
          <span className="font-semibold text-white">Next.js</span>.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap justify-center space-x-4">
          <Link
            href="/login"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition duration-200 shadow-md"
          >
            Get Started
          </Link>
          <Link
            href="/about"
            className="px-6 py-3 rounded-lg border border-gray-600 text-gray-300 font-medium hover:bg-gray-800 transition duration-200"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid md:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto">
        <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-white"> Easy Blogging</h3>
          <p className="text-gray-300">
            Create and publish blogs effortlessly with a clean editor and responsive design.
          </p>
        </div>
        <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-white"> Dashboard</h3>
          <p className="text-gray-300">
            Manage your posts, track performance, and stay organized with a powerful dashboard.
          </p>
        </div>
        <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-white"> Community</h3>
          <p className="text-gray-300">
            Connect with readers and writers across the globe. Share ideas and grow together.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="mt-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-[#2B7FFF] mb-8 ">About UpBlog</h2>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col items-start gap-3">
            <FiTarget size={24} className="text-[#2B7FFF]" />
            <h3 className="text-xl font-semibold">Our Mission</h3>
            <p className="text-gray-300">
              To empower creators to share their ideas and build a thriving blogging community.
            </p>
          </div>
          <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col items-start gap-3">
            <FiStar size={24} className="text-[#2B7FFF]" />
            <h3 className="text-xl font-semibold">Our Vision</h3>
            <p className="text-gray-300">
              Become the go-to platform for AI-assisted blogging and content discovery.
            </p>
          </div>
        </div>

        {/* Platform Features */}
        <h2 className="text-2xl font-bold text-[#2B7FFF] mb-4">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col items-start gap-3">
            <FiFileText size={24} className="text-[#2B7FFF]" />
            <h3 className="text-lg font-semibold">Blog Posting</h3>
            <p className="text-gray-300">Create, edit, and share your blogs easily.</p>
          </div>
          <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col items-start gap-3">
            <FiUsers size={24} className="text-[#2B7FFF]" />
            <h3 className="text-lg font-semibold">Community Interaction</h3>
            <p className="text-gray-300">Engage with readers and other creators.</p>
          </div>
          <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col items-start gap-3">
            <FiStar size={24} className="text-[#2B7FFF]" />
            <h3 className="text-lg font-semibold">AI Recommendations</h3>
            <p className="text-gray-300">Get suggestions for trending topics and ideas.</p>
          </div>
        </div>

        {/* Team */}
        {/* Team Section - Attractive Layout */}
<section className="mt-20 max-w-6xl mx-auto">
  <h2 className="text-3xl font-bold text-[#2B7FFF] mb-12 text-center">Contact owner</h2>

  <div className="bg-gradient-to-r from-[#1f2b45] to-[#0d1523] rounded-3xl p-12 flex flex-col md:flex-row items-center gap-8 shadow-lg">
    
    {/* Profile */}
    <div className="flex-shrink-0">
      <div className="w-40 h-40 bg-gray-700 rounded-full flex items-center justify-center text-6xl animate-bounce">
        👨‍💻
      </div>
    </div>

    {/* Info */}
    <div className="text-center md:text-left">
      <h3 className="text-2xl font-bold text-white mb-2">Chaitanya Khurana</h3>
      <p className="text-gray-300 text-lg mb-4">Founder & Full Stack Developer</p>
      
      {/* Social Links */}
      <div className="flex justify-center md:justify-start gap-6 text-2xl">
        <Link href="https://www.linkedin.com/in/chaitanya-khurana" target="_blank" className="text-[#2B7FFF] hover:text-blue-400 transition">
          <FaLinkedin />
        </Link>
        <Link href="https://github.com/Chaitanyaa0001" target="_blank" className="text-[#2B7FFF] hover:text-blue-400 transition">
          <FaGithub />
        </Link>
        <Link href="mailto:chaitanyakhurana.workk@gmail.com" className="text-[#2B7FFF] hover:text-blue-400 transition">
          <FiMail />
        </Link>
      </div>
    </div>
  </div>
</section>

      </section>
    </main>
  );
}

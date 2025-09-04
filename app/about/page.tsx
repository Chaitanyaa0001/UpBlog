"use client";

import Sidebar from "@/components/general/Sidebar";
import { FiTarget, FiUsers, FiStar, FiFileText, FiMail } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import Link from "next/link";

export default function AboutRoute() {
  return (
    <main className="min-h-screen bg-[#151f31] text-gray-100 md:ml-64 p-6">
      <Sidebar />

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[#2B7FFF]">About Us</h1>
        <p className="text-gray-300 mt-2">
          Learn more about our platform, mission, and team.
        </p>
      </header>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col items-start gap-3">
          <FiTarget size={24} className="text-[#2B7FFF]" />
          <h2 className="text-xl font-semibold">Our Mission</h2>
          <p className="text-gray-300">
            To empower creators to share their ideas and build a thriving blogging community.
          </p>
        </div>
        <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition flex flex-col items-start gap-3">
          <FiStar size={24} className="text-[#2B7FFF]" />
          <h2 className="text-xl font-semibold">Our Vision</h2>
          <p className="text-gray-300">
            Become the go-to platform for AI-assisted blogging and content discovery.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#2B7FFF] mb-4">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-2xl font-bold text-[#2B7FFF] mb-4">Meet the Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Chitanya */}
          <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition text-center flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center text-4xl">
              👨‍💻
            </div>
            <h3 className="text-lg font-semibold">Chaitanya Khurana</h3>
            <p className="text-gray-400">Founder & Full Stack Developer</p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              <Link
                href="https://www.linkedin.com/in/chaitanya-khurana"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2B7FFF] hover:text-blue-400 transition text-xl"
              >
                <FaLinkedin />
              </Link>
              <Link
                href="https://github.com/chaitanyakhurana0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2B7FFF] hover:text-blue-400 transition text-xl"
              >
                <FaGithub />
              </Link>
              <Link
                href="mailto:chaitanyakhurana0@gmail.com"
                className="text-[#2B7FFF] hover:text-blue-400 transition text-xl"
              >
                <FiMail />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}

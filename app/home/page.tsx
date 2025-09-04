"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Sidebar from "@/components/general/Sidebar";
import Form from "@/components/form/Form";
import { motion, AnimatePresence } from "framer-motion";

export default function HomeRoute() {
  // Fake blog data (replace later with backend API response)
  const blogs = [
    {
      id: 1,
      title: "How to Start Your Blogging Journey",
      content:
        "Blogging can be a great way to share your ideas. Here’s a quick guide to help you start...",
      author: "Chaitanya",
      date: "Sep 1, 2025",
      image: "/download.jpg",
    },
    {
      id: 2,
      title: "AI in Blogging: The Future of Content Creation",
      content:
        "AI tools are transforming the blogging world by helping writers brainstorm, edit, and publish faster...",
      author: "Priya Sharma",
      date: "Aug 28, 2025",
      image: "/download.jpg",
    },
    {
      id: 3,
      title: "10 Tips for Writing Engaging Blog Posts",
      content:
        "Want to make your blogs more engaging? Here are 10 tried-and-tested tips to capture your audience...",
      author: "Rahul Verma",
      date: "Aug 20, 2025",
      image: "/download.jpg",
    },
  ];

  const [showForm, setShowForm] = useState(false);

  return (
    <main className="min-h-screen bg-[#151f31] text-gray-100 p-6 md:ml-64">
      <Sidebar />

      {/* Page Header */}
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-[#2B7FFF]">Blogs</h1>
        <p className="text-gray-300 mt-2">
          Discover ideas, stories, and experiences shared by our amazing
          community.
        </p>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="mt-4 bg-[#2B7FFF] hover:bg-blue-600 px-4 py-2 rounded-lg shadow-md text-white font-medium transition"
        >
          {showForm ? "Close Form" : "Add a Blog"}
        </button>
      </header>

      {/* Animated Form */}
      <AnimatePresence>
  {showForm && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
        className="bg-[#1f2b45] p-6 rounded-2xl shadow-xl w-full max-w-lg"
      >
        <Form />
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


      {/* Blog List */}
      <section className="flex flex-col gap-8">
        {blogs.map((blog) => (
          <article
            key={blog.id}
            className="bg-[#1f2b45] shadow-md rounded-2xl p-6 border border-gray-700 hover:shadow-lg transition flex flex-col lg:flex-row lg:items-center gap-6"
          >
            {/* Blog Image */}
            <div className="w-full lg:w-64 h-40 rounded-xl overflow-hidden">
              <Image
                src={blog.image}
                alt={blog.title}
                width={256}
                height={160}
                className="rounded-xl object-cover w-full h-full"
                priority
              />
            </div>

            {/* Blog Content */}
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-white mb-3">
                {blog.title}
              </h2>
              <p className="text-gray-300 text-sm mb-4">{blog.content}</p>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>By {blog.author}</span>
                <span>{blog.date}</span>
              </div>
              <Link
                href={`/blogs/${blog.id}`}
                className="inline-block mt-4 text-[#2B7FFF] hover:text-blue-400 font-medium"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

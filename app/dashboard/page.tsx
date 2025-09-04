"use client";

import Sidebar from "@/components/general/Sidebar";
import Form from "@/components/form/Form";
import { FiFileText, FiPlus } from "react-icons/fi";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// Fake user & blogs (replace with API/backend later)
const currentUser = "Chaitanya";

const allBlogs = [
  { id: 1, title: "How to Start Your Blogging Journey", author: "Chaitanya", date: "Sep 1, 2025" },
  { id: 2, title: "AI in Blogging: The Future of Content Creation", author: "Priya Sharma", date: "Aug 28, 2025" },
  { id: 3, title: "10 Tips for Writing Engaging Blog Posts", author: "Chaitanya", date: "Aug 20, 2025" },
];

export default function DashboardRoute() {
  const [showForm, setShowForm] = useState(false);

  // Filter blogs posted by current user
  const userBlogs = allBlogs.filter(blog => blog.author === currentUser);

  return (
    <main className="min-h-screen bg-[#151f31] text-gray-100 md:ml-64 p-6">
      <Sidebar />

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[#2B7FFF]">Dashboard</h1>
        <p className="text-gray-300 mt-1">Overview of your blogs and activity.</p>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#1f2b45] p-6 rounded-2xl shadow-md flex items-center justify-between border border-gray-700 hover:shadow-lg transition">
          <div>
            <p className="text-gray-400 text-sm">Blogs Posted by You</p>
            <p className="text-2xl font-bold mt-1">{userBlogs.length}</p>
          </div>
          <div className="text-[#2B7FFF]"><FiFileText size={24} /></div>
        </div>

        <div
          className="bg-[#1f2b45] p-6 rounded-2xl shadow-md flex items-center justify-between border border-gray-700 hover:shadow-lg transition cursor-pointer"
          onClick={() => setShowForm(true)}
        >
          <div>
            <p className="text-gray-400 text-sm">Add Blog</p>
            <p className="text-2xl font-bold mt-1">+</p>
          </div>
          <div className="text-[#2B7FFF]"><FiPlus size={24} /></div>
        </div>
      </section>

      {/* Animated Form Modal */}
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
              className="bg-[#1f2b45] p-6 rounded-2xl shadow-xl w-full max-w-lg relative"
            >
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl font-bold"
              >
                &times;
              </button>
              <Form />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Blogs Posted by You */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Blogs Posted by You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userBlogs.length > 0 ? (
            userBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-[#1f2b45] p-6 rounded-2xl shadow-md border border-gray-700 hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold mb-2 text-white">{blog.title}</h3>
                <p className="text-gray-400 text-sm mb-1">By {blog.author}</p>
                <p className="text-gray-400 text-sm">{blog.date}</p>
                <Link
                  href={`/blogs/${blog.id}`}
                  className="inline-block mt-3 text-[#2B7FFF] hover:text-blue-400 font-medium"
                >
                  View Blog →
                </Link>
              </div>
            ))
          ) : (
            <p className="text-gray-400">You havent posted any blogs yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Sidebar for desktop */}
      <aside className="hidden md:flex flex-col w-64 h-screen bg-gray-900 text-white fixed left-0 top-0 shadow-lg z-50">
        <div className="px-6 py-4 text-2xl font-bold border-b border-gray-700">
          Up<span className="text-blue-500">Blog</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-4">
          <Link
            href="/home"
            className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Dashboard
          </Link>
          <Link
            href="/about"
            className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            About
          </Link>
          <Link
            href="/ai"
            className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Generate with AI
          </Link>
        </nav>

        <div className="px-4 py-6 border-t border-gray-700">
          <Link
            href="/login"
            className="w-full block text-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition"
          >
            Login
          </Link>
        </div>
      </aside>

      {/* Mobile menu button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-gray-900 text-white rounded-lg"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar for mobile */}
      {isOpen && (
        <aside className="md:hidden fixed inset-0 bg-gray-900 text-white w-64 h-screen z-40 flex flex-col">
          <div className="px-6 py-4 text-2xl font-bold border-b border-gray-700">
            Up<span className="text-blue-500">Blog</span>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-4">
            <Link
              href="/home"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Home
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Dashboard
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              About
            </Link>
            <Link
              href="/ai"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Generate with AI
            </Link>
          </nav>

          <div className="px-4 py-6 border-t border-gray-700">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="w-full block text-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition"
            >
              Login
            </Link>
          </div>
        </aside>
      )}
    </>
  );
};

export default Sidebar;

"use client";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold mb-8">How Can We Help You</h1>

      {/* Contact Form */}
      <form className="flex flex-col gap-4 w-full max-w-lg">
        <input
          type="text"
          placeholder="What's your name?"
          className="p-3 rounded bg-gray-900 border border-gray-700"
        />
        <input
          type="email"
          placeholder="What's your email?"
          className="p-3 rounded bg-gray-900 border border-gray-700"
        />
        <textarea
          placeholder="I need help with..."
          rows={4}
          className="p-3 rounded bg-gray-900 border border-gray-700"
        />
        <button
          type="submit"
          className="bg-white text-black font-semibold px-6 py-2 rounded hover:bg-gray-300"
        >
          Submit
        </button>
      </form>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-black flex justify-center gap-8 py-4 border-t border-gray-700">
        <Link href="/" className="hover:text-gray-400">
          HOME
        </Link>
        <Link href="/about" className="hover:text-gray-400">
          ABOUT
        </Link>
        <Link href="/contact" className="hover:text-gray-400">
          CONTACT
        </Link>

        {/* Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowMore(!showMore)}
            className="hover:text-gray-400"
          >
            MORE ▼
          </button>
          {showMore && (
            <div className="absolute top-full left-0 mt-2 bg-gray-900 border border-gray-700 rounded shadow-lg flex flex-col">
              <Link href="/services" className="px-4 py-2 hover:bg-gray-700">
                SERVICES
              </Link>
              <Link href="/works" className="px-4 py-2 hover:bg-gray-700">
                WORKS
              </Link>
              <Link href="/blog" className="px-4 py-2 hover:bg-gray-700">
                BLOG
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

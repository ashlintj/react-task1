"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Contact() {
  // FAQ data
  const faqs = [
    { q: "What Types Of Services Do You Offer?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere." },
    { q: "How Can I Request A Quote Or Proposal For My Project?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere." },
    { q: "How Long Does It Typically Take To Complete A Project?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere." },
    { q: "What Is The Cost Of Your Services?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere." },
  ];

  const [openIndex, setOpenIndex] = useState(null)
  // 🔹 Typing effect for heading
  const headingText = "How Can We Help You?";
  const [displayedText, setDisplayedText] = useState("");
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(headingText.slice(0, index + 1));
      index++;
      if (index === headingText.length) clearInterval(interval);
    }, 120);
    return () => clearInterval(interval);
  }, []);

  // 🔹 Typing effect for FAQ heading
  const faqHeadingText = "Questions";
  const [faqDisplayedText, setFaqDisplayedText] = useState("");
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setFaqDisplayedText(faqHeadingText.slice(0, index + 1));
      index++;
      if (index === faqHeadingText.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between relative">
      {/* ✅ Floating Fixed Logo */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <Link href="/">
          <Image
            src="/images/logo1.png"
            alt="Logo"
            width={100}
            height={100}
            priority
            className="object-contain cursor-pointer hover:scale-110 transition-transform"
          />
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center mt-40 pb-40 px-6">
        {/* 🔹 Animated Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-12 text-center tracking-tight">
          {displayedText}
          <span className="animate-pulse"></span>
        </h1>

        {/* Form + Services */}
        <div className="flex flex-col md:flex-row gap-16 max-w-5xl w-full justify-center">
          {/* Left - Form */}
          <form className="flex-1 space-y-6">
            <div>
              <label className="block text-sm mb-2">Name</label>
              <input
                type="text"
                placeholder="What's your name?"
                className="w-full p-3 rounded-md bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-all"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Email</label>
              <input
                type="email"
                placeholder="What's your email?"
                className="w-full p-3 rounded-md bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-all"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Any more details?</label>
              <textarea
                placeholder="I need help with..."
                className="w-full p-3 rounded-md bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-all h-28"
              />
            </div>
            <button
              type="submit"
              className="bg-white text-black px-6 py-3 rounded-md hover:bg-gray-200 transition transform hover:scale-105 shadow-lg"
            >
              Send message
            </button>
          </form>

          {/* Right - Services */}
          <div className="flex-1">
            <p className="mb-4 text-sm">Any of our services we can help you with?</p>
            <div className="flex flex-wrap gap-4">
              {["Design", "Prototype", "Branding", "Marketing"].map((service) => (
                <button
                  key={service}
                  type="button"
                  className="px-6 py-3 border border-gray-600 rounded-md hover:bg-gray-800 transition hover:scale-105"
                >
                  {service}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="mt-20 px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          {faqDisplayedText}
          <span className="animate-pulse"></span>
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Find answers to common questions about our services and process.
        </p>

        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-neutral-900 rounded-lg px-6 py-4 cursor-pointer hover:bg-neutral-800 transition"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">{faq.q}</h3>
                <span className="text-2xl">{openIndex === i ? "−" : "+"}</span>
              </div>
              <div
                className={`transition-all overflow-hidden duration-300 ${openIndex === i ? "max-h-40 mt-3" : "max-h-0"}`}
              >
                <p className="text-gray-400">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-black text-gray-400 text-sm mt-24 pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left - Logo */}
          <div>
            <Link href="/">
              <Image
                src="/images/logo1.png"
                alt="Logo"
                width={50}
                height={50}
                className="object-contain mb-4"
              />
            </Link>
            <p className="text-gray-400">
              Beautiful design has the power <br />to captivate audiences.
            </p>
          </div>

          {/* Middle - Utilities */}
          <div>
            <h3 className="uppercase tracking-wider text-white mb-6">Utilities</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Style Guide</a></li>
              <li><a href="#" className="hover:text-white">Instructions</a></li>
              <li><a href="#" className="hover:text-white">Licenses</a></li>
              <li><a href="#" className="hover:text-white">Changelog</a></li>
            </ul>
          </div>

          {/* Right - Socials */}
          <div>
            <h3 className="uppercase tracking-wider text-white mb-6">Follow Us</h3>
            <div className="flex gap-6">
              <a href="https://www.youtube.com/" className="bg-neutral-900 p-3 rounded-full hover:bg-neutral-700 hover:scale-110 transition">▶️</a>
              <a href="https://www.instagram.com/" className="bg-neutral-900 p-3 rounded-full hover:bg-neutral-700 hover:scale-110 transition">ℹ️</a>
              <a href="https://www.facebook.com/" className="bg-neutral-900 p-3 rounded-full hover:bg-neutral-700 hover:scale-110 transition">🅕</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 py-12">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p>© 2025 WARP. All Rights Reserved.</p>
            <p>
              Powered By <a href="#" className="hover:underline">Webflow</a> &nbsp;&nbsp; Built By{" "}
              <a href="#" className="hover:underline">Rick Mummery</a>
            </p>
          </div>
        </div>
      </footer>

      {/* ✅ Floating Navbar */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-neutral-900/80 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-8 z-50">
        <a href="/home" className="hover:text-gray-300 transition">HOME</a>
        <a href="/about" className="hover:text-gray-300 transition">ABOUT</a>
        <a href="/contact" className="font-bold bg-white text-black px-4 py-2 rounded-md border border-white shadow-md">CONTACT</a>
        <div className="relative group">
          <button className="hover:text-gray-300 flex items-center gap-1">
            MORE <span>▾</span>
          </button>
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-900 rounded-md shadow-lg p-2 min-w-[160px]">
            <a href="#" className="block px-3 py-1 hover:bg-gray-800 rounded">Services</a>
            <a href="#" className="block px-3 py-1 hover:bg-gray-800 rounded">Works</a>
            <a href="#" className="block px-3 py-1 hover:bg-gray-800 rounded">Blog</a>
          </div>
        </div>
      </nav>
    </div>
  );
}
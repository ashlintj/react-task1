"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * LetterDrop
 * - Remounts the inner letters every time the container enters the viewport,
 *   ensuring the letter-by-letter drop animation runs each time.
 * - Use for headings (not heavy paragraphs).
 */
function LetterDrop({ text, className = "", threshold = 0.35 }) {
  const containerRef = useRef(null);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // increment key => inner block remounts => animation restarts
            setRunKey((k) => k + 1);
          }
        });
      },
      { threshold }
    );

    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [threshold]);

  // inner block keyed by runKey so it remounts each time container is intersecting
  return (
    <div ref={containerRef} className={className}>
      <div key={runKey} className="inline-block">
        {String(text).split("").map((char, i) => (
          <span
            aria-hidden="true"
            key={i}
            className="inline-block opacity-0"
            style={{
              display: "inline-block",
              animation: `letterDrop 0.52s forwards`,
              animationDelay: `${i * 0.04}s`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  const brands = ["pinpoint", "hitech", "proline", "dune", "invert", "pinnacle"];

  const awards = [
    { year: "2022", entity: "Webby Winner", award: "Webby Awards", org: "Webby Awards" },
    { year: "2023", entity: "Cube", award: "Site Of The Day", org: "Awwwards" },
    { year: "2023", entity: "Imagine", award: "Best UI Design", org: "CSS Design Awards" },
    { year: "2024", entity: "Concept", award: "Developer Award", org: "Awwwards" },
    { year: "2024", entity: "Visual", award: "Site Of The Day", org: "FWA" },
    { year: "2025", entity: "Visual", award: "Site of the Day", org: "FWA" },
  ];

  const aboutImages = [
    { src: "/images/yellow.webp", alt: "Workspace" },
    { src: "/images/girl2.jpeg", alt: "Car" },
    { src: "/images/red car.jpg", alt: "Car" },
    { src: "/images/bag.jpeg", alt: "Model" },
    { src: "/images/laptop.jpg", alt: "Workspace" },
    { src: "/images/korean.webp", alt: "Workspace" },
    { src: "/images/helmet.webp", alt: "Workspace" },
    { src: "/images/space.jpg", alt: "Workspace" },
  ];

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center">
      {/* LOGO */}
      <div className="mx-auto w-20 h-20 relative mt-8">
        <Link href="/">
          <Image src="/images/logo1.png" alt="Logo" fill style={{ objectFit: "contain" }} />
        </Link>
      </div>

      {/* ABOUT US */}
      <section className="w-full px-12 py-24 relative text-center">
        <div className="mx-auto max-w-6xl">
          <LetterDrop text="ABOUT US" className="text-center text-8xl font-bold" />
          <div className="absolute top-1/3 right-12 text-gray-300 text-left max-w-xs">
            <p>
              The forefront of innovation <br />
              Seamlessly blending creativity <br />
              with technology to deliver <br />
              stunning visual experiences.
            </p>
          </div>

          {/* Continuous Auto Scroll Carousel */}
          <div className="mt-20 w-full overflow-hidden">
            <div className="flex animate-scroll">
              {aboutImages.concat(aboutImages).map((img, idx) => (
                <div
                  key={idx}
                  className="w-[250px] h-[250px] mx-3 rounded-xl overflow-hidden flex-shrink-0"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={250}
                    height={250}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN IS AT THE HEART */}
      <section className="w-full px-12 py-24 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-2xl text-left">
          <LetterDrop
            text={"DESIGN IS AT THE       ART OF EVERYTHING WE CREATE"}
            className="text-6xl font-bold leading-tight"
          />
        </div>

        <div className="flex flex-col items-center mt-10 md:mt-0 md:ml-16">
          <Image src="/images/new.webp" alt="Planet" width={300} height={300} className="rounded-full" />
          <p className="text-gray-300 text-sm mt-6 max-w-xs text-center md:text-left">
            Specializing in cutting-edge digital solutions, our team fuses
            technology and creativity to deliver visionary results that stand at
            the forefront of design.
          </p>
        </div>
      </section>
      {/* OUR TEAM */}
      <section className="w-full px-12 py-24 text-center">
        <LetterDrop text="Our Team" className="text-6xl font-bold" />
        <p className="mt-4 text-gray-300 max-w-xl mx-auto">
          Our team of talented designers and developers bring expertise and
          creativity to every project.
        </p>

        <div className="mt-20 flex flex-col gap-24">
          {/* John */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <Image src="/images/john.jpeg" alt="John White" width={280} height={380} className="rounded-lg -rotate-2 object-cover" />
            <div className="text-left">
              <p className="text-gray-400 text-sm">CEO</p>
              <h2 className="text-3xl font-bold">John White</h2>
              <p className="text-gray-500 text-sm">john@agency.com</p>
              <div className="flex gap-4 mt-3">
                <a href="#">🌐</a><a href="#">📷</a><a href="#">🐦</a>
              </div>
            </div>
          </div>

          {/* Tina */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <Image src="/images/tina.jpeg" alt="Tina Wright" width={280} height={380} className="rounded-lg rotate-2 object-cover" />
            <div className="text-left">
              <p className="text-gray-400 text-sm">Developer</p>
              <h2 className="text-3xl font-bold">Tina Wright</h2>
              <p className="text-gray-500 text-sm">tina@agency.com</p>
              <div className="flex gap-4 mt-3">
                <a href="#">🌐</a><a href="#">📷</a><a href="#">🐦</a>
              </div>
            </div>
          </div>

          {/* Nick */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <Image src="/images/nick.png" alt="Nick Smith" width={280} height={380} className="rounded-lg -rotate-3 object-cover" />
            <div className="text-left">
              <p className="text-gray-400 text-sm">Designer</p>
              <h2 className="text-3xl font-bold">Nick Smith</h2>
              <p className="text-gray-500 text-sm">nick@agency.com</p>
              <div className="flex gap-4 mt-3">
                <a href="#">🌐</a><a href="#">📷</a><a href="#">🐦</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ✅ Awards */}
      <section className="w-full px-6 md:px-20 mt-32">
        <LetterDrop text="Our Awards" className="text-6xl font-bold mb-16" />
        <div className="mt-12 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-gray-400 text-sm md:text-base">
                <th className="py-3 px-4">Year</th>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Award</th>
                <th className="py-3 px-4">Organization</th>
              </tr>
            </thead>
            <tbody>
              {awards.map((row, i) => (
                <tr key={i} className="transition-colors duration-300 cursor-pointer hover:bg-white hover:text-black">
                  <td className="py-4 px-4 border-b border-gray-800">{row.year}</td>
                  <td className="py-4 px-4 border-b border-gray-800">{row.project}</td>
                  <td className="py-4 px-4 border-b border-gray-800">{row.award}</td>
                  <td className="py-4 px-4 border-b border-gray-800">{row.org}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      
  

      {/* TESTIMONIAL + BRANDS */}
      <section className="w-full px-12 py-24 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-3xl md:text-4xl font-semibold leading-snug text-white">
            “I was blown away by the creativity in creating a memorable brand identity.
            Their design work has helped us stand out.”
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Image src="/images/af.jpeg" alt="Tomi" width={50} height={50} className="rounded-full object-cover" />
            <div className="text-left">
              <p className="text-white font-bold">TOMI</p>
              <p className="text-gray-400 text-sm">Founder @ Invert</p>
            </div>
          </div>
        </div>

        {/* Brand logos auto slide */}
        <div className="w-full overflow-hidden">
          <div className="flex animate-scroll gap-12">
            {brands.concat(brands).map((brand, idx) => (
              <div
                key={idx}
                className="text-gray-400 text-lg font-semibold flex-shrink-0 px-6"
              >
                {brand.toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="w-full px-12 py-32 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-xl text-left">
          <LetterDrop text="EVERY NUMBER TELLS A STORY." className="text-4xl md:text-5xl font-light leading-snug" />
          <p className="mt-4 text-2xl text-gray-400">
            AND WE'RE HERE TO HELP YOU <br /> MAKE SENSE OF IT.
          </p>
        </div>

        <div className="mt-12 md:mt-0 flex flex-col gap-12 text-center md:text-right">
          <div>
            <h3 className="text-6xl font-light">37</h3>
            <p className="mt-2 text-sm tracking-wider text-gray-400 uppercase">Loyal Clients</p>
          </div>
          <div>
            <h3 className="text-6xl font-light">85</h3>
            <p className="mt-2 text-sm tracking-wider text-gray-400 uppercase">Projects Completed</p>
          </div>
          <div>
            <h3 className="text-6xl font-light">12</h3>
            <p className="mt-2 text-sm tracking-wider text-gray-400 uppercase">Team Members</p>
          </div>
        </div>
      </section>

      {/* Small bottom description */}
      <section className="w-full px-12 pb-24 text-center md:text-left">
        <p className="text-gray-400 text-sm max-w-2xl">
          We don’t just design—we drive results. Our creative strategies are built to
          grow your business by increasing visibility, engagement, and revenue.
        </p>
      </section>

      {/* OUR GALLERY */}
      <section className="w-full">
        <LetterDrop text="OUR GALLERY" className="text-6xl font-bold text-center mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 px-12 pb-20">
          {[
            { src: "/images/img1.webp", alt: "Gallery Image 1" },
            { src: "/images/img2.jpg", alt: "Gallery Image 2" },
            { src: "/images/img3.webp", alt: "Gallery Image 3" },
            { src: "/images/img4.jpg", alt: "Gallery Image 4" },
            { src: "/images/img5.webp", alt: "Gallery Image 5" },
            { src: "/images/img6.jpg", alt: "Gallery Image 6" },
            { src: "/images/img7.jpg", alt: "Gallery Image 7" },
            { src: "/images/img8.jpg", alt: "Gallery Image 8" },
            { src: "/images/img9.jpg", alt: "Gallery Image 9" },
            { src: "/images/img10.jpg", alt: "Gallery Image 10" },
            { src: "/images/img11.jpg", alt: "Gallery Image 11" },
            { src: "/images/img12.jpg", alt: "Gallery Image 12" },
          ].map((img, i) => (
            <div
              key={i}
              className="relative w-full h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 text-sm mt-6 pb-16 w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/"><Image src="/images/logo1.png" alt="logo" width={40} height={40} /></Link>
            <p className="text-gray-400 mt-3">Beautiful design has the power to captivate audiences.</p>
          </div>
          <div>
            <h3 className="uppercase tracking-wider text-white mb-3">Utilities</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Style Guide</a></li>
              <li><a href="#" className="hover:text-white">Instructions</a></li>
              <li><a href="#" className="hover:text-white">Licenses</a></li>
              <li><a href="#" className="hover:text-white">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="uppercase tracking-wider text-white mb-3">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-neutral-900 p-2 rounded hover:bg-neutral-700">▶️</a>
              <a href="#" className="bg-neutral-900 p-2 rounded hover:bg-neutral-700">📸</a>
              <a href="#" className="bg-neutral-900 p-2 rounded hover:bg-neutral-700">🅕</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 py-6 text-center">
          <p>© 2025 WARP. All Rights Reserved. · Powered By Webflow · Built By Rick Mummery</p>
        </div>
      </footer>
      {/* SECTION 7: Floating Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-6 bg-neutral-900/80 backdrop-blur px-6 py-3 rounded-full shadow-lg">
          <a href="/home" className="hover:underline">HOME</a>
          <a href="/about" className="font-bold bg-white text-black px-4 py-2 rounded-md border border-white">ABOUT</a>
          <a href="/contact" className="hover:underline">CONTACT</a>
          <div className="relative group">
            <button className="hover:underline flex items-center gap-1">MORE ▾</button>
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-900 rounded-md shadow-lg p-2 min-w-[160px]">
              <a href="#" className="block px-3 py-1 hover:bg-gray-800 rounded">Services</a>
              <a href="#" className="block px-3 py-1 hover:bg-gray-800 rounded">Works</a>
              <a href="#" className="block px-3 py-1 hover:bg-gray-800 rounded">Blog</a>
            </div>
          </div>
        </div>
      </nav>
 {/* Styles & Keyframes */}
      <style jsx>{`
        .animate-scroll {
          animation: scroll 25s linear infinite;
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes letterDrop {
          0% {
            opacity: 0;
            transform: translateY(-30px);
          }
          60% {
            opacity: 1;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        /* apply on each <span> via inline animation style */
      `}</style>
    </main>
  );
}
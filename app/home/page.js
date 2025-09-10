"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

// ✅ Reusable image box
function ImgBox({ src, alt }) {
  return (
    <div className="w-[150px] h-[100px] relative overflow-hidden rounded-lg group">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transform transition-transform duration-500 ease-in-out 
                   group-hover:scale-110 group-hover:-translate-y-1 active:scale-105"
      />
    </div>
  );
}

// ✅ Animated Counter
function Counter({ end, label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2s animation
    const step = end / (duration / 50);

    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        clearInterval(interval);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 50);

    return () => clearInterval(interval);
  }, [end]);

  return (
    <div>
      <h1 className="text-6xl font-bold">{count}</h1>
      <p className="text-gray-400 uppercase tracking-widest text-sm mt-2">{label}</p>
    </div>
  );
}

export default function Home() {
  // ✅ Typing effect (sequential, repeat)
const texts = ["WARP®", "STUDIO"];
const [currentText, setCurrentText] = useState("");
const [textIndex, setTextIndex] = useState(0);
const [charIndex, setCharIndex] = useState(0);

useEffect(() => {
  let timeout;

  if (charIndex < texts[textIndex].length) {
    // still typing current word
    timeout = setTimeout(() => {
      setCurrentText((prev) => prev + texts[textIndex][charIndex]);
      setCharIndex((prev) => prev + 1);
    }, 200);
  } else {
    // finished typing current word
    timeout = setTimeout(() => {
      setCurrentText("");       // reset text
      setCharIndex(0);          // reset char
      setTextIndex((prev) => (prev + 1) % texts.length); // move to next word, loop
    }, 1000); // pause before switching
  }

  return () => clearTimeout(timeout);
}, [charIndex, textIndex]);


  // Logos
  const logos = [
    "/images/logo1.webp",
    "/images/logo2.jpg",
    "/images/logo3.png",
    "/images/logo4.jpg",
    "/images/logo5.webp",
    "/images/logo6.png",
  ];

  // Slides for touch scroll
  const slides = [
    { title: "Design", desc: "We create user-focused designs that bring your brand's vision to life.", img: "/images/boy3.webp" },
    { title: "Marketing", desc: "Our marketing solutions drive growth and elevate your brand's presence.", img: "/images/flower.jpg" },
    { title: "Concept", desc: "We develop innovative ideas that form the foundation of standout projects.", img: "/images/girl2.jpeg" },
    { title: "Branding", desc: "Our branding expertise transforms concepts into memorable identities.", img: "/images/laptop.jpg" },
  ];

  // ✅ Intersection Observer for Works Section
  const worksRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (worksRef.current) observer.observe(worksRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* ✅ Fixed Logo */}
      <div
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 cursor-pointer"
        onClick={() => window.location.reload()}
      >
        <Image src="/images/logo1.png" alt="Logo" width={100} height={100} className="object-contain" />
      </div>

      {/* SECTION 1: Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center relative px-4">
        {/* Side Images - Left */}
        <div className="absolute top-1/4 left-[10%] flex flex-col gap-4">
          <ImgBox src="/images/boy.jpg" alt="Image 1" />
          <ImgBox src="/images/girl.jpg" alt="Image 2" />
          <ImgBox src="/images/car.jpg" alt="Image 3" />
          <ImgBox src="/images/cycle.jpeg" alt="Image 4" />
           </div>
        {/* Side Images - Right */}
        <div className="absolute top-1/4 right-[10%] flex flex-col gap-4">
          <ImgBox src="/images/boy2.jpeg" alt="Image 5" />
          <ImgBox src="/images/shoe.jpeg" alt="Image 6" />
          <ImgBox src="/images/boy3.webp" alt="Image 7" />
          <ImgBox src="/images/car.webp" alt="Image 8" />
        </div>

        {/* Center Typing Text */}
        <div className="flex flex-col items-center text-center">
          <h1 className="text-6xl md:text-9xl font-bold tracking-wide">{currentText}</h1>
          <p className="mt-4 text-gray-300 text-base md:text-lg">
            From Concept to Creation — Beautiful design <br /> has the power to captivate audiences.
          </p>
        </div>
      </section>

      {/* SECTION 2: About */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-right px-6 md:px-20 gap-10">
        <div className="max-w-4xl text-left">
          <h1 className="text-4xl md:text-7xl font-light leading-tight">
            We Don’t Just Design for the <span className="font-semibold">Present</span> — We Craft Experiences
            for the <span className="font-semibold">Future.</span>
          </h1>
          <p className="mt-6 text-gray-400 max-w-2xl text-lg-items-left">
            Specializing in creating visually captivating designs that leave a lasting impression by transforming
            your ideas into stunning visuals. Crafting unique and immersive brand narratives that captivate
            audiences across digital platforms.
          </p>
        </div>
      </section>

      {/* SECTION 3: Auto Sliding Logos */}
      <section className="bg-black py-20 overflow-hidden relative">
        <div className="flex animate-slide">
          {logos.concat(logos).map((logo, i) => (
            <div key={i} className="flex-shrink-0 w-[200px] h-[120px] flex items-center justify-center mx-6 bg-neutral-900 rounded-lg">
              <Image src={logo} alt={`Logo ${i + 1}`} width={120} height={60} className="object-contain" />
            </div>
          ))}
        </div>
      </section>
{/* SECTION 4: Works Showcase (🔥 Fixed Overlay + Colors) */}
<section ref={worksRef} className="bg-black text-white py-20">
  {/* WORKS heading with animation */}
  <h1 className="text-center text-6xl md:text-8xl font-bold mb-16">
    {"WORKS".split("").map((char, i) => (
      <span
        key={i}
        className={`inline-block opacity-0 ${inView ? "animate-fadeLetter" : ""}`}
        style={{ animationDelay: `${i * 0.2}s` }}
      >
        {char}
      </span>
    ))}
  </h1>

  <div className="flex flex-col gap-32">
    {[
      { word: "SPORT", img: "/images/shoe.jpeg", rotate: "-5", color: "text-white-100" },
      { word: "MODERN", img: "/images/foreign2.jpeg", rotate: "5", color: "text-white-100" },
      { word: "FUTURE", img: "/images/car.webp", rotate: "-5", color: "text-white-100" },
    ].map((item, i) => (
      <div key={i} className="relative flex items-center justify-center overflow-hidden">
        
        {/* 🔥 Text (in front of image) */}
        <div className="absolute inset-0 flex items-center whitespace-nowrap z-20 animate-marquee">
          <h2 className={`text-[80px] md:text-[120px] font-bold opacity-90 mx-8 ${item.color}`}>
            {item.word} {item.word} {item.word} {item.word} {item.word}
          </h2>
          <h2 className={`text-[80px] md:text-[120px] font-bold opacity-90 mx-8 ${item.color}`}>
            {item.word} {item.word} {item.word} {item.word} {item.word}
          </h2>
        </div>

        {/* 🔥 Rotating image (goes behind text) */}
        <div
          className={`relative z-10 transform rotate-[${item.rotate}deg] hover:rotate-0 transition-transform duration-500`}
        >
          <Image
            src={item.img}
            alt={item.word}
            width={600}
            height={400}
            className="rounded-xl object-cover shadow-lg opacity-80"
          />
        </div>
      </div>
    ))}
  </div>
</section>

      {/* SECTION 5: Services Letter Animation */}
<section className="py-20 flex justify-center">
  <div className="flex space-x-4 text-6xl md:text-8xl font-bold">
    {"SERVICES".split("").map((char, i) => (
      <span
        key={i}
        className="letter-animate"
        style={{ animationDelay: `${i * 0.2}s` }}
      >
        {char}
      </span>
    ))}
  </div>
</section>

      {/* SECTION 6: Touch Scroll Slider */}
      <section className="relative w-full overflow-x-scroll flex snap-x snap-mandatory scrollbar-hide">
        {slides.map((slide, i) => (
          <div key={i} className="snap-center min-w-full flex flex-col md:flex-row items-center justify-center gap-10 px-10 py-20">
            <div className="max-w-md text-left">
              <h1 className="text-5xl md:text-6xl font-bold">{slide.title}</h1>
              <p className="mt-4 text-gray-300 text-lg">{slide.desc}</p>
              <button className="mt-6 w-12 h-12 flex items-center justify-center rounded-full border border-white hover:bg-white hover:text-black transition">↑</button>
            </div>
            <div className="w-[300px] h-[300px] relative">
              <Image src={slide.img} alt={slide.title} fill className="object-cover rounded-lg" />
            </div>
          </div>
        ))}
      </section>

      {/* SECTION 7: Floating Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-6 bg-neutral-900/80 backdrop-blur px-6 py-3 rounded-full shadow-lg">
          <a href="/home" className="font-bold bg-white text-black px-4 py-2 rounded-md border border-white">HOME</a>
          <a href="/about" className="hover:underline">ABOUT </a>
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

      {/* SECTION 8: About with Counters */}
      <section className="bg-black text-white py-32 px-6 md:px-20 flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-light leading-snug">Every number tells a story.</h1>
          <h2 className="text-2xl md:text-3xl text-gray-400 mt-4">And we’re here to help you make sense of it.</h2>
        </div>
        <div className="flex flex-col gap-12">
          <Counter end={37} label="Loyal Clients" />
          <Counter end={85} label="Projects Completed" />
          <Counter end={12} label="Team Members" />
        </div>
      </section>

      {/* SECTION 9: Small Description */}
      <section className="px-6 md:px-20 text-gray-400 text-sm max-w-3xl pb-12">
        <p>
          We don’t just design—we drive results. Our creative strategies are built to grow your business by increasing visibility, engagement, and revenue.
        </p>
      </section>

      {/* SECTION 10: Gallery */}
      <section className="w-full">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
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
            <div key={i} className="relative w-full h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden group">
              <Image src={img.src} alt={img.alt} fill className="object-cover transform transition-transform duration-500 group-hover:scale-110" />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 11: Footer */}
      <footer className="bg-black text-gray-400 text-sm mt-24 pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Link href="/"><Image src="/images/logo1.png" alt="Logo" width={40} height={40} className="object-contain" /></Link>
            </div>
            <p className="text-gray-400">Beautiful design has the power <br />to captivate audiences.</p>
          </div>
          <div>
            <h3 className="uppercase tracking-wider text-white mb-6">Utilities</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Style Guide</a></li>
              <li><a href="#" className="hover:text-white">Instructions</a></li>
              <li><a href="#" className="hover:text-white">Licenses</a></li>
              <li><a href="#" className="hover:text-white">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="uppercase tracking-wider text-white mb-6">Follow Us</h3>
            <div className="flex gap-6">
              <a href="#" className="bg-neutral-900 p-2 rounded hover:bg-neutral-700">▶️</a>
              <a href="#" className="bg-neutral-900 p-2 rounded hover:bg-neutral-700">📸</a>
              <a href="#" className="bg-neutral-900 p-2 rounded hover:bg-neutral-700">🅕</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 py-12">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p>© 2025 WARP. All Rights Reserved.</p>
            <p>
              Powered By <a href="#" className="hover:underline">Webflow</a> &nbsp; Built By{" "}
              <a href="#" className="hover:underline">Rick Mummery</a>
            </p>
          </div>
        </div>
      </footer>


      {/* KEYFRAMES */}
      <style jsx>{`
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-slide {
          display: flex;
          width: calc(200px * 12);
          animation: slide 20s linear infinite;
        }
        @keyframes fadeDown {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeDown { animation: fadeDown 0.6s forwards; }
        @keyframes fadeLetter {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeLetter { animation: fadeLetter 0.6s forwards; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee 15s linear infinite; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeLoop {
  0% { opacity: 0; transform: translateY(20px); }
  20% { opacity: 1; transform: translateY(0); }
  80% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-20px); }
}

.letter-animate {
  display: inline-block;
  opacity: 0;
  animation: fadeLoop 2s infinite;
}

      `}</style>
    </div>
  );
}
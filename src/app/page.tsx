"use client";

import Image from "next/image";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen px-6 md:px-8 overflow-hidden bg-[#001F3F]">
      {/* Animated Radial Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#1e3a8a,#3b82f6,#60a5fa)] animate-gradient-x opacity-70"></div>

      {/* Glass Effect Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-2xl"></div>

      {/* Floating Blue Blobs */}
      <div className="absolute top-8 left-8 w-72 h-72 bg-blue-400/40 rounded-full blur-3xl animate-pulse animate-delay-0"></div>
      <div className="absolute bottom-16 right-8 w-80 h-80 bg-sky-500/40 rounded-full blur-3xl animate-bounce animate-delay-300"></div>

      {/* Content Wrapper */}
      <div className="relative z-10 grid md:grid-cols-2 items-center gap-12 max-w-7xl mx-auto">
        {/* Left Side - Intro */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-sky-400 to-cyan-400 drop-shadow-[0_0_25px_rgba(255,255,255,0.8)] animate-fade-in">
            Hey 👋 I’m <br /> <span className="text-white">Usman Yousaf</span>
          </h1>

          <p className="mt-6 max-w-xl text-base md:text-xl text-gray-200/90 leading-relaxed animate-fade-in delay-200">
            🚀 Businessman • Developer • AI Enthusiast  
            I love creating <span className="text-blue-300 font-semibold">colourful</span> &  
            <span className="text-cyan-300 font-semibold"> modern</span> experiences for the web ✨
          </p>

          <div className="mt-10 flex flex-wrap justify-center md:justify-start gap-6 animate-fade-in delay-500">
            <button
              onClick={() => scrollToSection("work")}
              className="px-8 py-4 text-lg bg-linear-to-r from-blue-600 via-sky-500 to-cyan-400 text-white font-bold rounded-2xl shadow-lg hover:scale-110 hover:shadow-[0_0_40px_rgba(0,150,255,0.6)] transition-all duration-300"
            >
              🚀 Explore My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 text-lg bg-white/10 backdrop-blur-lg border border-white/30 text-white font-semibold rounded-2xl shadow hover:scale-105 transition-all duration-300"
            >
              📩 Contact Me
            </button>
          </div>
        </div>

        {/* Right Side - Profile Picture */}
        <div className="flex justify-center md:justify-end mt-10 md:mt-0">
          <div className="relative group">
            <div className="absolute inset-0 w-full h-full rounded-full bg-linear-to-r from-blue-500 via-sky-400 to-cyan-300 blur-3xl opacity-70 animate-pulse"></div>
            <Image
              src="/usman.jpg"
              alt="Usman Yousaf"
              width={420}
              height={420}
              className="relative w-72 h-72 md:w-104 md:h-104 rounded-full object-cover shadow-[0_0_40px_rgba(255,255,255,0.3)] border-4 border-white/50 group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

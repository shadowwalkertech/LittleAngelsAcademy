import React, { useState } from "react";
import Link from "next/link";
import Head from "next/head";
import {
  Sparkles,
  Award,
  HeartHandshake,
  GraduationCap,
  Globe,
  Music,
  Code,
  ArrowRight,
  ChevronRight,
  Filter,
  Check
} from "lucide-react";

export default function OurProgrammes() {
  // Categories Filter State
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = [
    { id: "all", name: "All Programmes" },
    { id: "curriculum", name: "Core Curriculum" },
    { id: "enrichment", name: "Special Enrichment" },
  ];

  const programs = [
    {
      id: 1,
      name: "STEAM",
      category: "enrichment",
      desc: "Science, Technology, Engineering, Arts & Mathematics — preparing children for a future-ready education.",
      link: "https://littleangelsacademyschool.com/our-programs/program/?program_id=19",
      icon: Sparkles,
      color: "bg-red-500/10 text-red-500 border-red-500/20",
    },
    {
      id: 2,
      name: "TVET Program",
      category: "curriculum",
      desc: "Technical and Vocational Education and Training — equipping students with practical, hands-on skills for the modern world.",
      link: "https://littleangelsacademyschool.com/our-programs/program/?program_id=12",
      icon: Award,
      color: "bg-accent/10 text-accent border-accent/20",
    },
    {
      id: 3,
      name: "Special Education Needs",
      category: "enrichment",
      desc: "A dedicated program catering for children with disabilities such as autism and cerebral palsy, with specially trained teachers.",
      link: "https://littleangelsacademyschool.com/our-programs/program/?program_id=10",
      icon: HeartHandshake,
      color: "bg-primary/10 text-primary border-primary/20",
    },
    {
      id: 4,
      name: "GES Programmes",
      category: "curriculum",
      desc: "Following the Ghana Education Service curriculum to ensure every child meets national academic standards.",
      link: "https://littleangelsacademyschool.com/our-programs/program/?program_id=9",
      icon: GraduationCap,
      color: "bg-purple-600/10 text-purple-600 border-purple-600/20",
    },
    {
      id: 5,
      name: "Cambridge Curriculum",
      category: "curriculum",
      desc: "An internationally recognized curriculum that prepares students for global academic and career opportunities.",
      link: "/contact-us",
      isExternal: false,
      icon: Globe,
      color: "bg-emerald-600/10 text-emerald-600 border-emerald-600/20",
    },
    {
      id: 6,
      name: "Music Class",
      category: "enrichment",
      desc: "One of the significant benefits of music classes for children is improved cognitive development, memory and concentration.",
      link: "/contact-us",
      isExternal: false,
      icon: Music,
      color: "bg-pink-600/10 text-pink-600 border-pink-600/20",
    },
    {
      id: 7,
      name: "Coding Class",
      category: "enrichment",
      desc: "Coding improves logical and critical thinking skills. Children develop a structured approach to problem-solving.",
      link: "/contact-us",
      isExternal: false,
      icon: Code,
      color: "bg-indigo-600/10 text-indigo-600 border-indigo-600/20",
    },
  ];

  const filteredPrograms =
    activeFilter === "all" ? programs : programs.filter((p) => p.category === activeFilter);

  return (
    <>
      <Head>
        <title>Our Programmes | Little Angels Academy</title>
        <meta
          name="description"
          content="Explore our school programs including GES & Cambridge Curriculums, STEAM, TVET training, Coding, Music, and our inclusive Special Education Needs program."
        />
        <meta name="keywords" content="STEAM curriculum, TVET Ghana, Special Needs Kumasi, Cambridge curriculum Ghana, coding class school" />
      </Head>

      {/* Inner Page Banner */}
      <section className="inner-banner font-sans">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight select-none">Our Programmes</h1>
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-200">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-accent" />
            <span className="text-accent select-none">Our Programmes</span>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center font-sans">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3 block">ACADEMIC EXCELLENCE</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4 leading-tight">
            Our Programs
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mx-auto mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Little Angels Academy opened its doors in 2008 with a unique vision to provide its students with a quality education. We bridge international and local educational standards to prepare future leaders.
          </p>
        </div>

        {/* Categories Filter Tabs */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-10">
          <div className="flex flex-wrap justify-center gap-3.5 font-sans">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider border transition-all duration-300 flex items-center gap-1.5 ${
                  activeFilter === cat.id
                    ? "bg-accent border-accent text-white shadow-md shadow-accent/25"
                    : "bg-white border-gray-200 text-primary hover:border-accent hover:text-accent"
                }`}
              >
                {activeFilter === cat.id && <Check className="w-4 h-4 shrink-0" />}
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 font-sans">
            {filteredPrograms.map((prog) => {
              const Icon = prog.icon;
              const isExt = prog.isExternal !== false;
              return (
                <div key={prog.id} className="card-premium p-8 flex flex-col justify-between h-full border border-gray-50 bg-white">
                  <div>
                    {/* Program icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${prog.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {/* Category Label */}
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/10 px-2.5 py-1 rounded-full mb-3 inline-block">
                      {prog.category === "curriculum" ? "Core Curriculum" : "Special Enrichment"}
                    </span>
                    <h3 className="font-extrabold text-xl text-primary mb-3.5 leading-tight">{prog.name}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8">{prog.desc}</p>
                  </div>

                  {/* CTA link */}
                  {isExt && prog.link.startsWith("http") ? (
                    <a
                      href={prog.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="call_to-btn w-full text-center flex items-center justify-center text-xs tracking-wider"
                    >
                      <span>Enroll / Learn More</span>
                      <ArrowRight className="w-4 h-4 ml-1.5" />
                    </a>
                  ) : (
                    <Link
                      href={prog.link}
                      className="call_to-btn w-full text-center flex items-center justify-center text-xs tracking-wider"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Admission CTA Banner */}
      <section className="relative py-16 text-center text-white bg-red-school overflow-hidden font-sans">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/20 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none blur-3xl" />

        <div className="relative z-15 max-w-4xl mx-auto px-4 flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight select-none">
            Admission Opened. You Can Apply Now.
          </h2>
          <p className="text-white/80 max-w-xl text-sm md:text-base leading-relaxed select-none">
            Give your child a foundation of excellence. Enquire now and join the Little Angels family for the 2025/2026 academic year.
          </p>
          <Link href="/contact-us" className="call_to-btn mt-2 border border-white/20">
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}

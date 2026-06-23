import React from "react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import { ChevronRight, ArrowRight } from "lucide-react";

export default function OurStaffs() {
  const staffMembers = [
    {
      name: "Mrs. Abena Asante",
      role: "Headmistress",
      desc: "Providing vision and educational leadership to our staff and students since 2012.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mr. Kwame Boateng",
      role: "STEAM Coordinator",
      desc: "Guiding hands-on experiments, scientific discoveries, and mathematical logic.",
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mrs. Ama Mensah",
      role: "Special Needs Teacher",
      desc: "Certified practitioner catering to autistic children with customized support systems.",
      image: "https://images.unsplash.com/photo-1580894732444-8fecef2271ff?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mr. Kofi Acheampong",
      role: "Music Tutor",
      desc: "Developing children's rhythm, hearing, coordination and memory through song.",
      image: "https://images.unsplash.com/photo-1489980508314-941910ded1f4?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mrs. Adwoa Owusu",
      role: "GES Class Teacher",
      desc: "Committed teacher instructing core Ghana Education Service subjects with flair.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mr. Yaw Darko",
      role: "ICT & Coding Teacher",
      desc: "Equipping young minds with programmatic logic, structural code, and computer skills.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mrs. Efua Boakye",
      role: "Cambridge Programme Lead",
      desc: "Overseeing international coursework preparations and academic integrations.",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mr. Nana Osei",
      role: "Sports Coordinator",
      desc: "Promoting physical fitness, athletic skill, coordination and healthy school teamwork.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&h=300&fit=crop",
    },
  ];

  return (
    <>
      <Head>
        <title>Our Staff | Little Angels Academy</title>
        <meta
          name="description"
          content="Meet the dedicated and trained teachers, coordinators, and directors who make Little Angels Academy a standout school in Kumasi, Ghana."
        />
      </Head>

      {/* Page Banner */}
      <section className="inner-banner font-sans">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight select-none">Our Staff</h1>
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-200">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-accent" />
            <span className="text-accent select-none">Our Staff</span>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center font-sans">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3 block">OUR EDUCATORS</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4 leading-tight">
            The Team That Makes This School a Standout
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mx-auto mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Our dedicated and passionate educators bring out the best in every child. Each teacher at Little Angels Academy is trained, caring, and committed to excellence in all areas of development.
          </p>
        </div>

        {/* Staff Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-sans">
            {staffMembers.map((teach, idx) => (
              <div key={idx} className="card-premium p-6 text-center flex flex-col items-center bg-white border border-gray-50">
                {/* Circular photo border container */}
                <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-md mb-6 hover:scale-105 transition-transform duration-300">
                  <Image
                    src={teach.image}
                    alt={teach.name}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-extrabold text-lg text-primary leading-tight mb-1">{teach.name}</h3>
                <span className="text-accent text-[12.5px] font-bold uppercase tracking-wider mb-4 block">{teach.role}</span>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{teach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join the Team CTA banner */}
      <section className="relative py-16 text-center text-white bg-primary overflow-hidden font-sans">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/15 rounded-full -translate-x-1/3 -translate-y-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-red-school/15 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight select-none">
            Want to Join Our Team?
          </h2>
          <p className="text-white/80 max-w-xl text-sm md:text-base leading-relaxed select-none">
            We are always looking for passionate, dedicated educators to join our family. If you're committed to nurturing young minds, reach out.
          </p>
          <Link href="/contact-us" className="call_to-btn mt-2">
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}

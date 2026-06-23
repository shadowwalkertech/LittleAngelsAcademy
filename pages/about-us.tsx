import React from "react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import {
  ShieldCheck,
  Users,
  Lightbulb,
  CheckSquare,
  UserCheck,
  Heart,
  BookOpen,
  Network,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronRight
} from "lucide-react";

export default function AboutUs() {
  const coreValues = [
    {
      title: "Integrity",
      desc: "At Little Angels Academy, we endeavor to instill qualities of judgement, self-reliance, integrity and self-discipline in our students.",
      icon: ShieldCheck,
      color: "bg-red-500/10 text-red-500 border-red-500/20",
    },
    {
      title: "Team Work",
      desc: "We encourage healthy relationships and mutual respect amongst staff and students. We believe in the philosophy that 'Two heads are better than one'.",
      icon: Users,
      color: "bg-accent/10 text-accent border-accent/20",
    },
    {
      title: "Creativity",
      desc: "We cultivate a learning environment where ideas come to life and imagination runs wild.",
      icon: Lightbulb,
      color: "bg-primary/10 text-primary border-primary/20",
    },
    {
      title: "Accountability",
      desc: "Demonstrating a personal and institutional accountability for student learning, ethical conduct, and adherence to mandates and policies.",
      icon: CheckSquare,
      color: "bg-purple-600/10 text-purple-600 border-purple-600/20",
    },
    {
      title: "Honesty",
      desc: "We act with honesty and integrity in our academic, personal and professional affairs.",
      icon: UserCheck,
      color: "bg-emerald-600/10 text-emerald-600 border-emerald-600/20",
    },
    {
      title: "Compassion",
      desc: "We acknowledge the compassion and forgiveness of God and share our own compassion by following his lead.",
      icon: Heart,
      color: "bg-pink-600/10 text-pink-600 border-pink-600/20",
    },
    {
      title: "Learning",
      desc: "We celebrate an environment that actively cultivates lifelong learning. We believe lifelong learning is essential in a constantly changing world.",
      icon: BookOpen,
      color: "bg-sky-600/10 text-sky-600 border-sky-600/20",
    },
    {
      title: "Collective Action",
      desc: "We believe in engaging and organizing our members to work for the common good. Collective action in bargaining, lobbying, and coalition building strengthens each individual voice.",
      icon: Network,
      color: "bg-indigo-600/10 text-indigo-600 border-indigo-600/20",
    },
  ];

  return (
    <>
      <Head>
        <title>About Us | Little Angels Academy</title>
        <meta
          name="description"
          content="Learn about Little Angels Academy's history since 2008, welcome message from our headmistress, and the 8 core values that guide our inclusive education center in Kumasi-Patase."
        />
      </Head>

      {/* Inner Page Banner - Adward Inner Hero Style */}
      <section className="inner-banner font-sans">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight select-none">About Us</h1>
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-200">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-accent" />
            <span className="text-accent select-none">About Us</span>
          </div>
        </div>
      </section>

      {/* Welcome Message (2-column section) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - Text Details */}
          <div className="lg:col-span-7 flex flex-col gap-5 font-sans">
            <span className="text-red-school font-bold text-sm uppercase tracking-widest">A MESSAGE FROM THE HEADMISTRESS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary leading-tight">
              Welcome to Little Angels Academy
            </h2>
            <div className="w-16 h-1.5 bg-accent rounded-full mb-2.5" />
            
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              I warmly welcome you to Little Angels Academy, an inclusive educational centre. At Little Angels Academy, we believe in the holistic development of our scholars — the spiritual, moral, intellectual, creative, and socio-cultural development of our scholars.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Our educational activities are carefully structured to meet GES recommendations and ensure that the Intelligence Quotient (IQ), Emotional Intelligence (EI), and Artificial Intelligence (AI) of the children are fully developed to meet the expectations and challenges of the larger world.
            </p>

            {/* Highlights bullet badges */}
            <div className="flex flex-wrap gap-4 mt-3">
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold uppercase px-4 py-2.5 rounded-xl border border-primary/20">
                <Sparkles className="w-4 h-4 text-accent shrink-0" />
                <span>Full Day Sessions</span>
              </span>
              <span className="inline-flex items-center gap-2 bg-accent/15 text-primary text-xs font-bold uppercase px-4 py-2.5 rounded-xl border border-accent/20">
                <Users className="w-4 h-4 text-accent shrink-0" />
                <span>Varied Classes</span>
              </span>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="lg:col-span-5 relative w-full h-[300px] sm:h-[400px] lg:h-[420px]">
            {/* Visual Backdrops */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent/15 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-4 -left-4 w-36 h-36 bg-red-school/10 rounded-full blur-3xl z-0" />

            <div className="relative w-full h-full overflow-hidden rounded-2xl border-4 border-white shadow-xl z-10">
              <Image
                src="/public/about/65bd2f1a28af9e207079ad5793cfc614ba467f1d374dd4ee33f8364f033e452cWhatsApp Image 2026-04-01 at 12.50.13 PM.jpg"
                alt="Headmistress Welcome - Little Angels Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover hover:scale-103 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 md:py-24 bg-bg-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center flex flex-col items-center mb-16">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3">OUR PILLARS OF EXCELLENCE</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary leading-tight">
            Our Core Values
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mt-3.5 mb-5" />
          <p className="text-gray-600 text-sm md:text-base max-w-xl">
            Our core values speak highly of our institution and represent what we adhere to and value.
          </p>
        </div>

        {/* 2 Rows of 4 Grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-sans">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="card-premium p-7 flex flex-col h-full bg-white">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${val.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-lg text-primary mb-3.5">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* About the School (Repeat of Homepage section 2 for layout alignment) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[430px] lg:order-2">
            <div className="absolute -top-4 -right-4 w-28 h-28 bg-accent/25 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-red-school/15 rounded-full blur-2xl z-0" />
            
            <div className="relative w-full h-full overflow-hidden rounded-2xl border-4 border-white shadow-xl z-10">
              <Image
                src="/public/features/f5d22e2b93e0ef4dfb6fc1fbd3d5807718e8de430c47e374e38b3659f2c3a1d11 (1).jpg"
                alt="Students Learning - Little Angels Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex flex-col gap-5 font-sans lg:order-1">
            <span className="text-red-school font-bold text-sm uppercase tracking-widest">ABOUT LITTLE ANGELS</span>
            <h2 className="text-3xl font-extrabold text-primary leading-tight">
              Best Place for Your Child's Education
            </h2>
            <div className="w-16 h-1.5 bg-accent rounded-full mb-2.5" />
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              The early life of a child's education underpins his/her academic performances. That is why at Little Angels Academy, we strive to provide the best tuition for your child.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Our teaching environment is very well structured and conditioned to promote safety, health, comfort, serenity and a good atmosphere for learning.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base bg-bg-light p-4 rounded-xl border-l-4 border-primary">
              We have a special needs programme that seeks to cater for children with disabilities such as autism, cerebral palsy, etc. With that in mind, we have trained teachers for this programme.
            </p>

            <ul className="flex flex-col gap-3.5 mt-3">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5.5 h-5.5 text-accent shrink-0 mt-0.5" />
                <span className="font-bold text-gray-700 text-sm md:text-base">We believe every child is intelligent so we care.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5.5 h-5.5 text-accent shrink-0 mt-0.5" />
                <span className="font-bold text-gray-700 text-sm md:text-base">Our well-learned teachers make a difference in your child's education.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Join Our School CTA (interactive banner) */}
      <section className="relative py-16 text-center text-white bg-primary overflow-hidden font-sans">
        {/* Shape backdrops */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/15 rounded-full -translate-x-1/3 -translate-y-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-red-school/15 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight select-none">
            Join Our School?
          </h2>
          <p className="text-white/80 max-w-xl text-sm md:text-base leading-relaxed select-none">
            Find out about our enrollment and admission processes for your child. We're happy to guide you through the process.
          </p>
          <Link href="/contact-us" className="call_to-btn mt-2">
            <span>Enquire</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import {
  ChevronRight,
  ArrowRight,
  Calendar,
  MapPin,
  Clock,
  Microscope,
  Trophy,
  GraduationCap,
  Music,
  Heart,
  Filter,
  Check,
} from "lucide-react";

export default function Events() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", name: "All Events" },
    { id: "upcoming", name: "Upcoming" },
    { id: "past", name: "Past Events" },
  ];

  const events = [
    {
      id: 1,
      title: "STEAM Exhibition Day 2025",
      date: "September 15, 2025",
      time: "9:00 AM – 3:00 PM",
      location: "Little Angels Academy Main Hall",
      status: "upcoming",
      description:
        "Join us for our annual Science, Technology, Engineering, Arts & Mathematics exhibition where students showcase innovative projects, robotics demonstrations, and coding achievements. Parents and families are welcome to attend and witness the creative brilliance of our scholars.",
      highlights: [
        "Student robotics demonstrations",
        "Live coding showcase",
        "Science experiment presentations",
        "Art & design gallery",
      ],
      icon: Microscope,
      color: "bg-emerald-500",
      lightColor: "bg-emerald-50 text-emerald-600 border-emerald-200",
      image: "/assets/img/gallery/1.jpg",
    },
    {
      id: 2,
      title: "Annual Sports & Athletics Festival",
      date: "October 22, 2025",
      time: "8:00 AM – 4:00 PM",
      location: "Patase Community Grounds, Kumasi",
      status: "upcoming",
      description:
        "Our annual sports festival brings together students, parents, and the community for a day of athletic competition, teamwork, and school spirit. Events include track races, football, relay events, and fun games for all age groups.",
      highlights: [
        "Track & field competitions",
        "Inter-house football tournament",
        "Fun relay races for parents",
        "Award ceremony for champions",
      ],
      icon: Trophy,
      color: "bg-accent",
      lightColor: "bg-amber-50 text-amber-600 border-amber-200",
      image: "/assets/img/gallery/2.jpg",
    },
    {
      id: 3,
      title: "Graduation & Speech Day",
      date: "July 18, 2025",
      time: "10:00 AM – 1:00 PM",
      location: "Little Angels Academy Assembly Hall",
      status: "upcoming",
      description:
        "Celebrate the achievements of our graduating JHS scholars as they advance to the next chapter of their academic journey. The ceremony features inspiring speeches, award presentations, and cultural performances by our talented students.",
      highlights: [
        "Graduating class procession",
        "Academic excellence awards",
        "Cultural dance performances",
        "Guest speaker address",
      ],
      icon: GraduationCap,
      color: "bg-primary",
      lightColor: "bg-blue-50 text-blue-600 border-blue-200",
      image: "/assets/img/gallery/3.jpg",
    },
    {
      id: 4,
      title: "Music & Carols Night 2024",
      date: "December 13, 2024",
      time: "5:00 PM – 8:00 PM",
      location: "Little Angels Academy Courtyard",
      status: "past",
      description:
        "A beautiful evening of vocal and instrumental recitals performed by our Music Class students. The night featured Christmas carols, traditional Ghanaian hymns, and modern performances that delighted parents and guests.",
      highlights: [
        "Choir Christmas carols",
        "Instrumental recitals",
        "Traditional drum ensemble",
        "Student solo performances",
      ],
      icon: Music,
      color: "bg-pink-500",
      lightColor: "bg-pink-50 text-pink-600 border-pink-200",
      image: "/assets/img/gallery/4.jpg",
    },
    {
      id: 5,
      title: "Autism Awareness & Special Education Seminar",
      date: "April 2, 2024",
      time: "9:00 AM – 12:00 PM",
      location: "Little Angels Academy Conference Room",
      status: "past",
      description:
        "In observance of World Autism Awareness Day, Little Angels Academy hosted an outreach seminar for parents and educators. The event featured expert talks on supporting children with autism and cerebral palsy, therapy demonstrations, and resource sharing.",
      highlights: [
        "Expert panel on autism support",
        "Parent therapy guidance session",
        "Resource toolkit distribution",
        "Interactive Q&A with specialists",
      ],
      icon: Heart,
      color: "bg-red-school",
      lightColor: "bg-red-50 text-red-600 border-red-200",
      image: "/assets/img/faq/1.jpg",
    },
  ];

  const filteredEvents =
    activeFilter === "all"
      ? events
      : events.filter((e) => e.status === activeFilter);

  return (
    <>
      <Head>
        <title>Events | Little Angels Academy</title>
        <meta
          name="description"
          content="Stay up to date with events at Little Angels Academy — STEAM exhibitions, sports festivals, graduation ceremonies, music nights, and special education seminars."
        />
      </Head>

      {/* Inner Page Banner */}
      <section className="inner-banner font-sans">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight select-none">
            Our Events
          </h1>
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-200">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-accent" />
            <span className="text-accent select-none">Events</span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white font-sans">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3 block">
            SCHOOL CALENDAR
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4 leading-tight">
            Little Angels Academy Events
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mx-auto mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Yearly, we conduct events and programs. We try as much as possible
            to keep records of all events. Explore our upcoming and past school
            activities below.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-10">
          <div className="flex flex-wrap justify-center gap-3.5">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider border transition-all duration-300 flex items-center gap-1.5 ${
                  activeFilter === f.id
                    ? "bg-accent border-accent text-white shadow-md shadow-accent/25"
                    : "bg-white border-gray-200 text-primary hover:border-accent hover:text-accent"
                }`}
              >
                {activeFilter === f.id && (
                  <Check className="w-4 h-4 shrink-0" />
                )}
                <span>{f.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Events List */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 flex flex-col gap-10">
          {filteredEvents.length === 0 && (
            <div className="text-center py-16 text-gray-400 text-sm">
              No events found for this filter.
            </div>
          )}
          {filteredEvents.map((event, idx) => {
            const Icon = event.icon;
            const isEven = idx % 2 === 0;
            return (
              <div
                key={event.id}
                className="card-premium overflow-hidden border border-gray-50 bg-white"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 ${
                    isEven ? "" : "lg:direction-rtl"
                  }`}
                >
                  {/* Image Side */}
                  <div
                    className={`lg:col-span-5 relative h-64 lg:h-auto min-h-[280px] ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    {/* Status Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className={`text-white text-[11px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${event.color}`}
                      >
                        {event.status === "upcoming"
                          ? "📅 Upcoming"
                          : "✅ Completed"}
                      </span>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div
                    className={`lg:col-span-7 p-8 md:p-10 flex flex-col justify-center ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {/* Icon + Category */}
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${event.lightColor}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${event.lightColor}`}
                      >
                        {event.status === "upcoming"
                          ? "Upcoming Event"
                          : "Past Event"}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-xl md:text-2xl text-primary mb-3 leading-tight">
                      {event.title}
                    </h3>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-x-5 gap-y-2 mb-4 text-xs md:text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-accent shrink-0" />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-accent shrink-0" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-accent shrink-0" />
                        {event.location}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      {event.description}
                    </p>

                    {/* Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {event.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="flex items-start gap-2 text-xs font-semibold text-gray-700"
                        >
                          <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          {h}
                        </span>
                      ))}
                    </div>

                    {event.status === "upcoming" && (
                      <Link
                        href="/contact-us"
                        className="call_to-btn w-fit text-xs tracking-wider"
                      >
                        <span>Register / Enquire</span>
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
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
            Give your child a foundation of excellence. Enquire now and join the
            Little Angels family for the 2025/2026 academic year.
          </p>
          <Link
            href="/contact-us"
            className="call_to-btn mt-2 border border-white/20"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}

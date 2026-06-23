import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import {
  Music,
  Code,
  Calendar,
  Image as ImageIcon,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Clock,
  Sparkles,
  Heart,
  Award,
  GraduationCap
} from "lucide-react";

export default function Home() {
  // Hero Slider State
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const heroSlides = [
    {
      label: "Welcome Back Angels",
      title: "Unlock Your Potential",
      image: "/assets/img/hero/1.jpg",
      bgClass: "from-primary/90 via-primary/75 to-transparent",
    },
    {
      label: "Welcome Back to Angels",
      title: "Let's Get Ready to Learn",
      image: "/assets/img/hero/2.jpg",
      bgClass: "from-primary/95 via-primary/80 to-transparent",
    },
  ];

  // Auto transition hero slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
  };
  const prevHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // Testimonials Slider State
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials = [
    {
      name: "Abena Mansah",
      role: "Parent of JHS Student",
      location: "Kumasi, Ghana",
      quote: "Little Angels Academy has been a blessing to our family. The teachers are incredibly patient, and the TVET and coding programs have helped my daughter develop a logical mindset. I'm proud to see her computing skills grow so fast!",
      rating: 5,
    },
    {
      name: "Emmanuel Osei",
      role: "Parent of Special Needs Child",
      location: "Patase, Kumasi",
      quote: "Finding a school with a dedicated Special Education Needs program was challenging until we discovered Little Angels. The trained teachers cater perfectly to my son's autistic needs, providing a warm, supportive atmosphere.",
      rating: 5,
    },
    {
      name: "Kwaku Boateng",
      role: "Parent of Primary Student",
      location: "Behind Police Depo, Kumasi",
      quote: "The hybrid of Cambridge and GES curriculums gives our kids a unique global advantage. The music and coding classes keep them motivated every single day. I highly recommend this academy!",
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };
  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<null | "success" | "error">(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.message) {
      setFormStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      setFormStatus("error");
    }
  };

  // Programs List (6 items)
  const homePrograms = [
    {
      name: "STEAM",
      desc: "Science, Technology, Engineering, Arts & Mathematics preparation.",
      icon: Sparkles,
      color: "bg-red-school/10 text-red-school border-red-school/20",
    },
    {
      name: "TVET Program",
      desc: "Technical & vocational training for hands-on, practical skills.",
      icon: Award,
      color: "bg-accent/10 text-accent border-accent/20",
    },
    {
      name: "Special Education",
      desc: "Autism, cerebral palsy support from certified specialists.",
      icon: Heart,
      color: "bg-primary/10 text-primary border-primary/20",
    },
    {
      name: "GES Programmes",
      desc: "Ghana Education Service curriculum aligning to national standards.",
      icon: GraduationCap,
      color: "bg-purple-600/10 text-purple-600 border-purple-600/20",
    },
    {
      name: "Cambridge Curriculum",
      desc: "International courses offering global academic opportunities.",
      icon: Star,
      color: "bg-emerald-600/10 text-emerald-600 border-emerald-600/20",
    },
    {
      name: "Music Class",
      desc: "Instrument and theory lessons improving memory & concentration.",
      icon: Music,
      color: "bg-pink-600/10 text-pink-600 border-pink-600/20",
    },
  ];

  // Placeholder Teachers
  const placeholderTeachers = [
    {
      name: "Mrs. Abena Asante",
      role: "Headmistress",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mr. Kwame Boateng",
      role: "STEAM Coordinator",
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mrs. Ama Mensah",
      role: "Special Needs Educator",
      image: "https://images.unsplash.com/photo-1580894732444-8fecef2271ff?q=80&w=300&h=300&fit=crop",
    },
    {
      name: "Mr. Kofi Acheampong",
      role: "Music Director",
      image: "https://images.unsplash.com/photo-1489980508314-941910ded1f4?q=80&w=300&h=300&fit=crop",
    },
  ];

  return (
    <>
      <Head>
        <title>Little Angels Academy | Premium Inclusive School in Kumasi</title>
        <meta
          name="description"
          content="Journey Since 2008. Little Angels Academy offers GES & Cambridge Curriculums, STEAM, Coding, Music, and a dedicated Special Needs programme in Kumasi-Patase."
        />
        <meta name="keywords" content="school, Kumasi, special needs, education, GES, Cambridge, coding class, music class, Ghana" />
      </Head>

      {/* Hero Section Slider */}
      <section className="relative h-[480px] md:h-[600px] overflow-hidden bg-primary">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentHeroSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Slide Background Image */}
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                className="object-cover"
              />
              {/* Color Gradient Overlay - matching Adward template styling */}
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgClass}`} />
            </div>

            {/* Slide Content */}
            <div className="relative z-20 max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center">
              <div className="max-w-2xl text-white font-sans animate-slide-in">
                {/* Small Accent Tag */}
                <div className="inline-flex items-center gap-1.5 bg-accent/90 text-primary text-xs md:text-sm font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{slide.label}</span>
                </div>
                {/* Big Headline */}
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight select-none">
                  {slide.title}
                </h1>
                <p className="text-gray-200 text-sm md:text-lg mb-8 leading-relaxed font-medium select-none">
                  Nurturing intellectual curiosity, emotional intelligence, and hand-on practical skills in a secure environment. Discover why we have been Ghana's trusted home of education since 2008.
                </p>
                {/* CTA Button */}
                <Link href="/contact-us" className="call_to-btn">
                  <span>Admission Open 2025/2026</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Hero Slider Navigation Arrows */}
        <button
          onClick={prevHeroSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/10 text-white hover:bg-accent hover:text-primary transition-all duration-300 backdrop-blur-sm"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5.5 h-5.5" />
        </button>
        <button
          onClick={nextHeroSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/10 text-white hover:bg-accent hover:text-primary transition-all duration-300 backdrop-blur-sm"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5.5 h-5.5" />
        </button>

        {/* Hero Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentHeroSlide(idx)}
              className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                idx === currentHeroSlide ? "bg-accent scale-110" : "bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* About School Section (2-column layout) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Image with decorative circles (Adward theme) */}
          <div className="relative w-full h-[320px] sm:h-[420px] md:h-[480px] lg:h-[450px]">
            {/* Visual shape backdrop */}
            <div className="absolute -top-4 -left-4 w-28 h-28 bg-accent/20 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-4 -right-4 w-36 h-36 bg-red-school/15 rounded-full blur-3xl z-0" />

            <div className="relative w-full h-full overflow-hidden rounded-2xl border-4 border-white shadow-xl z-10">
              <Image
                src="/public/features/f5d22e2b93e0ef4dfb6fc1fbd3d5807718e8de430c47e374e38b3659f2c3a1d11 (1).jpg"
                alt="Children Learning at Little Angels Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover hover:scale-103 transition-transform duration-500"
              />
            </div>
            {/* Yellow badge accent */}
            <div className="absolute -bottom-3 -left-3 bg-accent text-white px-5 py-4.5 rounded-xl shadow-lg z-20 hidden sm:block max-w-[170px] font-sans">
              <span className="block font-black text-2xl tracking-tight text-primary">15+ Yrs</span>
              <span className="block text-xs font-bold text-primary/80 uppercase tracking-wider mt-1">Journey Since 2008</span>
            </div>
          </div>

          {/* Right Side: Text & details */}
          <div className="flex flex-col gap-5 font-sans">
            <span className="text-red-school font-bold text-sm uppercase tracking-widest">ABOUT OUR ACADEMY</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary leading-tight">
              Best Place for Your Child's Education
            </h2>
            <div className="w-16 h-1.5 bg-accent rounded-full mb-2" />
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              The early life of a child's education underpins his/her academic performances. That is why at Little Angels Academy, we strive to provide the best tuition for your child.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Our teaching environment is very well structured and conditioned to promote safety, health, comfort, serenity and a good atmosphere for learning.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base bg-bg-light p-4 rounded-xl border-l-4 border-primary">
              We have a special needs programme that seeks to cater for children with disabilities such as autism, cerebral palsy, etc. With that in mind, we have trained teachers for this programme.
            </p>

            {/* Bullet points */}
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

            {/* Button */}
            <div className="mt-5">
              <Link href="/contact-us" className="call_to-btn">
                <span>How to Enrol your Child?</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Special Programmes Section (icon/card grid) */}
      <section className="py-16 md:py-20 bg-bg-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center flex flex-col items-center mb-12">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3">ENRICHMENT PROGRAMMES</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary max-w-xl leading-tight">
            Our Special Programmes
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mt-3.5 mb-5" />
          <p className="text-gray-600 text-sm md:text-base max-w-2xl">
            We provide both Cambridge and GES curriculums. Aside that, we also streamline a variety of special programs which aids to bring out the craft in children.
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
          {/* Card 1: Music Class */}
          <div className="card-premium p-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center mb-6 shadow-inner">
              <Music className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-xl text-primary mb-3">Music Class</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              One of the significant benefits of music classes for children is improved cognitive development, memory and concentration.
            </p>
          </div>

          {/* Card 2: Coding Class */}
          <div className="card-premium p-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 shadow-inner">
              <Code className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-xl text-primary mb-3">Coding Class</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Coding is highly significant in improving logical and critical thinking skills in children. Children can develop a structured approach to problem-solving.
            </p>
          </div>
        </div>
      </section>

      {/* Our Programs Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col items-center mb-14">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3">ACADEMIC PATHWAYS</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary text-center">
            Our Programs
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mt-3.5 mb-5" />
          <p className="text-gray-600 text-sm md:text-base max-w-xl text-center">
            Little Angels Academy opened its doors in 2008 with a unique vision to provide its students with a quality education.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 font-sans">
          {homePrograms.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <div key={idx} className="card-premium p-7 flex flex-col justify-between h-full border border-gray-50">
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${prog.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-lg md:text-xl text-primary mb-3.5">{prog.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{prog.desc}</p>
                </div>
                <Link
                  href="/our-programmes"
                  className="inline-flex items-center text-xs font-extrabold tracking-wider text-red-school uppercase hover:text-primary transition-colors group/link mt-auto w-fit"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover/link:translate-x-1.5 transition-transform duration-200" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/our-programmes" className="call_to-btn">
            <span>View All Our Programs</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>

      {/* Our Teachers (card row) */}
      <section className="py-16 md:py-20 bg-bg-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:flex-row md:justify-between md:items-end mb-14 gap-5">
          <div className="flex flex-col">
            <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3">PASSIONATE EDUCATORS</span>
            <h2 className="text-2xl md:text-3.5xl font-extrabold text-primary max-w-lg leading-tight">
              The Team That Makes This School a Standout
            </h2>
            <div className="w-16 h-1.5 bg-accent rounded-full mt-3.5" />
          </div>
          <Link
            href="/our-staffs"
            className="inline-flex items-center text-sm font-extrabold tracking-widest text-red-school uppercase hover:text-primary transition-colors group/team shrink-0"
          >
            <span>View Our Team</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover/team:translate-x-1.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* Adward Teacher Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-sans">
          {placeholderTeachers.map((teach, idx) => (
            <div key={idx} className="card-premium p-6 text-center flex flex-col items-center">
              {/* Circular border frame photo */}
              <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-md mb-5.5">
                <Image
                  src={teach.image}
                  alt={teach.name}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <h3 className="font-extrabold text-lg text-primary leading-tight mb-1.5">{teach.name}</h3>
              <span className="text-accent text-[13px] font-bold uppercase tracking-wider">{teach.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Admission CTA Banner */}
      <section className="relative py-16 text-center text-white bg-red-school overflow-hidden font-sans">
        {/* Decorative backdrop shapes */}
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

      {/* Events & Gallery Section (2 side-by-side cards + strip) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 font-sans">
          {/* Card 1 - Events */}
          <div className="card-premium p-8 border border-gray-50 flex flex-col justify-between md:flex-row gap-6 items-center">
            <div className="flex flex-col gap-3 text-center md:text-left">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center mx-auto md:mx-0 shadow-inner">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-xl text-primary mt-2">Little Angels Academy Events Page</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                Yearly, we conduct events and programs. We try as much as possible to keep records of all events. You can find this on our events page.
              </p>
            </div>
            <Link
              href="/events"
              className="call_to-btn py-3 px-5 shrink-0 self-center md:self-end"
            >
              <span>Visit Events Page</span>
            </Link>
          </div>

          {/* Card 2 - Gallery */}
          <div className="card-premium p-8 border border-gray-50 flex flex-col justify-between md:flex-row gap-6 items-center">
            <div className="flex flex-col gap-3 text-center md:text-left">
              <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center mx-auto md:mx-0 shadow-inner">
                <ImageIcon className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-xl text-primary mt-2">See Our Gallery</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                We love to reminisce on beautiful memories, and for that reason, our gallery page has in store pictures of all events that have taken place.
              </p>
            </div>
            <Link
              href="/gallery"
              className="call_to-btn py-3 px-5 shrink-0 self-center md:self-end"
            >
              <span>Visit Gallery Page</span>
            </Link>
          </div>
        </div>

        {/* 4-Image gallery strip */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {[1, 2, 3, 4].map((num) => (
            <div
              key={num}
              className="relative aspect-video rounded-xl overflow-hidden shadow-sm group border-2 border-white hover:border-accent hover:scale-102 transition-all duration-300"
            >
              <Image
                src={`/assets/img/gallery/${num}.jpg`}
                alt={`School Gallery Event ${num}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-104 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-xs font-bold uppercase bg-primary/80 py-1.5 px-3 rounded-full tracking-wider">
                  View Large
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student/Parent Testimonials (slider layout) */}
      <section className="py-16 md:py-20 bg-bg-light border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col items-center mb-10">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary text-center">
            What Parents & Students Say
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mt-3.5" />
        </div>

        {/* Carousel Content */}
        <div className="max-w-4xl mx-auto px-4 md:px-8 relative font-sans">
          <div className="card-premium p-8 md:p-10 relative overflow-hidden bg-white">
            {/* Rating Stars */}
            <div className="flex gap-1.5 mb-5 text-accent">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-5.5 h-5.5 fill-accent" />
              ))}
            </div>

            {/* Testimonial Quote */}
            <p className="text-gray-600 text-sm md:text-base leading-relaxed italic mb-6">
              "{testimonials[currentTestimonial].quote}"
            </p>

            {/* Testimonial Author */}
            <div className="flex flex-col">
              <span className="font-extrabold text-lg text-primary">{testimonials[currentTestimonial].name}</span>
              <span className="text-gray-400 text-xs font-semibold">{testimonials[currentTestimonial].role} — {testimonials[currentTestimonial].location}</span>
            </div>

            {/* Quotation mark decoration */}
            <div className="absolute right-8 bottom-6 text-primary/10 select-none hidden md:block">
              <svg width="60" height="48" viewBox="0 0 60 48" fill="currentColor">
                <path d="M15.429 24h9.429v17.143H8.571V24C8.571 13.824 16.597 5.143 25.714 5.143v6.857c-6.177 0-10.286 4.708-10.286 12zm25.714 0H50.57v17.143H34.286V24C34.286 13.824 42.312 5.143 51.429 5.143v6.857c-6.177 0-10.286 4.708-10.286 12z" />
              </svg>
            </div>
          </div>

          {/* Testimonials Control Buttons */}
          <div className="flex justify-center gap-4.5 mt-8.5">
            <button
              onClick={prevTestimonial}
              className="p-2.5 rounded-full bg-white border border-gray-100 hover:bg-accent text-primary transition-all duration-300 shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2.5 rounded-full bg-white border border-gray-100 hover:bg-accent text-primary transition-all duration-300 shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section Layout (form + details) */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 font-sans">
          {/* Left Columns - Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col mb-2">
              <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3">GET IN TOUCH</span>
              <h2 className="text-3xl font-extrabold text-primary">Contact Now</h2>
              <div className="w-16 h-1.5 bg-accent rounded-full mt-3.5" />
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Have questions about enrollment, programmes, or activities? Feel free to reach out to us or drop by our campus.
            </p>

            <div className="flex flex-col gap-5">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-primary text-[15px] mb-0.5">Location</h4>
                  <p className="text-gray-600 text-xs md:text-sm mb-0">Kumasi-Patase, Behind Police Depo off Edwenease Road, Ghana</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
                  <Phone className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-primary text-[15px] mb-0.5">Phone Numbers</h4>
                  <div className="text-gray-600 text-xs md:text-sm flex flex-col gap-0.5">
                    <span>+233 247 043 096</span>
                    <span>0244 921 334</span>
                    <span>0246 629 923</span>
                    <span>0204 422 843</span>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-red-school/10 text-red-school flex items-center justify-center shrink-0">
                  <Mail className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-primary text-[15px] mb-0.5">Email Address</h4>
                  <p className="text-gray-600 text-xs md:text-sm mb-0">info@littleangelsacademyschool.com</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-primary text-[15px] mb-0.5">Office Hours</h4>
                  <p className="text-gray-600 text-xs md:text-sm mb-0">7:00 AM – 5:00 PM | Mon–Fri</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Columns - Form */}
          <div className="lg:col-span-7 card-premium p-8 border border-gray-50">
            <h3 className="font-extrabold text-xl text-primary mb-6">Send Us a Message</h3>
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4.5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your phone number"
                  className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your message details"
                  className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 outline-none resize-none"
                />
              </div>

              {formStatus === "success" && (
                <div className="bg-emerald-50 text-emerald-700 text-xs md:text-sm p-4 rounded-xl font-medium border border-emerald-100 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Thank you! Your enquiry message has been sent successfully.</span>
                </div>
              )}

              {formStatus === "error" && (
                <div className="bg-red-50 text-red-700 text-xs md:text-sm p-4 rounded-xl font-medium border border-red-100">
                  <span>Please fill out all required fields.</span>
                </div>
              )}

              <button
                type="submit"
                className="call_to-btn w-full md:w-fit py-3 px-8 text-sm font-bold tracking-wider self-start"
              >
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

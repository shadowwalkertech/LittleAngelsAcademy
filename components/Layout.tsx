import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import { MapPin, Mail, Clock, Phone, Menu, X, ArrowRight } from "lucide-react";

// TikTok SVG Icon
const TikTokIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 448 512"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.07c8.89,0,17.14,1,25,3v65.06a114.87,114.87,0,1,0-25,103.29c.08,0,.15,0,.22,0A97.43,97.43,0,0,0,285.3,262V0h67.14a109.6,109.6,0,0,0,16.53,58.82A108.5,108.5,0,0,0,448,109.43Z" />
  </svg>
);

// Facebook SVG Icon
const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

// Instagram SVG Icon
const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll to style sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [router.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Our Programmes", path: "/our-programmes" },
    { name: "Our Staff", path: "/our-staffs" },
    { name: "Events", path: "/events" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-white text-xs py-2.5 px-4 hidden md:block border-b border-white/10 z-50 relative font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          {/* Left Details */}
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span className="font-medium tracking-wide">Kumasi-Patase, Behind Police Depo off Edwenease Road</span>
          </div>

          {/* Center Details */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <span>info@littleangelsacademyschool.com</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-accent shrink-0" />
              <span>7:00 AM – 5:00 PM | Mon–Fri</span>
            </div>
          </div>

          {/* Right Details (Social Icons) */}
          <div className="flex items-center gap-4">
            <a
              href="https://web.facebook.com/profile.php?id=100087652457803"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-accent transition-colors duration-250"
              aria-label="Facebook"
            >
              <FacebookIcon className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://www.instagram.com/la_academyyyy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-accent transition-colors duration-250"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://www.tiktok.com/@laaschoolpatase"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-accent transition-colors duration-250"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`w-full transition-all duration-300 font-sans ${
          isScrolled ? "nav-sticky" : "relative bg-white border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3.5 flex justify-between items-center">
          {/* Logo Left */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full shadow-sm group-hover:scale-105 transition-transform duration-250">
              <Image
                src="/assets/img/logo/Logo.png"
                alt="Little Angels Academy Logo"
                fill
                sizes="(max-width: 768px) 48px, 56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-primary text-base md:text-lg tracking-tight leading-tight">
                LITTLE ANGELS
              </span>
              <span className="font-semibold text-accent text-xs md:text-[13px] tracking-widest leading-none">
                ACADEMY
              </span>
            </div>
          </Link>

          {/* Desktop Menu links */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isSelected = router.pathname === link.path;
              return link.isExternal ? (
                <a
                  key={link.name}
                  href={link.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-[14px] font-bold text-primary hover:text-red-school tracking-wide uppercase transition-colors duration-250"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`px-3 py-2 text-[14px] font-bold tracking-wide uppercase transition-all duration-250 ${
                    isSelected
                      ? "text-red-school border-b-2 border-red-school"
                      : "text-primary hover:text-red-school"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Phone CTA Right */}
          <div className="hidden lg:block">
            <a
              href="tel:+233247043096"
              className="call_to-btn flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider transition-all duration-250"
            >
              <Phone className="w-4 h-4 animate-pulse" />
              <span>+233 247 043 096</span>
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-primary hover:text-accent focus:outline-none transition-colors duration-200"
            aria-label="Open menu"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Slide-out Navigation */}
      <div
        className={`fixed inset-0 z-[100] transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Drawer Panel */}
        <div
          className={`absolute top-0 bottom-0 right-0 w-[280px] max-w-full bg-white shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Header in Drawer */}
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="relative w-10 h-10 overflow-hidden rounded-full">
                  <Image
                    src="/assets/img/logo/Logo.png"
                    alt="Little Angels Academy Logo"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-primary text-sm leading-tight">LITTLE ANGELS</span>
                  <span className="font-bold text-accent text-[10px] leading-none tracking-widest">ACADEMY</span>
                </div>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 text-gray-500 hover:text-red-school transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Nav links list */}
            <nav className="flex flex-col gap-4 font-sans">
              {navLinks.map((link) => {
                const isSelected = router.pathname === link.path;
                return link.isExternal ? (
                  <a
                    key={link.name}
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-bold text-primary hover:text-red-school py-1 uppercase tracking-wide border-b border-gray-50"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`text-[15px] font-bold py-1 uppercase tracking-wide border-b border-gray-50 ${
                      isSelected ? "text-red-school" : "text-primary hover:text-red-school"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* CTA & details in Drawer Bottom */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col gap-5 text-sm text-gray-600 font-sans">
            <a
              href="tel:+233247043096"
              className="call_to-btn w-full flex items-center justify-center gap-2 text-sm text-center"
            >
              <Phone className="w-4 h-4" />
              <span>+233 247 043 096</span>
            </a>
            <div className="flex flex-col gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>Kumasi-Patase, Behind Police Depo</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span className="truncate">info@littleangelsacademyschool.com</span>
              </div>
              {/* Drawer Socials */}
              <div className="flex gap-4.5 mt-2 justify-center">
                <a
                  href="https://web.facebook.com/profile.php?id=100087652457803"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-accent transition-colors"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/la_academyyyy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-accent transition-colors"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://www.tiktok.com/@laaschoolpatase"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-accent transition-colors"
                >
                  <TikTokIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-white font-sans mt-auto">
        {/* Footer Top Grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - About */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-white/20">
                <Image
                  src="/assets/img/logo/Logo.png"
                  alt="Little Angels Academy Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-base leading-tight">LITTLE ANGELS</span>
                <span className="font-semibold text-accent text-xs leading-none tracking-widest">ACADEMY</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mt-2">
              Our Institution has strengthened its core to provide quality education to children, making parents proud.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3.5 mt-3">
              <a
                href="https://web.facebook.com/profile.php?id=100087652457803"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent text-white hover:text-primary transition-all duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://www.instagram.com/la_academyyyy/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent text-white hover:text-primary transition-all duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://www.tiktok.com/@laaschoolpatase"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent text-white hover:text-primary transition-all duration-300"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="flex flex-col gap-5">
            <h3 className="font-bold text-lg text-white border-b-2 border-accent pb-2 w-fit pr-4">Quick Links</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-gray-300">
              <li>
                <Link href="/about-us" className="hover:text-accent flex items-center gap-1 group">
                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0" />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-accent flex items-center gap-1 group">
                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0" />
                  <span>Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-accent flex items-center gap-1 group">
                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0" />
                  <span>Events</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://news.littleangelsacademyschool.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent flex items-center gap-1 group"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0" />
                  <span>News Portal</span>
                </a>
              </li>
              <li>
                <Link href="/our-programmes" className="hover:text-accent flex items-center gap-1 group">
                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0" />
                  <span>Our Programmes</span>
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-accent flex items-center gap-1 group">
                  <ArrowRight className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Programs */}
          <div className="flex flex-col gap-5">
            <h3 className="font-bold text-lg text-white border-b-2 border-accent pb-2 w-fit pr-4">Our Programs</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-gray-300">
              <li>
                <Link href="/our-programmes" className="hover:text-accent flex items-center gap-1">
                  <span>STEAM Curriculum</span>
                </Link>
              </li>
              <li>
                <Link href="/our-programmes" className="hover:text-accent flex items-center gap-1">
                  <span>TVET Programme</span>
                </Link>
              </li>
              <li>
                <Link href="/our-programmes" className="hover:text-accent flex items-center gap-1">
                  <span>Special Education Needs</span>
                </Link>
              </li>
              <li>
                <Link href="/our-programmes" className="hover:text-accent flex items-center gap-1">
                  <span>GES Programmes</span>
                </Link>
              </li>
              <li>
                <Link href="/our-programmes" className="hover:text-accent flex items-center gap-1">
                  <span>Cambridge Curriculum</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact Us */}
          <div className="flex flex-col gap-5">
            <h3 className="font-bold text-lg text-white border-b-2 border-accent pb-2 w-fit pr-4">Contact Us</h3>
            <div className="flex flex-col gap-3.5 text-sm text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Kumasi-Patase, Behind Police Depo off Edwenease Road, Ghana</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span>+233 247 043 096</span>
                  <span>0244 921 334</span>
                  <span>0246 629 923</span>
                  <span>0204 422 843</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="truncate">info@littleangelsacademyschool.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="bg-black/25 text-center py-4.5 text-xs text-gray-400 border-t border-white/5 px-4">
          <p>Copyright © 2025 Little Angels Academy. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

import React, { useState } from "react";
import Link from "next/link";
import Head from "next/head";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Send
} from "lucide-react";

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

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<null | "success" | "error">(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.subject && formData.message) {
      setFormStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } else {
      setFormStatus("error");
    }
  };

  return (
    <>
      <Head>
        <title>Contact Us | Little Angels Academy</title>
        <meta
          name="description"
          content="Get in touch with Little Angels Academy in Kumasi-Patase. Call us at +233 247 043 096 or send us an email at info@littleangelsacademyschool.com."
        />
      </Head>

      {/* Page Banner */}
      <section className="inner-banner font-sans">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight select-none">Contact Us</h1>
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-200">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-accent" />
            <span className="text-accent select-none">Contact Us</span>
          </div>
        </div>
      </section>

      {/* Contact Form + Info (2-column layout) */}
      <section className="py-16 md:py-24 bg-white font-sans">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left column — Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-6.5">
            <div className="flex flex-col">
              <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3">GET IN TOUCH</span>
              <h2 className="text-3xl font-extrabold text-primary leading-tight">School Location & Contacts</h2>
              <div className="w-16 h-1.5 bg-accent rounded-full mt-3.5" />
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Feel free to visit us or contact us using any of the numbers below. We are here to welcome you and assist you with enquiries and admissions.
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

            {/* Social Links */}
            <div className="mt-4 pt-6 border-t border-gray-100">
              <h4 className="font-extrabold text-primary text-sm mb-3 uppercase tracking-wider">Follow Us Online</h4>
              <div className="flex items-center gap-3.5">
                <a
                  href="https://web.facebook.com/profile.php?id=100087652457803"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-accent text-primary hover:text-primary transition-all duration-300 border border-primary/10"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://www.instagram.com/la_academyyyy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-accent text-primary hover:text-primary transition-all duration-300 border border-primary/10"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://www.tiktok.com/@laaschoolpatase"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-accent text-primary hover:text-primary transition-all duration-300 border border-primary/10"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column — Contact Form */}
          <div className="lg:col-span-7 card-premium p-8 border border-gray-50 bg-white">
            <h3 className="font-extrabold text-2xl text-primary mb-2">Send Us a Message</h3>
            <p className="text-gray-400 text-xs md:text-sm mb-6">Drop us an email and we'll reply as soon as possible.</p>
            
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
                    placeholder="Enter your name"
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5">
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your number"
                    className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Enquiry Subject"
                    className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Tell us what you'd like to ask..."
                  className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 outline-none resize-none"
                />
              </div>

              {formStatus === "success" && (
                <div className="bg-emerald-50 text-emerald-700 text-xs md:text-sm p-4 rounded-xl font-medium border border-emerald-100 flex items-center gap-2 animate-slide-in">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Thank you! Your contact message has been sent successfully.</span>
                </div>
              )}

              {formStatus === "error" && (
                <div className="bg-red-50 text-red-700 text-xs md:text-sm p-4 rounded-xl font-medium border border-red-100 animate-slide-in">
                  <span>Please fill out all required fields.</span>
                </div>
              )}

              <button
                type="submit"
                className="call_to-btn w-full md:w-fit py-3 px-8 text-sm font-bold tracking-wider self-start flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Google Map Embed */}
      <section className="relative w-full h-[400px] md:h-[480px] bg-gray-100 border-t border-gray-150">
        <iframe
          title="Little Angels Academy Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.684179326265!2d-1.644177!3d6.685368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb96ebd2038753%3A0xb2148285c57b545d!2sPatase%2C%20Kumasi%2C%20Ghana!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        />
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

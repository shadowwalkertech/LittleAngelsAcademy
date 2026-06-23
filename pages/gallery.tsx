import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import {
  ChevronRight,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Check,
  ZoomIn,
} from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  caption: string;
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = [
    { id: "all", name: "All Photos" },
    { id: "academics", name: "Academics" },
    { id: "events", name: "School Events" },
    { id: "creative", name: "Creative Arts" },
  ];

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: "/assets/img/gallery/1.jpg",
      alt: "Students engaged in outdoor learning activities",
      category: "academics",
      caption: "Outdoor Learning Session — Our scholars enjoy interactive lessons in the school courtyard.",
    },
    {
      id: 2,
      src: "/assets/img/gallery/2.jpg",
      alt: "Interactive classroom session at Little Angels Academy",
      category: "academics",
      caption: "Interactive Classroom — Teachers engaging students with hands-on learning techniques.",
    },
    {
      id: 3,
      src: "/assets/img/gallery/3.jpg",
      alt: "Children participating in group activities",
      category: "events",
      caption: "Group Activities — Students working together during our annual inter-house competition.",
    },
    {
      id: 4,
      src: "/assets/img/gallery/4.jpg",
      alt: "Music and creative arts session",
      category: "creative",
      caption: "Music & Creative Arts — Our talented scholars performing during the annual carols night.",
    },
    {
      id: 5,
      src: "/assets/img/hero/1.jpg",
      alt: "School assembly and morning devotion",
      category: "events",
      caption: "Morning Assembly — Students gathered for the daily morning devotion and announcements.",
    },
    {
      id: 6,
      src: "/assets/img/hero/2.jpg",
      alt: "Children learning in a vibrant classroom",
      category: "academics",
      caption: "Vibrant Classrooms — Our well-equipped learning environments promote focus and creativity.",
    },
    {
      id: 7,
      src: "/assets/img/faq/1.jpg",
      alt: "Special education needs programme session",
      category: "academics",
      caption: "Special Needs Programme — Dedicated teachers providing individualized support and care.",
    },
    {
      id: 8,
      src: "/assets/img/promotion/1.jpg",
      alt: "School promotion and community engagement",
      category: "events",
      caption: "Community Engagement — Little Angels Academy connecting with the Kumasi-Patase community.",
    },
    {
      id: 9,
      src: "/assets/img/testimonials/1.jpg",
      alt: "Happy students and proud parents",
      category: "events",
      caption: "Proud Moments — Parents and scholars celebrating academic achievements together.",
    },
    {
      id: 10,
      src: "/public/features/f5d22e2b93e0ef4dfb6fc1fbd3d5807718e8de430c47e374e38b3659f2c3a1d11 (1).jpg",
      alt: "Students in the school playground",
      category: "creative",
      caption: "Play & Learn — Balanced education includes physical activity and creative play.",
    },
    {
      id: 11,
      src: "/public/about/65bd2f1a28af9e207079ad5793cfc614ba467f1d374dd4ee33f8364f033e452cWhatsApp Image 2026-04-01 at 12.50.13 PM.jpg",
      alt: "School leadership and staff",
      category: "events",
      caption: "Our Leadership — The dedicated team that makes Little Angels Academy a standout institution.",
    },
    {
      id: 12,
      src: "/assets/img/ms/1.jpg",
      alt: "Students during a milestone celebration",
      category: "creative",
      caption: "Milestone Celebrations — Recognizing the achievements of our amazing scholars.",
    },
  ];

  const filteredImages =
    activeFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  }, [filteredImages.length]);

  const goToNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  }, [filteredImages.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, goToPrev, goToNext]);

  return (
    <>
      <Head>
        <title>Gallery | Little Angels Academy</title>
        <meta
          name="description"
          content="Browse photos from Little Angels Academy — classrooms, school events, creative arts, sports days, and community celebrations in Kumasi-Patase."
        />
      </Head>

      {/* Inner Page Banner */}
      <section className="inner-banner font-sans">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight select-none">
            Our Gallery
          </h1>
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-200">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-accent" />
            <span className="text-accent select-none">Gallery</span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white font-sans">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-red-school font-bold text-sm uppercase tracking-widest mb-3 block">
            MEMORIES & MOMENTS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4 leading-tight">
            See Our Gallery
          </h2>
          <div className="w-16 h-1.5 bg-accent rounded-full mx-auto mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            We love to reminisce on beautiful memories, and for that reason, our
            gallery has in store pictures of all events that have taken place at
            Little Angels Academy. Click any photo to view it in full size.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-10">
          <div className="flex flex-wrap justify-center gap-3.5">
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
                {activeFilter === cat.id && (
                  <Check className="w-4 h-4 shrink-0" />
                )}
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Image Grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredImages.map((img, idx) => (
              <button
                key={img.id}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border-2 border-white hover:border-accent transition-all duration-300 hover:shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/50"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-4">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <span className="text-white text-xs font-bold text-center leading-snug max-w-full truncate">
                    {img.alt}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-16 text-gray-400 text-sm">
              No photos found for this category.
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && filteredImages[lightboxIndex] && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center">
          {/* Backdrop */}
          <div
            onClick={closeLightbox}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-[210] p-2.5 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-[210] p-3 rounded-full bg-white/10 text-white hover:bg-accent hover:text-primary transition-all duration-300 backdrop-blur-sm"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-[210] p-3 rounded-full bg-white/10 text-white hover:bg-accent hover:text-primary transition-all duration-300 backdrop-blur-sm"
            aria-label="Next image"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div className="relative z-[205] max-w-5xl w-full mx-4 md:mx-8">
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={filteredImages[lightboxIndex].src}
                alt={filteredImages[lightboxIndex].alt}
                fill
                sizes="90vw"
                className="object-contain bg-black"
                priority
              />
            </div>
            {/* Caption */}
            <div className="mt-4 text-center px-4">
              <p className="text-white/90 text-sm md:text-base font-medium leading-relaxed">
                {filteredImages[lightboxIndex].caption}
              </p>
              <p className="text-white/40 text-xs mt-2 font-semibold uppercase tracking-wider">
                {lightboxIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Admission CTA Banner */}
      <section className="relative py-16 text-center text-white bg-primary overflow-hidden font-sans">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/15 rounded-full -translate-x-1/3 -translate-y-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-red-school/15 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center gap-6">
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

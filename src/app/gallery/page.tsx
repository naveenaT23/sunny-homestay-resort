"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=1000",
      alt: "Resort View",
      title: "Scenic Views",
      span: "lg:row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
      alt: "Room Interior",
      title: "Luxury Interiors",
    },
    {
      src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
      alt: "Outdoor Pool",
      title: "Outdoor Pool",
    },
    {
      src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200",
      alt: "Resort Surroundings",
      title: "Immersed in Nature",
      span: "lg:col-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800",
      alt: "Sunrise Suite",
      title: "Cozy Rooms",
    },
    {
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800",
      alt: "Family Activities",
      title: "Family Activities",
    },
    {
      src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800",
      alt: "Poolside",
      title: "Relaxation",
    },
  ];

  // Local assets
  const localImages = [
    { src: "/galary1.jpg", alt: "Nature 1", title: "Immersed in Nature", span: "lg:col-span-2" },
    { src: "/galary6.jpg", alt: "Room 6", title: "Cozy Rooms" },
    { src: "/galary7.jpg", alt: "Family 7", title: "Family Activities" },
    { src: "/galary8.jpg", alt: "Pool 8", title: "Relaxation" },
    { src: "/galary9.jpg", alt: "Pool 9", title: "Relaxation" },
    { src: "/galary10.jpg", alt: "Nature 10", title: "Immersed in Nature", span: "lg:col-span-2" },
    { src: "/galary11.jpg", alt: "Room 11", title: "Cozy Rooms" },
    { src: "/galary12.jpg", alt: "Family 12", title: "Family Activities" },
    { src: "/galary13.jpg", alt: "Pool 13", title: "Relaxation" },
  ];

  const allImages = [...images, ...localImages];

  return (
    <main className="min-h-screen bg-stone-50">
      <Navbar />

      <section className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">
            Visual Journey
          </span>
          <h1 className="text-5xl font-bold text-stone-900 mt-2 serif">
            Our Gallery
          </h1>
          <div className="h-1 w-20 bg-amber-400 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {allImages.map((img, i) => (
            <div
              key={i}
              className={`group overflow-hidden rounded-3xl relative cursor-pointer shadow-xl ${img.span || ""
                }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-xl">{img.title}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 bg-stone-900 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-amber-500 transition-all shadow-xl hover:-translate-y-1"
          >
            <Home className="w-6 h-6" /> Back to Home
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

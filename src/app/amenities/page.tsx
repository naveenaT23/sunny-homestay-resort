"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Waves,
  Car,
  Wifi,
  Sparkles,
  Baby,
  Dog,
  Refrigerator,
  Thermometer,
  Bath,
  Ban,
  Smartphone,
  HeartPulse,
  Home,
} from "lucide-react";

export default function Amenities() {
  const categories = [
    {
      id: "01",
      title: "Popular & Essentials",
      desc: "We prioritize your stay with our most requested essentials. Dive into our sparkling outdoor pool, enjoy hassle-free onsite secure parking, and stay connected with high-speed Wi-Fi available throughout the premises.",
      img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1000",
      items: [
        { icon: Waves, label: "Outdoor Pool" },
        { icon: Car, label: "Free Secure Parking" },
        { icon: Wifi, label: "High-Speed Wi-Fi" },
      ],
      reverse: false,
    },
    {
      id: "02",
      title: "Services & Kids",
      desc: "A family homestay built for everyone. We offer professional daily housekeeping, specialized activities to keep children engaged, and we are proud to be a pet-friendly property.",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1000",
      items: [
        { icon: Sparkles, label: "Daily Housekeeping" },
        { icon: Baby, label: "Child-Friendly Activities" },
        { icon: Dog, label: "Pet Friendly Environment" },
      ],
      reverse: true,
    },
    {
      id: "03",
      title: "Modern Facilities",
      desc: "Experience hotel-like luxuries within a cozy home setting. All our rooms feature climate control air conditioning, modern private baths with refreshing showers, and essential utilities like a fridge and microwave.",
      img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1000",
      items: [
        { icon: Thermometer, label: "Full Air Conditioning" },
        { icon: Bath, label: "Modern Private Bath" },
        { icon: Refrigerator, label: "Fridge & Microwave" },
      ],
      reverse: false,
    },
    {
      id: "04",
      title: "Policy & Peace of Mind",
      desc: "Your safety and health are our top priorities. We maintain a strictly smoke-free environment. For your convenience, we support mobile payments (NFC) and cash. Professional medical support is always just a call away.",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000",
      items: [
        { icon: Ban, label: "100% Smoke Free" },
        { icon: Smartphone, label: "NFC & Cash Payments" },
        { icon: HeartPulse, label: "Doctor on Call 24/7" },
      ],
      reverse: true,
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">
              Amenities Details
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-stone-900 mt-2 serif italic">
              Our Detailed Briefs
            </h1>
            <div className="h-1.5 w-24 bg-amber-400 mx-auto mt-6 rounded-full"></div>
            <p className="mt-8 text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto font-light">
              Explore our comprehensive range of services designed for your
              comfort and peace of mind during your stay in S. Kota.
            </p>
          </div>

          <div className="space-y-32">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`flex flex-col ${
                  cat.reverse ? "md:flex-row-reverse" : "md:flex-row"
                } gap-12 lg:gap-20 items-center`}
              >
                <div className="w-full md:w-1/2 group">
                  <div className="relative overflow-hidden rounded-[3rem] shadow-2xl">
                    <img
                      src={cat.img}
                      className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                      alt={cat.title}
                    />
                    <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                </div>

                <div className="w-full md:w-1/2 space-y-8">
                  <div className="space-y-4">
                    <span className="text-amber-500 font-black uppercase tracking-[0.2em] text-sm">
                      Category {cat.id}
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 serif leading-tight">
                      {cat.title}
                    </h2>
                    <p className="text-stone-600 text-lg leading-relaxed font-light">
                      {cat.desc}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-1">
                    {cat.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-5 bg-white p-5 rounded-[1.5rem] border border-stone-100 shadow-sm hover:shadow-md transition-shadow group/item"
                      >
                        <div className="bg-amber-50 p-3 rounded-xl text-amber-500 group-hover/item:bg-amber-500 group-hover/item:text-white transition-colors animate-pulse-slow">
                          <item.icon className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-stone-800 text-lg">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-32 text-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-3 bg-stone-900 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-amber-500 transition-all shadow-xl hover:-translate-y-1"
            >
              <Home className="w-6 h-6" /> Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import {
  MapPin,
  ArrowRight,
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
  CheckCircle,
  Sun,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  Phone,
} from "lucide-react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentExpSlide, setCurrentExpSlide] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("Sunrise Suite");
  const [selectedPrice, setSelectedPrice] = useState("₹2,499");
  const testimonialRef = useRef<HTMLDivElement>(null);

  const heroSlides = [
    "https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=2000",
  ];

  useEffect(() => {
    const heroInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3500);

    const expInterval = setInterval(() => {
      setCurrentExpSlide((prev) => (prev + 1) % 3);
    }, 3500);

    return () => {
      clearInterval(heroInterval);
      clearInterval(expInterval);
    };
  }, []);

  const openBooking = (room: string, price: string) => {
    setSelectedRoom(room);
    setSelectedPrice(price);
    setIsBookingOpen(true);
  };

  const scrollTestimonials = (direction: "left" | "right") => {
    if (testimonialRef.current) {
      const scrollAmount = window.innerWidth > 768 ? 500 : window.innerWidth;
      testimonialRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div id="hero-slider" className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <div
              key={slide}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0"
              }`}
            >
              <div className="absolute inset-0 bg-black/40 z-10"></div>
              <img src={slide} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl">

          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-[1.1] drop-shadow-lg">
            Experience Pure <br />
            <span className="text-amber-400 italic serif">Luxury in Nature.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to Sunny Homestay. Your premier escape featuring an outdoor
            pool, child-friendly activities, and authentic S. Kota hospitality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#rooms"
              className="bg-amber-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-amber-600 transition-all flex items-center justify-center gap-2 shadow-xl"
            >
              Book Your Stay <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section id="amenities" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">
              Amenities & Services
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2">
              Everything You Need
            </h2>
            <div className="h-1 w-20 bg-amber-400 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Category 1 */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-stone-900 border-l-4 border-amber-500 pl-4">
                Popular & Essentials
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Waves, label: "Outdoor Pool", sub: "Refreshing swim" },
                  { icon: Car, label: "Free Parking", sub: "Onsite secure" },
                  { icon: Wifi, label: "Free Wi-Fi", sub: "High speed" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-2 hover:bg-stone-50 rounded-xl transition-all"
                  >
                    <item.icon className="text-amber-500" />
                    <div>
                      <div className="font-bold text-stone-800">{item.label}</div>
                      <div className="text-xs text-stone-500">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 2 */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-stone-900 border-l-4 border-amber-500 pl-4">
                Services & Kids
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Sparkles,
                    label: "Housekeeping",
                    sub: "Daily cleaning",
                  },
                  {
                    icon: Baby,
                    label: "Child Friendly",
                    sub: "Activities for kids",
                  },
                  {
                    icon: Dog,
                    label: "Pet Friendly",
                    sub: "Dogs/Cats allowed",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-2 hover:bg-stone-50 rounded-xl transition-all"
                  >
                    <item.icon className="text-amber-500" />
                    <div>
                      <div className="font-bold text-stone-800">{item.label}</div>
                      <div className="text-xs text-stone-500">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 3 */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-stone-900 border-l-4 border-amber-500 pl-4">
                Facilities
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Refrigerator,
                    label: "Room Extras",
                    sub: "Fridge & Microwave",
                  },
                  {
                    icon: Thermometer,
                    label: "Air Conditioning",
                    sub: "Climate control",
                  },
                  { icon: Bath, label: "Private Bath", sub: "Modern showers" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-2 hover:bg-stone-50 rounded-xl transition-all"
                  >
                    <item.icon className="text-amber-500" />
                    <div>
                      <div className="font-bold text-stone-800">{item.label}</div>
                      <div className="text-xs text-stone-500">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 4 */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-stone-900 border-l-4 border-amber-500 pl-4">
                Policy
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Ban, label: "Smoke Free", sub: "Healthy environment" },
                  {
                    icon: Smartphone,
                    label: "NFC & Cash",
                    sub: "Mobile payments",
                  },
                  {
                    icon: HeartPulse,
                    label: "Doctor on Call",
                    sub: "24/7 Support",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-2 hover:bg-stone-50 rounded-xl transition-all"
                  >
                    <item.icon className="text-amber-500" />
                    <div>
                      <div className="font-bold text-stone-800">{item.label}</div>
                      <div className="text-xs text-stone-500">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">
                Accommodation
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2">
                Designed for Comfort
              </h2>
            </div>
            <div className="mt-4 md:mt-0 flex gap-2">
              <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Smoke-Free Property
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Sunrise Suite",
                price: "₹2,499",
                img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800",
                features: ["AC Room", "Private Balcony", "Modern Shower"],
              },
              {
                title: "Valley View Deluxe",
                price: "₹1,899",
                img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
                features: ["AC Room", "Refrigerator", "Microwave"],
              },
              {
                title: "Family Haven",
                price: "₹3,999",
                img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
                features: ["Child Friendly", "Extra Space", "2 King Beds"],
              },
            ].map((room) => (
              <div
                key={room.title}
                className="bg-white rounded-[2.5rem] overflow-hidden group shadow-xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.img}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-amber-500 px-4 py-2 rounded-2xl font-bold text-white">
                    {room.price}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{room.title}</h3>
                  <div className="space-y-2 mb-8 text-stone-500 text-sm">
                    {room.features.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>{" "}
                        {f}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => openBooking(room.title, room.price)}
                    className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-amber-500 transition-all"
                  >
                    Book This Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-24 bg-stone-900 text-white overflow-hidden relative min-h-[650px] md:min-h-[550px]"
      >
        <div id="experience-slider" className="max-w-7xl mx-auto px-6 relative h-full">
          {[
            {
              title: "Srungavarapu Kota's Best Kept Secret",
              cat: "Local Living",
              desc: "Nestled in Veeranarayanam, our homestay offers more than just a place to sleep. It's a hub for local exploration and serene relaxation.",
              img: "/exp-img.jpg",
              icon: Sun,
              feat: "Morning Yoga & Sunrise Walks",
            },
            {
              title: "Dive into Pure Serenity",
              cat: "Poolside Bliss",
              desc: "Spend your afternoons by our outdoor pool. Whether it's a refreshing dip or lounging with a book, the atmosphere is perfectly still.",
              img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1000",
              icon: Waves,
              feat: "Outdoor Pool Access",
            },
            {
              title: "Memories for the Whole Family",
              cat: "Family & Kids",
              desc: "With child-friendly activities and spacious havens, we ensure that every member of the family, including pets, feels right at home.",
              img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1000",
              icon: Baby,
              feat: "Child-Friendly Activities",
            },
          ].map((exp, index) => (
            <div
              key={index}
              className={`exp-slide absolute inset-x-6 top-0 grid md:grid-cols-2 gap-16 items-center transition-opacity duration-1000 ${
                index === currentExpSlide ? "opacity-100 z-10" : "opacity-0"
              }`}
            >
              <div>
                <span className="text-amber-400 font-bold tracking-widest uppercase text-sm">
                  {exp.cat}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 serif">
                  {exp.title}.
                </h2>
                <p className="text-stone-400 text-lg mb-8 leading-relaxed">
                  {exp.desc}
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                    <exp.icon className="text-amber-400" />
                    <span className="font-semibold text-stone-200">
                      {exp.feat}
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src={exp.img}
                  className="rounded-[3rem] shadow-2xl w-full object-cover aspect-[4/5] md:aspect-video"
                  alt={exp.cat}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="mb-16">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">
              Guest Stories
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2 serif">
              What Our Visitors Say
            </h2>
          </div>

          <div className="relative group">
            <button
              onClick={() => scrollTestimonials("left")}
              className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white border border-stone-200 text-stone-400 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all shadow-lg flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div
              ref={testimonialRef}
              className="flex gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8 px-4 scroll-smooth"
            >
              {[
                {
                  name: "Rajesh K.",
                  cat: "Family Vacation",
                  ini: "RK",
                  text: "The sunrise from the balcony was breathtaking. Truly the best stay in Srungavarapu Kota. The pool area is very well maintained.",
                },
                {
                  name: "Sneha M.",
                  cat: "Weekend Stay",
                  ini: "SM",
                  text: "Amazing hospitality! The kids loved the activities and the local breakfast was delicious. We felt very safe and comfortable.",
                },
                {
                  name: "Amit V.",
                  cat: "Solo Traveler",
                  ini: "AV",
                  text: "Perfect weekend getaway. Quiet, clean, and very close to nature. Highly recommended for anyone visiting Veeranarayanam!",
                },
                {
                  name: "Lakshmi P.",
                  cat: "Group Trip",
                  ini: "LP",
                  text: "The staff goes above and beyond to make you feel at home. The property location in Veeranarayanam is peaceful and serene.",
                },
              ].map((t, i) => (
                <div
                  key={i}
                  className="min-w-full md:min-w-[450px] snap-center bg-stone-50 p-10 rounded-[2.5rem] mt-5 border border-stone-100 shadow-sm relative group hover:bg-white hover:shadow-xl transition-all duration-500 flex-shrink-0"
                >
                  <div className="absolute -top-4 -left-4 bg-amber-500 p-3 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Quote className="w-6 h-6" />
                  </div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-amber-500 fill-amber-500"
                      />
                    ))}
                  </div>
                  <p className="text-stone-600 italic mb-8 leading-relaxed">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center font-bold text-amber-600 uppercase">
                      {t.ini}
                    </div>
                    <div>
                      <div className="font-bold text-stone-900">{t.name}</div>
                      <div className="text-xs text-stone-400 uppercase font-bold tracking-wider">
                        {t.cat}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollTestimonials("right")}
              className="absolute -right-4 md:-right-8 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white border border-stone-200 text-stone-400 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all shadow-lg flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold text-stone-900 mb-6">
              Plan Your Trip
            </h2>
            <p className="text-stone-500 mb-10 text-lg">
              We welcome you with open arms. We accept Cash and NFC Mobile
              Payments. Please note we do not accept Credit Cards.
            </p>

            <div className="space-y-6">
              <div className="bg-white p-8 rounded-[2rem] flex gap-6 items-center border border-stone-100 shadow-sm">
                <div className="bg-amber-500 p-4 rounded-2xl text-white shadow-lg">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-stone-400 text-xs font-bold uppercase mb-1">
                    Call for Assistance
                  </div>
                  <a
                    href="tel:09000462221"
                    className="text-2xl font-bold text-stone-900 hover:text-amber-500 transition-colors"
                  >
                    090004 62221
                  </a>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2rem] flex gap-6 items-center border border-stone-100 shadow-sm">
                <div className="bg-amber-500 p-4 rounded-2xl text-white shadow-lg">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-stone-400 text-xs font-bold uppercase mb-1">
                    Our Location
                  </div>
                  <div className="text-lg font-bold text-stone-900">
                    Veeranarayanam, S. Kota, AP
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[400px] w-full rounded-[2rem] overflow-hidden border-8 border-stone-50 shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3793.2046962380077!2d83.11557189999999!3d18.0620762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3bdbb4535d69f1%3A0xac3898c80a2420ba!2sSunny%20Homestay!5e0!3m2!1sen!2sin!4v1773248839791!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />

      <BookingModal
        isOpen={isBookingOpen}
        roomTitle={selectedRoom}
        roomPrice={selectedPrice}
        onClose={() => setIsBookingOpen(false)}
      />
    </main>
  );
}

"use client";

import { X } from "lucide-react";
import { useState } from "react";

interface BookingModalProps {
  roomTitle: string;
  roomPrice: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({
  roomTitle,
  roomPrice,
  isOpen,
  onClose,
}: BookingModalProps) {
  const [formData, setFormData] = useState({
    guestName: "",
    guestPhone: "",
    guestCount: "2 Members",
    stayDays: "1",
    checkIn: "",
    checkOut: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Booking Request for ${roomTitle} (${roomPrice}):
Name: ${formData.guestName}
Phone: ${formData.guestPhone}
Guests: ${formData.guestCount}
Duration: ${formData.stayDays} Day(s)
Check-in: ${formData.checkIn}
Check-out: ${formData.checkOut}`;

    const whatsappUrl = `https://wa.me/919000462221?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl modal-content">
        <div className="bg-amber-500 p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6">
            <X className="w-8 h-8" />
          </button>
          <div className="flex justify-between items-end pr-8">
            <div>
              <span className="uppercase text-xs font-bold tracking-widest opacity-80">
                Booking Request
              </span>
              <h3 className="text-3xl font-bold mt-1 serif italic">{roomTitle}</h3>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold opacity-80 block mb-1">PRICE</span>
              <span className="text-2xl font-bold">{roomPrice}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="John Doe"
                value={formData.guestName}
                onChange={(e) =>
                  setFormData({ ...formData, guestName: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-100 px-6 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                Contact Number
              </label>
              <input
                required
                type="tel"
                placeholder="1234567890"
                value={formData.guestPhone}
                onChange={(e) =>
                  setFormData({ ...formData, guestPhone: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-100 px-6 py-3 rounded-2xl outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                Guests
              </label>
              <select
                value={formData.guestCount}
                onChange={(e) =>
                  setFormData({ ...formData, guestCount: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-100 px-6 py-3 rounded-2xl outline-none"
              >
                <option>1 Member</option>
                <option>2 Members</option>
                <option>3 Members</option>
                <option>4+ Members</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                Stay Duration
              </label>
              <input
                type="number"
                min="1"
                value={formData.stayDays}
                onChange={(e) =>
                  setFormData({ ...formData, stayDays: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-100 px-6 py-3 rounded-2xl outline-none"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                Check-in Date & Time
              </label>
              <input
                required
                type="datetime-local"
                value={formData.checkIn}
                onChange={(e) =>
                  setFormData({ ...formData, checkIn: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-100 px-6 py-3 rounded-2xl outline-none text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                Check-out Date & Time
              </label>
              <input
                required
                type="datetime-local"
                value={formData.checkOut}
                onChange={(e) =>
                  setFormData({ ...formData, checkOut: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-100 px-6 py-3 rounded-2xl outline-none text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 text-white py-4 rounded-2xl font-bold hover:bg-amber-600 transition-all shadow-xl shadow-amber-500/20 uppercase tracking-widest mt-4"
          >
            Confirm via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}

import { Sun } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex justify-center items-center gap-2 mb-8">
          <div className="bg-amber-500 p-2 rounded-xl text-white shadow-lg">
            <Sun className="w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight uppercase">
            Sunny Homestay
          </span>
        </div>
        <p className="text-stone-500 max-w-lg mx-auto mb-10">
          Your happiness in Veeranarayanam, Srungavarapu kota. Built with passion
          for hospitality and nature.
        </p>
        <div className="pt-8 border-t border-white/5 text-stone-600 text-sm">
          © {new Date().getFullYear()} Sunny Homestay. Andhra Pradesh 535145.
        </div>
      </div>
    </footer>
  );
}

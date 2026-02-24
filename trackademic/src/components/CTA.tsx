import { Search, Megaphone } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-blue-600 py-24 relative overflow-hidden">
      {/* Decorative background graphics */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <div className="inline-flex items-center justify-center px-4 py-1.5 mb-8 rounded-full bg-blue-500/30 border border-blue-400/50 backdrop-blur-sm">
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            For Students & Parents
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Looking for the Best Tuition?
        </h2>

        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
          Don't waste time searching. Find the highest-rated classes for any
          subject in your area instantly.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/find-class"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-full text-blue-600 bg-white hover:bg-gray-50 hover:scale-105 shadow-xl transition-all duration-300"
          >
            <Search className="mr-2 w-5 h-5 text-blue-500" /> Find a Class
          </Link>
          <Link
            href="/advertise"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border-2 border-white/30 text-base font-bold rounded-full text-white bg-transparent hover:bg-white/10 hover:border-white/50 transition-all duration-300"
          >
            <Megaphone className="mr-2 w-5 h-5 text-white/70" /> Free Teacher
            (Advertise)
          </Link>
        </div>
      </div>
    </section>
  );
}

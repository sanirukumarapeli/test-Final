import { ArrowRight, Clock, Trophy, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import heroImage from "../../assets/heroImage.png";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-32 overflow-hidden bg-gradient-to-b from-white to-gray-50/50">
      {/* Background decoration */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-50/50 to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            Track your study time. <br />
            <span className="text-blue-600">Beat your best.</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Join thousands of Sri Lankan students tracking hours by subject and
            climbing the national leaderboards for O/Ls and A/Ls.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-full text-white bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-blue-600/20 transition-all duration-300"
            >
              Start Free <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/advertise"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border-2 border-gray-200 text-base font-bold rounded-full text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 shadow-sm transition-all duration-300"
            >
              Advertise a Class
            </Link>
          </div>
        </div>

        {/* Hero Mockup Element */}
        <div className="mt-20 relative max-w-5xl mx-auto">
          {/* Decorative blur backdrop */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>

          <div className="relative rounded-3xl bg-white border border-gray-100 shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] flex items-end justify-center pb-12 bg-gradient-to-br from-slate-50 to-emerald-50/30 group">
            {/* Image background */}
            <div className="absolute inset-0 w-full h-full z-0">
              <Image
                src={heroImage}
                alt="Student studying"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>

            {/* Interactive Stats Card overlay effect */}
            <div className="relative z-10 flex flex-col md:flex-row gap-6 p-6 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <div className="flex items-center gap-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-orange-100">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                  <BookOpen size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-orange-500 uppercase tracking-wider">
                    Chemistry
                  </p>
                  <p className="text-2xl font-black text-gray-900 tabular-nums">
                    01:45
                    <span className="text-gray-400 font-normal text-lg">
                      :22
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-yellow-100">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-500">
                  <Trophy size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-500 uppercase tracking-wider">
                    Rank
                  </p>
                  <p className="text-2xl font-black text-gray-900">#42</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

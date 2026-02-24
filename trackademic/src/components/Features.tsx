import { BookMarked, LineChart, MapPin, TrendingUp } from "lucide-react";
import studyImg from "../../assets/studentAnalyst.png";

export default function Features() {
  const features = [
    {
      icon: <BookMarked className="w-5 h-5 text-blue-600" />,
      title: "Subject-based Tracking",
      description:
        "Log hours specifically for subjects like Combined Maths, Physics, Chemistry, or Economics. See exactly where your time goes.",
    },
    {
      icon: <LineChart className="w-5 h-5 text-blue-600" />,
      title: "Deep Analytics",
      description:
        "Get insights into your peak study times, daily averages, and subject distribution. Identify your weak areas before the exam.",
    },
    {
      icon: <MapPin className="w-5 h-5 text-blue-600" />,
      title: "Find My Class",
      description:
        "Discover top-rated tuition classes and teachers near you in Colombo, Kandy, Galle, and more.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Side: Features List */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-12">
              Everything you need to <br className="hidden sm:block" /> ace your
              exams.
            </h2>

            <div className="space-y-10">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-5 group">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      {feature.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed max-w-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Visual Mockup */}
          <div className="lg:w-1/2 relative w-full max-w-lg mx-auto lg:max-w-none">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-900 aspect-[4/5] sm:aspect-square flex items-center justify-center">
              {/* Fake Image Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              </div>

              <div className="relative text-center z-10 p-8 w-full h-full flex flex-col items-center justify-center overflow-hidden">
                <img
                  className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 hover:scale-105 transition-transform duration-700"
                  src={studyImg.src}
                  alt="Student analyzing data"
                />
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
                    <BookMarked className="w-10 h-10 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Study Harder
                  </h3>
                  <p className="text-gray-300 font-medium">
                    Track and beat your past records.
                  </p>
                </div>
              </div>

              {/* Floating Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xl rounded-2xl p-5 border border-white/40 shadow-xl flex items-center justify-between transform hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Weekly Progress
                    </p>
                    <p className="text-xl font-black text-gray-900">
                      +12% Study Time
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { BookOpenCheck, Timer, BarChart3 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <BookOpenCheck className="w-6 h-6 text-blue-600" />,
      title: "1. Pick Subject",
      description:
        "Select your O/L or A/L subject from our comprehensive list to begin your focused session.",
      bgColor: "bg-blue-50",
    },
    {
      icon: <Timer className="w-6 h-6 text-indigo-600" />,
      title: "2. Start Timer",
      description:
        "Focus without distraction using our built-in Pomodoro or stopwatch timer.",
      bgColor: "bg-indigo-50",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-violet-600" />,
      title: "3. See Stats",
      description:
        "Visualize your study habits, identify weak spots, and climb the national ranks.",
      bgColor: "bg-violet-50",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-500">
            Start tracking your progress and improving your grades in 3 simple
            steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative p-8 bg-gray-50/50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-300 group"
            >
              <div
                className={`w-14 h-14 rounded-xl ${step.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

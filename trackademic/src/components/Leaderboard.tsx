import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const leaderboardData = [
  {
    rank: 1,
    name: "Kasuni Perera",
    stream: "Bio Science (A/L)",
    hours: "142h 30m",
    initial: "K",
    color: "bg-pink-100 text-pink-700",
  },
  {
    rank: 2,
    name: "Isuru Silva",
    stream: "Physical Science (A/L)",
    hours: "135h 45m",
    initial: "I",
    color: "bg-blue-100 text-blue-700",
  },
  {
    rank: 3,
    name: "Amaya Fernando",
    stream: "Commerce (A/L)",
    hours: "128h 00m",
    initial: "A",
    color: "bg-purple-100 text-purple-700",
  },
  {
    rank: 4,
    name: "Tharindu D.",
    stream: "Arts (A/L)",
    hours: "115h 20m",
    initial: "T",
    color: "bg-orange-100 text-orange-700",
  },
  {
    rank: 5,
    name: "Mohamed A.",
    stream: "O/L General",
    hours: "98h 15m",
    initial: "M",
    color: "bg-emerald-100 text-emerald-700",
  },
];

export default function Leaderboard() {
  return (
    <section id="leaderboard" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-3">
              Top 10 Leaderboard
            </h2>
            <p className="text-lg text-gray-500">
              See who is bustling the boards this month.
            </p>
          </div>
          <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-100">
            <button className="px-5 py-2 text-sm font-semibold rounded-md bg-blue-600 text-white shadow">
              This Month
            </button>
            <button className="px-5 py-2 text-sm font-medium rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              Last Month
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th
                    scope="col"
                    className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider w-24"
                  >
                    Rank
                  </th>
                  <th
                    scope="col"
                    className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider"
                  >
                    Student
                  </th>
                  <th
                    scope="col"
                    className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider"
                  >
                    Stream
                  </th>
                  <th
                    scope="col"
                    className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider text-right"
                  >
                    Hours
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {leaderboardData.map((user) => (
                  <tr
                    key={user.rank}
                    className="hover:bg-gray-50/80 transition-colors group"
                  >
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          user.rank === 1
                            ? "bg-yellow-100 text-yellow-700"
                            : user.rank === 2
                              ? "bg-slate-100 text-slate-700"
                              : user.rank === 3
                                ? "bg-orange-50 text-orange-700"
                                : "bg-gray-50 text-gray-500"
                        }`}
                      >
                        {user.rank}
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div
                          className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center font-bold text-lg ${user.color}`}
                        >
                          {user.initial}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {user.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{user.stream}</div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-right font-bold text-blue-600">
                      {user.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-gray-50/50 px-8 py-4 border-t border-gray-100 flex justify-center">
            <Link
              href="/leaderboard"
              className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center transition-colors"
            >
              View Full Leaderboard <ChevronRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

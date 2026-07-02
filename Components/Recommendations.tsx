import { Star, Quote } from "lucide-react";

export default function Recommendations() {
  const recommendationsList = [
    {
      id: 1,
      quote:
        "On client work at GrowthLobby, Emmanuel was the engineer we handed the ambiguous, high-stakes builds to. He translates design intent into pixel-faithful, performant code and communicates clearly the whole way through. Dependable, fast, and a genuinely good person to have on a team.",
      clientName: "John Ifemezuo",
      role: "CEO",
      company: "GrowthLobby",
      initials: "JI",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "Emmanuel's engineering skills in React-Native and Next.js helped us build a highly performant offline-first portal. His ability to translate complex designs into code is exceptional.",
      clientName: "Okechukwu Stanley",
      role: "Co-Founder",
      company: "Osmaxin & Ventlio",
      initials: "OS",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "He is a highly reliable engineer. His work on daily wellness application tracking showed deep expertise in React Native, animations, and clean state handling.",
      clientName: "Godwin Nwochie",
      role: "Founder",
      company: "Daily Blum",
      initials: "GN",
      rating: 5,
    },
  ];

  return (
    <div
      id="recommendations"
      className="w-full flex flex-col items-center bg-[#0d0d15] text-white py-16 md:py-24"
    >
      <h2 className="text-center text-3xl font-bold mb-2 relative">
        Recommendations
        <span className="block w-20 h-1 bg-red-500 mx-auto mt-2 rounded-full"></span>
      </h2>

      <p className="text-center text-[12px] px-5 my-5 lg:text-xl lg:my-10 text-[#94a3b8] max-w-2xl">
        Here is what clients and team members say about working with me.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-6 mt-12">
        {recommendationsList.map((rec) => (
          <div
            key={rec.id}
            className="relative bg-[#11111d] border border-[#1f1e33] rounded-3xl p-8 flex flex-col justify-between min-h-[320px] transition-all duration-300 ease-in-out hover:border-red-500 hover:shadow-lg hover:shadow-red-500/5 cursor-default group"
          >
            {/* Header: Quote Icon & Stars */}
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 flex items-center justify-center bg-[#1d1b38] border border-[#2b2756] rounded-xl transition-all duration-300 group-hover:border-red-500/30">
                <Quote className="w-4 h-4 text-[#5e58e6] transition-all duration-300 group-hover:text-red-400" />
              </span>
              <div className="flex gap-1">
                {[...Array(rec.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
            </div>

            {/* Quote content */}
            <p className="text-[#94a3b8] text-[14px] leading-relaxed italic mb-8 mt-6 grow">
              "{rec.quote}"
            </p>

            {/* Footer: User profile */}
            <div className="flex items-center gap-3 border-t border-[#1f1e33] pt-4 group-hover:border-red-500/10 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-linear-to-tr from-[#2b2756] to-[#5e58e6] flex items-center justify-center text-white text-xs font-bold font-mono transition-all duration-300 group-hover:from-red-650 group-hover:to-red-500">
                {rec.initials}
              </div>
              <div className="flex flex-col">
                <span className="text-white text-sm font-semibold tracking-wide">
                  {rec.clientName}
                </span>
                <span className="text-[#8f8ea8] text-xs font-sans">
                  {rec.role} at {rec.company}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

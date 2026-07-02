import { Smartphone, AppWindow, Braces } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      id: "01",
      icon: Smartphone,
      title: "Mobile Development",
      description: "Cross-platform mobile apps with React Native — fast, native-feeling, and built to scale. From real-time chat to secure payments and AI-driven health tracking.",
      tags: ["React Native", "TypeScript", "Zustand", "Redux"]
    },
    {
      id: "02",
      icon: AppWindow,
      title: "Frontend — React, Next.js",
      description: "Responsive, accessible web interfaces with a sharp eye for UI/UX. Years of building production frontend's in React and the Next.js App Router.",
      tags: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"]
    },
    {
      id: "03",
      icon: Braces,
      title: "Languages & Engineering",
      description: "Type-safe, maintainable code end to end — clean state management, smooth API integration, and tested, performant components. Some full-stack with InertiaJS & AdonisJS.",
      tags: ["TypeScript", "JavaScript", "REST APIs", "Jest"]
    }
  ];

  return (
    <div
      id="expertise"
      className="w-full flex flex-col items-center bg-[#0a0a0f] scroll-mt-20 text-white py-16 md:py-24">
      <h2 className="text-center text-3xl font-bold mb-2 relative">
        My Expertise
        <span className="block w-20 h-1 bg-red-500 mx-auto mt-2 rounded-full"></span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-6 mt-12 md:mt-16">
        {servicesList.map((service) => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              className="relative bg-[#11111d] border border-[#1f1e33] rounded-2xl p-8 flex flex-col min-h-[380px] transition-all duration-300 ease-in-out hover:border-red-500 hover:shadow-lg hover:shadow-red-500/5 cursor-default group">
              {/* Header: Icon & Number */}
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 flex items-center justify-center bg-[#1d1b38] border border-[#2b2756] rounded-xl transition-all duration-300">
                  <IconComponent className="w-5 h-5 text-[#5e58e6] transition-all duration-300" />
                </div>
                <span className="text-[#3b3a4a] font-mono text-sm font-semibold tracking-wider transition-all duration-300 group-hover:text-red-500/50">
                  {service.id}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-white text-xl font-bold mt-8 mb-4 tracking-wide font-sans">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[#94a3b8] text-sm leading-relaxed text-left mb-8 grow">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {service.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="bg-[#181829] text-[#8180ab] text-[13px] font-mono px-3.5 py-1.5 rounded-full border border-[#222238] transition-all duration-30">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
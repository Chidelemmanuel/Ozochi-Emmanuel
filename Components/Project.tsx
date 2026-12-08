"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Ascent from "@/public/ai.png";
import Osmaxin from "@/public/osmaxin.png";
import Nkwado from "@/public/nkwado.png";
import Ventlio from "@/public/ventlio.png";
import { Eye, Github } from "lucide-react";
import Link from "next/link";
import Xpresshare from "@/public/xpresshare.png";
import DailyBlum from "@/public/daily-blum.webp";
import Rushbill from "@/public/Rushbill.png";

interface ProjectItem {
  title: string;
  image: StaticImageData;
  alt: string;
  description: string;
  techRows: string[][];
  liveUrl: string;
  codeUrl: string;
}

const INITIAL_VISIBLE_COUNT = 6;

const projects: ProjectItem[] = [
  {
    title: "Nkwado",
    image: Nkwado,
    alt: "Nkwado web view",
    description:
      "Nkwado is an all-in-one e-commerce and delivery platform, built to connect buyers, sellers, and logistics partners with a focus on trust and fast local fulfillment.",
    techRows: [
      ["React Native", "Fetch API"],
      ["Typescript", "Tailwindcss", "Zustand"],
    ],
    liveUrl: "https://nkwado.com/",
    codeUrl: "https://github.com/Chidelemmanuel/",
  },
  {
    title: "Rushbill",
    image: Rushbill,
    alt: "Rushbill web view",
    description:
      "RushBill is a Nigerian mobile payment platform designed to simplify utility and recurring bill payments from a single digital wallet.",
    techRows: [
      ["React Native", "Expo", "Fetch API"],
      ["Typescript", "Tailwindcss", "Zustand"],
    ],
    liveUrl: "https://rushbill.com/",
    codeUrl: "https://github.com/Chidelemmanuel/",
  },
  {
    title: "Xpresshare",
    image: Xpresshare,
    alt: "Xpresshare web view",
    description:
      "A collaborative logistics platform that makes shipping simple, easy, and affordable between the UK and Nigeria. By enabling users to join shipping pools and split costs, it helps diaspora individuals, families, and vendors send parcels without high shipping fees.",
    techRows: [
      ["React Native", "Fetch API"],
      ["Typescript", "Tailwindcss", "Zustand"],
    ],
    liveUrl: "https://xpresshare.com/",
    codeUrl: "https://github.com/Chidelemmanuel/",
  },
  {
    title: "Osmaxin Developers",
    image: Osmaxin,
    alt: "Osmaxin Developers web view",
    description:
      "At Osmaxin, we craft bespoke digital experiences integrating strategy, design, and cutting-edge technology to fuel the growth of ambitious businesses and deliver tangible results. Your success is our core focus, which is why we are committed to building every solution to the highest standard of excellence.",
    techRows: [
      ["Next.Js", "Animation"],
      ["Typescript", "Tailwindcss"],
    ],
    liveUrl: "https://osmaxin.com/",
    codeUrl: "https://github.com/Chidelemmanuel",
  },
  {
    title: "Daily Blum",
    image: DailyBlum,
    alt: "Daily Blum web view",
    description:
      "DailyBlum is your personal wellness companion designed to help you build better habits, stay focused, and live more intentionally.Whether you're looking to improve your sleep, manage stress, or simply bring more structure to your day, DailyBlum gives you the tools to make it happen.",
    techRows: [
      ["React Native", "Expo", "Fetch API"],
      ["Typescript", "Tailwindcss"],
    ],
    liveUrl: "https://dailyblum.com/",
    codeUrl: "https://github.com/Chidelemmanuel/",
  },
  {
    title: "Ventlio #1 Offline Inventory System",
    image: Ventlio,
    alt: "Ventlio",
    description:
      "Ventlio is Nigeria's leading offline-first inventory management and business software platform. The best Shopify alternative for African businesses, offering quick storefront creation, stock management, and complete business operations - all without requiring constant internet connectivity.",
    techRows: [["Next.Js", "Typescript", "Tailwindcss"]],
    liveUrl: "https://www.ventlio.com/",
    codeUrl: "https://github.com/Chidelemmanuel/",
  },
  {
    title: "AI Project Ascent",
    image: Ascent,
    alt: "Project Ascent web view",
    description:
      "A smart A.I assistant built by my team and I that helps students brainstorm project ideas, generate titles, define scope, and choose the right tech stack. Built to streamline planning and boost creativity using AI.",
    techRows: [
      ["Next.Js", "Gemini AI API"],
      ["Typescript", "Tailwindcss"],
    ],
    liveUrl: "https://ai-project-ascent.vercel.app/",
    codeUrl: "https://github.com/iamdikachi/AI-Project_Ascent",
  },
];

export default function Project() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <div
      id="project"
      className="flex flex-col items-center bg-[#242121] scroll-mt-20 text-white mx-auto overflow-x-hidden">
      <h2 className="text-center text-3xl font-bold mt-12 relative">
        My Projects
        <span className="block w-20 h-1 bg-red-500 mx-auto mt-2 rounded-full"></span>
      </h2>

      <p className="italic mt-7 text-center px-5 text-[12px] lg:text-2xl">
        Here are some of my recent projects showcasing my skills and expertise
        in frontend development.
      </p>

      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-10 p-20 2xl:w-[80%]">
        {visibleProjects.map((project) => (
          <div
            key={project.title}
            className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={project.image}
                alt={project.alt}
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              {project.title}{" "}
            </h2>
            <p className="mt-5 px-2">{project.description}</p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              {project.techRows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className={rowIndex > 0 ? "mt-5 space-x-3" : "space-x-3"}>
                  {row.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#7a4747] px-3 py-2 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              ))}
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link href={project.liveUrl} target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link href={project.codeUrl} target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>
        ))}
      </div>

      {projects.length > INITIAL_VISIBLE_COUNT && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="mb-14 px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors duration-300 cursor-pointer">
          {showAll ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
}
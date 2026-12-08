import Image from "next/image";
import Ascent from "@/public/ai.png";
import Osmaxin from "@/public/osmaxin.png";
import Nkwado from "@/public/nkwado.png";
import Attendance from "@/public/attendance.png";
import Hotel from "@/public/hotel.png";
import Ventlio from "@/public/ventlio.png"
import { Eye, Github } from "lucide-react";
import Link from "next/link";
import Xpresshare from "@/public/xpresshare.png";
import DailyBlum from "@/public/daily-blum.webp";
import Rushbill from "@/public/Rushbill.png"

export default function Project () {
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
          <div className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={Nkwado}
                alt="Nkwado web view"
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              Nkwado{" "}
            </h2>
            <p className="mt-5 px-2">
              Nkwado is an all-in-one e-commerce and delivery platform, built to
              connect buyers, sellers, and logistics partners with a focus on
              trust and fast local fulfillment.
            </p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              <div className="space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  React Native
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Fetch API
                </span>
              </div>
              <div className="mt-5 space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Typescript
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Tailwindcss
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Zustand
                </span>
              </div>
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link href="https://nkwado.com/" target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link href="#" target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>

          <div className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={Ascent}
                alt="Project Ascent web view"
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              AI Project Ascent{" "}
            </h2>
            <p className="mt-5 px-2">
              A smart A.I assistant built by my team and I that helps students
              brainstorm project ideas, generate titles, define scope, and
              choose the right tech stack. Built to streamline planning and
              boost creativity using AI.
            </p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              <div className="space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Next.Js
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Gemini AI API
                </span>
              </div>
              <div className="mt-5 space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Typescript
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Tailwindcss
                </span>
              </div>
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link
                  href="https://ai-project-ascent.vercel.app/"
                  target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link
                  href="https://github.com/iamdikachi/AI-Project_Ascent"
                  target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>

          <div className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={Xpresshare}
                alt="Xpresshare web view"
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              Xpresshare{" "}
            </h2>
            <p className="mt-5 px-2">
              A collaborative logistics platform that makes shipping simple,
              easy, and affordable between the UK and Nigeria. By enabling users
              to join shipping pools and split costs, it helps diaspora
              individuals, families, and vendors send parcels without high
              shipping fees.
            </p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              <div className="space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  React Native
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Fetch API
                </span>
              </div>
              <div className="mt-5 space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Typescript
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Tailwindcss
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Zustand
                </span>
              </div>
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link href="https://xpresshare.com/" target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link href="#" target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>

          <div className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={Osmaxin}
                alt="Project Ascent web view"
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              Osmaxin Developers{" "}
            </h2>
            <p className="mt-5 px-2">
              At Osmaxin, we craft bespoke digital experiences integrating
              strategy, design, and cutting-edge technology to fuel the growth
              of ambitious businesses and deliver tangible results. Your success
              is our core focus, which is why we are committed to building every
              solution to the highest standard of excellence.
            </p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              <div className="space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Next.Js
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Animation
                </span>
              </div>
              <div className="mt-5 space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Typescript
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Tailwindcss
                </span>
              </div>
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link href="https://osmaxin.com/" target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link href="https://github.com/Chidelemmanuel" target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>

          <div className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={DailyBlum}
                alt="Project Ascent web view"
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              Daily Blum{" "}
            </h2>
            <p className="mt-5 px-2">
              DailyBlum is your personal wellness companion designed to help you
              build better habits, stay focused, and live more
              intentionally.Whether you're looking to improve your sleep, manage
              stress, or simply bring more structure to your day, DailyBlum
              gives you the tools to make it happen.
            </p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              <div className="space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  React Native
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">Expo</span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Fetch API
                </span>
              </div>
              <div className="mt-5 space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Typescript
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Tailwindcss
                </span>
              </div>
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link href="https://dailyblum.com/" target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link href="https://github.com/Chidelemmanuel/" target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>

          <div className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={Rushbill}
                alt="Project Ascent web view"
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              Rushbill{" "}
            </h2>
            <p className="mt-5 px-2">
              RushBill lets people pay all their bills in one place, quickly and
              securely — utilities, subscriptions and recurring charges, plus
              wallet funding and peer-to-peer transfers. I built the front-end
              in React Native, TypeScript and Tailwind CSS, integrating secure
              payment gateways and real-time bill processing via the Fetch API,
              and managing state with Zustand for seamless data handling and
              sessions. The build emphasized performance optimization, robust
              error handling and a smooth, dependable user experience.
            </p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              <div className="space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  React Native
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">Expo</span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Fetch API
                </span>
              </div>
              <div className="mt-5 space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Typescript
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Tailwindcss
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Zustand
                </span>
              </div>
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link href="https://rushbill.com/" target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link
                  href="https://github.com/Chidelemmanuel/oko-Attendance-web-app"
                  target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>

          <div className="bg-[#11111d] border border-[#1f1e33] rounded-xl hover:scale-105 ease-in duration-300 flex flex-col h-full">
            <span>
              <Image
                src={Ventlio}
                alt="Ventlio"
                className="rounded-t-lg object contain"
              />
            </span>
            <h2 className="text-xl mt-5 px-2 font-semibold text-red-500 lg:text-4xl">
              {" "}
              Ventlio #1 Offline Inventory System{" "}
            </h2>
            <p className="mt-5 px-2">
              Ventlio is Nigeria&apos;s leading offline-first inventory
              management and business software platform. We&apos;re the best
              Shopify alternative for African businesses, offering quick
              storefront creation, stock management, and complete business
              operations - all without requiring constant internet connectivity.
            </p>
            <section className="flex flex-col my-10 px-2 space-y-2">
              <div className="space-x-3">
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Next.Js
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Typescript
                </span>
                <span className="bg-[#7a4747] px-3 py-2 rounded-md">
                  Tailwindcss
                </span>
              </div>
            </section>
            <div className="mt-auto">
              <hr className="mx-auto" />
              <section className="flex justify-between p-5">
                <Link href="https://www.ventlio.com/" target="_blank">
                  <span className="flex gap-2">
                    <Eye color="red" />
                    <h4 className="font-bold">Live</h4>
                  </span>
                </Link>

                <Link href="https://github.com/Chidelemmanuel/" target="_blank">
                  <span className="flex gap-2">
                    <Github color="red" />
                    <h4 className="font-bold">Code</h4>
                  </span>
                </Link>
              </section>
            </div>
          </div>
        </div>
      </div>
    );
}
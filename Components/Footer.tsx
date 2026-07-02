import Link from "next/link";
import { Mail, Facebook, Github, Twitter, Linkedin  } from "lucide-react"
 
export default function Footer () {
    return (
      <div className="flex flex-col bg-[#0d0d15] py-10">
        <div className="w-full text-center overflow-hidden select-none mt-5 mb-10">
          <h1 className="text-[1.5rem] sm:text-[2rem] md:text-[3rem] lg:text-[4rem] xl:text-[5rem] font-bold text-white/5 tracking-widest uppercase font-sans whitespace-nowrap leading-none animate-pulse-slow">
            OZOCHI EMMANUEL
          </h1>
        </div>

        <div className="w-full py-10 text-white flex flex-col items-center lg:flex-row lg:justify-between lg:items-center lg:px-20 gap-10 2xl:w-[80%] mx-auto">
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-2xl font-bold mb-4 text-center lg:text-left">
              Quick Links
            </h3>

            <section className="flex flex-col items-center mt-5 lg:items-start">
              <span className="flex space-x-4">
                <span className="flex items-center gap-4 font-bold mb-4">
                  <Link href="mailto:emmanuelozochi2019@gmail.com">
                    <Mail className="w-6 h-6 lg:w-10 lg:h-10 text-red-500 cursor-pointer" />
                  </Link>
                </span>

                <Link
                  href="https://www.facebook.com/youngozo.dopa"
                  target="_blank">
                  <Facebook className="w-6 h-6 lg:w-10 lg:h-10 text-red-500 cursor-pointer" />
                </Link>

                <Link href="https://github.com/Chidelemmanuel" target="_blank">
                  <Github className="w-6 h-6 lg:w-10 lg:h-10 text-red-500 cursor-pointer" />
                </Link>

                <Link
                  href="https://www.twitter.com/Ozoronebillion"
                  target="_blank">
                  <Twitter className="w-6 h-6 lg:w-10 lg:h-10 text-red-500 cursor-pointer" />
                </Link>

                <Link
                  href="https://www.linkedin.com/in/emmanuel-ozochi-45b835247/"
                  target="_blank">
                  <Linkedin className="w-6 h-6 lg:w-10 lg:h-10 text-red-500 cursor-pointer" />
                </Link>
              </span>
            </section>
          </div>

          <div className="flex justify-center">
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold transition cursor-pointer">
              {" "}
              Buy me a Coffee{" "}
            </button>
          </div>
        </div>

        <section className="flex flex-col items-center text-white">
          <hr className="mt-5 w-full border-zinc-800" />
          <p className="mt-5">© 2025 Ozochi Emmanuel. All rights reserved.</p>
        </section>
      </div>
    );
}
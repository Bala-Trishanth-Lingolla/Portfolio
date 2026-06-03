import { motion } from "framer-motion";

import {
  ArrowUpRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

import { RainbowButton } from "@/components/ui/rainbow-button";

export default function Footer() {
  const number=9010657908;
  return (
    <footer className="relative mt-32 overflow-hidden bg-zinc-950 text-white">
      {/* Glow */}

      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-white blur-[180px]" />
      </div>

      <div className="container relative mx-auto px-6 py-24">
        {/* CTA */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
          }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold md:text-6xl">
            Let's Build Something
            <br />
            Meaningful.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
            Have an idea, project, or opportunity?
            Let's connect and create something
            impactful together.
          </p>

          <div className="mt-8">
            <a
              href={`https://wa.me/${number}?text=Hi%20Trishanth,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <RainbowButton>
                Let's Connect
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </RainbowButton>
            </a>
          </div>
        </motion.div>

        {/* Divider */}

        <div className="my-16 h-px bg-zinc-800" />

        {/* Main Footer */}

        <div className="grid gap-12 md:grid-cols-3">
          {/* Branding */}

          <div>
            <h3 className="text-3xl font-bold">
              Trishanth.
            </h3>

            <p className="mt-4 text-zinc-400">
              Freelance
              <br />
              Full Stack Developer,
              <br />
              Thumbnail Designer,
              <br />
              Video Editor &
              <br />
              Content Creator.
            </p>

            <p className="mt-4 text-zinc-500">
              Hyderabad, India
            </p>

            {/* Socials */}

            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="rounded-full border border-zinc-800 p-3 transition hover:border-white"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="#"
                className="rounded-full border border-zinc-800 p-3 transition hover:border-white"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="#"
                className="rounded-full border border-zinc-800 p-3 transition hover:border-white"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Links */}

          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Navigation
            </h4>

            <ul className="space-y-3 text-zinc-400">
              <li>
                <a href="#about">About</a>
              </li>

              <li>
                <a href="#projects">Work</a>
              </li>

              <li>
                <a href="/resume/updated.docx">Skills</a>
              </li>

              <li>
                <a href={`https://wa.me/9010657908?text=Hi%20Trishanth,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.`} target="_blank" rel="noopener noreferrer">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Contact
            </h4>

            <div className="space-y-3 text-zinc-400">
              <p>
                lingollabalatrishanth@gmail.com
              </p>

              <p>
                Available for freelance,
                internships & collaborations.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-zinc-800 pt-8 text-center text-zinc-500">
          © 2026 Trishanth.
          Built with React, Tailwind CSS &
          Framer Motion.
        </div>
      </div>
    </footer>
  );
}
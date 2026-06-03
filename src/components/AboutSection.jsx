import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

export default function AboutSection() {
  const stats = [
    {
      value: "15+",
      label: "Projects Built",
    },
    {
      value: "3+",
      label: "Years Learning",
    },
    {
      value: "20+",
      label: "Professional Videos Edited",
    },
  ];

  const headingRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);

  const headingInView = useInView(headingRef, {
    amount: 0.3,
  });

  const imageInView = useInView(imageRef, {
    amount: 0.3,
  });

  const statsInView = useInView(statsRef, {
    amount: 0.3,
  });

  return (
    <section
      id="about"
      className="relative overflow-hidden py-32"
    >
      <div className="container mx-auto px-6">

        {/* Heading */}

        <motion.div
          ref={headingRef}
          animate={{
            opacity: headingInView ? 1 : 0,
            y: headingInView ? 0 : 60,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-4xl font-bold leading-tight md:text-6xl">
            Building Products,
            <br />
            Sharing Knowledge,
            <br />
            Creating Impact.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg text-muted-foreground md:text-xl">
            I'm Trishanth, a Computer Science student,
            content creator, and aspiring full-stack
            developer passionate about building meaningful
            digital experiences.

            From web applications and UI design to
            educational content and creative editing,
            I enjoy turning ideas into impactful solutions.
          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <RainbowButton>
              Let's Connect
              <ArrowRight className="ml-2 h-4 w-4" />
            </RainbowButton>

            <Button variant="outline">
              <a
                href="/resume/updated.docx"
                download
                className="flex items-center gap-2"
              >
                Resume
                <Download className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Center Visual */}

        <div className="relative mx-auto mt-24 flex max-w-6xl items-center justify-center">

          {/* Left Shapes */}

          <div className="absolute left-0 hidden lg:flex items-center gap-4">
            <div className="h-52 w-20 rounded-r-full bg-muted" />
            <div className="h-72 w-28 rounded-r-full bg-muted" />
          </div>

          {/* Right Shapes */}

          <div className="absolute right-0 hidden lg:flex items-center gap-4">
            <div className="h-72 w-28 rounded-l-full bg-muted" />
            <div className="h-52 w-20 rounded-l-full bg-muted" />
          </div>

          {/* Main Image */}

          <motion.div
            ref={imageRef}
            animate={{
              opacity: imageInView ? 1 : 0,
              scale: imageInView ? 1 : 0.9,
              y: imageInView ? 0 : 80,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="
              relative
              overflow-hidden
              rounded-[80px]
              border
              shadow-2xl
              w-full
              max-w-4xl
            "
          >
            <img
              src="/about/landscapeImage.png"
              alt="About Me"
              className="
                h-[250px]
                w-full
                object-cover
                md:h-[500px]
              "
            />
          </motion.div>
        </div>

        {/* Stats */}

        <motion.div
          ref={statsRef}
          animate={{
            opacity: statsInView ? 1 : 0,
            y: statsInView ? 0 : 60,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="
            mx-auto
            mt-16
            grid
            max-w-4xl
            grid-cols-1
            gap-6
            text-center
            md:grid-cols-3
          "
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              animate={{
                opacity: statsInView ? 1 : 0,
                y: statsInView ? 0 : 30,
              }}
              transition={{
                delay: index * 0.15,
                duration: 0.5,
              }}
              whileHover={{
                y: -6,
                scale: 1.03,
              }}
              className="
                rounded-3xl
                border
                bg-background/50
                p-8
                backdrop-blur
              "
            >
              <h3 className="text-4xl font-bold">
                {stat.value}
              </h3>

              <p className="mt-2 text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroMockup({
  projects = [],
  autoPlay = true,
  interval = 5000,
  pauseOnHover = true,
  parallax = true,
  rotationStrength = 8,
  cardWidth = 650,
  cardHeight = 420,
  showStats = true,
  floatingAnimationDuration = 4,
  stats = [],
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!autoPlay || paused || projects.length <= 1) return;

    const id = setInterval(() => {
      setActive((p) => (p + 1) % projects.length);
    }, interval);

    return () => clearInterval(id);
  }, [autoPlay, paused, interval, projects.length]);

  const getProject = (offset) =>
    projects[(active + offset) % projects.length];

  const handleMove = (e) => {
    if (!parallax) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const x =
      ((e.clientX - rect.left) / rect.width - 0.5) *
      rotationStrength;

    const y =
      ((e.clientY - rect.top) / rect.height - 0.5) *
      rotationStrength;

    setRotation({
      x: -y,
      y: x,
    });
  };

  const positions = useMemo(
    () => ({
      "top-left":
        "top-2 left-0 md:top-10",
      "top-right":
        "top-2 right-0 md:top-10",
      "bottom-left":
        "bottom-2 left-0 md:bottom-10",
      "bottom-right":
        "bottom-2 right-0 md:bottom-10",
    }),
    []
  );

  if (!projects.length) {
    return (
      <div className="rounded-3xl border p-10 text-center">
        Add projects prop to HeroMockup
      </div>
    );
  }

  return (
    <div
      className="
        relative
        flex
        items-center
        justify-center
        w-full
        h-[320px]
        sm:h-[420px]
        md:h-[520px]
        lg:h-[650px]
      "
      style={{ perspective: "1500px" }}
      onMouseMove={handleMove}
      onMouseEnter={() =>
        pauseOnHover && setPaused(true)
      }
      onMouseLeave={() => {
        setPaused(false);
        setRotation({ x: 0, y: 0 });
      }}
    >
      {/* Floating Stats */}

      {showStats &&
        stats.map((stat, index) => (
          <motion.div
            key={index}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration:
                floatingAnimationDuration,
              repeat: Infinity,
            }}
            className={`
              absolute
              z-30
              rounded-2xl
              border
              bg-white
              px-3
              py-2
              md:px-5
              md:py-4
              shadow-xl
              ${positions[stat.position] || ""}
            `}
          >
            <div className="font-bold text-sm md:text-xl">
              {stat.title}
            </div>

            <div className="text-xs md:text-sm text-zinc-500">
              {stat.subtitle}
            </div>
          </motion.div>
        ))}

      {/* Stack */}

      <motion.div
        animate={{
          rotateX: rotation.x,
          rotateY: rotation.y,
          y: [0, -8, 0],
        }}
        transition={{
          rotateX: {
            type: "spring",
            stiffness: 120,
            damping: 18,
          },
          rotateY: {
            type: "spring",
            stiffness: 120,
            damping: 18,
          },
          y: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="relative w-full"
        style={{
          maxWidth: `${cardWidth}px`,
          aspectRatio: `${cardWidth}/${cardHeight}`,
          transformStyle: "preserve-3d",
        }}
      >
        {projects.length > 2 && (
          <Card
            project={getProject(2)}
            className="
              -rotate-6
              -translate-x-4
              md:-translate-x-10
              scale-90
              z-0
            "
          />
        )}

        {projects.length > 1 && (
          <Card
            project={getProject(1)}
            className="
              rotate-6
              translate-x-4
              md:translate-x-10
              scale-95
              z-10
            "
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={getProject(0).image}
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
            }}
            transition={{
              duration: 0.4,
            }}
            className="absolute inset-0 z-20"
          >
            <Card project={getProject(0)} />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}

        <div
          className="
            absolute
            -bottom-14
            md:-bottom-16
            left-1/2
            -translate-x-1/2
            flex
            gap-2
            md:gap-3
          "
        >
          <button
            onClick={() =>
              setActive(
                (p) =>
                  (p -
                    1 +
                    projects.length) %
                  projects.length
              )
            }
            className="
              px-3
              py-2
              md:px-4
              rounded-xl
              border
              bg-white
              text-sm
            "
          >
            Prev
          </button>

          <button
            onClick={() =>
              setActive(
                (p) =>
                  (p + 1) %
                  projects.length
              )
            }
            className="
              px-3
              py-2
              md:px-4
              rounded-xl
              border
              bg-white
              text-sm
            "
          >
            Next
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function Card({
  project,
  className = "",
}) {
  return (
    <div
      className={`
        absolute
        inset-0
        overflow-hidden
        rounded-2xl
        md:rounded-3xl
        border
        bg-white
        shadow-2xl
        ${className}
      `}
    >
      <img
        src={project.image}
        alt={project.title}
        className="
          w-full
          h-full
          object-cover
        "
      />
    </div>
  );
}


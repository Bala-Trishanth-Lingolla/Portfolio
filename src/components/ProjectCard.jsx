import { motion } from "framer-motion";
import { ArrowUpRight} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { RainbowButton } from "@/components/ui/rainbow-button";

export default function ProjectCard({
  category,
  title,
  description,
  image,
  technologies,
  githubUrl,
  liveUrl,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
      }}
      whileHover={{
        y: -6,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        bg-background/60
        backdrop-blur-xl
        shadow-xl
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      >
        <div
          className="
            absolute
            -top-20
            left-1/2
            h-40
            w-40
            -translate-x-1/2
            rounded-full
            bg-primary/20
            blur-3xl
          "
        />
      </div>

      <span className="inline-flex rounded-full border px-3 py-1 text-xs font-medium mb-4">
  {category}
</span>

      {/* Screenshot */}

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            h-[250px]
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />
      </div>

      {/* Content */}

      <div className="p-6">
        <h3 className="mb-3 text-2xl font-bold">
          {title}
        </h3>

        <p className="mb-5 text-muted-foreground">
          {description}
        </p>

        {/* Tech Stack */}

        <div className="mb-6 flex flex-wrap gap-2">
          {technologies?.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full
                border
                px-3
                py-1
                text-xs
                font-medium
                backdrop-blur
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}

        <div className="flex items-center gap-3">
          <RainbowButton asChild>
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </RainbowButton>

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              transition
              hover:bg-accent
            "
          >
            {/* <GithubIcon size={18} /> */}
            <FaGithub size={25} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
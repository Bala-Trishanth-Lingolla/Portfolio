import { useState } from "react";

import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity";

import Icons from "./Icons";
import ProjectCard from "./ProjectCard";

import { works } from "@/Data/works";

const categories = [
  "All",
  "Development",
  "Video Editing",
  "Thumbnail Design",
  "Content Creation",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredWorks =
    activeCategory === "All"
      ? works
      : works.filter(
          (work) =>
            work.category === activeCategory
        );

  return (
    <section
      id="projects"
      className="py-24"
    >
      {/* Tech Marquee */}
      <section className="overflow-hidden w-[calc(100vw-32px)] mx-auto">
      <div className="py-8">
        <ScrollVelocityContainer className="text-4xl font-bold md:text-7xl gap-10">
          <ScrollVelocityRow
            baseVelocity={20}
            direction={1}
          >
            <Icons />
          </ScrollVelocityRow>
        </ScrollVelocityContainer>
      </div>
      </section>
      {/* Heading */}

      <div className="container mx-auto px-4 mt-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured Work
          </h2>

          <p className="mt-4 text-muted-foreground">
            Development, Design, Editing &
            Content Creation
          </p>
        </div>

        {/* Category Filters */}

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setActiveCategory(category)
              }
              className={`
                rounded-full
                border
                px-5
                py-2
                transition-all

                ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent"
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Work Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredWorks.map((work) => (
            <ProjectCard
              key={work.id}
              {...work}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
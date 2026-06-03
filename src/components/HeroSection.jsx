import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

import HeroMockup from "./HeroMockup";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="
        relative
        overflow-hidden
        min-h-[calc(100vh-80px)]
        flex
        items-center
        py-10
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          top-1/2
          right-0
          h-[500px]
          w-[500px]
          -translate-y-1/2
          rounded-full
          bg-primary/10
          blur-[150px]
          pointer-events-none
        "
      />

      <div
  className="
    max-w-7xl
    mx-auto
    px-6
    lg:px-10
    grid
    lg:grid-cols-2
    lg-grid-cols-[55%_45%]
    items-center
    gap-10
  "
>
        {/* Left Content */}

        <div
  className="
    flex
    flex-col
    justify-center
    w-full
    h-full
    text-center
    lg:text-left
  "
>
          <p
            className="
              text-lg
              md:text-xl
              font-medium
              text-muted-foreground
              mb-4
            "
          >
            Hi, I'm Trishanth 👋
          </p>

          <h1
            className="
              max-w-[700px]
              mx-auto
              lg:mx-0
              text-3xl
              md:text-4xl
              lg:text-5xl
              xl:text-6xl
              font-bold
              leading-[1.1]
            "
          >
            Building Products,
            <br />
            Creating Content,
            <br />
            Making an Impact.
          </h1>

          {/* Animated Roles */}

          <div
            className="
              mt-6
              min-h-[70px]
              md:min-h-[90px]
              text-2xl
              md:text-3xl
              font-semibold
            "
          >
            <DiaTextReveal
              repeat
              repeatDelay={1.2}
              text={[
                "Full Stack Developer",
                "UI/UX Designer",
                "Video Editor",
                "Content Creator",
              ]}
            />
          </div>

          {/* Description */}

          <p
            className="
              mt-4
              max-w-xl
              text-muted-foreground
              text-base
              md:text-lg
              mx-auto
              lg:mx-0
            "
          >
            Passionate about building meaningful
            products, creating engaging content,
            and turning ideas into impactful digital
            experiences.
          </p>

          {/* CTA Buttons */}

          <div
            className="
              mt-8
              flex
              flex-wrap
              gap-4
              justify-center
              lg:justify-start
            "
          >
            <RainbowButton>
              View My Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </RainbowButton>

            <Button variant="outline">
              Resume
              <Download className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Stats */}

          <div
            className="
              mt-10
              grid
              grid-cols-3
              gap-6
              max-w-md
              mx-auto
              lg:mx-0
            "
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold">
                15+
              </h3>
              <p className="text-sm text-muted-foreground">
                Projects
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold">
                20+
              </h3>
              <p className="text-sm text-muted-foreground">
                Videos Edited
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold">
                3+
              </h3>
              <p className="text-sm text-muted-foreground">
                Years Learning
              </p>
            </div>
          </div>
        </div>

        {/* Right Mockup */}

        <div
  className="
    flex
    items-center
    justify-center
    w-full
    h-full
  "
>
          <HeroMockup
            projects={[
              {
                title: "SSB Simulator",
                image: "/heroImages/SSBSimulator.png",
              },
              {
                title: "SSB Simulator",
                image: "/heroImages/SSBSimulator2.png",
              },
              {
                title: "Trello Clone",
                image: "/heroImages/TrelloClone.png",
              },
              {
                title: "Online Exam Portal",
                image: "/heroImages/TrelloClone2.png",
              },
            ]}
            autoPlay={true}
            interval={3000}
            pauseOnHover={true}
            parallax={true}
            rotationStrength={5}
            cardWidth={750}
            cardHeight={480}
            showStats={false}
            floatingAnimationDuration={4}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
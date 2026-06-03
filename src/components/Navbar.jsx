import { Button } from "@/components/ui/button";
import { KineticText } from "@/components/ui/kinetic-text";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { ArrowUpRight, Menu } from "lucide-react";
import MegaMenu from "@/components/MegaMenu";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigationData = [
  {
    title: "Home",
    href: "#home",
  },
  {
    title: "About",
    href: "#about",
  },
  {
    title: "Services",
    href: "#services",
  },
  {
    title: "Projects",
    href: "#projects",
  },
  {
    title: "Resume",
    href: "/resume/updated.docx",
  },
];

export default function Navbar() {
  const number = "919010657908";

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div
        className="
          mx-auto
          flex
          max-w-7xl
          items-center
          justify-between
          px-4
          sm:px-6
          lg:px-8
          py-4
        "
      >
        {/* Left Navigation */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-6
            lg:gap-8
            text-sm
            lg:text-base
            font-medium
          "
        >
          {navigationData.slice(0, 2).map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="
                text-muted-foreground
                hover:text-foreground
                transition
              "
            >
              {item.title}
            </a>
          ))}

          <MegaMenu />
        </div>

        {/* Logo */}

        <a href="#" className="shrink-0">
          <KineticText
            text="Trishanth."
            className="
              text-xl
              sm:text-2xl
              md:text-3xl
              font-bold
              tracking-tight
            "
          />
        </a>

        {/* Desktop Right Navigation */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-6
            lg:gap-8
            text-sm
            lg:text-base
            font-medium
          "
        >
          {navigationData.slice(3, 5).map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="
                text-muted-foreground
                hover:text-foreground
                transition
              "
            >
              {item.title}
            </a>
          ))}

          {/* WhatsApp CTA */}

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

        {/* Mobile Menu */}

        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="w-60 p-2"
            >
              <DropdownMenuGroup>
                {navigationData.map((item) => (
                  <DropdownMenuItem key={item.title}>
                    <a
                      href={item.href}
                      className="w-full"
                    >
                      {item.title}
                    </a>
                  </DropdownMenuItem>
                ))}

                <DropdownMenuItem asChild>
                  <a
                    href={`https://wa.me/${number}?text=Hi%20Trishanth,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full"
                  >
                    <RainbowButton className="w-full">
                      Let's Connect
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </RainbowButton>
                  </a>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
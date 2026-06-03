import {
  LayoutGrid,
  Palette,
  PenTool,
  Globe,
  Smartphone,
  Monitor,
} from "lucide-react";

const menuData = [
  {
    heading: "Product & UX Strategy",
    items: [
      {
        icon: LayoutGrid,
        title: "UI/UX Design",
        description:
          "Design intuitive digital experiences for web & mobile products.",
      },
      {
        icon: Palette,
        title: "Logo & Brand Identity",
        description:
          "Create memorable brand visuals that strengthen recognition.",
      },
      {
        icon: PenTool,
        title: "Wireframing & Prototyping",
        description: "Test ideas fast with interactive prototypes.",
      },
    ],
  },
  {
    heading: "Interface & Delivery",
    items: [
      {
        icon: Globe,
        title: "Website Development",
        description: "Modern responsive websites built for performance.",
      },
      {
        icon: Monitor,
        title: "Landing Page Design",
        description: "High-converting pages that drive business growth.",
      },
      {
        icon: Smartphone,
        title: "Mobile App UI Design",
        description: "Pixel-perfect experiences for iOS and Android.",
      },
    ],
  },
];

export default function MegaMenu() {
  return (
    <div className="group relative">
      {/* Trigger */}
      <button className="flex items-center gap-1 font-medium text-gray-700 hover:text-black">
        Services
      </button>

      {/* Invisible Hover Bridge */}
      <div className="absolute top-full left-0 h-4 w-full" />

      {/* Mega Menu */}
      <div
        className="
          invisible absolute left-40 top-full z-50
          mt-2 w-[850px] -translate-x-1/2
          rounded-3xl border border-gray-200
          bg-white p-8 shadow-xl
          opacity-0 transition-all duration-200
          group-hover:visible
          group-hover:opacity-100
        "
      >
        <div className="grid grid-cols-2 gap-12">
          {menuData.map((section) => (
            <div key={section.heading}>
              <h3 className="mb-6 text-sm font-semibold text-gray-500">
                {section.heading}
              </h3>

              <div className="space-y-4">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="
                        flex cursor-pointer gap-4
                        rounded-xl p-3
                        transition-all duration-200
                        hover:bg-gray-50
                      "
                    >
                      <div
                        className="
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          rounded-xl border border-gray-200
                        "
                      >
                        <Icon size={20} />
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-sm text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
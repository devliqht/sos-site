import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { MessageSquare, Award, BarChart3, QrCode } from "lucide-react";

export default function Navbar() {
  const solutions = [
    {
      title: "Student Chatbot",
      description: "AI-powered chatbot with custom context and RAG",
      href: "#chatbot",
      icon: MessageSquare,
    },
    {
      title: "Certificate Generator",
      description: "Generate professional certificates automatically",
      href: "#solutions",
      icon: Award,
    },
    {
      title: "Event Insights",
      description: "AI-powered feedback analysis and reports",
      href: "#solutions",
      icon: BarChart3,
    },
    {
      title: "QR Attendance",
      description: "Custom QR codes for event check-ins",
      href: "#solutions",
      icon: QrCode,
    },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/5">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="text-white transition-transform group-hover:scale-105">
              <div className="text-4xl font-bold tracking-tight">SoS</div>
              <div className="text-[10px] font-normal tracking-[0.2em] text-neutral-400 uppercase">
                Stress Less Achieve More
              </div>
            </div>
          </a>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  href="#home"
                  className="px-4 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-all text-sm font-medium"
                >
                  Home
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 data-[state=open]:bg-neutral-800 rounded-lg transition-all text-sm font-medium bg-transparent">
                  Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent className="left-auto right-0">
                  <ul className="grid w-[400px] gap-3 p-0 md:grid-cols-2">
                    {solutions.map((solution) => {
                      const IconComponent = solution.icon;
                      return (
                        <li key={solution.title}>
                          <NavigationMenuLink asChild>
                            <a
                              href={solution.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-neutral-800 focus:bg-neutral-800"
                            >
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                  <IconComponent className="w-4 h-4 text-white" />
                                </div>
                                <div className="text-sm font-medium leading-none text-white">
                                  {solution.title}
                                </div>
                              </div>
                              <p className="line-clamp-2 text-sm leading-snug text-neutral-400">
                                {solution.description}
                              </p>
                            </a>
                          </NavigationMenuLink>
                        </li>
                      );
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  href="#pricing"
                  className="px-4 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-all text-sm font-medium"
                >
                  Pricing
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  href="#plans"
                  className="px-4 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-all text-sm font-medium"
                >
                  Plans
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  href="#about"
                  className="px-4 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-all text-sm font-medium"
                >
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </nav>
  );
}

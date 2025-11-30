import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { solutions } from "../../data/solutions";

export default function SolutionsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection("right");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % solutions.length);
      setIsAnimating(false);
    }, 300);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection("left");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + solutions.length) % solutions.length);
      setIsAnimating(false);
    }, 300);
  };

  const currentSolution = solutions[currentIndex];

  return (
    <section
      id="chatbot"
      className="relative min-h-screen w-full bg-black py-24 overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="mb-4">
              <span className="text-sm font-medium text-neutral-400 uppercase tracking-wider px-4 py-2 rounded-full bg-white/5">
                Featured Solutions
              </span>
            </div>

            <div className="flex items-center justify-between gap-8">
              <div className="flex-1">
                <div
                  key={`title-${currentIndex}`}
                  className={`${
                    isAnimating
                      ? direction === "right"
                        ? "animate-fadeOutLeft"
                        : "animate-fadeOutRight"
                      : "animate-fadeInRight"
                  }`}
                >
                  <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                    {currentSolution.title}
                  </h2>

                  <p className="text-xl text-neutral-400 max-w-2xl leading-relaxed">
                    {currentSolution.description}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handlePrev}
                  disabled={isAnimating}
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous solution"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={isAnimating}
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next solution"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-white/30"></div>
              <div
                key={`features-${currentIndex}`}
                className={`space-y-12 ${
                  isAnimating
                    ? direction === "right"
                      ? "animate-fadeOutLeft"
                      : "animate-fadeOutRight"
                    : "animate-fadeInRight"
                }`}
              >
                {currentSolution.features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="relative flex gap-6">
                      <div className="shrink-0 relative z-10">
                        <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center border border-white/30">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div className="pt-1">
                        <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:sticky lg:top-32 h-fit">
              <div
                key={`code-${currentIndex}`}
                className={`${
                  isAnimating
                    ? direction === "right"
                      ? "animate-fadeOutLeft"
                      : "animate-fadeOutRight"
                    : "animate-fadeInRight"
                }`}
              >
                <div className="bg-neutral-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-white">
                  <div className="bg-neutral-950 px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-neutral-600"></div>
                        <div className="w-3 h-3 rounded-full bg-neutral-500"></div>
                        <div className="w-3 h-3 rounded-full bg-neutral-400"></div>
                      </div>
                      <span className="text-sm text-neutral-400 font-mono">
                        API Integration Example
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <pre className="font-mono text-sm text-neutral-300 overflow-x-auto">
                      <code>{currentSolution.codeExample}</code>
                    </pre>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-end">
                  <a
                    href="#solutions"
                    className="px-6 py-4 bg-white text-black font-bold text-base rounded-full hover:bg-neutral-100 transition-all hover:scale-105 shadow-lg text-center"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-12">
            {solutions.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (isAnimating || index === currentIndex) return;
                  setIsAnimating(true);
                  setDirection(index > currentIndex ? "right" : "left");
                  setTimeout(() => {
                    setCurrentIndex(index);
                    setIsAnimating(false);
                  }, 300);
                }}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? "w-8 bg-white" : "w-2 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to solution ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeOutLeft {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(-30px);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeOutRight {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(30px);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeOutLeft {
          animation: fadeOutLeft 0.3s ease-out forwards;
        }

        .animate-fadeInRight {
          animation: fadeInRight 0.3s ease-out forwards;
        }

        .animate-fadeOutRight {
          animation: fadeOutRight 0.3s ease-out forwards;
        }

        .animate-fadeInLeft {
          animation: fadeInLeft 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

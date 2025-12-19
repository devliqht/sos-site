import { MessageSquare, Award, BarChart3, QrCode, ArrowRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  icon: "MessageSquare" | "Award" | "BarChart3" | "QrCode";
  index: number;
  link: string;
}

const iconMap = {
  MessageSquare: MessageSquare,
  Award: Award,
  BarChart3: BarChart3,
  QrCode: QrCode,
};

export default function SolutionCard({ title, description, icon, index, link }: Props) {
  const IconComponent = iconMap[icon];

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative h-full bg-neutral-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden cursor-pointer block"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative p-8 h-full flex flex-col">
        <div className="mb-6">
          <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-7 h-7 text-white" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neutral-100 transition-colors">
          {title}
        </h3>

        <p className="text-neutral-400 leading-relaxed grow">{description}</p>

        <div className="mt-6 flex items-center text-neutral-300 group-hover:text-white transition-colors">
          <span className="text-sm font-medium">Learn more</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
    </a>
  );
}

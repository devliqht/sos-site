export interface AboutSection {
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export const aboutContent: AboutSection = {
  title: "About SOS",
  description:
    "Student Organization Solutions (SOS) empowers student organizations with intelligent tools to streamline operations, engage members, and create memorable events. We're built by students, for students, understanding the unique challenges of managing organizations on campus.",
};

export const missionStatement = {
  title: "Our Mission",
  description:
    "To simplify student organization management by providing accessible, powerful, and affordable technology solutions that help student leaders focus on what matters most—building community.",
};

export const values = [
  {
    title: "Student-Centric",
    description: "Built with student organizations in mind, for real challenges they face daily.",
  },
  {
    title: "Accessible",
    description: "Affordable pricing and easy-to-use tools that don't require technical expertise.",
  },
  {
    title: "Reliable",
    description: "Dependable solutions you can trust for your most important events and initiatives.",
  },
  {
    title: "Innovative",
    description: "Continuously evolving with AI and modern technology to stay ahead of needs.",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Alex Johnson",
    role: "Co-Founder & CEO",
  },
  {
    name: "Sarah Chen",
    role: "Co-Founder & CTO",
  },
  {
    name: "Marcus Williams",
    role: "Head of Product",
  },
  {
    name: "Emily Rodriguez",
    role: "Community Manager",
  },
];

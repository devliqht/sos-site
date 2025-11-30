import {
  Code,
  Sparkles,
  Zap,
  Database,
  FileText,
  Download,
  Clock,
  Users,
  BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Solution {
  title: string;
  description: string;
  features: {
    icon: LucideIcon;
    title: string;
    description: string;
  }[];
  codeExample: string;
}

export const solutions: Solution[] = [
  {
    title: "Student Chatbot",
    description:
      "Build intelligent, context-aware chatbots powered by RAG technology. Upload custom documents and deploy via API in minutes.",
    features: [
      {
        icon: Database,
        title: "Custom Context & Files",
        description:
          "Upload your own documents, FAQs, and knowledge base. The chatbot uses RAG to provide accurate, context-aware responses.",
      },
      {
        icon: Code,
        title: "Custom API Routes",
        description:
          "Create personalized API endpoints for your chatbots. Each bot gets its own route like /api/chats/yourBot.",
      },
      {
        icon: Zap,
        title: "Easy Integration",
        description:
          "Integrate the chatbot into any website with a simple API call. No complex setup required.",
      },
      {
        icon: Sparkles,
        title: "RAG-Powered",
        description:
          "Retrieval-Augmented Generation ensures responses are grounded in your custom knowledge base.",
      },
    ],
    codeExample: `const response = await fetch('/api/chats/yourBot', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'What are the office hours?',
    context: 'student-org'
  })
});

const data = await response.json();
console.log(data.response);`,
  },
  {
    title: "Certificate Generator",
    description:
      "Automatically generate professional certificates for events, workshops, and achievements with customizable templates and bulk processing.",
    features: [
      {
        icon: FileText,
        title: "Custom Templates",
        description:
          "Design and save reusable certificate templates. Customize fonts, colors, logos, and layouts to match your organization's branding.",
      },
      {
        icon: Download,
        title: "Bulk Generation",
        description:
          "Generate hundreds of certificates at once. Upload participant lists and automatically create personalized certificates with names and achievements.",
      },
      {
        icon: Zap,
        title: "Instant Delivery",
        description:
          "Distribute certificates via email, download links, or direct sharing. Recipients can instantly access and share their achievements.",
      },
      {
        icon: Sparkles,
        title: "Professional Quality",
        description:
          "High-resolution PDF output ensures certificates look polished and official when printed or shared digitally.",
      },
    ],
    codeExample: `const cert = await fetch('/api/certificates/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    templateId: 'workshop-2025',
    participants: [
      { name: 'John Doe', achievement: 'Web Development Workshop' },
      { name: 'Jane Smith', achievement: 'Web Development Workshop' }
    ],
    format: 'pdf'
  })
});

const { downloadUrl } = await cert.json();
console.log(downloadUrl);`,
  },
  {
    title: "Event Insights Generator",
    description:
      "Analyze feedback forms using AI to generate actionable insights, sentiment analysis, and comprehensive reports for your events.",
    features: [
      {
        icon: Sparkles,
        title: "AI-Powered Analysis",
        description:
          "Automatically process feedback using machine learning to identify themes, patterns, and actionable improvements.",
      },
      {
        icon: BarChart3,
        title: "Sentiment Tracking",
        description:
          "Measure overall event satisfaction with sentiment analysis. Track positive, neutral, and negative feedback trends.",
      },
      {
        icon: Database,
        title: "Data Visualization",
        description:
          "View comprehensive reports with charts, graphs, and key metrics. Export insights in multiple formats for presentations.",
      },
      {
        icon: Zap,
        title: "Real-Time Reports",
        description:
          "Generate reports instantly as feedback comes in. Make data-driven decisions during and after your events.",
      },
    ],
    codeExample: `const insights = await fetch('/api/events/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    eventId: 'tech-summit-2025',
    feedbackResponses: [
      'Great event, learned so much!',
      'Could improve the scheduling',
      'Excellent speakers and networking'
    ]
  })
});

const { sentiment, themes, recommendations } = await insights.json();
console.log(sentiment, themes, recommendations);`,
  },
  {
    title: "QR Code Attendance Checker",
    description:
      "Streamline event check-ins with custom QR codes, real-time attendance tracking, and automated participant management.",
    features: [
      {
        icon: Code,
        title: "Dynamic QR Codes",
        description:
          "Generate unique QR codes for each event. Customize codes with your organization's colors, logo, and branding.",
      },
      {
        icon: Users,
        title: "Real-Time Tracking",
        description:
          "Track attendance in real-time as participants check in. View live attendance counts and identify no-shows instantly.",
      },
      {
        icon: Clock,
        title: "Automated Check-Ins",
        description:
          "One-tap mobile check-in with QR scanning. No forms, no delays—get participants registered and seated faster.",
      },
      {
        icon: Download,
        title: "Attendance Reports",
        description:
          "Export attendance data with timestamps, participant info, and analytics. Perfect for reporting and follow-up communications.",
      },
    ],
    codeExample: `const attendance = await fetch('/api/events/checkin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    eventId: 'networking-mixer-2025',
    qrCodeData: 'PARTICIPANT_12345',
    timestamp: new Date().toISOString()
  })
});

const { success, attendeeInfo, totalAttendees } = await attendance.json();
console.log(\`\${attendeeInfo.name} checked in. Total: \${totalAttendees}\`);`,
  },
];

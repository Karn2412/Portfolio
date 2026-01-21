import { useState } from "react";
import { X } from "lucide-react";

type Props = {
  section: any;
  onClose: () => void;
};

const portfolioContent = {
  frontend: {
    title: "🌐 Frontend Skills",
    description: "Modern web development with React and TypeScript",
    skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "Redux", "Context API", "Framer Motion"],
    projects: ["HR Management System", "E-Learning Platform", "Portfolio Game"],
  },
  backend: {
    title: "⚙️ Backend Skills",
    description: "Building scalable APIs and server-side solutions",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "CORS", "Razorpay Integration"],
    projects: ["E-Learning Backend", "Payment Systems", "Auth Systems"],
  },
  database: {
    title: "💾 Database & Tools",
    description: "Data management and infrastructure",
    skills: ["MongoDB", "PostgreSQL", "Supabase", "RLS Policies", "Edge Functions", "Mongoose"],
    projects: ["PostgreSQL Views", "Supabase Auth", "Data Isolation"],
  },
  about: {
    title: "👨‍💻 About Me",
    description: "Full-Stack MERN Developer | Building Dynamic Web Applications",
    bio: `I'm a motivated Full-Stack MERN Developer with strong hands-on experience in building modern web applications. Currently working as a Software Developer at ScholarCred, developing an HR Management System.

Former BSF Personnel (2 years) - bringing discipline, adaptability, and teamwork to every project.

I enjoy solving complex problems, delivering clean code, and working in fast-paced environments.`,
    extra: "📍 Based in India | Available for Full-time & Freelance",
  },
  experience: {
    title: "💼 Work Experience",
    description: "Professional background and achievements",
    bio: "Software Developer at ScholarCred | July 2025 – Present",
    projects: [
      "✅ Built complete HR Module with Attendance, Leave Tracking & Payslip System",
      "✅ Role-based authentication (Admin, Staff, Super Admin) using Supabase",
      "✅ Multi-step employee onboarding with validations",
      "✅ Attendance tracker with geolocation check-in/out",
      "✅ PostgreSQL views for payroll summaries",
      "✅ Clean UI with Tailwind CSS + Framer Motion",
    ],
  },
  projects: {
    title: "🚀 Featured Projects",
    description: "Projects I've built and contributed to",
    bio: "Portfolio of recent work",
    projects: [
      "🔥 HR Management System - React, TypeScript, Supabase, PostgreSQL",
      "🎓 E-Learning Website - React, Node.js, Express, MongoDB",
      "🎮 Portfolio Game - React, Phaser, TypeScript, Tailwind CSS",
    ],
  },
};

export default function PortfolioModal({ section, onClose }: Props) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  if (!section) return null;

  const handleClose = () => {
    setSelectedSkill(null); // Reset selection
    onClose();
  };

  const handleContinueExploring = () => {
    setSelectedSkill(null); // Reset selection
    // Resume the game immediately
    window.dispatchEvent(new Event("resume-game"));
    onClose();
  };

  const handleSkillClick = (skill: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event from bubbling
    setSelectedSkill(selectedSkill === skill ? null : skill);
  };

  // Handle different content keys
  const getContentKey = () => {
    const title = section.title?.toLowerCase() || "";
    if (title.includes("frontend")) return "frontend";
    if (title.includes("backend")) return "backend";
    if (title.includes("database")) return "database";
    if (title.includes("about")) return "about";
    if (title.includes("experience") || title.includes("work")) return "experience";
    if (title.includes("project")) return "projects";
    return "frontend";
  };

  const content = (portfolioContent as any)[getContentKey()];

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 max-w-3xl w-full border-2 border-cyan-500/40 shadow-2xl shadow-cyan-500/30 max-h-[90vh] overflow-y-auto transform transition-all duration-300 hover:shadow-cyan-500/50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Close Button */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex-1 pr-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-linear-to-r from-cyan-400 to-purple-500 rounded-full animate-pulse" />
              <span className="text-cyan-400 text-sm uppercase tracking-widest font-bold">Skill Unlocked</span>
            </div>
            <h2 className="text-4xl font-bold bg-linear-to-r from-cyan-300 via-purple-400 to-cyan-300 bg-clip-text text-transparent mb-3">
              {section.title}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">{section.text}</p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose();
            }}
            className="shrink-0 p-3 hover:bg-red-500/20 rounded-xl transition-all duration-200 text-slate-400 hover:text-red-400 hover:scale-110 active:scale-95"
            title="Close modal"
            aria-label="Close"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        {/* Skills Section */}
        {content?.skills && (
          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest text-cyan-400 font-bold mb-4 flex items-center gap-2">
              <span className="inline-block w-8 h-0.5 bg-linear-to-r from-cyan-400 to-transparent" />
              Key Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {content.skills.map((skill: string) => (
                <button
                  key={skill}
                  onClick={(e) => handleSkillClick(skill, e)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 ${
                    selectedSkill === skill
                      ? "bg-linear-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/50 scale-105"
                      : "bg-slate-700/70 text-slate-200 hover:bg-slate-600/90 border border-slate-500 hover:border-cyan-500/50 hover:text-cyan-300"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bio Section */}
        {content?.bio && (
          <div className="mb-8 p-6 bg-linear-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-500/30 rounded-2xl backdrop-blur-sm">
            <p className="text-slate-200 leading-relaxed text-base whitespace-pre-line">{content.bio}</p>
          </div>
        )}

        {/* Extra Info */}
        {content?.extra && (
          <div className="mb-8 text-center p-4 bg-slate-800/50 rounded-xl border border-cyan-500/20">
            <p className="text-cyan-300 font-bold text-lg">{content.extra}</p>
          </div>
        )}

        {/* Projects Section */}
        {content?.projects && (
          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest text-cyan-400 font-bold mb-4 flex items-center gap-2">
              <span className="inline-block w-8 h-0.5 bg-linear-to-r from-cyan-400 to-transparent" />
              {content.title?.includes("Experience") ? "Achievements" : "Featured Projects"}
            </h3>
            <div className="grid gap-3">
              {content.projects.map((project: string, idx: number) => (
                <div
                  key={idx}
                  className="p-4 bg-linear-to-r from-slate-700/60 to-slate-600/30 rounded-xl border border-slate-600/60 hover:border-cyan-500/60 hover:bg-slate-700/50 transition-all duration-200 group cursor-pointer transform hover:scale-102 hover:shadow-lg hover:shadow-cyan-500/20"
                >
                  <p className="text-slate-100 font-medium group-hover:text-cyan-300 transition">
                    {project}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="my-8 h-0.5 bg-linear-to-r from-transparent via-cyan-500/40 to-transparent" />

        {/* Footer Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleContinueExploring();
            }}
            className="flex-1 px-6 py-4 bg-linear-to-r from-cyan-500 via-cyan-400 to-purple-600 hover:from-cyan-400 hover:via-cyan-300 hover:to-purple-500 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 hover:scale-105 active:scale-95 text-lg flex items-center justify-center gap-2"
          >
            <span>🎮 Continue Exploring</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose();
            }}
            className="px-6 py-4 bg-slate-700/70 hover:bg-red-500/30 text-slate-100 hover:text-red-300 font-semibold rounded-xl transition-all duration-200 border border-slate-600 hover:border-red-500/50 hover:scale-105 active:scale-95"
            title="Close"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}



import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface SidebarProps {
  skills: Record<string, number>;
}

export function Sidebar({ skills }: SidebarProps) {
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  // Dynamic XP to level conversion
  const getTotalXP = () => {
    return Math.floor((skills.exploration || 0) / 5); // Each coin = 5 XP, so this is coin count
  };

  const getSkillLevel = (baseCoins: number) => {
    const totalCoins = getTotalXP();
    const earned = Math.floor(totalCoins * (baseCoins / 20)); // Scale based on coin distribution
    return Math.min(Math.ceil(earned / 5) + 1, 5); // Max level 5
  };

  const getSkillProgress = (baseCoins: number) => {
    const totalCoins = getTotalXP();
    const earnedXP = (totalCoins * (baseCoins / 20)) % 5;
    return Math.ceil((earnedXP / 5) * 100);
  };

  const skillTree = {
    Frontend: {
      level: getSkillLevel(7),
      progress: getSkillProgress(7),
      skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "Redux"],
    },
    Backend: {
      level: getSkillLevel(6),
      progress: getSkillProgress(6),
      skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "CORS"],
    },
    Database: {
      level: getSkillLevel(6),
      progress: getSkillProgress(6),
      skills: ["MongoDB", "PostgreSQL", "Supabase", "RLS Policies", "Edge Functions"],
    },
  };

  return (
    <div className="w-96 h-full bg-linear-to-b from-slate-900/90 via-slate-800/70 to-slate-900/90 backdrop-blur-sm border-r border-cyan-500/20 p-6 overflow-y-auto shrink-0">
      {/* Player Profile */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">ER</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">ELDHO RAJ</h3>
            <p className="text-cyan-400 text-sm">Full-Stack Developer</p>
          </div>
        </div>

        {/* Experience Bar */}
        <div className="mb-2">
          <div className="flex justify-between items-center mb-1">
            <label className="text-slate-300 text-sm font-medium">Coins Collected</label>
            <span className="text-cyan-400 font-bold text-sm">{getTotalXP()}/20 🪙</span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-3 border border-slate-600 overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-cyan-500 to-purple-500 transition-all duration-300"
              style={{ width: `${Math.min((getTotalXP() / 20) * 100, 100)}%` }}
            />
          </div>
          <p className="text-slate-400 text-xs mt-1">📍 Based in India | Full-time & Freelance</p>
        </div>
      </div>

      {/* Mission Briefing */}
      <div className="mb-8 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
        <h4 className="text-cyan-400 font-bold text-sm uppercase mb-2 flex items-center gap-2">
          <span className="w-2 h-2 bg-cyan-400 rounded-full" /> Mission Briefing
        </h4>
        <ul className="text-slate-300 text-xs space-y-2">
          <li className="flex gap-2">
            <span className="text-cyan-400">→</span>
            <span>Collect coins to unlock skills</span>
          </li>
          <li className="flex gap-2">
            <span className="text-cyan-400">→</span>
            <span>Each skill reveals expertise</span>
          </li>
          <li className="flex gap-2">
            <span className="text-cyan-400">→</span>
            <span>Level up to show mastery</span>
          </li>
        </ul>
      </div>

      {/* Skill Tree */}
      <div className="mb-6">
        <h4 className="text-white font-bold text-sm uppercase mb-4 tracking-wider">Skill Tree</h4>
        <div className="space-y-3">
          {Object.entries(skillTree).map(([skillName, skillData]) => (
            <div key={skillName}>
              <button
                onClick={() =>
                  setExpandedSkill(expandedSkill === skillName ? null : skillName)
                }
                className="w-full p-3 bg-linear-to-r from-slate-800 to-slate-700/50 border border-slate-600 rounded-lg hover:border-cyan-500/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold text-sm">
                      {skillName === "Frontend" && "🌐"}
                      {skillName === "Backend" && "⚙️"}
                      {skillName === "DevOps" && "🚀"}
                    </span>
                    <div>
                      <p className="text-white font-semibold text-sm">{skillName}</p>
                      <p className="text-cyan-400 text-xs">{skillData.level}/5</p>
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    expandedSkill === skillName ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Progress Bar */}
              <div className="px-3 py-2 bg-slate-700/30">
                <div className="w-full bg-slate-600 rounded-full h-2 border border-slate-500 overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-purple-500 to-cyan-500"
                    style={{ width: `${skillData.progress}%` }}
                  />
                </div>
              </div>

              {/* Expanded Skills */}
              {expandedSkill === skillName && (
                <div className="px-3 py-3 bg-slate-700/20 border-t border-slate-600 space-y-2">
                  {skillData.skills.map((skill) => (
                    <button
                      key={skill}
                      className="px-3 py-1 text-xs bg-slate-600/50 hover:bg-cyan-500/20 border border-slate-500 hover:border-cyan-500 text-slate-200 rounded transition-all"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

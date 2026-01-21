import { useEffect, useState } from "react";
import "./game/Game";
import PortfolioModal from "./ui/PortfolioModal";
import { Header } from "./ui/Header";
import { Sidebar } from "./ui/Sidebar";
import { startGame } from "./game/Game";

type Section = "about" | "skills" | "projects" | "experience" | null;

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>(null);
  const [skills, setSkills] = useState<Record<string, number>>({
    exploration: 0,
    react: 0,
    javascript: 0,
    typescript: 0,
  });

  // Calculate total coins collected
  const getTotalXP = () => {
    return Math.floor((skills.exploration || 0) / 5);
  };

  // Listen for Phaser → React events
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent;
      setActiveSection(customEvent.detail);
    };

    window.addEventListener("open-portfolio", handler);
    return () => window.removeEventListener("open-portfolio", handler);
  }, []);

  // Start the game
  useEffect(() => {
    startGame("game-container");
  }, []);

  // Listen for skill updates
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent;
      setSkills(customEvent.detail);
    };

    window.addEventListener("skill-update", handler);
    return () => window.removeEventListener("skill-update", handler);
  }, []);

  // Pause / Resume game based on modal state
  useEffect(() => {
    if (activeSection) {
      window.dispatchEvent(new Event("pause-game"));
    } else {
      window.dispatchEvent(new Event("resume-game"));
    }
  }, [activeSection]);

  const handleNavigation = (section: string) => {
    if (section === "about") {
      setActiveSection("about");
    } else if (section === "skills") {
      setActiveSection("skills");
    } else if (section === "projects") {
      setActiveSection("projects");
    } else if (section === "experience") {
      setActiveSection("experience");
    }
  };

  return (
    <>
      <div className="w-screen h-screen overflow-hidden bg-slate-950 flex flex-col">
        {/* Header - Fixed Height */}
        <Header onNavigate={handleNavigation} />

        {/* Main Content Area - Responsive Layout */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden pt-20 gap-2 lg:gap-4 px-2 lg:px-4 pb-2 lg:pb-4">
          {/* Sidebar - Hidden on mobile, collapsible on tablet */}
          <div className="hidden lg:block">
            <Sidebar skills={skills} />
          </div>

          {/* HUD Container - Flexible with Game Inside */}
          <div className="flex-1 h-full bg-linear-to-br from-slate-900/40 via-slate-800/30 to-slate-900/40 border border-cyan-500/30 rounded-lg backdrop-blur-sm overflow-hidden relative" style={{ minHeight: '300px', minWidth: '320px' }}>
            {/* Game Container - Inside HUD (fills entire space) */}
            <div id="game-container" className="w-full h-full" style={{ display: 'block' }}>
              {/* Top Right - Score (Responsive) */}
              <div className="absolute top-2 lg:top-6 right-2 lg:right-6 z-40 pointer-events-auto">
                <div className="px-3 lg:px-6 py-2 lg:py-3 bg-linear-to-br from-slate-900/90 to-slate-800/80 backdrop-blur-md border-2 border-cyan-500/50 rounded-lg shadow-lg shadow-cyan-500/20 text-center">
                  <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Score</p>
                  <p className="text-cyan-400 text-2xl lg:text-4xl font-bold font-mono">
                    {Math.floor((skills.exploration || 0) * 10)}
                  </p>
                </div>
              </div>

              {/* Bottom Center - Instructions (Hidden on mobile, visible on larger screens) */}
              <div className="absolute bottom-16 lg:bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-auto hidden sm:block">
                <div className="max-w-2xl px-4 lg:px-6 py-2 lg:py-4 bg-linear-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-lg">
                  <p className="text-slate-300 text-xs lg:text-sm text-center whitespace-nowrap">
                    🎮 <span className="font-bold text-cyan-400">Arrow Keys/Swipe</span> to move
                    <span className="mx-2 lg:mx-3 text-slate-600">•</span>
                    Collect <span className="font-bold text-yellow-400">coins</span>
                    <span className="mx-2 lg:mx-3 text-slate-600">•</span>
                    Meet <span className="font-bold text-orange-400">NPCs</span>
                  </p>
                </div>
              </div>

              {/* Bottom Right - Contact Info (Responsive) */}
              <div className="absolute bottom-2 lg:bottom-6 right-2 lg:right-6 z-40 pointer-events-auto">
                <div className="px-3 lg:px-4 py-2 lg:py-3 bg-linear-to-br from-slate-900/90 to-slate-800/80 backdrop-blur-md border border-purple-500/30 rounded-lg shadow-lg">
                  <p className="text-slate-300 text-xs whitespace-nowrap text-center lg:text-left">
                    <span className="text-purple-400 font-semibold hidden lg:inline">Contact: </span>
                    <span className="hidden lg:inline">eldhoraj33@gmail.com</span>
                    <span className="lg:hidden">📧</span>
                  </p>
                </div>
              </div>

              {/* Mobile Stats Bar - Visible only on mobile */}
              <div className="absolute bottom-0 left-0 right-0 lg:hidden bg-linear-to-t from-slate-900/95 to-transparent px-4 py-3 border-t border-cyan-500/20">
                <div className="flex justify-around text-center text-xs">
                  <div>
                    <p className="text-cyan-400 font-bold">{getTotalXP() || 0}</p>
                    <p className="text-slate-400">Coins</p>
                  </div>
                  <div>
                    <p className="text-yellow-400 font-bold">🎮</p>
                    <p className="text-slate-400">Swipe</p>
                  </div>
                  <div>
                    <p className="text-orange-400 font-bold">🎯</p>
                    <p className="text-slate-400">NPCs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <PortfolioModal
        section={activeSection}
        onClose={() => setActiveSection(null)}
      />

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(6, 182, 212, 0.8);
          }
        }
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }

        /* Scrollbar Styling */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.5);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.8);
        }
      `}</style>
    </>
  );
}



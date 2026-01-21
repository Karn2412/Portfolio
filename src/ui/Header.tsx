import { Zap, Mail, Phone, Linkedin, Github } from "lucide-react";

interface HeaderProps {
  onNavigate?: (section: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    e.preventDefault();
    onNavigate?.(section);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-linear-to-b from-slate-950 via-slate-900/95 to-transparent border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-wider">ELDHO RAJ</h1>
            <p className="text-xs text-cyan-400">Full-Stack MERN Developer</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="play"
            onClick={(e) => handleNavClick(e, "play")}
            className="text-slate-300 hover:text-cyan-400 transition text-sm font-medium cursor-pointer"
          >
            Play
          </a>
          <a
            href="about"
            onClick={(e) => handleNavClick(e, "about")}
            className="text-slate-300 hover:text-cyan-400 transition text-sm font-medium cursor-pointer"
          >
            About
          </a>
          <a
            href="skills"
            onClick={(e) => handleNavClick(e, "skills")}
            className="text-slate-300 hover:text-cyan-400 transition text-sm font-medium cursor-pointer"
          >
            Skills
          </a>
          <a
            href="projects"
            onClick={(e) => handleNavClick(e, "projects")}
            className="text-slate-300 hover:text-cyan-400 transition text-sm font-medium cursor-pointer"
          >
            Projects
          </a>
        </nav>

        {/* Contact Links */}
        <div className="flex items-center gap-4">
          <a
            href="mailto:eldhoraj33@gmail.com"
            title="Email"
            className="p-2 text-slate-300 hover:text-cyan-400 transition hover:bg-cyan-500/10 rounded-lg"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="tel:9645241266"
            title="Phone"
            className="p-2 text-slate-300 hover:text-cyan-400 transition hover:bg-cyan-500/10 rounded-lg"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/eldho-raj-884450345"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="p-2 text-slate-300 hover:text-cyan-400 transition hover:bg-cyan-500/10 rounded-lg"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/Karn2412"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="p-2 text-slate-300 hover:text-cyan-400 transition hover:bg-cyan-500/10 rounded-lg"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </header>
  );
}

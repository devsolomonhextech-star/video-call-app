
import { Church, Video, LogIn } from "lucide-react";
import BrandLogo from "./BrandLogo";
import LiveClock from "./LiveClock";

export default function Navbar({ onNavigate, activePage }) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <BrandLogo size="md" />

        <nav className="hidden md:flex items-center gap-1">
          {[
            { id: "home", label: "Home", icon: Church },
            { id: "host", label: "Host Meeting", icon: Video },
            { id: "join", label: "Join Meeting", icon: LogIn },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activePage === id
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </nav>

        <LiveClock />
      </div>
    </header>
  );
}


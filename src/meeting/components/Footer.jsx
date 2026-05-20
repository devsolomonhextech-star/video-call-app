
import BrandLogo from "./BrandLogo";
import { CHURCH_CONFIG } from "../config";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <BrandLogo size="sm" />
        <p className="text-xs text-gray-400">Powered by ZegoCloud · {CHURCH_CONFIG.tagline}</p>
        <p className="text-xs text-gray-400">© {new Date().getFullYear()} {CHURCH_CONFIG.name}</p>
      </div>
    </footer>
  );
}


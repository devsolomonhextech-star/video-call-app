import { CHURCH_CONFIG } from "../config";


export default function BrandLogo({ size = "md" }) {
  const sizes = {
    sm: { ring: "w-8 h-8 text-sm", text: "text-base" },
    md: { ring: "w-11 h-11 text-base", text: "text-xl" },
    lg: { ring: "w-14 h-14 text-lg", text: "text-2xl" },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${s.ring} rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold shadow-md`}
      >
        {CHURCH_CONFIG.logoInitials}
      </div>
      <div>
        <p className={`${s.text} font-semibold text-gray-900 leading-tight`}>
          {CHURCH_CONFIG.name}
        </p>
        <p className="text-xs text-gray-400 font-medium tracking-wide">
          Meeting Portal
        </p>
      </div>
    </div>
  );
}




export default function FeatureCard({ icon: Icon, title, description, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div
        className={`${colors[color]} w-11 h-11 rounded-xl flex items-center justify-center mb-4`}
      >
        <Icon size={20} />
      </div>
      <h3 className="font-semibold text-gray-900 text-base mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}


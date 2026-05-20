
import { Video, Users, Shield, Clock, Link2, LogIn } from "lucide-react";
import StatCard from "../components/StatCard";
import FeatureCard from "../components/FeatureCard";
import { CHURCH_CONFIG } from "../config";

export default function HomePage({ onNavigate }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-3xl p-10 md:p-14 text-white mb-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-5">
            <Shield size={13} />
            Secure · Encrypted · Reliable
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            {CHURCH_CONFIG.name}
            <br />
            <span className="text-blue-200">Online Meeting Room</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mb-8">
            Host and join video meetings for Bible studies, prayer sessions, and
            church services — all in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("host")}
              className="flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
            >
              <Video size={18} />
              Host a Meeting
            </button>
            <button
              onClick={() => onNavigate("join")}
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/30 transition-colors border border-white/30"
            >
              <LogIn size={18} />
              Join Meeting
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard
          icon={Video}
          label="HD Video Quality"
          value="1080p"
          color="blue"
        />
        <StatCard icon={Users} label="Participants" value="100+" color="green" />
        <StatCard icon={Shield} label="End-to-End" value="Secure" color="purple" />
        <StatCard icon={Clock} label="Meeting Limit" value="Unlimited" color="amber" />
      </div>

      {/* Features */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Everything your church needs</h2>
        <p className="text-gray-500 text-sm">Built for seamless fellowship and community gatherings.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        <FeatureCard
          icon={Video}
          title="Crystal Clear Video"
          description="High-definition video calls with low latency. No buffering, no lag — just clear, uninterrupted fellowship."
          color="blue"
        />
        <FeatureCard
          icon={Link2}
          title="Easy Invite Links"
          description="Generate a meeting link in seconds and share it via WhatsApp, SMS, or email with your congregation."
          color="green"
        />
        <FeatureCard
          icon={Users}
          title="Group Meetings"
          description="Host Bible studies, choir rehearsals, prayer meetings, and full church services with up to 100+ participants."
          color="purple"
        />
      </div>
    </div>
  );
}


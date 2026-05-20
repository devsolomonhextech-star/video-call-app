
import { Info } from "lucide-react";

export default function MeetingInfoBanner({ meetingID, label }) {
  return (
    <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
          <Info size={15} className="text-blue-600" />
        </div>
        <div>
          <p className="text-xs text-blue-500 font-medium">{label}</p>
          <p className="text-sm font-bold text-blue-800 tracking-widest font-mono">
            {meetingID}
          </p>
        </div>
      </div>
    </div>
  );
}


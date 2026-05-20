import { useState } from "react";

import { Video, VideoOff, Mic, MicOff } from "lucide-react";
import BrandLogo from "./BrandLogo";
import MeetingInfoBanner from "./MeetingInfoBanner";

export default function MeetingLobby({
  meetingID,
  userName,
  isHost,
  meetingTitle,
  onEnter,
  onCancel,
}) {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 w-full max-w-md p-8">
        <div className="flex justify-center mb-6">
          <BrandLogo size="lg" />
        </div>

        <h2 className="text-xl font-bold text-gray-900 text-center mb-1">Ready to join?</h2>
        <p className="text-gray-500 text-sm text-center mb-6">{meetingTitle || "Church Meeting"}</p>

        <div className="bg-gray-900 rounded-2xl h-44 flex items-center justify-center mb-6 relative overflow-hidden">
          {camOn ? (
            <p className="text-gray-400 text-sm">Camera preview will appear here</p>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center">
                <VideoOff size={22} className="text-gray-400" />
              </div>
              <p className="text-gray-500 text-xs">Camera is off</p>
            </div>
          )}
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              onClick={() => setMicOn((v) => !v)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                micOn ? "bg-gray-700 text-white" : "bg-red-500 text-white"
              }`}
            >
              {micOn ? <Mic size={15} /> : <MicOff size={15} />}
            </button>
            <button
              onClick={() => setCamOn((v) => !v)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                camOn ? "bg-gray-700 text-white" : "bg-red-500 text-white"
              }`}
            >
              {camOn ? <Video size={15} /> : <VideoOff size={15} />}
            </button>
          </div>
        </div>

        <MeetingInfoBanner meetingID={meetingID} label="Meeting ID" />

        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">Your name</span>
            <span className="font-semibold text-gray-800">{userName}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-500">Role</span>
            <span className={`font-semibold ${isHost ? "text-blue-600" : "text-gray-800"}`}>
              {isHost ? "Host" : "Participant"}
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onEnter}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-md"
          >
            <Video size={16} />
            Enter Room
          </button>
        </div>
      </div>
    </div>
  );
}


import { useState } from "react";

import { LogIn, ChevronRight } from "lucide-react";

export default function JoinMeetingPage({ prefilledID = "", onJoinMeeting }) {
  const [name, setName] = useState("");
  const [meetingID, setMeetingID] = useState(prefilledID);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Please enter your name.";
    if (!meetingID.trim()) e.meetingID = "Please enter a Meeting ID.";
    return e;
  };

  const handleJoin = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    onJoinMeeting({
      meetingID: meetingID.trim().toUpperCase(),
      hostName: name.trim(),
      isHost: false,
    });
  };

  return (
    <div className="max-w-md mx-auto px-6 py-10">
      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900">Join a Meeting</h1>
        <p className="text-gray-500 mt-2 text-sm">
          Enter the Meeting ID shared by your host to join the session.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((p) => ({ ...p, name: "" }));
            }}
            placeholder="Enter your full name"
            className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors.name
                ? "border-red-400 bg-red-50"
                : "border-gray-200 bg-gray-50 focus:bg-white"
            }`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Meeting ID
          </label>
          <input
            type="text"
            value={meetingID}
            onChange={(e) => {
              setMeetingID(e.target.value.toUpperCase());
              setErrors((p) => ({ ...p, meetingID: "" }));
            }}
            placeholder="e.g. A1B2C3D4E5"
            className={`w-full px-4 py-3 rounded-xl border text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors.meetingID
                ? "border-red-400 bg-red-50"
                : "border-gray-200 bg-gray-50 focus:bg-white"
            }`}
          />
          {errors.meetingID && (
            <p className="text-red-500 text-xs mt-1">{errors.meetingID}</p>
          )}
        </div>

        <button
          onClick={handleJoin}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-md text-sm"
        >
          <LogIn size={17} />
          Join Meeting
          <ChevronRight size={16} />
        </button>

        <p className="text-center text-xs text-gray-400">
          By joining, you agree to our meeting guidelines and community standards.
        </p>
      </div>
    </div>
  );
}


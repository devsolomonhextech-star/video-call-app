import { useState } from "react";

import { Video, ChevronRight, Info } from "lucide-react";
import { CHURCH_CONFIG } from "../config";
import { generateMeetingID, getMeetingLink } from "../utils";
import MeetingInfoBanner from "../components/MeetingInfoBanner";
import CopyLinkButton from "../components/CopyLinkButton";

export default function HostMeetingPage({ onStartMeeting }) {
  const [hostName, setHostName] = useState(CHURCH_CONFIG.adminName);
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingID] = useState(generateMeetingID);
  const [meetingLink] = useState(() => getMeetingLink(meetingID));
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!hostName.trim()) e.hostName = "Please enter your name.";
    if (!meetingTitle.trim()) e.meetingTitle = "Please enter a meeting title.";
    return e;
  };

  const handleStart = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    onStartMeeting({
      meetingID,
      hostName: hostName.trim(),
      meetingTitle: meetingTitle.trim(),
      isHost: true,
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-blue-600 text-sm font-medium mb-2">
          <Video size={15} />
          Host a Meeting
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Start a new meeting</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Set up your session, copy the link, and share it with your members.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <MeetingInfoBanner
          meetingID={meetingID}
          label="Auto-generated Meeting ID"
        />

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Your Name (Host)
          </label>
          <input
            type="text"
            value={hostName}
            onChange={(e) => {
              setHostName(e.target.value);
              setErrors((prev) => ({ ...prev, hostName: "" }));
            }}
            placeholder="Enter your name"
            className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors.hostName
                ? "border-red-400 bg-red-50"
                : "border-gray-200 bg-gray-50 focus:bg-white"
            }`}
          />
          {errors.hostName && (
            <p className="text-red-500 text-xs mt-1">{errors.hostName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Meeting Title
          </label>
          <input
            type="text"
            value={meetingTitle}
            onChange={(e) => {
              setMeetingTitle(e.target.value);
              setErrors((prev) => ({ ...prev, meetingTitle: "" }));
            }}
            placeholder="e.g. Sunday Service, Bible Study, Prayer Meeting"
            className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors.meetingTitle
                ? "border-red-400 bg-red-50"
                : "border-gray-200 bg-gray-50 focus:bg-white"
            }`}
          />
          {errors.meetingTitle && (
            <p className="text-red-500 text-xs mt-1">{errors.meetingTitle}</p>
          )}
        </div>

        <CopyLinkButton link={meetingLink} />

        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
          <Info size={16} className="text-amber-500 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-700 leading-relaxed">
            Copy the meeting link above and share it via WhatsApp, SMS, or email
            before starting the call.
          </p>
        </div>

        <button
          onClick={handleStart}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-md text-sm"
        >
          <Video size={17} />
          Start Meeting Now
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}


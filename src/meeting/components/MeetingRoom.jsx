import { useEffect, useRef } from "react";

import { Phone } from "lucide-react";
import { ZEGO_CONFIG, CHURCH_CONFIG } from "../config";
import { getKitToken, getMeetingLink } from "../utils";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { v4 as uuidv4 } from "uuid";

export default function MeetingRoom({
  meetingID,
  userName,
  isHost,
  meetingTitle,
  onLeave,
}) {
  const containerRef = useRef(null);
  const zegoRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const userID = uuidv4().replace(/-/g, "").substring(0, 15);

    const token = getKitToken(
      Number(ZEGO_CONFIG.appID),
      ZEGO_CONFIG.serverSecret,
      meetingID,
      userID,
      userName
    );

    const zp = ZegoUIKitPrebuilt.create(token);
    zegoRef.current = zp;

    zp.joinRoom({
      container: containerRef.current,
      sharedLinks: [
        {
          name: "Meeting Link",
          url: getMeetingLink(meetingID),
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.GroupCall,
      },
      showScreenSharingButton: true,
      showUserList: true,
      showRoomDetailsButton: true,
      turnOnCameraWhenJoining: true,
      turnOnMicrophoneWhenJoining: true,
      showLeaveRoomConfirmDialog: true,
      onLeaveRoom: () => {
        onLeave();
      },
    });

    return () => {
      try {
        zegoRef.current?.destroy?.();
      } catch {
        // ignore
      }
    };

  }, [meetingID, userName, isHost, onLeave]);

  return (
    <div className="flex flex-col h-screen bg-gray-900">
      <div className="flex items-center justify-between px-5 py-3 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
            {CHURCH_CONFIG.logoInitials}
          </div>
          <div>
            <p className="text-white text-sm font-semibold">
              {meetingTitle || "Church Meeting"}
            </p>
            <p className="text-gray-400 text-xs font-mono tracking-wider">{meetingID}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Live
          </span>
          <button
            onClick={onLeave}
            className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
          >
            <Phone size={13} className="rotate-[135deg]" />
            End
          </button>
        </div>
      </div>

      <div ref={containerRef} className="flex-1 w-full" />
    </div>
  );
}


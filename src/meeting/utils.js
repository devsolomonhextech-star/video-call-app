import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { v4 as uuidv4 } from "uuid";
import { ZEGO_CONFIG } from "./config";

export function generateMeetingID() {
  return uuidv4().replace(/-/g, "").substring(0, 10).toUpperCase();
}

export function getMeetingLink(meetingID) {
  return `${window.location.origin}${window.location.pathname}?meeting=${meetingID}`;
}

export function getKitToken(appID, serverSecret, roomID, userID, userName) {
  return ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    roomID,
    userID,
    userName
  );
}

export function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function formatDate(date) {
  return date.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

// Kept for compatibility if any module wants direct access.
export { ZEGO_CONFIG };


import { useState } from "react";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import HostMeetingPage from "./pages/HostMeetingPage";
import JoinMeetingPage from "./pages/JoinMeetingPage";
import MeetingRoom from "./components/MeetingRoom";
import MeetingLobby from "./components/MeetingLobby";

export default function ChurchMeetingApp() {
  const [page, setPage] = useState(() => {
    const prefilledID =
      new URLSearchParams(window.location.search).get("meeting") || "";
    return prefilledID ? "join" : "home";
  }); // home | host | join | lobby | meeting

  const [meetingData, setMeetingData] = useState(null);





  const handleStartMeeting = (data) => {
    setMeetingData(data);
    setPage("lobby");
  };

  const handleJoinMeeting = (data) => {
    setMeetingData(data);
    setPage("lobby");
  };

  const handleEnterRoom = () => {
    setPage("meeting");
  };

  const handleLeave = () => {
    setMeetingData(null);
    setPage("home");
    // Clear URL params
    window.history.replaceState({}, "", window.location.pathname);
  };

  // Full-screen meeting view — no navbar/footer
  if (page === "meeting" && meetingData) {
    return (
      <MeetingRoom
        meetingID={meetingData.meetingID}
        userName={meetingData.hostName}
        isHost={meetingData.isHost}
        meetingTitle={meetingData.meetingTitle}
        onLeave={handleLeave}
      />
    );
  }

  // Lobby (pre-meeting preview)
  if (page === "lobby" && meetingData) {
    return (
      <MeetingLobby
        meetingID={meetingData.meetingID}
        userName={meetingData.hostName}
        isHost={meetingData.isHost}
        meetingTitle={meetingData.meetingTitle}
        onEnter={handleEnterRoom}
        onCancel={() => setPage(meetingData.isHost ? "host" : "join")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar onNavigate={setPage} activePage={page} />

      <main className="flex-1">
        {page === "home" && <HomePage onNavigate={setPage} />}
        {page === "host" && (
          <HostMeetingPage onStartMeeting={handleStartMeeting} />
        )}
        {page === "join" && (
          <JoinMeetingPage
            prefilledID={
              new URLSearchParams(window.location.search).get("meeting") || ""
            }
            onJoinMeeting={handleJoinMeeting}
          />
        )}

      </main>

      <Footer />
    </div>
  );
}


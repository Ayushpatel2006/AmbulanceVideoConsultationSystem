import { useEffect } from "react";
import AgoraRTC from "agora-rtc-sdk-ng";
import { useNavigate, useSearchParams } from "react-router-dom";

const APP_ID = "1789a5d149b44b5abb7b8b1bff6b2bb6";

function VideoCall() {
  const [params] = useSearchParams();
  const channelName = params.get("channel");
  const navigate = useNavigate();

  useEffect(() => {
    if (!channelName) return undefined;

    let client = null;
    let localTracks = [];

    const startCall = async () => {
      try {
        client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

        client.on("user-published", async (user, mediaType) => {
          await client.subscribe(user, mediaType);

          if (mediaType === "video" && user.videoTrack) {
            const remoteContainer = document.getElementById("remote-video");
            if (remoteContainer) {
              remoteContainer.innerHTML = "";
              user.videoTrack.play(remoteContainer);
            }
          }

          if (mediaType === "audio" && user.audioTrack) {
            user.audioTrack.play();
          }
        });

        client.on("user-unpublished", () => {
          const remoteContainer = document.getElementById("remote-video");
          if (remoteContainer) {
            remoteContainer.innerHTML = "";
          }
        });

        client.on("user-left", () => {
          const remoteContainer = document.getElementById("remote-video");
          if (remoteContainer) {
            remoteContainer.innerHTML = "";
          }
        });

        await client.join(APP_ID, channelName, null, null);

        const videoTrack = await AgoraRTC.createCameraVideoTrack();
        const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();

        localTracks = [videoTrack, audioTrack];

        videoTrack.play("local-video");
        await client.publish(localTracks);

        for (const user of client.remoteUsers) {
          if (user.hasVideo) {
            await client.subscribe(user, "video");
            user.videoTrack?.play("remote-video");
          }

          if (user.hasAudio) {
            await client.subscribe(user, "audio");
            user.audioTrack?.play();
          }
        }
      } catch (error) {
        console.error("Error in video call:", error);
      }
    };

    startCall();

    return () => {
      const cleanup = async () => {
        try {
          localTracks.forEach((track) => {
            track.stop();
            track.close();
          });

          client?.removeAllListeners();
          await client?.leave();
        } catch (error) {
          console.error("Cleanup error:", error);
        }
      };

      cleanup();
    };
  }, [channelName]);

  return (
    <div style={{ minHeight: "100vh", padding: "24px", background: "#082f49", color: "#fff" }}>
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 style={{ margin: "0 0 8px" }}>Doctor Video Session</h1>
          <p style={{ margin: 0 }}>Channel: {channelName}</p>
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            border: "none",
            borderRadius: "10px",
            padding: "12px 18px",
            background: "#dc2626",
            color: "#fff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          End Call
        </button>
      </div>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "18px",
        }}
      >
        <div style={{ background: "#0f172a", borderRadius: "16px", padding: "16px" }}>
          <h2 style={{ marginTop: 0 }}>Doctor Camera</h2>
          <div
            id="local-video"
            style={{ width: "100%", height: "360px", background: "#000", borderRadius: "12px", overflow: "hidden" }}
          ></div>
        </div>

        <div style={{ background: "#0f172a", borderRadius: "16px", padding: "16px" }}>
          <h2 style={{ marginTop: 0 }}>Ambulance Camera</h2>
          <div
            id="remote-video"
            style={{ width: "100%", height: "360px", background: "#000", borderRadius: "12px", overflow: "hidden" }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default VideoCall;

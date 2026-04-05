import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

function Video() {
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState(null);

  const channelName = searchParams.get("channel");

  useEffect(() => {
    getToken();
  }, []);

  const getToken = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/video/get-token?channel=${channelName}`
      );

      const data = await res.json();

      console.log("Token Data:", data);

      setToken(data.token);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.container}>
      <h1>📹 Video Call Screen</h1>

      <p><b>Channel:</b> {channelName}</p>
      <p><b>Token:</b> {token || "Fetching..."}</p>

      <div style={styles.videoBox}>
        🎥 Video Stream Coming Soon...
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "30px"
  },
  videoBox: {
    marginTop: "20px",
    height: "300px",
    background: "#000",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }
};

export default Video;
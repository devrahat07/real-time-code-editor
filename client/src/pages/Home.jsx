import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState("");
  const [username, setUserName] = useState("");

  const createNewRoom = (e) => {
    e.preventDefault();
    const id = uuidv4();
    setRoomId(id);
    toast.success("Created new room");
  };

  const joinRoom = () => {
    if (!roomId || !username) {
      toast.error("ROOM id and username is required");
      return;
    }
    navigate(`/editor/${roomId}`, {
      state: {
        username,
      },
    });
  };

  const handleInputEnter = (e) => {
    if (e.code === "Enter") {
      joinRoom();
    }
  };
  return (
    <>
      <div className="homePageWrapper">
        <div className="formWrapper">
          <img className="homePageLogo" src="/code-sync.png" alt="code-sync" />
          <h4 className="mainLabel">Paste invitation ROOM ID</h4>
          <div className="inputGroup">
            <input
              type="text"
              className="inputBox"
              placeholder="ROOM ID"
              onChange={(e) => setRoomId(e.target.value)}
              value={roomId}
              onKeyUp={handleInputEnter}
            />
            <input
              type="text"
              className="inputBox"
              placeholder="USERNAME"
              onChange={(e) => setUserName(e.target.value)}
              value={username}
              onKeyUp={handleInputEnter}
            />
            <button onClick={joinRoom} className="btn joinBtn">
              Join
            </button>
            <span className="createInfo">
              If you don't have an invite then create &nbsp;
              <a href="" onClick={createNewRoom} className="createNewBtn">
                new room
              </a>
            </span>
          </div>
        </div>

        <footer>
          <h4>Built with by Rahat</h4>
        </footer>
      </div>
    </>
  );
}

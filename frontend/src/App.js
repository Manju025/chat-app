import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import ChatWindow from "./components/ChatWindow";
import { useEffect } from "react";
import { newChat } from "./components/api";
import "./App.css";

function App() {
  const NewChatRedirect = () => {
    const navigate = useNavigate();

    useEffect(() => {
      async function createAndNavigate() {
        try {
          const data = await newChat();
          navigate(`/chat/${data.sessionId}`, { replace: true });
        } catch (e) {
          console.error("Failed to create new chat session", e);
        }
      }
      createAndNavigate();
    }, [navigate]);

    return <div>Starting new chat...</div>;
  };

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Navigate to="/new-chat" replace />} />
        <Route path="/new-chat" element={<NewChatRedirect />} />
        <Route path="/chat/:sessionId" element={<ChatWindow />} />
      </Routes>
    </div>
  );
}

export default App;

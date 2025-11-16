import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "./Sidebar";
import TableResponse from "./TableResponse";
import { fetchSession, postChat } from "./api";
import AnswerFeedback from "./AnswerFeedback";
import ThemeToggle from "./ThemeToggle";

const ChatWindow = () => {
  const { sessionId } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!sessionId) return;
      const data = await fetchSession(sessionId);
      setMessages(data);
    };
    load();
  }, [sessionId]);

  async function submit(e) {
    e.preventDefault();
    if (!text.trim() || !sessionId) return;
    setSending(true);
    try {
      setMessages((prev) => [...prev, { sender: "user", text }]);
      const res = await postChat(sessionId, text);
      setMessages((prev) => [...prev, res]);
      setText("");
    } catch (e) {
      console.error(e);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex h-screen">
      <Sidebar />

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-600 dark:bg-zinc-800 transform transition-transform duration-300 ease-in-out md:hidden
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Sidebar isMobile={true} onClose={() => setSidebarOpen(false)} />
      </div>

      <div className="flex flex-col flex-1 bg-purple-900 dark:bg-zinc-900">
        <h1 className="text-2xl font-bold pt-2 md:text-3xl p-4 text-white">
          Chat Bot
        </h1>
        <div className="px-3 py-2 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="px-3 py-1 rounded bg-white dark:bg-zinc-100 dark:text-black text-purple-900 md:hidden"
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            {sidebarOpen ? "Close" : "Menu"}
          </button>
          <ThemeToggle />
        </div>
        <h3 className="font-semibold bg-purple-800 dark:bg-zinc-900 text-start  p-3 text-sm w-full md:text-lg md:text-start text-white">
          {sessionId === "undefined" || !sessionId
            ? "New Chat"
            : `Chat: ${sessionId}`}
        </h3>

        <div className="flex-1 overflow-y-auto p-4 bg-gray-200 dark:bg-zinc-800">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <h1 className="text-zinc-600 dark:text-zinc-400 text-lg md:text-xl lg:text-2xl">
                New Chat
              </h1>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-3xl text-sm md:text-lg ${
                    m.sender === "user"
                      ? "ml-auto text-right"
                      : "mr-auto text-left"
                  }`}
                >
                  <div
                    className={`inline-block px-4 py-2 ${
                      m.sender === "user"
                        ? "bg-purple-900 dark:bg-slate-700 rounded-tl-lg rounded-bl-lg rounded-br-lg text-white"
                        : "bg-purple-900 dark:bg-slate-700 text-white rounded-tr-lg rounded-bl-lg rounded-br-lg"
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{m.text}</div>
                    {m.table && <TableResponse data={m.table} />}
                  </div>
                  {m.sender === "bot" && <AnswerFeedback states={idx} />}
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={submit} className="flex gap-2 p-3 pb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={sending || !sessionId}
            placeholder="Type your question..."
            className="flex-1 px-3 py-3 rounded bg-white dark:bg-gray-700 text-purple-900"
          />
          <button
            type="submit"
            disabled={sending || !sessionId}
            className="px-4 py-2 rounded bg-purple-700 dark:bg-gray-800 text-white"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};
export default ChatWindow;

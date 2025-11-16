import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { fetchSessions, newChat } from "./api";

const Sidebar = ({ isMobile = false, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSessions().then((data) => {
      setSessions(data);
    });
  }, []);

  const handleNewChat = async () => {
    const data = await newChat();
    navigate(`/chat/${data.sessionId}`);
    setSessions((prev) => [{ id: data.sessionId, title: `New Chat` }, ...prev]);
  };

  const toggleSidebar = () => setIsOpen((prev) => !prev);

  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <>
      <div className="relative hidden md:block h-screen lg:h-screen bg-purple-900 dark:bg-zinc-800">
        <aside
          className={`overflow-y-auto  flex flex-col justify-between transition-all duration-300 ease-in-out
          ${isOpen ? "w-80" : "w-16"}
          h-full`}
        >
          <div
            className={`p-4 flex ${
              isOpen
                ? "flex-row justify-between items-center"
                : "flex-col items-center gap-4"
            } `}
          >
            <button
              onClick={toggleSidebar}
              className={`p-2 pl-3 pr-3 bg-white text-purple-900 dark:bg-zinc-600 dark:text-white rounded transition-all z-10`}
              aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
            >
              {isOpen ? "<<" : ">>"}
            </button>
            <h2
              className={`font-semibold text-white ${!isOpen ? "hidden" : ""}`}
            >
              Sessions
            </h2>
            <button
              onClick={handleNewChat}
              className="p-2 bg-white text-purple-900 dark:bg-zinc-600 dark:text-white rounded"
            >
              New
            </button>
          </div>
          <ul
            className={`overflow-y-auto bg-white dark:bg-zinc-800 h-full ${
              !isOpen ? "hidden" : ""
            }`}
          >
            {sortedSessions.map((each) => (
              <li
                key={each.id}
                className="text-left pl-4 p-3 m-2 rounded bg-white dark:bg-zinc-700 dark:text-white dark:border-none border border-purple-900 text-purple-900"
              >
                <Link to={`/chat/${each.id}`}>
                  {isOpen ? each.title : each.id}
                </Link>
              </li>
            ))}
          </ul>
          <div className="rounded pb-10 p-3 text-white bg-purple-900 dark:bg-zinc-800 text-start">
            {isOpen ? (
              <>
                <p>Name: A. Manjundhar</p>
                <p>Email: manjundhar9121@gmail.com</p>
                <p>Phone: +91 9121983461</p>
              </>
            ) : (
              "Profile"
            )}
          </div>
        </aside>
      </div>

      <div className="flex flex-col md:hidden h-full dark:bg-zinc-800 overflow-y-auto">
        <div className="flex flex-row justify-between items-end bg-purple-900 dark:bg-zinc-800">
          {isMobile && (
            <div className="flex items-center justify-between w-full mt-3 m-3">
              <div className="flex gap-3 items-center">
                <h2 className="font-bold text-white">Sessions</h2>
                <button
                  onClick={handleNewChat}
                  className="p-2 bg-white text-purple-900 dark:bg-zinc-600 dark:text-white rounded"
                >
                  <FaEdit />
                </button>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-white text-purple-900 dark:bg-zinc-600 dark:text-white rounded"
                aria-label="Close sidebar"
              >
                Close
              </button>
            </div>
          )}
        </div>
        <ul
          className={`overflow-y-auto bg-white dark:bg-zinc-800 h-full ${
            !isMobile ? "hidden" : ""
          }`}
        >
          {sortedSessions.map((each) => (
            <li
              key={each.id}
              className="text-left text-sm m-2 pl-4 p-3 rounded bg-white dark:bg-zinc-700 dark:text-white dark:border-none border border-purple-900 text-purple-900"
            >
              <Link to={`/chat/${each.id}`}>
                {isOpen || isMobile ? each.title : each.id}
              </Link>
            </li>
          ))}
        </ul>
        <div
          className={`rounded pb-10 p-3 text-white bg-purple-900 dark:bg-zinc-800 text-start ${
            !isMobile ? "hidden" : ""
          }`}
        >
          <p>Name: A. Manjundhar</p>
          <p>Email: manjundhar9121@gmail.com</p>
          <p>Phone: +91 9121983461</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

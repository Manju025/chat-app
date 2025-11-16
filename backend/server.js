const express = require("express");
const cors = require("cors");
const mock = require("./mockData");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/sessions", (req, res) => {
  res.json(mock.sessions);
});

app.get("/api/new-chat", (req, res) => {
  const newId = `session-${Date.now()}`;
  mock.sessions.push({ id: newId, title: `Session ${newId}` });
  mock.conversations[newId] = [];
  res.json({ sessionId: newId });
});

app.get("/api/session/:id", (req, res) => {
  const id = req.params.id;
  const convo = mock.conversations[id] || [];
  res.json(convo);
});

app.post("/api/chat/:id", (req, res) => {
  const id = req.params.id;
  const { question } = req.body;
  mock.conversations[id].push({ sender: "user", text: question });
  const fakeRes = {
    sender: "bot",
    text: "Here is the table",
    table: [
      { key: "Name", value: "Manjundhar" },
      { key: "Project", value: "Chat App" },
      { key: "Email", value: "manjundhar1701@gmail.com" },
    ],
  };
  mock.conversations[id].push(fakeRes);
  res.json(fakeRes);
});

app.listen(5000, () => console.log("Backend is running on port 5000"));

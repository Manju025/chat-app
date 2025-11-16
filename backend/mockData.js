module.exports = {
  sessions: [
    { id: "s1", title: "First Mock Chat" },
    { id: "s2", title: "Second Mock Chat" },
  ],
  conversations: {
    s1: [
      { sender: "user", text: "What is React?" },
      { sender: "bot", text: "React is a UI library by Facebook." },
    ],
    s2: [
      { sender: "user", text: "Show me students data." },
      {
        sender: "bot",
        text: "Here is the Students data",
        table: [
          { name: "Manjundhar", age: 22 },
          { name: "David", age: 23 },
        ],
      },
    ],
  },
};

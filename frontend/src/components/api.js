export const API = "http://localhost:5000/api";

export async function fetchSessions() {
  const res = await fetch(`${API}/sessions`);
  return res.json();
}

export async function newChat() {
  const res = await fetch(`${API}/new-chat`);
  return res.json();
}

export async function fetchSession(id) {
  const res = await fetch(`${API}/session/${id}`);
  return res.json();
}

export async function postChat(id, question) {
  const res = await fetch(`${API}/chat/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  console.log(question);
  return res.json();
}

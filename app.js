const welcome = document.getElementById("welcome");
const chat = document.getElementById("chat");
const promptBox = document.getElementById("prompt");
const sendButton = document.getElementById("send");
const newChatButton = document.getElementById("newChat");
const historyKey = "nova_preview_history_v1";

function addMessage(role, text) {
  const row = document.createElement("div");
  row.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "✦";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.append(avatar, bubble);
  chat.appendChild(row);
  chat.scrollTop = chat.scrollHeight;
  return row;
}

function previewReply(message) {
  const lower = message.toLowerCase();
  if (lower.includes("translate") || lower.includes("urdu") || lower.includes("pashto")) {
    return "Translation tools are part of the planned NOVA experience. The live AI connection is not enabled yet, so I can't provide a reliable translation in this preview.";
  }
  if (lower.includes("write") || lower.includes("email")) {
    return "The writing assistant is coming next. Once NOVA is connected to an AI service, it will help draft emails, messages, captions and more.";
  }
  return "Thanks for trying NOVA AI! This is the first interface preview. The AI brain has not been connected yet. Our next step is to set up a secure AI service so NOVA can answer questions for real.";
}

function sendMessage(text) {
  const value = (text || promptBox.value).trim();
  if (!value) return;
  welcome.style.display = "none";
  chat.style.display = "flex";
  addMessage("user", value);
  promptBox.value = "";
  promptBox.style.height = "auto";
  const thinking = addMessage("assistant", "NOVA preview is thinking...");
  setTimeout(() => {
    const bubble = thinking.querySelector(".bubble");
    bubble.textContent = previewReply(value);
  }, 450);
}

sendButton.addEventListener("click", () => sendMessage());
promptBox.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});
promptBox.addEventListener("input", () => {
  promptBox.style.height = "auto";
  promptBox.style.height = Math.min(promptBox.scrollHeight, 120) + "px";
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});
newChatButton.addEventListener("click", () => {
  chat.innerHTML = "";
  chat.style.display = "none";
  welcome.style.display = "block";
  promptBox.value = "";
});

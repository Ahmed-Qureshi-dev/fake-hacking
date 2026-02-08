const button = document.getElementById("startBtn");
const typing = document.getElementById("typing");
const logs = document.getElementById("logs");

const text = `
ACCESS  GRANTED 

Profile: 03120270776
Platform: whatsapp

This profile cannot be accessed
because it is NOT bound with Google services.

OAuth recovery unavailable.
Session escalation blocked.
Firewall response active.

Final Status: SECURITY INTACT
`;

const logLines = [
  "Initializing scan engine",
  "Resolving target @maz.rh",
  "Checking OAuth bindings",
  "Google services: NOT LINKED",
  "Recovery endpoints locked",
  "Exploit attempt blocked",
  "Scan completed safely"
];

let index = 0;
let logInterval;

button.addEventListener("click", () => {
  alert(
    "⚠ WARNING ⚠\n\nAHMED-DEV, please be careful.\nThis action can harm your laptop.\n\nDevice detected:\nDell Latitude 5590"
  );

  button.style.display = "none";
  typing.classList.remove("hidden");

  startTyping();
  startLogs();
});

function startTyping() {
  if (index < text.length) {
    typing.textContent += text[index];
    index++;
    setTimeout(startTyping, 28);
  }
}

function startLogs() {
  logInterval = setInterval(() => {
    const log = document.createElement("div");
    log.className = "log";
    log.textContent = "> " + logLines[Math.floor(Math.random() * logLines.length)];
    logs.prepend(log);

    if (logs.children.length > 15) {
      logs.removeChild(logs.lastChild);
    }
  }, 550);
}

const API_URL = "https://hunt-oxygen-magnificent-loving.trycloudflare.com"; // შენი Cloudflare Tunnel მისამართი
const AUTH_HEADER = "Bearer MY_SECRET_PASSWORD";

async function callAPI(endpoint) {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "GET",
      headers: { Authorization: AUTH_HEADER }
    });
    const data = await res.json();
    document.getElementById("status").textContent = "Status: " + JSON.stringify(data);
  } catch (err) {
    document.getElementById("status").textContent = "Error: " + err.message;
  }
}

document.getElementById("up").addEventListener("click", () => callAPI("/volume/up"));
document.getElementById("down").addEventListener("click", () => callAPI("/volume/down"));
document.getElementById("toggleMute").addEventListener("click", () =>
  callAPI("/volume/toggle-mute")
);

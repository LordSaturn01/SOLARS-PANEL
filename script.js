async function startBot() {
  const res = await fetch("/start");
  const text = await res.text();
  document.getElementById("status").innerText = text;
}

async function stopBot() {
  const res = await fetch("/stop");
  const text = await res.text();
  document.getElementById("status").innerText = text;
}

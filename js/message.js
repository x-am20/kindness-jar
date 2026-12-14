const output = document.getElementById("message-text");
const languageBox = document.getElementById("language");
const translateBtn = document.getElementById("translate-btn");
const originalBtn = document.getElementById("original-btn");
const status = document.getElementById("status");

let originalText = "";   // remembers the English text so we can go back to it

async function getRandomMessage() {
  const r = Math.random();
  const messageRef = db.collection("messages");

  let snapshot = await messageRef.where("rand", ">", r)
    .orderBy("rand").limit(1).get();

  if (snapshot.empty) {
    snapshot = await messageRef.orderBy("rand").limit(1).get();
  }

  if (snapshot.empty) return null;
  return snapshot.docs[0].data().text;
}

async function showMessage() {
  output.textContent = "Opening the jar...";
  status.textContent = "";
  originalText = "";

  try {
    const text = await getRandomMessage();
    if (text) {
      originalText = text;
      output.textContent = text;
    } else {
      output.textContent = "The jar is empty. Be the first to leave a little light!";
    }
  } catch (error) {
    console.error(error);
    output.textContent = navigator.onLine
      ? "Couldn't open the jar. Please try again."
      : "You seem to be offline. Check your connection.";
  }
}

translateBtn.addEventListener("click", async () => {
  if (!originalText) return;
  translateBtn.disabled = true;
  status.textContent = "Translating...";
  try {
    output.textContent = await translateText(originalText, languageBox.value);
    status.textContent = "";
  } catch (error) {
    console.error(error);
    status.textContent = navigator.onLine
      ? "Translation isn't available right now. Please try again later."
      : "You seem to be offline.";
  }
  translateBtn.disabled = false;
});

originalBtn.addEventListener("click", () => {
  if (originalText) output.textContent = originalText;
  status.textContent = "";
});
showMessage();
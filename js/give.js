const form = document.getElementById("give-form");
const messageBox = document.getElementById("message");
const status = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const text = messageBox.value.trim();
  if (text === "") {
    status.textContent = "Please write a message first.";
    return;
  }

  status.textContent = "Placing your message in the jar...";

  try {
    await db.collection("messages").add({
      text: text,
      rand: Math.random(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    window.location.href = "thanks.html";
  } 
  catch (error) 
  {
    console.error("message couldn't be saved", error);
    if (error.code === "permission-denied") {
      status.textContent = "This message isn't allowed. Please check it and try again.";
    } else if (error.code === "unavailable") {
      status.textContent = "No connection to the jar. Check your internet and try again.";
    } else {
      status.textContent = "Something went wrong. Please try again.";
    }
  }
});
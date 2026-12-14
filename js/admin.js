const auth = firebase.auth();
const $ = id => document.getElementById(id);

// ADMIN LOGIN DETAILS
const ADMIN_USER_ID = "littlelight_admin";
const ADMIN_EMAIL = "admin@mail.com";

const statusMsg = $("status");
const list = $("admin-list");
const editText = $("edit-text");
let editingId = null;
let allMessages = [];

// ERROR HANDLING
function fail(error, message) {
  console.error(error);
  statusMsg.textContent = error.code === "permission-denied"
    ? "You don't have permission to do this."
    : message;
}

// CHECK LOGIN STATUS
auth.onAuthStateChanged(user => {
  $("login-section").hidden = !!user;
  $("admin-section").hidden = !user;
  if (user) loadMessages();
});

// LOGIN
$("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const userId = $("user-id").value.trim();
  const password = $("password").value;

  if (userId !== ADMIN_USER_ID) {
    $("login-status").textContent = "Invalid User ID or password.";
    return;
  }

  try 
  {
    await auth.signInWithEmailAndPassword(ADMIN_EMAIL, password);
    $("login-status").textContent = "";
    $("login-form").reset();
   } 
  catch (error) {
    console.error(error);
    $("login-status").textContent = error.code === "auth/network-request-failed"
      ? "No connection. Check your internet."
      : "Invalid User ID or password.";
  }
});

// LOGOUT
$("logout-btn").addEventListener("click", () => auth.signOut());
$("refresh-btn").addEventListener("click", loadMessages);

// READ MESSAGES
async function loadMessages() {
  statusMsg.textContent = "Loading...";
  try {
    const snap = await db.collection("messages").orderBy("createdAt", "desc").get();
    allMessages = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    render();
  } catch (error) {
    fail(error, "Couldn't load messages.");
  }
}

// DISPLAY MESSAGES

function render()
{
    list.innerHTML = "";
    allMessages.forEach(m =>
    {
        const li = document.createElement("li");
        li.textContent = `"${m.text}" `;
        li.append(
            makeButton("Edit", () => startEdit(m)),
            makeButton("Delete", () => deleteMessage(m.id))
        );
        list.appendChild(li);
    });
    statusMsg.textContent = allMessages.length + " message(s)";
}


// CREATE BUTTONS
function makeButton(label, onClick) {
  const b = document.createElement("button");
  b.textContent = label;
  b.title = label + " this message";
  b.addEventListener("click", onClick);
  return b;
}

// START EDITING
function startEdit(m) {
  editingId = m.id;
  editText.value = m.text;
  $("edit-section").hidden = false;
  editText.focus();
}

// UPDATE MESSAGE
$("save-btn").addEventListener("click", async () => {
  const text = editText.value.trim();
  if (text === "") {
    statusMsg.textContent = "A message can't be empty.";
    return;
  }
  try {
    await db.collection("messages").doc(editingId).update({ text: text });
    $("edit-section").hidden = true;
    await loadMessages();
    statusMsg.textContent = "Message updated.";
  } catch (error) {
    fail(error, "Couldn't save changes.");
  }
});

// CANCEL EDITING
$("cancel-btn").addEventListener("click", () => {
  $("edit-section").hidden = true;
  editingId = null;
});

// DELETE MESSAGE
async function deleteMessage(id) {
  if (!confirm("Delete this message permanently?")) return;
  try {
    await db.collection("messages").doc(id).delete();
    await loadMessages();
    statusMsg.textContent = "Message deleted.";
  } catch (error) {
    fail(error, "Couldn't delete the message.");
  }
}

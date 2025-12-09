const activityListEl = document.getElementById("activityList");
const remainingEl = document.getElementById("remaining");
const analyseBtn = document.getElementById("analyseBtn");

let totalMinutes = 0;
const MAX_MINUTES = 1440;

auth.onAuthStateChanged(user => {
  if (!user) window.location.href = "login.html";
});


async function addActivity() {
  const user = auth.currentUser;
  const date = document.getElementById("selectedDate").value;
  const name = document.getElementById("activityName").value;
  const duration = Number(document.getElementById("duration").value);

  if (!date) return alert("Select a date first");
  if (totalMinutes + duration > MAX_MINUTES) return alert("Exceeds 24 hours!");

  await db.collection("users")
    .doc(user.uid)
    .collection("days")
    .doc(date)
    .collection("activities")
    .add({ name, duration });

  loadActivities();
}


async function loadActivities() {
  const user = auth.currentUser;
  const date = document.getElementById("selectedDate").value;

  if (!date) return;

  const snapshot = await db.collection("users")
    .doc(user.uid)
    .collection("days")
    .doc(date)
    .collection("activities")
    .get();

  activityListEl.innerHTML = "";
  totalMinutes = 0;

  snapshot.forEach(doc => {
    const data = doc.data();
    totalMinutes += data.duration;
    activityListEl.innerHTML += `<li>${data.name} - ${data.duration} min</li>`;
  });

  remainingEl.textContent = `Remaining: ${MAX_MINUTES - totalMinutes} min`;
  analyseBtn.disabled = totalMinutes === 0;
}

function analyse() {
  alert("Analytics Page Coming Soon!");
}

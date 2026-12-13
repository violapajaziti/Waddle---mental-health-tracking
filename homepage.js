let selectedMood = "";
let selectedEmoji = "";

const emojis = {
  Happy: "😊",
  Calm: "😌",
  Okay: "😐",
  Sad: "😔",
  Anxious: "😟",
};

function showPage(pageName, button) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(function (page) {
    page.classList.remove("active-page");
  });

  document.getElementById(pageName).classList.add("active-page");

  const buttons = document.querySelectorAll(".nav-btn");

  buttons.forEach(function (btn) {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  if (pageName === "stats") {
    displayEntries();
  }

  if (pageName === "home") {
    updateEntryCount();
  }
}

function selectMood(mood, emoji, button) {
  selectedMood = mood;
  selectedEmoji = emoji;

  const moodButtons = document.querySelectorAll(".mood");

  moodButtons.forEach(function (btn) {
    btn.classList.remove("selected");
  });

  button.classList.add("selected");

  document.getElementById("homePenguin").innerText = emoji;
}

function saveMood() {
  if (selectedMood === "") {
    document.getElementById("moodMessage").innerText =
      "Please choose your mood first! ♡";
    return;
  }

  const moods = JSON.parse(localStorage.getItem("moods")) || [];

  const today = new Date().toLocaleDateString();

  const newMood = {
    mood: selectedMood,
    emoji: selectedEmoji,
    date: today,
  };

  moods.push(newMood);

  localStorage.setItem("moods", JSON.stringify(moods));

  document.getElementById("moodMessage").innerText =
    "Your mood has been saved! You're doing great! ♡";

  selectedMood = "";
  selectedEmoji = "";

  const moodButtons = document.querySelectorAll(".mood");

  moodButtons.forEach(function (btn) {
    btn.classList.remove("selected");
  });

  document.getElementById("homePenguin").innerText = "🐧";

  updateEntryCount();
}

function saveJournal() {
  const mood = document.getElementById("journalMood").value;
  const text = document.getElementById("journalText").value;
  const checkboxes = document.querySelectorAll(".activities input:checked");
  const activities = [];

  checkboxes.forEach(function (box) {
    activities.push(box.value);
  });

  if (text.trim() === "") {
    document.getElementById("journalMessage").innerText =
      "Write something about your day first! ♡";
    return;
  }

  const entries = JSON.parse(localStorage.getItem("entries")) || [];

  const newEntry = {
    mood: mood,
    emoji: emojis[mood],
    text: text,
    activities: activities,
    date: new Date().toLocaleDateString(),
  };

  entries.push(newEntry);

  localStorage.setItem("entries", JSON.stringify(entries));

  document.getElementById("journalMessage").innerText =
    "Your journal entry has been saved! ♡";

  document.getElementById("journalText").value = "";

  checkboxes.forEach(function (box) {
    box.checked = false;
  });

  updateEntryCount();
}

function displayEntries() {
  const entries = JSON.parse(localStorage.getItem("entries")) || [];
  const historyList = document.getElementById("historyList");

  document.getElementById("totalEntries").innerText = entries.length;

  if (entries.length === 0) {
    historyList.innerHTML =
      '<p class="empty-message">Your journal is waiting for your first entry! 🐧</p>';
    return;
  }

  historyList.innerHTML = "";

  entries
    .slice()
    .reverse()
    .forEach(function (entry) {
      const card = document.createElement("div");
      card.className = "history-entry";

      const information = document.createElement("div");
      const heading = document.createElement("strong");

      heading.innerText = entry.emoji + " " + entry.mood + " - " + entry.date;

      const description = document.createElement("p");
      description.innerText = entry.text;

      const activities = document.createElement("p");

      activities.innerText =
        "Activities: " +
        (entry.activities.length > 0
          ? entry.activities.join(", ")
          : "None selected");

      information.appendChild(heading);
      information.appendChild(description);
      information.appendChild(activities);

      card.appendChild(information);
      historyList.appendChild(card);
    });
}

function updateEntryCount() {
  const entries = JSON.parse(localStorage.getItem("entries")) || [];
  const moods = JSON.parse(localStorage.getItem("moods")) || [];
  const total = entries.length + moods.length;

  document.getElementById("entryCount").innerText = total + " moments saved";
}

function showDate() {
  const today = new Date();

  document.getElementById("todayDate").innerText = today.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
    },
  );
}

showDate();
updateEntryCount();
displayEntries();

// GET HTML ELEMENTS
let selectedMood = "";
let selectedEmoji = "";

const emojis = {
  Happy: "😊",
  Calm: "😌",
  Okay: "😐",
  Sad: "😔",
  Anxious: "😟",
};

// CHANGE BETWEEN PAGES
function showPage(pageName, button) {
  let pages = document.querySelectorAll(".page");

  pages.forEach(function (page) {
    page.classList.remove("active-page");
  });

  document.getElementById(pageName).classList.add("active-page");

  let buttons = document.querySelectorAll(".nav-btn");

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

// SELECT MOOD ON HOMEPAGE
function selectMood(mood, emoji, button) {
  selectedMood = mood;
  selectedEmoji = emoji;

  let moodButtons = document.querySelectorAll(".mood");

  moodButtons.forEach(function (btn) {
    btn.classList.remove("selected");
  });

  button.classList.add("selected");

  document.getElementById("homePenguin").innerText = emoji;
}

// SAVE MOOD
function saveMood() {
  if (selectedMood === "") {
    document.getElementById("moodMessage").innerText =
      "Please choose your mood first! ♡";
    return;
  }

  let moods = JSON.parse(localStorage.getItem("moods")) || [];

  let today = new Date().toLocaleDateString();

  let newMood = {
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

  let moodButtons = document.querySelectorAll(".mood");

  moodButtons.forEach(function (btn) {
    btn.classList.remove("selected");
  });

  document.getElementById("homePenguin").innerText = "🐧";

  updateEntryCount();
}

// SAVE JOURNAL ENTRY
function saveJournal() {
  let mood = document.getElementById("journalMood").value;

  let text = document.getElementById("journalText").value;

  let checkboxes = document.querySelectorAll(".activities input:checked");

  let activities = [];

  checkboxes.forEach(function (box) {
    activities.push(box.value);
  });

  if (text.trim() === "") {
    document.getElementById("journalMessage").innerText =
      "Write something about your day first! ♡";
    return;
  }

  let entries = JSON.parse(localStorage.getItem("entries")) || [];

  let newEntry = {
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

// DISPLAY JOURNAL ENTRIES
function displayEntries() {
  let entries = JSON.parse(localStorage.getItem("entries")) || [];

  let historyList = document.getElementById("historyList");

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
      let card = document.createElement("div");

      card.className = "history-entry";

      let information = document.createElement("div");

      let heading = document.createElement("strong");

      heading.innerText = entry.emoji + " " + entry.mood + " - " + entry.date;

      let description = document.createElement("p");

      description.innerText = entry.text;

      let activities = document.createElement("p");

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

// UPDATE HOMEPAGE ENTRY COUNT
function updateEntryCount() {
  let entries = JSON.parse(localStorage.getItem("entries")) || [];

  let moods = JSON.parse(localStorage.getItem("moods")) || [];

  let total = entries.length + moods.length;

  document.getElementById("entryCount").innerText = total + " moments saved";
}

// SHOW TODAY'S DATE
function showDate() {
  let today = new Date();

  document.getElementById("todayDate").innerText = today.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
    },
  );
}

// INITIALIZE WEBSITE
showDate();
updateEntryCount();
displayEntries();

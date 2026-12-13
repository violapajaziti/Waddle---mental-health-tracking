const journalEntry = document.querySelector("textarea");
const saveBtn = document.querySelector(".save-btn");

const pageName = window.location.pathname.split("/").pop();

let mood = "";

if (pageName === "happy.html") {
  mood = "Happy";
} else if (pageName === "calm.html") {
  mood = "Calm";
} else if (pageName === "okay.html") {
  mood = "Okay";
} else if (pageName === "sad.html") {
  mood = "Sad";
} else if (pageName === "Journal.html") {
  mood = "Journal";
}

saveBtn.addEventListener("click", function (event) {
  event.preventDefault();

  if (journalEntry.value.trim() === "") {
    alert("Please write something first!");
    return;
  }

  const entries = JSON.parse(localStorage.getItem("journalEntries")) || [];

  const newEntry = {
    mood: mood,
    text: journalEntry.value,
    date: new Date().toLocaleDateString(),
  };

  entries.push(newEntry);

  localStorage.setItem("journalEntries", JSON.stringify(entries));
  localStorage.setItem("lastJournalMood", mood);
  localStorage.setItem("lastJournalText", journalEntry.value);
  localStorage.setItem("lastJournalPage", pageName);

  window.location.href = "savedjournal.html";
});

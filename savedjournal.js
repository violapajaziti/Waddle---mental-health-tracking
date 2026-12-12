const savedText = document.getElementById("savedText");
const moodTitle = document.getElementById("moodTitle");

const mood = localStorage.getItem("lastJournalMood");
const entry = localStorage.getItem("journal_" + mood);

if (entry) {
  savedText.textContent = entry;

  if (mood === "normal") {
    moodTitle.textContent = "Your Journal";
  } else {
    moodTitle.textContent = "Your " + mood + " journal entry";
  }
} else {
  savedText.textContent = "You haven't saved a journal entry yet.";
}

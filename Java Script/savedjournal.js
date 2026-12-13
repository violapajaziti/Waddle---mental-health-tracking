const moodTitle = document.getElementById("moodTitle");
const savedText = document.getElementById("savedText");
const writeAgain = document.getElementById("writeAgain");

const mood = localStorage.getItem("lastJournalMood");
const text = localStorage.getItem("lastJournalText");
const lastJournalPage = localStorage.getItem("lastJournalPage");

if (mood && text) {
  moodTitle.innerText = mood + " Journal";
  savedText.innerText = text;
} else {
  moodTitle.innerText = "No journal entry";
  savedText.innerText = "You haven't saved anything yet.";
}

if (lastJournalPage) {
  writeAgain.href = lastJournalPage;
}

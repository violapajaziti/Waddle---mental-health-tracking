const journalEntry = document.querySelector("textarea");
const saveBtn = document.querySelector(".save-btn");

const pageName = window.location.pathname.split("/").pop();

let mood = "";

if (pageName === "happy.html") {
  mood = "happy";
} else if (pageName === "sad.html") {
  mood = "sad";
} else if (pageName === "calm.html") {
  mood = "calm";
} else if (pageName === "okay.html") {
  mood = "okay";
} else if (pageName === "Journal.html") {
  mood = "normal";
}

saveBtn.addEventListener("click", function (event) {
  event.preventDefault();

  if (journalEntry.value.trim() === "") {
    alert("Please write something first!");
  } else {
    localStorage.setItem("journal_" + mood, journalEntry.value);
    localStorage.setItem("lastJournalMood", mood);

    window.location.href = "journalSaved.html";
  }
});

const saveChangesButton = document.querySelector("#saveChanges");
const savePopup = document.querySelector("#saveChangesPopup");
const saveButton = document.querySelector("#save");
const cancelButton = document.querySelector("#cancel");

saveChangesButton.addEventListener("click", function () {
  savePopup.classList.add("active");
});

saveButton.addEventListener("click", function () {
  savePopup.classList.remove("active");
});

cancelButton.addEventListener("click", function () {
  savePopup.classList.remove("active");
});

const logoutButton = document.querySelector("#logout");
const logoutPopup = document.querySelector("#LogOutPopup");
const confirmLogOut = document.querySelector("#confirmLogOut");
const cancelLogOut = document.querySelector("#cancelButton");

logoutButton.addEventListener("click", function () {
  logoutPopup.classList.add("active");
});

confirmLogOut.addEventListener("click", function () {
  window.location.href = "firstpage.html";
});

cancelLogOut.addEventListener("click", function () {
  logoutPopup.classList.remove("active");
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    logoutPopup.classList.remove("active");
  }
});

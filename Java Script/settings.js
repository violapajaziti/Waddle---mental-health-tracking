function openPopup(popupId) {
  const activePopups = document.querySelectorAll(".popup.active");
  for (const popup of activePopups) {
    popup.classList.remove("active");
  }

  const targetPopup = document.querySelector("#" + popupId);
  if (targetPopup !== null) {
    targetPopup.classList.add("active");
  }
}

function closeAllPopups() {
  const activePopups = document.querySelectorAll(".popup.active");
  for (const popup of activePopups) {
    popup.classList.remove("active");
  }
}

// Notifications toggle + popup
const notificationButton = document.querySelector("#notificationButton");
function toggleNotifications() {
  if (notificationButton === null) {
    return;
  }

  const isOn = notificationButton.classList.toggle("is-on");
  if (isOn) {
    openPopup("notificationsPopup");
  } else {
    openPopup("notificationsOffPopup");
  }
}

// Journal lock toggle + popup
const lockPinButton = document.querySelector("#lockPinButton");
const lockPinSection = document.querySelector("#lock-pin");

function toggleLockPin() {
  if (lockPinButton === null) {
    return;
  }

  const isOn = lockPinButton.classList.toggle("is-on");

  if (lockPinSection !== null) {
    if (isOn) {
      lockPinSection.classList.add("is-on");
      openPopup("journalLockOnPopup");
    } else {
      lockPinSection.classList.remove("is-on");
      openPopup("journalLockOffPopup");
    }
  }
}

// Journal Lock Save PIN
const journalLockSaveButton = document.querySelector("#jurnal-lockpin");

journalLockSaveButton.addEventListener("click", function () {
  const newPin = document.querySelector("#newPin").value;
  const confirmPin = document.querySelector("#confirmPin").value;

  if (newPin === "" || confirmPin === "") {
    alert("Please fill in both PIN fields.");
    return;
  }

  if (newPin !== confirmPin) {
    alert("Your PINs do not match.");
    return;
  }

  openPopup("savePinPopup");
});

// Change PIN + popup
const savePinButtons = document.querySelectorAll(
  ".savePinButton:not(#jurnal-lockpin)",
);

savePinButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const currentPin = document.querySelector("#currentpin").value;
    const newPin = document.querySelector("#newpin").value;
    const confirmPin = document.querySelector("#confirmpin").value;

    if (currentPin === "" || newPin === "" || confirmPin === "") {
      alert("Please fill in all PIN fields.");
      return;
    }

    if (newPin !== confirmPin) {
      alert("New PIN and Confirm New PIN do not match.");
      return;
    }

    openPopup("changePinPopup");
  });
});
// Delete account + popup
const deleteAccountButton = document.querySelector("#deleteAccountButton");
if (deleteAccountButton !== null) {
  deleteAccountButton.addEventListener("click", function () {
    openPopup("deleteAccountPopup");
  });
}

const confirmDeleteButton = document.querySelector("#confirmDeleteButton");
if (confirmDeleteButton !== null) {
  confirmDeleteButton.addEventListener("click", function () {
    closeAllPopups();
  });
}

// Close popups with OK / Cancel
const closeButtons = document.querySelectorAll(".ok-btn, #cancelDeleteButton");
for (const btn of closeButtons) {
  btn.addEventListener("click", function () {
    closeAllPopups();
  });
}

// Close when clicking outside the popup or pressing Escape
document.addEventListener("click", function (event) {
  const activePopup = document.querySelector(".popup.active");
  if (activePopup === null) {
    return;
  }

  const clickedInsidePopup = activePopup.contains(event.target);
  const clickedTrigger = event.target.closest(
    "#notificationButton, #saveReminderButton, #lockPinButton, #savePinButton, #jurnal-lockpin, #deleteAccountButton",
  );

  if (!clickedInsidePopup && !clickedTrigger) {
    closeAllPopups();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeAllPopups();
  }
});

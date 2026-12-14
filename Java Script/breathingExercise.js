const startButton = document.querySelector("#start");
const countdown = document.querySelector("#countdown");
const waddleImage = document.querySelector("#waddleImage");
const instructions = document.querySelector("#instructions");

startButton.addEventListener("click", function () {
  let time = 5;

  startButton.style.display = "none";

  waddleImage.src = "../image/penguin with flowers.png";
  instructions.textContent =
    "Imagine you and Waddle are smelling the flowers together.";

  countdown.textContent = time;

  const timer = setInterval(function () {
    time--;
    countdown.textContent = time;

    if (time === 0) {
      clearInterval(timer);

      waddleImage.src = "../image/penguin with cake.png";
      instructions.textContent =
        "Imagine you and Waddle are blowing the candles out.";

      time = 0;

      const secondTimer = setInterval(function () {
        time++;
        countdown.textContent = time;

        if (time === 5) {
          clearInterval(secondTimer);
          waddleImage.src = "../image/penguin-happy.png";
          instructions.textContent = "Let's calm down together .";
          startButton.style.display = "block";
        }
      }, 1000);
    }
  }, 1000);
});

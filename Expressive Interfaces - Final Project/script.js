const scenes = document.querySelectorAll(".scene");
const sleepButtons = document.querySelectorAll(".sleep");
const revealButtons = document.querySelectorAll(".reveal");

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
const holdBtn = document.getElementById("holdBtn");
const restartBtn = document.getElementById("restartBtn");

let currentScene = 0;
let isHolding = false;
let holdAmount = 0;

function resetHoldButton() {
  isHolding = false;
  holdAmount = 0;
  holdBtn.style.transform = "scale(1)";
  holdBtn.style.backgroundColor = "white";
  holdBtn.style.borderColor = "white";
  holdBtn.style.color = "white";
}

function goToScene(index) {
  if (index < 0 || index >= scenes.length) return;
  document.body.classList.add("sleeping");

  setTimeout(function () {
    currentScene = index;
    document.body.dataset.scene = currentScene;

    for (let i = 0; i < scenes.length; i++) {
      scenes[i].classList.remove("active");
    }
    scenes[currentScene].classList.add("active");

    if (currentScene !== 3) {
      resetHoldButton();
    }

    if (!bgMusic.paused) {
      bgMusic.volume = currentScene === 5 ? 0.8 : 0.45;
    }

    document.body.classList.remove("sleeping");
  }, 400);
}

for (let i = 0; i < sleepButtons.length; i++) {
  sleepButtons[i].addEventListener("click", function () {
    let next = Number(sleepButtons[i].dataset.next);
    goToScene(next);
  });
  }

for (let i = 0; i < revealButtons.length; i++) {
  revealButtons[i].addEventListener("click", function () {
    let msg = revealButtons[i].dataset.msg;
    if (currentScene === 0) {
      document.getElementById("note0").textContent = msg;
    } else if (currentScene === 1) {
      document.getElementById("note1").textContent = msg;
    } else if (currentScene === 2) {
      document.getElementById("note2").textContent = msg;
    }
  });
  }

holdBtn.addEventListener("pointerdown", function () {
  isHolding = true;
});

window.addEventListener("pointerup", function () {
  isHolding = false;
});

setInterval(function () {
  if (currentScene !== 3) return;

  if (isHolding && holdAmount < 100) {
    holdAmount += 5;
  } else if (!isHolding && holdAmount > 0) {
    holdAmount -= 5;
  }

  let scaleSize = 1 + (holdAmount / 100) * 0.75;
  holdBtn.style.transform = `scale(${scaleSize})`;

  if (holdAmount > 0) {
    holdBtn.style.backgroundColor = holdAmount < 50 ? "#a75d5e" : "#3f6254";
    holdBtn.style.borderColor = holdAmount < 50 ? "#a75d5e" : "#3f6254";
    holdBtn.style.color = "#ffffff";

  } else {
    holdBtn.style.backgroundColor = "";
    holdBtn.style.borderColor = "";
    holdBtn.style.color = "";
  } 

  document.getElementById("note3").textContent = holdAmount + "%";

  if (holdAmount >= 100) {
    resetHoldButton();
    goToScene(4);
  }
}, 100);

musicBtn.addEventListener("click", function () {
  if (bgMusic.paused) {
    bgMusic.volume = 0.45;
    bgMusic.play();
    musicBtn.textContent = "Pause Music";
    musicBtn.classList.add("active");
  } else {
    bgMusic.pause();
    musicBtn.textContent = "Play Music";
    musicBtn.classList.remove("active");
  }
 });

bgMusic.addEventListener("timeupdate", function () {
  if (currentScene === 5 && bgMusic.currentTime > 10) {
    document.getElementById("note5").textContent = "Was it all a dream? maybe a nightmare? Perhaps, just a walk down the memory lane to remind you of all the versions of yourself and the stories you lived through, creating clarity as you move forward??";
  }
});

restartBtn.addEventListener("click", function () {
  resetHoldButton();
  document.getElementById("note0").textContent = "We begin again.";
  document.getElementById("note1").textContent = "Click a moment";
  document.getElementById("note2").textContent = "Click a moment";
  document.getElementById("note3").textContent = "0%";
  document.getElementById("note4").textContent = "Take a breath and let it sink in.";
  document.getElementById("note5").textContent =
    "Looking back helped you with the clarity for moving forward";
  goToScene(0);
});

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    goToScene(currentScene + 1);
  } else if (event.key === "ArrowLeft") {
    goToScene(currentScene - 1);
  }
});
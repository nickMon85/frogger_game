// document.addEventListener("DOMContentLoaded", () => {
//   const squares = document.querySelectorAll(".grid div");
//   const timeLeft = document.querySelector("#time-left");
//   const result = document.querySelector("#result");
//   const startBtn = document.querySelector("#button");
//   const carsLeft = document.querySelector(".car-left");
//   const carsRight = document.querySelector(".car-right");
//   const logsLeft = document.querySelector(".log-left");
//   const logRight = document.querySelector(".log-right");
//   const width = 9;
//   let currentTime = 20;
//   let currentIndex = 76;
//   let outcomeTimerId;
//   let timerId;
//
//   move frog using arrow key events
//   write a function to move the frog
//   function moveFrog(e) {
// squares[currentIndex].classList.remove("frog");
// switch (e.key) {
//   case "ArrowLeft":
// if (currentIndex % width !== 0) currentIndex -= 1;
// console.log(currentIndex);
// break;
//   case "ArrowRight":
// if (currentIndex % width < width - 1) currentIndex += 1;
// console.log(currentIndex);
// break;
//   case "ArrowUp":
// if (currentIndex - width >= 0) currentIndex -= width;
// console.log(currentIndex);
// break;
//   case "ArrowDown":
// if (currentIndex + width < width * width) currentIndex += width;
// console.log(currentIndex);
// break;
// }
// squares[currentIndex].classList.add("frog");
// win();
// lose();
//   }
//
//   function autoMoveElements() {
// currentTime--;
// timeLeftDisplay.textContent = currentTime;
// logsLeft.forEach((logLeft) => moveLogLeft(logLeft));
// logsRight.forEach((logRight) => moveLogRight(logRight));
// carsLeft.forEach((carLeft) => moveCarLeft(carLeft));
// carsRight.forEach((carRight) => moveCarRight(carRight));
//   }
//
//   function checkOutComes() {
// lose();
// win();
//   }
//
//   move cars
//   function autoMoveCars() {
// carsLeft.forEach((carsLeft) => moveCarLeft(carsLeft));
// carsRight.forEach((carsRight) => moveCarRight(carsRight));
//   }
//
//   move the cars left on a loop
//   function moveCarLeft(carLeft) {
// switch (true) {
//   case carLeft.classList.contains("c1"):
// carLeft.classList.remove("c1");
// carLeft.classList.add("c2");
// break;
//   case carLeft.classList.contains("c2"):
// carLeft.classList.remove("c2");
// carLeft.classList.add("c3");
// break;
//   case carLeft.classList.contains("c3"):
// carLeft.classList.remove("c3");
// carLeft.classList.add("c1");
// break;
// }
//   }
//   move the cars right on a loop
//   function moveCarRight(carRight) {
// switch (true) {
//   case carRight.classList.contains("c1"):
// carRight.classList.remove("c1");
// carRight.classList.add("c2");
// break;
//   case carRight.classList.contains("c2"):
// carRight.classList.remove("c2");
// carRight.classList.add("c3");
// break;
//   case carRight.classList.contains("c3"):
// carRight.classList.remove("c3");
// carRight.classList.add("c1");
// break;
// }
//   }
//   move logs
//   function autoMoveLogs() {
// logLeft.forEach((logLeft) => moveLogLeft(logLeft));
// logRight.forEach((logRight) => moveLogRight(logRight));
//   }
//
//   move the logs left on a loop
//   function moveLogLeft(logLeft) {
// switch (true) {
//   case logLeft.classList.contains("l1"):
// logLeft.classList.remove("l1");
// logLeft.classList.add("l2");
// break;
//   case logLeft.classList.contains("l2"):
// logLeft.classList.remove("l2");
// logLeft.classList.add("l3");
// break;
//   case logLeft.classList.contains("l3"):
// logLeft.classList.remove("l3");
// logLeft.classList.add("l4");
// break;
//   case logLeft.classList.contains("l4"):
// logLeft.classList.remove("l4");
// logLeft.classList.add("l5");
// break;
//   case logLeft.classList.contains("l5"):
// logLeft.classList.remove("l5");
// logLeft.classList.add("l1");
// break;
// }
//   }
//   move the logs right on a loop
//   function moveLogRight(logRight) {
// switch (true) {
//   case logRight.classList.contains("l1"):
// logRight.classList.remove("l1");
// logRight.classList.add("l5");
// break;
//   case logRight.classList.contains("l2"):
// logRight.classList.remove("l2");
// logRight.classList.add("l1");
// break;
//   case logRight.classList.contains("l3"):
// logRight.classList.remove("l3");
// logRight.classList.add("l2");
// break;
//   case logRight.classList.contains("l4"):
// logRight.classList.remove("l4");
// logRight.classList.add("l3");
// break;
//   case logRight.classList.contains("l5"):
// logRight.classList.remove("l5");
// logRight.classList.add("l4");
// break;
// }
//   }
//   rules to win froger gam
//   function win() {
// if (squares[currentIndex].classList.contains("ending-block")) {
//   result.textContent = "You Win!";
//   clearInterval(timerId);
//   document.removeEventListener("keydown", moveFrog);
// }
//   }
//   rules to lose frogger game
//   function lose() {
// if (
//   currentTime <= 0 ||
//   squares[currentIndex].classList.contains("c1") ||
//   squares[currentIndex].classList.contains("l5") ||
//   squares[currentIndex].classList.contains("l4")
// ) {
//   result.textContent = "You Lose!";
//   squares[currentIndex].classList.remove("frog");
//   clearInterval(timerId);
//   document.removeEventListener("keydown", moveFrog);
// }
//   }
//   move the frog when it's on a log moving left
// function moveWithLogLeft() {
//   if (squares[currentIndex].classList.contains("l1")) {
// squares[currentIndex].classList.remove("frog");
// currentIndex += 1;
// squares[currentIndex].classList.add("frog");
//   }
// }
// move the frog when it's on a log moving right
// function moveWithLogRight() {
//   if (squares[currentIndex].classList.contains("l3")) {
// squares[currentIndex].classList.remove("frog");
// currentIndex -= 1;
// squares[currentIndex].classList.add("frog");
//   }
// }
//
//   start the game
//   startBtn.addEventListener("click", () => {
// if (timerId) {
//   clearInterval(timerId);
//   clearInterval(outcomeTimerId);
//   timerId = null;
//   outcomeTimerId = null;
//   document.removeEventListener("keydown", moveFrog);
// } else {
//   timerId = setInterval(autoMoveElements, 1000);
//   outcomeTimerId = setInterval(checkOutComes, 50);
//   document.addEventListener("keyup", moveFrog);
// }
//   });
//
//
// });
//
document.addEventListener("DOMContentLoaded", () => {
  const timeLeftDisplay = document.querySelector("#time-left");
  const resultDisplay = document.querySelector("#result");
  const startPauseButton = document.querySelector("#start-pause-button");
  const squares = document.querySelectorAll(".grid div");
  const logsLeft = document.querySelectorAll(".log-left");
  const logsRight = document.querySelectorAll(".log-right");
  const carsLeft = document.querySelectorAll(".car-left");
  const carsRight = document.querySelectorAll(".car-right");

  let currentIndex = 76;
  const width = 9;
  let timerId;
  let outcomeTimerId;
  let currentTime = 20;

  function moveFrog(e) {
    squares[currentIndex].classList.remove("frog");

    switch (e.key) {
      case "ArrowLeft":
        if (currentIndex % width !== 0) currentIndex -= 1;
        break;
      case "ArrowRight":
        if (currentIndex % width < width - 1) currentIndex += 1;
        break;
      case "ArrowUp":
        if (currentIndex - width >= 0) currentIndex -= width;
        break;
      case "ArrowDown":
        if (currentIndex + width < width * width) currentIndex += width;
        break;
    }
    squares[currentIndex].classList.add("frog");
  }

  function autoMoveElements() {
    currentTime--;
    timeLeftDisplay.textContent = currentTime;
    logsLeft.forEach((logLeft) => moveLogLeft(logLeft));
    logsRight.forEach((logRight) => moveLogRight(logRight));
    carsLeft.forEach((carLeft) => moveCarLeft(carLeft));
    carsRight.forEach((carRight) => moveCarRight(carRight));
  }

  function checkOutComes() {
    lose();
    win();
  }

  function moveLogLeft(logLeft) {
    switch (true) {
      case logLeft.classList.contains("l1"):
        logLeft.classList.remove("l1");
        logLeft.classList.add("l2");
        break;
      case logLeft.classList.contains("l2"):
        logLeft.classList.remove("l2");
        logLeft.classList.add("l3");
        break;
      case logLeft.classList.contains("l3"):
        logLeft.classList.remove("l3");
        logLeft.classList.add("l4");
        break;
      case logLeft.classList.contains("l4"):
        logLeft.classList.remove("l4");
        logLeft.classList.add("l5");
        break;
      case logLeft.classList.contains("l5"):
        logLeft.classList.remove("l5");
        logLeft.classList.add("l1");
        break;
    }
  }

  function moveLogRight(logRight) {
    switch (true) {
      case logRight.classList.contains("l1"):
        logRight.classList.remove("l1");
        logRight.classList.add("l5");
        break;
      case logRight.classList.contains("l2"):
        logRight.classList.remove("l2");
        logRight.classList.add("l1");
        break;
      case logRight.classList.contains("l3"):
        logRight.classList.remove("l3");
        logRight.classList.add("l2");
        break;
      case logRight.classList.contains("l4"):
        logRight.classList.remove("l4");
        logRight.classList.add("l3");
        break;
      case logRight.classList.contains("l5"):
        logRight.classList.remove("l5");
        logRight.classList.add("l4");
        break;
    }
  }

  function moveCarLeft(carLeft) {
    switch (true) {
      case carLeft.classList.contains("c1"):
        carLeft.classList.remove("c1");
        carLeft.classList.add("c2");
        break;
      case carLeft.classList.contains("c2"):
        carLeft.classList.remove("c2");
        carLeft.classList.add("c3");
        break;
      case carLeft.classList.contains("c3"):
        carLeft.classList.remove("c3");
        carLeft.classList.add("c1");
        break;
    }
  }

  function moveCarRight(carRight) {
    switch (true) {
      case carRight.classList.contains("c1"):
        carRight.classList.remove("c1");
        carRight.classList.add("c3");
        break;
      case carRight.classList.contains("c2"):
        carRight.classList.remove("c2");
        carRight.classList.add("c1");
        break;
      case carRight.classList.contains("c3"):
        carRight.classList.remove("c3");
        carRight.classList.add("c2");
        break;
    }
  }

  function lose() {
    if (
      squares[currentIndex].classList.contains("c1") ||
      squares[currentIndex].classList.contains("l4") ||
      squares[currentIndex].classList.contains("l5") ||
      currentTime <= 0
    ) {
      resultDisplay.textContent = "You lose!";
      clearInterval(timerId);
      clearInterval(outcomeTimerId);
      squares[currentIndex].classList.remove("frog");
      document.removeEventListener("keyup", moveFrog);
    }
  }

  function win() {
    if (squares[currentIndex].classList.contains("ending-block")) {
      resultDisplay.textContent = "You Win!";
      clearInterval(timerId);
      clearInterval(outcomeTimerId);
      document.removeEventListener("keyup", moveFrog);
    }
  }

  startPauseButton.addEventListener("click", () => {
    if (timerId) {
      clearInterval(timerId);
      clearInterval(outcomeTimerId);
      outcomeTimerId = null;
      timerId = null;
      document.removeEventListener("keyup", moveFrog);
    } else {
      timerId = setInterval(autoMoveElements, 1000);
      outcomeTimerId = setInterval(checkOutComes, 50);
      document.addEventListener("keyup", moveFrog);
    }
  });
});

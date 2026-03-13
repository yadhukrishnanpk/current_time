function updateClock() {
  // current time

  const now = new Date();

  // getting hours, minutes and seconds

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  //if the hours, minutes and seconds less than 10 adding 0 before the number
  hours = hours < 10 ? "0" + hours : hours;
  hours = hours % 12; // 12hr format
  hours = hours ? hours : 12; // To avoiding zero instead 12
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  //Assigning to the class timeString
  const timeString = `${hours} : ${minutes} : ${seconds}`;
  document.getElementById("clock-display").innerText = timeString;
}

setInterval(updateClock, 1000); //1000 = 1s
updateClock();

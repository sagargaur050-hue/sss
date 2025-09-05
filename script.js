let timer = 15 * 60;
const timerElement = document.getElementById("timer");
if (timerElement) {
  const countdown = setInterval(() => {
    let minutes = Math.floor(timer / 60);
    let seconds = timer % 60;
    timerElement.innerText = 
      (minutes < 10 ? "0" + minutes : minutes) + ":" + 
      (seconds < 10 ? "0" + seconds : seconds);
    timer--;
    if (timer < 0) clearInterval(countdown);
  }, 1000);
}
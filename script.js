const button = document.getElementById("b1");
const message = document.getElementById("message");
const countdwn = document.getElementById("countdown");
const surpriseImage = document.getElementById("surprise-image");
const giftLink = document.getElementById("gift-link");
const bdnote = document.getElementById("note");
let noteShown = false;

function animateMessage(text) {
  message.textContent = text;
  message.classList.remove("message-pop");
  void message.offsetWidth;
  message.classList.add("message-pop");
}

button.addEventListener("click", () => {
  if (!noteShown) {
    bdnote.hidden = false;
    animateMessage("I love you.");
    button.textContent = "click again plsss";
    noteShown = true;
    return;
  }

  animateMessage("Make a wish & blow the candle babou");
  button.disabled = true;
  button.hidden = true;
  bdnote.hidden  = true;
  countdwn.hidden = false;
  surpriseImage.hidden = false;

  let seconds = 3;
  countdwn.textContent = String(seconds);

  const countdown = setInterval(() => {
    seconds -= 1;

    if (seconds > 0) {
      countdwn.textContent = String(seconds);
      return;
    }

    clearInterval(countdown);
    surpriseImage.src = "assets/cake2.png";
    surpriseImage.alt = "Blown-out birthday cake";
    countdwn.hidden = true;
    button.hidden = true;
    giftLink.hidden = false;
    animateMessage("YIPEEEE");
  }, 1000);
});

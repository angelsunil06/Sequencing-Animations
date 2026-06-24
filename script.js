const startBtn = document.getElementById("startBtn");
const box1 = document.querySelector(".box1");
const box2 = document.querySelector(".box2");
const box3 = document.querySelector(".box3");

function animateBox(box, keyframes, options) {
  return new Promise((resolve) => {
    const animation = box.animate(keyframes, options);
    animation.onfinish = resolve;
  });
}

async function playSequence() {
  startBtn.disabled = true;
  startBtn.textContent = "Animating...";

  await animateBox(
    box1,
    [
      { transform: "translateY(0) scale(1)", background: "linear-gradient(135deg, #60a5fa, #2563eb)" },
      { transform: "translateY(-25px) scale(1.08)", background: "linear-gradient(135deg, #fb923c, #f97316)" },
      { transform: "translateY(0) scale(1)", background: "linear-gradient(135deg, #60a5fa, #2563eb)" }
    ],
    { duration: 750, fill: "forwards", easing: "ease-in-out" }
  );

  await animateBox(
    box2,
    [
      { transform: "scale(1)", background: "linear-gradient(135deg, #60a5fa, #2563eb)" },
      { transform: "scale(1.15)", background: "linear-gradient(135deg, #34d399, #10b981)" },
      { transform: "scale(1)", background: "linear-gradient(135deg, #60a5fa, #2563eb)" }
    ],
    { duration: 750, fill: "forwards", easing: "ease-in-out" }
  );

  await animateBox(
    box3,
    [
      { transform: "translateX(0) rotate(0deg)", background: "linear-gradient(135deg, #60a5fa, #2563eb)" },
      { transform: "translateX(25px) rotate(8deg)", background: "linear-gradient(135deg, #c084fc, #8b5cf6)" },
      { transform: "translateX(0) rotate(0deg)", background: "linear-gradient(135deg, #60a5fa, #2563eb)" }
    ],
    { duration: 750, fill: "forwards", easing: "ease-in-out" }
  );

  startBtn.disabled = false;
  startBtn.textContent = "Start Animation";
}

startBtn.addEventListener("click", playSequence);
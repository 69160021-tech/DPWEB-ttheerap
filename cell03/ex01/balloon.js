const balloon = document.getElementById("balloon");

const INITIAL_SIZE = 200;
const MAX_SIZE = 420;
const colors = ["red", "green", "blue"];

let size = INITIAL_SIZE;
let colorIndex = 0;

function updateBalloon() {
  balloon.style.width = `${size}px`;
  balloon.style.height = `${size}px`;
  balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", () => {
  size += 10;
  colorIndex = (colorIndex + 1) % colors.length;

  if (size > MAX_SIZE) {
    size = INITIAL_SIZE;
    colorIndex = 0;
  }

  updateBalloon();
});

balloon.addEventListener("mouseleave", () => {
  size = Math.max(INITIAL_SIZE, size - 5);
  colorIndex = (colorIndex - 1 + colors.length) % colors.length;

  updateBalloon();
});

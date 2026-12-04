const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-member");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right-member");

// ตรวจสอบว่าเป็นจำนวนเต็มไม่ติดลบ (>= 0) เท่านั้น เช่น "0", "42"
function isNonNegativeInteger(value) {
  return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const leftRaw = leftInput.value;
  const rightRaw = rightInput.value;
  const op = operatorSelect.value;

  if (!isNonNegativeInteger(leftRaw) || !isNonNegativeInteger(rightRaw)) {
    alert("Error :(");
    return;
  }

  const left = Number(leftRaw);
  const right = Number(rightRaw);

  if ((op === "/" || op === "%") && right === 0) {
    alert("It's over 9000!");
    return;
  }

  let result;
  switch (op) {
    case "+":
      result = left + right;
      break;
    case "-":
      result = left - right;
      break;
    case "*":
      result = left * right;
      break;
    case "/":
      result = left / right;
      break;
    case "%":
      result = left % right;
      break;
  }

  console.log(result);
  alert(result);
});

setInterval(() => {
  alert("Please, use me...");
}, 30000);

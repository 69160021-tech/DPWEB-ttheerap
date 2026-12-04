$(function () {
  function isNonNegativeInt(str) {
    return /^\d+$/.test(str.trim());
  }

  $('#calc-form').on('submit', function (e) {
    e.preventDefault();

    const leftStr = $('#left-val').val();
    const rightStr = $('#right-val').val();
    const op = $('#operator').val();

    if (!isNonNegativeInt(leftStr) || !isNonNegativeInt(rightStr)) {
      alert('Error :(');
      return;
    }

    const left = parseInt(leftStr.trim(), 10);
    const right = parseInt(rightStr.trim(), 10);

    if ((op === '/' || op === '%') && right === 0) {
      alert("It's over 9000!");
      return;
    }

    let result;
    switch (op) {
      case '+':
        result = left + right;
        break;
      case '-':
        result = left - right;
        break;
      case '*':
        result = left * right;
        break;
      case '/':
        result = left / right;
        break;
      case '%':
        result = left % right;
        break;
      default:
        alert('Error :(');
        return;
    }

    console.log(result);
    alert(result);
  });
});

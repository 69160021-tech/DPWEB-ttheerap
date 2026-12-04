$(function () {
  const colors = ['red', 'green', 'blue'];
  const minSize = 200;
  const maxSize = 420;

  let size = minSize;
  let colorIndex = 0;

  function renderBalloon() {
    $('#balloon').css({
      width: `${size}px`,
      height: `${size}px`,
      'background-color': colors[colorIndex]
    });
  }

  $('#balloon').on('click', function () {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length;

    if (size > maxSize) {
      size = minSize;
      colorIndex = 0;
    }

    renderBalloon();
  });

  $('#balloon').on('mouseleave', function () {
    if (size > minSize) {
      size = Math.max(minSize, size - 5);
    }
    colorIndex = (colorIndex - 1 + colors.length) % colors.length;
    renderBalloon();
  });

  renderBalloon();
});

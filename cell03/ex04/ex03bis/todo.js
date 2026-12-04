$(function () {
  const COOKIE_NAME = 'ft_todos';

  function setCookie(name, value, days) {
    const maxAge = days ? `; max-age=${days * 86400}` : '';
    document.cookie = `${name}=${encodeURIComponent(value)}${maxAge}; path=/`;
  }

  function getCookie(name) {
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    for (let i = 0; i < cookies.length; i += 1) {
      const parts = cookies[i].split('=');
      const key = decodeURIComponent(parts[0]);
      if (key === name) {
        return decodeURIComponent(parts.slice(1).join('='));
      }
    }
    return null;
  }

  function saveTodosToCookie() {
    const items = [];
    // อ่านจากบนลงล่าง เพื่อให้ตอนโหลดกลับมาแล้ว prepend ทีละตัวจะได้ลำดับตรงตามเดิม
    $('#ft_list .todo-item').each(function () {
      items.push($(this).text());
    });
    setCookie(COOKIE_NAME, JSON.stringify(items), 30);
  }

  function createTodoElement(text, prependMode) {
    const $item = $('<div></div>')
      .addClass('todo-item')
      .text(text)
      .on('click', function () {
        if (confirm('Do you want to remove this TO DO item?')) {
          $(this).remove();
          saveTodosToCookie();
        }
      });

    if (prependMode) {
      $('#ft_list').prepend($item);
    } else {
      $('#ft_list').append($item);
    }
  }

  function loadTodosFromCookie() {
    const raw = getCookie(COOKIE_NAME);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach(function (text) {
          if (typeof text === 'string' && text.length > 0) {
            createTodoElement(text, false);
          }
        });
      }
    } catch (err) {
      console.error('Failed to parse todo cookie:', err);
    }
  }

  $('#new-btn').on('click', function () {
    const input = prompt('Enter a new TO DO:');
    if (input !== null && input.trim() !== '') {
      createTodoElement(input.trim(), true);
      saveTodosToCookie();
    }
  });

  loadTodosFromCookie();
});

// Скрипты проекта ТЕМП (Vasyanin_3)

document.addEventListener('DOMContentLoaded', () => {
  // Проверка форм средствами Bootstrap: подсветка незаполненных полей
  document.querySelectorAll('.needs-validation').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add('was-validated');
        return;
      }
      form.classList.add('was-validated');
      const button = form.querySelector('[type="submit"]');
      if (button) {
        button.textContent = 'Заявка принята';
        button.disabled = true;
      }
    });
  });

  // Ползунок «Пробег в неделю» показывает выбранное значение
  const range = document.getElementById('distance');
  const output = document.getElementById('distanceValue');
  if (range && output) {
    range.addEventListener('input', () => { output.textContent = range.value; });
  }
});

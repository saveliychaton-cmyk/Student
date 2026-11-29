// ЛР12: работа с DOM и Fetch API на лендинге ТЕМП

// ---------------------------------------------------------
// 1. Пример из методички, перенесённый на сайт:
//    getElementsByClassName + innerHTML по клику на кнопку
// ---------------------------------------------------------
const sizeBtn = document.getElementById('sizeBtn');

sizeBtn.addEventListener('click', function changeSteps() {
  const titles = document.getElementsByClassName('step-title'); // коллекция из 4 заголовков
  const texts = document.getElementsByClassName('step-text');
  const steps = document.getElementsByClassName('step');
  const known = sizeBtn.getAttribute('aria-pressed') === 'true';

  if (!known) {
    // второй шаг (индекс 1) меняется, как master[2] в примере
    titles[1].innerHTML = 'Закажите один размер';
    texts[1].innerHTML = 'Размер известен, поэтому курьер привезёт только вашу пару.';
    titles[3].innerHTML = 'Оплатите заказ';
    texts[3].innerHTML = 'Если пара не подошла, курьер заберёт её обратно.';
    sizeBtn.textContent = 'Я не знаю размер';
  } else {
    titles[1].innerHTML = 'Закажите два размера';
    texts[1].innerHTML = 'Если сомневаетесь, курьер привезёт соседние размеры.';
    titles[3].innerHTML = 'Оплатите одну пару';
    texts[3].innerHTML = 'Подошедшую пару оставьте, вторую курьер заберёт.';
    sizeBtn.textContent = 'Я знаю свой размер';
  }
  steps[1].classList.toggle('is-changed');
  steps[3].classList.toggle('is-changed');
  sizeBtn.setAttribute('aria-pressed', String(!known));
});

// ---------------------------------------------------------
// 2. Смена слогана на первом экране: getElementById + textContent
// ---------------------------------------------------------
const slogans = [
  ['Беги дальше.', 'Устанешь позже.'],
  ['Утро начинается', 'с пяти километров.'],
  ['Твой темп.', 'Твой маршрут.'],
];
let sloganIndex = 0;
const slogan = document.getElementById('slogan');

document.getElementById('sloganBtn').addEventListener('click', () => {
  sloganIndex = (sloganIndex + 1) % slogans.length;
  slogan.classList.add('is-changing');
  setTimeout(() => {
    const [first, second] = slogans[sloganIndex];
    slogan.textContent = '';                       // очищаем заголовок
    slogan.append(first, document.createElement('br'), second); // и собираем заново
    slogan.classList.remove('is-changing');
  }, 250);
});

// ---------------------------------------------------------
// 3. Форма заявки: проверка полей, скрытие формы
//    и новый элемент с благодарностью (createElement)
// ---------------------------------------------------------
const form = document.getElementById('leadForm');
const thanks = document.getElementById('leadThanks');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  const name = document.getElementById('leadName').value.trim();

  const title = document.createElement('h3');
  title.textContent = `Спасибо, ${name}!`;
  const text = document.createElement('p');
  text.textContent = 'Консультант перезвонит в течение 15 минут и поможет подобрать модель и размер.';

  thanks.replaceChildren(title, text);
  form.hidden = true;
  thanks.hidden = false;
});

// ---------------------------------------------------------
// 4. Fetch API: каталог моделей с mockapi.io
// ---------------------------------------------------------
const API_URL = 'https://6b0c58e64c1437f1e51534de.mockapi.io/models';
const list = document.getElementById('modelsList');
const status = document.getElementById('apiStatus');

const formatPrice = (value) => `${value.toLocaleString('ru-RU')} ₽`;

function createCard(model) {
  const col = document.createElement('div');
  col.className = 'col-lg-4';
  col.innerHTML = `
    <div class="card model-card">
      <img src="img/model-card.svg" class="card-img-top" width="320" height="200" alt="">
      <div class="card-body">
        <h3 class="card-title"></h3>
        <p class="card-text"></p>
        <div class="d-flex justify-content-between align-items-center">
          <span class="price"></span>
          <a class="btn btn-mini" href="#form">В корзину</a>
        </div>
      </div>
    </div>`;
  // данные из API вставляем через textContent, чтобы текст не выполнялся как HTML
  col.querySelector('img').alt = model.name;
  col.querySelector('.card-title').textContent = model.name;
  col.querySelector('.card-text').textContent = `${model.description} Вес: ${model.weight} г.`;
  col.querySelector('.price').textContent = formatPrice(model.price);
  return col;
}

fetch(API_URL)
  .then((response) => {
    if (!response.ok) throw new Error(`Ошибка ${response.status}`);
    return response.json();
  })
  .then((data) => {
    console.log(data); // задание 2: данные из mockapi в консоли
    list.replaceChildren(...data.map(createCard));
    status.textContent = `Каталог загружен с mockapi.io, моделей: ${data.length}.`;
  })
  .catch((error) => {
    console.error('Не удалось загрузить каталог:', error);
    status.textContent = 'Каталог сейчас недоступен, показаны сохранённые модели.';
    status.classList.add('is-error');
  });

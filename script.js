const categorySelect = document.getElementById("category");
const setup = document.getElementById("setup");
const delivery = document.getElementById("delivery");
const button = document.getElementById("button");

async function getJoke() {
  button.disabled = true; // блокируем кнопку, пока идёт загрузка
  setup.textContent = "Загрузка...";
  delivery.textContent = "";

  try {
    // safe-mode убирает неприличные и оскорбительные шутки
    const url = "https://v2.jokeapi.dev/joke/" + categorySelect.value + "?safe-mode";
    const response = await fetch(url);
    if (!response.ok) throw new Error("Ошибка сервера");
    const data = await response.json();
    if (data.error) throw new Error(data.message);

    // Шутки бывают двух типов
    if (data.type === "single") {
      setup.textContent = data.joke;          // одна фраза
    } else {
      setup.textContent = data.setup;         // вопрос
      delivery.textContent = data.delivery;   // ответ
    }
  } catch (error) {
    setup.textContent = "Не удалось загрузить шутку";
    console.error(error);
  } finally {
    button.disabled = false; // выполнится и при успехе, и при ошибке
  }
}

button.addEventListener("click", getJoke);

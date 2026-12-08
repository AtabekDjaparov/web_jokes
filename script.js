const categorySelect = document.getElementById("category");
const setup = document.getElementById("setup");
const delivery = document.getElementById("delivery");
const button = document.getElementById("button");

async function getJoke() {
  button.disabled = true;
  setup.textContent = "Loading...";
  delivery.textContent = "";

  try {
    const url =
      "https://v2.jokeapi.dev/joke/" +
      categorySelect.value +
      "?safe-mode";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.message);
    }

    if (data.type === "single") {
      setup.textContent = data.joke;
    } else {
      setup.textContent = data.setup;
      delivery.textContent = data.delivery;
    }
  } catch (error) {
    setup.textContent = "Sorry, the joke could not be loaded. Please try again.";
    console.error(error);
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", getJoke);
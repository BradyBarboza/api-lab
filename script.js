const apiUrl = "https://rickandmortyapi.com/api/character";
const characterList = document.querySelector("#character-list");
const message = document.querySelector("#message");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search");
const searchButton = searchForm.querySelector('button[type="submit"]');
const resetButton = document.querySelector("#reset-button");
const retryButton = document.querySelector("#retry-button");
let currentSearch = "";

// Request characters from the API and display the JSON results.
async function loadCharacters(name) {
  currentSearch = name;
  characterList.textContent = "";
  characterList.setAttribute("aria-busy", "true");
  message.textContent = "Loading characters…";
  retryButton.hidden = true;
  searchButton.disabled = true;
  resetButton.disabled = true;

  try {
    // encodeURIComponent makes names safe to include in the URL.
    const response = await fetch(apiUrl + "?name=" + encodeURIComponent(name));

    if (response.status === 404) {
      message.textContent = 'No characters found for "' + name + '". Try another name.';
      return;
    }

    if (!response.ok) {
      throw new Error("The API request failed.");
    }

    const data = await response.json();
    data.results.forEach(function (character) {
      displayCharacter(character);
    });

    message.textContent = "Showing " + data.results.length + " of " + data.info.count + " matching characters (first page).";
  } catch (error) {
    message.textContent = "Could not load the characters. Check your internet connection and try again.";
    retryButton.hidden = false;
  } finally {
    characterList.setAttribute("aria-busy", "false");
    searchButton.disabled = false;
    resetButton.disabled = false;
  }
}

// Use textContent so API text is treated as text, rather than HTML.
function displayCharacter(character) {
  const card = document.createElement("li");
  card.className = "character-card";

  const image = document.createElement("img");
  image.src = character.image;
  image.alt = character.name;
  image.width = 300;
  image.height = 300;
  image.loading = "lazy";

  const details = document.createElement("div");
  details.className = "character-details";

  const name = document.createElement("h3");
  name.textContent = character.name;

  const description = document.createElement("p");
  description.textContent = character.species + " · " + character.status;

  const location = document.createElement("p");
  location.className = "location";
  location.textContent = "Last seen: " + character.location.name;

  details.append(name, description, location);
  card.append(image, details);
  characterList.append(card);
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  loadCharacters(searchInput.value.trim());
});

resetButton.addEventListener("click", function () {
  searchInput.value = "";
  loadCharacters("");
});

retryButton.addEventListener("click", function () {
  loadCharacters(currentSearch);
});

// Make the first API call when the page opens.
loadCharacters("");

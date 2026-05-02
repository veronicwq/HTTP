
const form = document.getElementById("search-form");
const input = document.getElementById("query");
const results = document.getElementById("results");

const fetchCountries = async (name) => {
  const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);

  if (!response.ok) {
    throw new Error("No results");
  }

  return await response.json();
};


const createCountryCard = (country) => {
  return `
    <div class="card">
      <h3>${country.name.common}</h3>
      <p>🌍 Region: ${country.region}</p>
      <p>👥 Population: ${country.population}</p>
      <img src="${country.flags.svg}" width="100">
    </div>
  `;
};


const renderResults = (data) => {
  results.innerHTML = data.map(createCountryCard).join("");
};


const showError = (message) => {
  PNotify.alert({
    text: message,
    type: "error",
  });
};

const showSuccess = (message) => {
  PNotify.alert({
    text: message,
    type: "success",
  });
};


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const query = input.value.trim();

  if (!query) {
    showError("Введи назву країни");
    return;
  }

  results.innerHTML = "Loading...";

  try {
    const data = await fetchCountries(query);

    renderResults(data);
    showSuccess(`Знайдено ${data.length} результат(ів)`);
  } catch (error) {
    results.innerHTML = "";
    showError("Країну не знайдено");
  }
});

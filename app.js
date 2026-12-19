const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("results");

const API_BASE = "https://api.restcountries.com/countries/v5";
const API_KEY = "rc_live_09c266ded86d4e7c84856461d599fc00"

async function fetchCountries(query) {
  const url = `${API_BASE}?q=${encodeURIComponent(query)}`;

  statusEl.textContent = "Mencari....";
  resultEl.innerHTML = "";

  try{
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${API_KEY}`
      }
    });
    if (!response.ok){
      const errorBody = await response.json().catch(() => null);
      console.error("Respons error dari server:", response.status, errorBody);
      statusEl.textContent = `Gagal memuat data (HTTP ${response.status}). Cek console.`
      return;
    }
    const json = await response.json();
    const countries = json.data?.objects || [];

    console.log("Respons:", json);
    console.log("Daftar negara:", countries);

    if (countries.length === 0){
      statusEl.textContent = "Negara tidak ditemukan.";
      return;
    }
    renderCountries(countries);
    statusEl.textContent = `Ditemukan ${countries.length} negara. Cek tab Console untuk melihat datanya.`;
  }
  catch (error){
    console.error("Gagal mengambil data:", error);
    statusEl.textContent = "Terjadi kesalahan jaringan. Coba lagi.";
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const query = searchInput.value.trim();

  if (!query) {
    statusEl.textContent = "Masukkan nama negara terlebih dahulu.";
    return;
  }

  fetchCountries(query);
});

function formatCapital(country){
  const firstCapital = country.capitals?.[0];
  if (!firstCapital){
    return "Tidak ada";
  }
  return typeof firstCapital === "string" ? firstCapital : firstCapital.name || "Tidak ada";
}

function formatPopulation(country){
  const pop = 
    typeof country.population === "number"
      ? country.population
      : country.population?.total ?? country.populatio?.value;
  
      return typeof pop === "number" ? pop.toLocaleString("id-ID") : "Tidak ada";
}

function createInfoLIne(label, value){
  const p = document.createElement("p");
  p.className = "country-card__info";
  p.textContent = `${label}: `;

  const span = document.createElement("span");
  span.textContent = value;
  p.appendChild(span);

  return p;
}

function renderCountries(countries){
  resultEl.innerHTML = "";

  countries.forEach((country) => {
    const name = country.names?.common || "Tanpa nama";
    const alpha2 = country.codes?.alpha_2?.toLowerCase();
    const region = country.region || "Tidak ada";

    const card = document.createElement("article");
    card.className = "country-card";

    if (alpha2){
      const img = document.createElement("img");
      img.className = "country-card__flag";
      img.src = `https://flags.restcountries.com/v5/w320/${alpha2}.png`;
      img.alt = `Bendera ${name}`;
      img.loading = "lazy";
      card.appendChild(img);
    }

    const body = document.createElement("div");
    body.className = "country-card__body";

    const title = document.createElement("h2");
    title.className = "country-card__name";
    title.textContent = name;

    body.appendChild(title);
    body.appendChild(createInfoLIne("Ibu kota", formatCapital(country)));
    body.appendChild(createInfoLIne("Populasi", formatPopulation(country)));
    body.appendChild(createInfoLIne("Region", region));

    card.appendChild(body);
    resultEl.appendChild(card);
  });
}
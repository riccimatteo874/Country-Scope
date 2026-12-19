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
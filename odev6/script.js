const TEMA_ANAHTARI = "odev6-tema";
const kok = document.documentElement;
const temaDugmesi = document.querySelector(".tema-dugme");

function kayitliTemayiOku() {
  try {
    return localStorage.getItem(TEMA_ANAHTARI);
  } catch (hata) {
    return null;
  }
}

function temayiKaydet(tema) {
  try {
    localStorage.setItem(TEMA_ANAHTARI, tema);
    return true;
  } catch (hata) {
    return false;
  }
}

function temayiUygula(tema) {
  kok.dataset.tema = tema;

  let hedefTema = "Aydınlık";
  let simdikiTema = "karanlık";
  if (tema === "aydinlik") {
    hedefTema = "Karanlık";
    simdikiTema = "aydınlık";
  }

  temaDugmesi.textContent = hedefTema + " temaya geç";
  temaDugmesi.setAttribute(
    "aria-label",
    hedefTema + " temaya geç (şu an " + simdikiTema + " tema)"
  );
}

let baslangicTemasi = "karanlik";
if (kayitliTemayiOku() === "aydinlik") {
  baslangicTemasi = "aydinlik";
}
temayiUygula(baslangicTemasi);

temaDugmesi.addEventListener("click", function () {
  let yeniTema = "aydinlik";
  if (kok.dataset.tema === "aydinlik") {
    yeniTema = "karanlik";
  }
  temayiUygula(yeniTema);
  temayiKaydet(yeniTema);
});

temaDugmesi.hidden = false;

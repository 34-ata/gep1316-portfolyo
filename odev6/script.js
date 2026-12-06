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

const iletisimFormu = document.querySelector(".form");
const adAlani = document.querySelector("#ad");
const epostaAlani = document.querySelector("#eposta");
const mesajAlani = document.querySelector("#mesaj");
const formAlanlari = [adAlani, epostaAlani, mesajAlani];
const EPOSTA_BICIMI = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

function hataMesajiBul(alan) {
  const deger = alan.value.trim();

  if (alan === adAlani && deger === "") {
    return "Lütfen adınızı yazın.";
  }
  if (alan === epostaAlani && deger === "") {
    return "Lütfen e-posta adresinizi yazın, örneğin ad@ornek.com.";
  }
  if (alan === epostaAlani && !EPOSTA_BICIMI.test(deger)) {
    return "E-posta adresi eksik görünüyor. Lütfen @ işaretinden sonra alan adıyla birlikte, ad@ornek.com biçiminde yazın.";
  }
  if (alan === mesajAlani && deger === "") {
    return "Lütfen bana iletmek istediğiniz mesajı yazın.";
  }
  return "";
}

function hataGoster(alan, mesaj) {
  const hataKutusu = document.getElementById(alan.id + "-hata");
  hataKutusu.textContent = mesaj;
  hataKutusu.hidden = false;
  alan.setAttribute("aria-invalid", "true");
  alan.setAttribute("aria-describedby", hataKutusu.id);
}

function hatayiTemizle(alan) {
  const hataKutusu = document.getElementById(alan.id + "-hata");
  hataKutusu.textContent = "";
  hataKutusu.hidden = true;
  alan.removeAttribute("aria-invalid");
  alan.removeAttribute("aria-describedby");
}

function formuDenetle(olay) {
  let ilkHataliAlan = null;

  for (const alan of formAlanlari) {
    const mesaj = hataMesajiBul(alan);
    if (mesaj === "") {
      hatayiTemizle(alan);
    } else {
      hataGoster(alan, mesaj);
      if (ilkHataliAlan === null) {
        ilkHataliAlan = alan;
      }
    }
  }

  if (ilkHataliAlan !== null) {
    olay.preventDefault();
    ilkHataliAlan.focus();
  }
}

iletisimFormu.noValidate = true;
iletisimFormu.addEventListener("submit", formuDenetle);

for (const alan of formAlanlari) {
  alan.addEventListener("input", function () {
    if (alan.getAttribute("aria-invalid") === "true") {
      hatayiTemizle(alan);
    }
  });
}

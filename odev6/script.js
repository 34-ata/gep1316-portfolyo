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

const sozler = [
  {
    soz: "Fiyat, ödediğin şeydir; değer, aldığın şey.",
    yazar: "Warren Buffett (Ben Graham'dan aktararak)",
    kaynak: "Berkshire Hathaway 2008 Hissedar Mektubu"
  },
  {
    soz: "Başkaları açgözlüyken korkmaya, başkaları korkarken açgözlü olmaya çalışıyoruz.",
    yazar: "Warren Buffett",
    kaynak: "Berkshire Hathaway 1986 Hissedar Mektubu"
  },
  {
    soz: "Zorluk, yeni fikirler geliştirmekte değil, eskilerinden kurtulmaktadır.",
    yazar: "John Maynard Keynes",
    kaynak: "İstihdam, Faiz ve Paranın Genel Teorisi, Önsöz (1936)"
  },
  {
    soz: "Ekonominin tuhaf görevi, insanlara tasarlayabileceklerini sandıkları şeyler hakkında aslında ne kadar az şey bildiklerini göstermektir.",
    yazar: "Friedrich A. Hayek",
    kaynak: "The Fatal Conceit (1988)"
  },
  {
    soz: "Geleceği tahmin etmenin en iyi yolu, onu icat etmektir.",
    yazar: "Alan Kay",
    kaynak: "Xerox PARC (1971)"
  }
];

const sozMetni = document.querySelector("#soz-metni");
const sozYazari = document.querySelector("#soz-yazari");
const sozKaynagi = document.querySelector("#soz-kaynagi");
const sozDugmesi = document.querySelector(".soz-dugme");
let gosterilenSozSirasi = 0;

function yeniSozSirasiSec(oncekiSira) {
  let yeniSira = Math.floor(Math.random() * (sozler.length - 1));
  if (yeniSira >= oncekiSira) {
    yeniSira = yeniSira + 1;
  }
  return yeniSira;
}

function soziGoster(sira) {
  const secilenSoz = sozler[sira];
  sozMetni.textContent = secilenSoz.soz;
  sozYazari.textContent = secilenSoz.yazar;
  sozKaynagi.textContent = secilenSoz.kaynak;
  gosterilenSozSirasi = sira;
}

soziGoster(Math.floor(Math.random() * sozler.length));

sozDugmesi.addEventListener("click", function () {
  soziGoster(yeniSozSirasiSec(gosterilenSozSirasi));
});

sozDugmesi.hidden = false;

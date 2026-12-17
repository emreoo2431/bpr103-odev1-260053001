import { kaydet, oku } from "./depolama.js";

const form = document.querySelector(".rezervasyon-formu");
const hataListesi = document.querySelector(".hata-listesi");
const basariMesaji = document.querySelector(".basari-mesaji");
const notAlani = document.querySelector("#not-alani");
const sayac = document.querySelector(".sayac");
const talepListesi = document.querySelector(".talep-listesi");

const EN_FAZLA_NOT = 200;
const GOSTERILECEK_TALEP = 5;

let talepler = oku("talepler", []);

// "2026-12-20" -> "20.12.2026"
function tarihiCevir(tarih) {
  const parcalar = tarih.split("-");
  return parcalar[2] + "." + parcalar[1] + "." + parcalar[0];
}

function bugununTarihi() {
  const bugun = new Date();
  const ay = String(bugun.getMonth() + 1).padStart(2, "0");
  const gun = String(bugun.getDate()).padStart(2, "0");
  return bugun.getFullYear() + "-" + ay + "-" + gun;
}

// Not alanı sayacı: "37 / 200"
notAlani.addEventListener("input", function () {
  sayac.textContent = notAlani.value.length + " / " + EN_FAZLA_NOT;
});

// Formu kontrol eder, hata mesajlarını dizi olarak döndürür.
function formuKontrolEt(veri) {
  const hatalar = [];

  if (veri.adSoyad.length < 3) {
    hatalar.push({ alan: "ad-soyad", mesaj: "Ad soyad en az 3 karakter olmalı." });
  }

  const epostaKalibi = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!epostaKalibi.test(veri.eposta)) {
    hatalar.push({ alan: "eposta", mesaj: "Geçerli bir e-posta adresi yazın." });
  }

  if (veri.tarih === "") {
    hatalar.push({ alan: "tarih", mesaj: "Bir tarih seçin." });
  } else if (veri.tarih < bugununTarihi()) {
    hatalar.push({ alan: "tarih", mesaj: "Geçmiş bir tarih seçilemez." });
  }

  if (!Number.isInteger(veri.kisiSayisi) || veri.kisiSayisi < 1 || veri.kisiSayisi > 12) {
    hatalar.push({ alan: "kisi-sayisi", mesaj: "Kişi sayısı 1 ile 12 arasında olmalı." });
  }

  if (veri.not.length > EN_FAZLA_NOT) {
    hatalar.push({ alan: "not-alani", mesaj: "Not en fazla 200 karakter olabilir." });
  }

  if (!veri.onay) {
    hatalar.push({ alan: "onay", mesaj: "Onay kutusunu işaretleyin." });
  }

  return hatalar;
}

function hatalariGoster(hatalar) {
  hataListesi.textContent = "";
  form.querySelectorAll(".hatali").forEach(function (alan) {
    alan.classList.remove("hatali");
  });

  hatalar.forEach(function (hata) {
    const satir = document.createElement("li");
    satir.textContent = hata.mesaj;
    hataListesi.append(satir);
    document.getElementById(hata.alan).classList.add("hatali");
  });
}

function talepleriCiz() {
  talepListesi.textContent = "";

  if (talepler.length === 0) {
    const bos = document.createElement("li");
    bos.textContent = "Henüz bir talebiniz yok.";
    talepListesi.append(bos);
    return;
  }

  // En yeni talep en üstte, en fazla 5 tane
  const sonTalepler = talepler.slice(-GOSTERILECEK_TALEP).reverse();

  sonTalepler.forEach(function (talep) {
    const satir = document.createElement("li");

    const yazi = document.createElement("span");
    yazi.textContent = tarihiCevir(talep.tarih) + " · " + talep.kisiSayisi + " kişi · " + talep.adSoyad;

    const iptal = document.createElement("button");
    iptal.type = "button";
    iptal.textContent = "İptal et";
    iptal.dataset.id = talep.id;

    satir.append(yazi, iptal);
    talepListesi.append(satir);
  });
}

form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  basariMesaji.textContent = "";

  const veri = {
    adSoyad: form.adSoyad.value.trim(),
    eposta: form.eposta.value.trim(),
    tarih: form.tarih.value,
    kisiSayisi: Number(form.kisiSayisi.value),
    not: form.not.value.trim(),
    onay: form.onay.checked
  };

  const hatalar = formuKontrolEt(veri);
  hatalariGoster(hatalar);

  if (hatalar.length > 0) {
    return;
  }

  basariMesaji.textContent = "Sayın " + veri.adSoyad + ", " + tarihiCevir(veri.tarih)
    + " tarihi için " + veri.kisiSayisi + " kişilik masa talebiniz alındı.";

  talepler.push({
    id: Date.now(),
    adSoyad: veri.adSoyad,
    tarih: veri.tarih,
    kisiSayisi: veri.kisiSayisi
  });
  kaydet("talepler", talepler);
  talepleriCiz();

  form.reset();
  sayac.textContent = "0 / " + EN_FAZLA_NOT;
});

// İptal et düğmeleri sonradan çizildiği için tıklamayı listeye bağlıyoruz.
talepListesi.addEventListener("click", function (olay) {
  const buton = olay.target.closest("button");
  if (!buton) {
    return;
  }

  const id = Number(buton.dataset.id);
  talepler = talepler.filter(function (talep) {
    return talep.id !== id;
  });
  kaydet("talepler", talepler);
  talepleriCiz();
});

talepleriCiz();

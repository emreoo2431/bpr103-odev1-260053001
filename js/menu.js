import { menuVerisi } from "./menuVerisi.js";
import { menuyuCiz, ozetiYaz, sepetiCiz } from "./menuEkrani.js";
import {
  sepetiGetir, sepeteEkle, adetAzalt, urunuCikar,
  sepetiBosalt, urunuBul, toplamTutar
} from "./sepet.js";
import { kaydet, oku } from "./depolama.js";
import { sepetSayisiniGuncelle } from "./ortak.js";

// Sayfadaki öğeler
const urunKutusu = document.querySelector(".urunler");
const ozet = document.querySelector(".ozet");
const filtreButonlari = document.querySelectorAll(".filtre-butonu");
const vejetaryenButonu = document.querySelector(".vejetaryen-butonu");
const aramaKutusu = document.querySelector(".arama-kutusu");
const sepetListesi = document.querySelector(".sepet-listesi");
const sepetToplami = document.querySelector(".sepet-toplam");
const sepetUyarisi = document.querySelector(".sepet-uyari");
const bosaltButonu = document.querySelector(".sepeti-bosalt");

// Filtrelerin o anki durumu
let seciliKategori = oku("kategori", "tumu");
let sadeceVejetaryen = false;
let aramaMetni = "";

// Üç filtre birlikte uygulanır
function filtrele() {
  const sonuc = menuVerisi.filter(function (urun) {
    const kategoriUygun = seciliKategori === "tumu" || urun.kategori === seciliKategori;
    const vejetaryenUygun = !sadeceVejetaryen || urun.vejetaryen;
    const aramaUygun = urun.ad.toLocaleLowerCase("tr").includes(aramaMetni);
    return kategoriUygun && vejetaryenUygun && aramaUygun;
  });

  menuyuCiz(sonuc, urunKutusu);
  ozetiYaz(sonuc, ozet);

  filtreButonlari.forEach(function (buton) {
    buton.classList.toggle("secili", buton.dataset.kategori === seciliKategori);
  });
}

function sepetiYenile() {
  sepetiCiz(sepetiGetir(), sepetListesi, sepetToplami, toplamTutar(), urunuBul);
  sepetSayisiniGuncelle();
}

// Kategori butonları
filtreButonlari.forEach(function (buton) {
  buton.addEventListener("click", function () {
    seciliKategori = buton.dataset.kategori;
    kaydet("kategori", seciliKategori);
    filtrele();
  });
});

// Vejetaryen butonu açılıp kapanır
vejetaryenButonu.addEventListener("click", function () {
  sadeceVejetaryen = !sadeceVejetaryen;
  vejetaryenButonu.classList.toggle("secili", sadeceVejetaryen);
  filtrele();
});

// Her harf yazıldığında arama yenilenir
aramaKutusu.addEventListener("input", function () {
  aramaMetni = aramaKutusu.value.trim().toLocaleLowerCase("tr");
  filtrele();
});

// "Sepete ekle" butonları sonradan çizildiği için olay kutuya bağlanır
urunKutusu.addEventListener("click", function (olay) {
  const buton = olay.target.closest("button");
  if (!buton) {
    return;
  }

  const eklendi = sepeteEkle(Number(buton.dataset.id));
  if (eklendi) {
    sepetUyarisi.textContent = "";
  } else {
    sepetUyarisi.textContent = "Bir üründen en fazla 10 adet alabilirsiniz.";
  }
  sepetiYenile();
});

// Sepetteki −, + ve Çıkar butonları
sepetListesi.addEventListener("click", function (olay) {
  const buton = olay.target.closest("button");
  if (!buton) {
    return;
  }

  const id = Number(buton.dataset.id);
  sepetUyarisi.textContent = "";

  if (buton.dataset.islem === "arttir") {
    if (!sepeteEkle(id)) {
      sepetUyarisi.textContent = "Bir üründen en fazla 10 adet alabilirsiniz.";
    }
  } else if (buton.dataset.islem === "azalt") {
    adetAzalt(id);
  } else if (buton.dataset.islem === "cikar") {
    urunuCikar(id);
  }
  sepetiYenile();
});

bosaltButonu.addEventListener("click", function () {
  sepetiBosalt();
  sepetUyarisi.textContent = "";
  sepetiYenile();
});

// Sayfa ilk açıldığında
filtrele();
sepetiYenile();

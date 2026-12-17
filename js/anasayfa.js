import { menuVerisi } from "./menuVerisi.js";

// "Açık mıyız?" rozeti
const rozet = document.querySelector(".rozet");
const saat = new Date().getHours();

if (saat >= 8 && saat < 23) {
  rozet.textContent = "Şu an açığız";
  rozet.classList.add("acik-rozet");
} else {
  rozet.textContent = "Şu an kapalıyız · 08.00'de açılıyoruz";
  rozet.classList.add("kapali-rozet");
}

// Ana sayfadaki küçük ürün kartı (sepet düğmesi yok)
function kucukKart(urun) {
  const kart = document.createElement("article");
  kart.classList.add("kart");

  const resim = document.createElement("img");
  resim.src = urun.gorsel;
  resim.alt = urun.ad;

  const baslik = document.createElement("h3");
  baslik.textContent = urun.ad;

  const aciklama = document.createElement("p");
  aciklama.textContent = urun.aciklama;

  const fiyat = document.createElement("p");
  fiyat.classList.add("fiyat");
  fiyat.textContent = urun.fiyat + " TL";

  kart.append(resim, baslik, aciklama, fiyat);
  return kart;
}

// Günün önerisi: rastgele ürün, "Başka öner" öncekinden farklısını seçer
const oneriKutusu = document.querySelector(".oneri-kutusu");
const baskaOner = document.querySelector(".baska-oner");
let oncekiIndeks = -1;

function oneriGoster() {
  let indeks = Math.floor(Math.random() * menuVerisi.length);
  while (indeks === oncekiIndeks) {
    indeks = Math.floor(Math.random() * menuVerisi.length);
  }
  oncekiIndeks = indeks;

  oneriKutusu.textContent = "";
  oneriKutusu.append(kucukKart(menuVerisi[indeks]));
}

baskaOner.addEventListener("click", oneriGoster);
oneriGoster();

// Öne çıkanlar: yeni: true olan ürünler
const oneCikanlar = document.querySelector(".one-cikanlar");
const yeniUrunler = menuVerisi.filter(function (urun) {
  return urun.yeni;
});

yeniUrunler.forEach(function (urun) {
  oneCikanlar.append(kucukKart(urun));
});

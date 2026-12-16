import { oku } from "./depolama.js";

// Kimlik satırı konsola yazdırılır
console.log("BPR103 Ödev 1 | Yunus Emre Unğan | 260053001");

const temaButonu = document.querySelector(".tema-butonu");

function temayiUygula(tema) {
  if (tema === "koyu") {
    document.body.classList.add("koyu");
    temaButonu.textContent = "Açık tema";
  } else {
    document.body.classList.remove("koyu");
    temaButonu.textContent = "Koyu tema";
  }
}

temaButonu.addEventListener("click", function () {
  let yeniTema = "koyu";
  if (document.body.classList.contains("koyu")) {
    yeniTema = "acik";
  }
  localStorage.setItem("tema", yeniTema);
  temayiUygula(yeniTema);
});

temayiUygula(localStorage.getItem("tema"));

const menuButonu = document.querySelector(".menu-butonu");
const menu = document.querySelector("nav");

menuButonu.addEventListener("click", function () {
  menu.classList.toggle("acik");
});

// Üst menüde "Menü (3)" gibi sepetteki ürün sayısı gösterilir
export function sepetSayisiniGuncelle() {
  const sepet = oku("sepet", []);
  let adet = 0;
  sepet.forEach(function (kalem) {
    adet = adet + kalem.adet;
  });

  const menuBaglantisi = document.querySelector('nav a[href="menu.html"]');
  menuBaglantisi.textContent = "Menü (" + adet + ")";
}

sepetSayisiniGuncelle();

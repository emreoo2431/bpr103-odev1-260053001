export function kartOlustur(urun) {
  const kart = document.createElement("article");
  kart.classList.add("urun-karti");

  const baslik = document.createElement("h2");
  baslik.textContent = urun.ad;

  const aciklama = document.createElement("p");
  aciklama.textContent = urun.aciklama;

  const fiyat = document.createElement("p");
  fiyat.classList.add("fiyat");
  fiyat.textContent = urun.fiyat + " TL";

  const buton = document.createElement("button");
  buton.type = "button";
  buton.classList.add("buton");
  buton.textContent = "Sepete ekle";
  buton.dataset.id = urun.id;

  kart.append(baslik, aciklama, fiyat, buton);
  return kart;
}

export function menuyuCiz(urunler, kutu) {
  kutu.textContent = "";
  urunler.forEach(function (urun) {
    kutu.append(kartOlustur(urun));
  });
}

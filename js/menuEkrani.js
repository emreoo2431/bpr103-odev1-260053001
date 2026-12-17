export function kartOlustur(urun) {
  const kart = document.createElement("article");
  kart.classList.add("urun-karti");

  const resim = document.createElement("img");
  resim.src = urun.gorsel;
  resim.alt = urun.ad;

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

  kart.append(resim, baslik, aciklama, fiyat, buton);
  return kart;
}

export function menuyuCiz(urunler, kutu) {
  kutu.textContent = "";
  urunler.forEach(function (urun) {
    kutu.append(kartOlustur(urun));
  });
}

// Örnek: "7 ürün gösteriliyor · En uygun: Türk kahvesi (60 TL)"
export function ozetiYaz(urunler, ozet) {
  if (urunler.length === 0) {
    ozet.textContent = "Aradığınız özelliklerde ürün bulunamadı";
    return;
  }

  let enUygun = urunler[0];
  urunler.forEach(function (urun) {
    if (urun.fiyat < enUygun.fiyat) {
      enUygun = urun;
    }
  });

  ozet.textContent = urunler.length + " ürün gösteriliyor · En uygun: "
    + enUygun.ad + " (" + enUygun.fiyat + " TL)";
}

function sepetButonu(yazi, islem, id) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.textContent = yazi;
  buton.dataset.islem = islem;
  buton.dataset.id = id;
  return buton;
}

export function sepetiCiz(sepet, liste, toplamYazi, toplam, urunuBul) {
  liste.textContent = "";

  if (sepet.length === 0) {
    const bos = document.createElement("li");
    bos.textContent = "Sepetiniz boş.";
    liste.append(bos);
  }

  sepet.forEach(function (kalem) {
    const urun = urunuBul(kalem.id);
    const satir = document.createElement("li");

    const ad = document.createElement("span");
    ad.textContent = urun.ad + " × " + kalem.adet + " = " + urun.fiyat * kalem.adet + " TL";

    satir.append(
      ad,
      sepetButonu("−", "azalt", kalem.id),
      sepetButonu("+", "arttir", kalem.id),
      sepetButonu("Çıkar", "cikar", kalem.id)
    );
    liste.append(satir);
  });

  toplamYazi.textContent = "Toplam: " + toplam + " TL";
}

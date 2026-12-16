import { menuVerisi } from "./menuVerisi.js";
import { kaydet, oku } from "./depolama.js";

const EN_FAZLA_ADET = 10;

// Sepet, { id, adet } nesnelerinden oluşan bir dizidir
let sepet = oku("sepet", []);

export function sepetiGetir() {
  return sepet;
}

// Ürün eklenemezse (10 adet sınırı) false döner
export function sepeteEkle(id) {
  const kalem = sepet.find(function (k) {
    return k.id === id;
  });

  if (kalem) {
    if (kalem.adet >= EN_FAZLA_ADET) {
      return false;
    }
    kalem.adet = kalem.adet + 1;
  } else {
    sepet.push({ id: id, adet: 1 });
  }

  kaydet("sepet", sepet);
  return true;
}

export function adetAzalt(id) {
  const kalem = sepet.find(function (k) {
    return k.id === id;
  });
  kalem.adet = kalem.adet - 1;

  if (kalem.adet === 0) {
    urunuCikar(id);
  } else {
    kaydet("sepet", sepet);
  }
}

export function urunuCikar(id) {
  sepet = sepet.filter(function (k) {
    return k.id !== id;
  });
  kaydet("sepet", sepet);
}

export function sepetiBosalt() {
  sepet = [];
  kaydet("sepet", sepet);
}

export function urunuBul(id) {
  return menuVerisi.find(function (urun) {
    return urun.id === id;
  });
}

export function toplamTutar() {
  let toplam = 0;
  sepet.forEach(function (kalem) {
    toplam = toplam + urunuBul(kalem.id).fiyat * kalem.adet;
  });
  return toplam;
}

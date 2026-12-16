// localStorage yalnızca metin saklar; diziler JSON'a çevrilerek kaydedilir
export function kaydet(anahtar, deger) {
  localStorage.setItem(anahtar, JSON.stringify(deger));
}

export function oku(anahtar, varsayilan) {
  const veri = localStorage.getItem(anahtar);
  if (veri === null) {
    return varsayilan;
  }
  return JSON.parse(veri);
}

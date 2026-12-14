const rozet = document.querySelector(".rozet");
const saat = new Date().getHours();

if (saat >= 8 && saat < 23) {
  rozet.textContent = "Şu an açığız";
  rozet.classList.add("acik-rozet");
} else {
  rozet.textContent = "Şu an kapalıyız · 08.00'de açılıyoruz";
  rozet.classList.add("kapali-rozet");
}

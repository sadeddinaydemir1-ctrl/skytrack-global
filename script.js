let aktifFiltre = "tum";

function saatiGuncelle() {
  const simdi = new Date();

  const tarihSaat = simdi.toLocaleString("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const liveTime = document.getElementById("liveTime");
  const lastUpdate = document.getElementById("lastUpdate");
  const boardUpdate = document.getElementById("boardUpdate");

  if (liveTime) liveTime.innerText = tarihSaat;
  if (lastUpdate) lastUpdate.innerText = simdi.toLocaleTimeString("tr-TR");
  if (boardUpdate) boardUpdate.innerText = simdi.toLocaleTimeString("tr-TR");
}

setInterval(saatiGuncelle, 1000);
saatiGuncelle();

function menuAcKapat() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("active");
}

function ayarPaneliAcKapat() {
  const panel = document.getElementById("settingsPanel");
  panel.classList.toggle("active");
}

function temaDegistir(tema) {
  if (tema === "light") {
    document.body.classList.add("light-theme");
  } else {
    document.body.classList.remove("light-theme");
  }
}

function arkaPlanDegistir(secim) {
  document.body.classList.remove("bg-black", "bg-purple");

  if (secim === "black") {
    document.body.classList.add("bg-black");
  }

  if (secim === "purple") {
    document.body.classList.add("bg-purple");
  }
}

function vurguDegistir(renk) {
  document.body.classList.remove("accent-green", "accent-orange");

  if (renk === "green") {
    document.body.classList.add("accent-green");
  }

  if (renk === "orange") {
    document.body.classList.add("accent-orange");
  }
}

function yaziBoyutuDegistir(boyut) {
  if (boyut === "large") {
    document.body.classList.add("large-text");
  } else {
    document.body.classList.remove("large-text");
  }
}

function kartStiliDegistir(stil) {
  if (stil === "glass") {
    document.body.classList.add("glass-cards");
  } else {
    document.body.classList.remove("glass-cards");
  }
}

function ayarlariSifirla() {
  document.body.classList.remove(
    "light-theme",
    "bg-black",
    "bg-purple",
    "accent-green",
    "accent-orange",
    "large-text",
    "glass-cards"
  );
}

function filtrele(tip) {
  aktifFiltre = tip;
  ucuslariGoster();
}

function ucusAra() {
  ucuslariGoster();
}

function ucuslariGoster() {
  const aramaKutusu = document.getElementById("aramaKutusu");
  const arama = aramaKutusu.value.toLowerCase();
  const kartlar = document.querySelectorAll(".flight-card");
  const noResult = document.getElementById("noResult");

  let gorunenKartSayisi = 0;

  kartlar.forEach(function(kart) {
    const yazi = kart.innerText.toLowerCase();
    const ucusTipi = kart.getAttribute("data-type");
    const durum = kart.getAttribute("data-status");
    const kita = kart.getAttribute("data-continent");

    const aramaEslesiyor = yazi.includes(arama);

    let filtreEslesiyor = false;

    if (aktifFiltre === "tum") {
      filtreEslesiyor = true;
    } else if (ucusTipi === aktifFiltre) {
      filtreEslesiyor = true;
    } else if (durum === aktifFiltre) {
      filtreEslesiyor = true;
    } else if (kita === aktifFiltre) {
      filtreEslesiyor = true;
    }

    if (aramaEslesiyor && filtreEslesiyor) {
      kart.style.display = "block";
      gorunenKartSayisi++;
    } else {
      kart.style.display = "none";
    }
  });

  if (gorunenKartSayisi === 0) {
    noResult.style.display = "block";
  } else {
    noResult.style.display = "none";
  }
}

function detayGoster(ucusNo, havayolu, rota, kita, terminal, kapi, bagaj, sure, durum, ilerleme) {
  const modal = document.getElementById("flightModal");
  const modalBody = document.getElementById("modalBody");

  modalBody.innerHTML = `
    <p><strong>Uçuş No:</strong> ${ucusNo}</p>
    <p><strong>Havayolu:</strong> ${havayolu}</p>
    <p><strong>Rota:</strong> ${rota}</p>
    <p><strong>Kıta:</strong> ${kita}</p>
    <p><strong>Terminal:</strong> ${terminal}</p>
    <p><strong>Kapı:</strong> ${kapi}</p>
    <p><strong>Bagaj:</strong> ${bagaj}</p>
    <p><strong>Tahmini Süre:</strong> ${sure}</p>
    <p><strong>Durum:</strong> ${durum}</p>
    <p><strong>Uçuş İlerleme:</strong> %${ilerleme}</p>
    <div class="progress-wrap">
      <div class="progress-bar" style="width: ${ilerleme}%"></div>
    </div>
  `;

  modal.classList.add("active");
}

function modalKapat() {
  const modal = document.getElementById("flightModal");
  modal.classList.remove("active");
}

window.onclick = function(event) {
  const modal = document.getElementById("flightModal");

  if (event.target === modal) {
    modalKapat();
  }
};

function bagajSorgula() {
  const input = document.getElementById("bagajInput").value.toUpperCase().trim();
  const sonuc = document.getElementById("bagajSonuc");

  const bagajBilgileri = {
    "TK1907": "TK1907 uçuşuna ait bagajlar 7 numaralı banttan teslim alınacaktır.",
    "XQ7712": "XQ7712 uçuşuna ait bagajlar 4 numaralı banttan teslim alınacaktır.",
    "QR318": "QR318 uçuşuna ait bagajlar 3 numaralı banttan teslim alınacaktır.",
    "EK215": "EK215 uçuşu gecikmeli olduğu için bagaj teslim bilgisi güncellenmektedir.",
    "BA680": "BA680 uçuşuna ait bagajlar 5 numaralı banttan teslim alınacaktır.",
    "AF1390": "AF1390 uçuşuna ait bagajlar 4 numaralı banttan teslim alınacaktır.",
    "SQ391": "SQ391 uçuşuna ait bagajlar 6 numaralı banttan teslim alınacaktır.",
    "LH1298": "LH1298 uçuşuna ait bagajlar 2 numaralı banttan teslim alınacaktır."
  };

  if (bagajBilgileri[input]) {
    sonuc.innerText = bagajBilgileri[input];
  } else {
    sonuc.innerText = "Bu uçuş numarasına ait bagaj bilgisi bulunamadı.";
  }
}

function pnrSorgula() {
  const input = document.getElementById("pnrInput").value.toUpperCase().trim();
  const sonuc = document.getElementById("pnrSonuc");

  const pnrBilgileri = {
    "SKY123": {
      yolcu: "Sadeddin Kaya",
      ucus: "TK1907 İstanbul → New York",
      koltuk: "14A",
      kapi: "A18",
      durum: "Biniş Başladı"
    },
    "FLY456": {
      yolcu: "Ayşe Demir",
      ucus: "AF1390 Paris → İstanbul",
      koltuk: "22C",
      kapi: "A04",
      durum: "Zamanında"
    },
    "AIR789": {
      yolcu: "Mehmet Yılmaz",
      ucus: "EK215 Dubai → Los Angeles",
      koltuk: "8F",
      kapi: "D09",
      durum: "Gecikmeli"
    }
  };

  if (pnrBilgileri[input]) {
    const bilgi = pnrBilgileri[input];

    sonuc.innerHTML = `
      <p><strong>Yolcu:</strong> ${bilgi.yolcu}</p>
      <p><strong>PNR:</strong> ${input}</p>
      <p><strong>Uçuş:</strong> ${bilgi.ucus}</p>
      <p><strong>Koltuk:</strong> ${bilgi.koltuk}</p>
      <p><strong>Kapı:</strong> ${bilgi.kapi}</p>
      <p><strong>Durum:</strong> ${bilgi.durum}</p>
    `;
  } else {
    sonuc.innerText = "Bu PNR koduna ait bilet bilgisi bulunamadı.";
  }
}

function formGonder(event) {
  event.preventDefault();

  const mesaj = document.getElementById("formMesaji");
  mesaj.innerText = "Talebiniz başarıyla alınmıştır. En kısa sürede bilgilendirme yapılacaktır.";

  event.target.reset();
}
/* İLETİŞİM FORMU KISMI*/
document.getElementById('iletisimFormu')?.addEventListener('submit', function (e) {
    e.preventDefault();

    const yeniMesaj = {
        id: Date.now(),
        ad: document.getElementById('ad').value,
        email: document.getElementById('email').value,
        tel: document.getElementById('tel').value,
        mesaj: document.getElementById('mesaj').value,
        tarih: new Date().toLocaleString()
    };

    const mesajlar = JSON.parse(localStorage.getItem('siteMesajlari')) || [];
    mesajlar.push(yeniMesaj);
    localStorage.setItem('siteMesajlari', JSON.stringify(mesajlar));

    alert('Mesajınız kaydedildi!');
    this.reset();
});


/* RANDEVU ALMA KISMI*/
document.getElementById('randevuFormu')?.addEventListener('submit', function (e) {
    e.preventDefault();

    const yeniRandevu = {
        id: Date.now(),
        randevuno: document.getElementById('randevuno').value,
        tel: document.getElementById('tel').value,
        tarih: new Date().toLocaleString()
    };

    const randevular = JSON.parse(localStorage.getItem('randevular')) || [];
    randevular.push(yeniRandevu);
    localStorage.setItem('randevular', JSON.stringify(randevular));

    alert('Randevu alındı!');
    this.reset();
});


/* RANDEVU YÖNETİM PANELİ */
function verileriGetir() {
    const tabloGovde = document.getElementById('randevuListesi');
    if (!tabloGovde) return;

    const randevular = JSON.parse(localStorage.getItem('randevular')) || [];

    tabloGovde.innerHTML = randevular.map(s => `
        <tr>
            <td>${s.randevuno}</td>
            <td>${s.tel}</td>
            <td>${s.tarih}</td>
        </tr>
    `).join('');
}

/* İLETİŞİM FORMU YÖNETİM PANELİ */
function mesajlariGetir() {
    const tabloGovde = document.getElementById('veriListesi');
    if (!tabloGovde) return;

    const mesajlar = JSON.parse(localStorage.getItem('siteMesajlari')) || [];

    tabloGovde.innerHTML = mesajlar.map(m => `
        <tr>
            <td>${m.ad}</td>
            <td>${m.email}</td>
            <td>${m.tel}</td>
            <td>${m.mesaj}</td>
            <td>${m.tarih}</td>
        </tr>
    `).join('');
}


/* 2 TANE DB EKLEME */
document.addEventListener('DOMContentLoaded', function () {
    verileriGetir();
    mesajlariGetir();
});

/* SADECE İLETİŞİM FORMU VERİLERİNİ SİL*/
function verileriSil() {
  if (!confirm("Tüm İletişim Verileri Silinsin Mi?")) return;

  localStorage.removeItem('siteMesajlari');

  mesajlariGetir();
}


/* SADECE RANDEVU VERİLERİNİ SİL */
function randevularisil() {
  if (!confirm("Tüm Randevu Verileri Silinsin Mi?")) return;

  localStorage.removeItem('randevular');

  verileriGetir();
}

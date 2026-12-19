(function () {
  var FAQ = window.FAQ || [];
  var GALERI = window.GALERI || [];
  var PRESTASI = window.PRESTASI || [];
  var KALENDER = window.KALENDER || [];
  var BLN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ===== Tampilan (CSS) =====
  var css = `
    .waktu { max-width: 1000px; margin: 22px auto 0; padding: 0 20px; }
    .waktu-kartu { background: white; border-radius: 12px; box-shadow: 0 4px 14px rgba(0,0,0,.08); padding: 18px 22px; display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
    .waktu-jam { min-width: 200px; text-align: center; }
    .waktu-jam #jamBesar { font-size: 34px; font-weight: bold; color: #1f6b3a; font-variant-numeric: tabular-nums; }
    .waktu-jam .wib { font-size: 13px; color: #778; margin-left: 4px; }
    .waktu-jam #tglMasehi { font-size: 14px; color: #445; margin-top: 2px; }
    .waktu-sholat { flex: 1; min-width: 280px; }
    .sholat-baris { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
    .sholat-item { text-align: center; background: #f7faf8; border-radius: 8px; padding: 9px 4px; }
    .sholat-item b { display: block; font-size: 16px; font-variant-numeric: tabular-nums; }
    .sholat-item span { font-size: 12px; color: #667; }
    .sholat-item.next { background: #1f6b3a; color: white; }
    .sholat-item.next span { color: #d6efe0; }
    .menuju { font-size: 13px; color: #556; margin-top: 10px; text-align: center; }
    .catatan-sholat { font-size: 12px; color: #889; margin-top: 4px; text-align: center; }

    .faq-daftar { max-width: 820px; margin: 0 auto; }
    .faq-daftar details { background: white; border-radius: 10px; margin-bottom: 10px; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
    .faq-daftar summary { padding: 16px 18px; font-weight: bold; cursor: pointer; color: #1f6b3a; font-size: 15px; }
    .faq-daftar details p { padding: 0 18px 16px; margin: 0; line-height: 1.65; color: #445; font-size: 15px; }

    .galeri { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
    .galeri figure { margin: 0; position: relative; cursor: pointer; border-radius: 10px; overflow: hidden; background: #dde6e0; aspect-ratio: 4 / 3; }
    .galeri img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .25s; }
    .galeri figure:hover img { transform: scale(1.05); }
    .galeri figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 22px 10px 8px; color: white; font-size: 13px; background: linear-gradient(transparent, rgba(0,0,0,.7)); }
    #lightbox { position: fixed; inset: 0; background: rgba(0,0,0,.88); display: none; align-items: center; justify-content: center; flex-direction: column; z-index: 50; padding: 20px; }
    #lightbox img { max-width: 92vw; max-height: 78vh; border-radius: 6px; }
    #lightbox p { color: white; margin: 12px 0 0; text-align: center; font-size: 15px; }
    #lightbox button { position: absolute; top: 14px; right: 18px; background: none; border: none; color: white; font-size: 34px; cursor: pointer; }

    .prestasi { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
    .pcard { background: white; border-radius: 12px; padding: 18px; box-shadow: 0 4px 14px rgba(0,0,0,.08); border-top: 5px solid #e0a81e; }
    .pcard .juara { font-weight: bold; color: #b07d00; font-size: 14px; }
    .pcard h3 { margin: 6px 0; font-size: 16px; color: #223; }
    .pcard .nama { font-size: 14px; color: #1f6b3a; font-weight: bold; }
    .pcard .meta { font-size: 13px; color: #778; margin-top: 6px; }

    .kal-wadah { max-width: 820px; margin: 0 auto; }
    .kal-item { display: flex; gap: 14px; background: white; border-radius: 10px; padding: 12px 16px; margin-bottom: 10px; box-shadow: 0 2px 8px rgba(0,0,0,.06); align-items: center; }
    .kal-tgl { min-width: 64px; text-align: center; background: #1f6b3a; color: white; border-radius: 8px; padding: 8px 4px; }
    .kal-tgl b { display: block; font-size: 22px; line-height: 1.1; }
    .kal-tgl span { font-size: 12px; }
    .kal-item.lewat .kal-tgl { background: #9aa8a0; }
    .kal-isi strong { display: block; font-size: 15px; color: #223; }
    .kal-isi small { font-size: 13px; color: #667; }
    .kal-tombol { display: block; margin: 14px auto 0; border: 2px solid #1f6b3a; background: white; color: #1f6b3a; padding: 10px 20px; border-radius: 8px; font-weight: bold; font-size: 14px; cursor: pointer; }
    .kal-kosong { text-align: center; color: #667; padding: 14px; }

    /* Menu menjadi tombol tiga garis di layar yang tidak terlalu lebar */
    @media (max-width: 1100px) {
      .hamburger { display: block; }
      nav { display: none; position: absolute; top: 100%; left: 0; right: 0; background: white; flex-direction: column; gap: 0; box-shadow: 0 6px 10px rgba(0,0,0,.08); }
      nav.buka { display: flex; }
      nav a { padding: 14px 20px; border-top: 1px solid #eee; font-size: 15px; }
    }
    @media (max-width: 560px) {
      .sholat-baris { grid-template-columns: repeat(3, 1fr); }
      .waktu-jam { min-width: 100%; }
    }
  `;
  var gaya = document.createElement("style");
  gaya.textContent = css;
  document.head.appendChild(gaya);

  // ===== Waktu Indonesia Barat (WIB) =====
  function wib() {
    var p = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).formatToParts(new Date());
    var o = {};
    p.forEach(function (x) { o[x.type] = x.value; });
    return { h: parseInt(o.hour, 10) % 24, m: parseInt(o.minute, 10), s: parseInt(o.second, 10) };
  }
  function hariIniISO() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
  }
  function dua(n) { return (n < 10 ? "0" : "") + n; }

  // ===== Jam dan jadwal sholat =====
  var jadwal = null;
  var tanggalMuat = "";
  var kotakWaktu = document.createElement("section");
  kotakWaktu.className = "waktu";
  kotakWaktu.id = "waktu";
  kotakWaktu.innerHTML =
    '<div class="waktu-kartu">' +
      '<div class="waktu-jam"><div><span id="jamBesar">--:--:--</span><span class="wib">WIB</span></div><div id="tglMasehi"></div></div>' +
      '<div class="waktu-sholat">' +
        '<div class="sholat-baris" id="barisSholat"><div class="menuju" style="grid-column:1/-1">Memuat jadwal sholat...</div></div>' +
        '<div class="menuju" id="menujuSholat"></div>' +
        '<div class="catatan-sholat">Jadwal sholat Kota Batam (metode Kemenag RI)</div>' +
      '</div>' +
    '</div>';
  var angka = document.querySelector(".angka");
  if (angka) { angka.parentNode.insertBefore(kotakWaktu, angka.nextSibling); }
  else { document.body.insertBefore(kotakWaktu, document.querySelector(".bagian")); }

  var URUTAN = [["Subuh", false], ["Terbit", true], ["Dzuhur", false], ["Ashar", false], ["Maghrib", false], ["Isya", false]];

  function detik(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 3600 + parseInt(p[1], 10) * 60;
  }

  function berikutnya() {
    var n = wib();
    var sekarang = n.h * 3600 + n.m * 60 + n.s;
    var wajib = ["Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya"];
    for (var i = 0; i < wajib.length; i++) {
      var t = detik(jadwal[wajib[i]]);
      if (t > sekarang) { return { nama: wajib[i], sisa: t - sekarang }; }
    }
    return { nama: "Subuh", sisa: detik(jadwal["Subuh"]) + 86400 - sekarang };
  }

  function gambarSholat() {
    var html = "";
    var b = berikutnya();
    URUTAN.forEach(function (u) {
      var nama = u[0];
      var kelas = "sholat-item" + (nama === b.nama ? " next" : "");
      html += '<div class="' + kelas + '"><b>' + jadwal[nama] + "</b><span>" + nama + "</span></div>";
    });
    document.getElementById("barisSholat").innerHTML = html;
  }

  function tik() {
    var n = wib();
    document.getElementById("jamBesar").textContent = dua(n.h) + ":" + dua(n.m) + ":" + dua(n.s);
    document.getElementById("tglMasehi").textContent = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta", weekday: "long", day: "numeric", month: "long", year: "numeric"
    }).format(new Date());
    if (jadwal) {
      var b = berikutnya();
      var j = Math.floor(b.sisa / 3600);
      var m = Math.floor((b.sisa % 3600) / 60);
      var s = b.sisa % 60;
      var teks = j > 0 ? j + " jam " + m + " menit" : m + " menit " + s + " detik";
      document.getElementById("menujuSholat").textContent = "Menuju " + b.nama + ": " + teks + " lagi";
      if (b.sisa % 60 === 0) { gambarSholat(); }
    }
    if (tanggalMuat && tanggalMuat !== hariIniISO()) { muatSholat(); }
  }

  function pasangJadwal(w) {
    jadwal = w;
    gambarSholat();
    tik();
  }

  function muatSholat() {
    var iso = hariIniISO();
    tanggalMuat = iso;
    var tgl = iso.split("-").reverse().join("-");
    var kunci = "sholat-batam-" + tgl;
    try {
      var simpanan = localStorage.getItem(kunci);
      if (simpanan) { pasangJadwal(JSON.parse(simpanan)); return; }
    } catch (e) {}
    fetch("https://api.aladhan.com/v1/timingsByCity/" + tgl + "?city=Batam&country=Indonesia&method=20")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var t = j.data.timings;
        var w = {
          Subuh: t.Fajr.slice(0, 5), Terbit: t.Sunrise.slice(0, 5), Dzuhur: t.Dhuhr.slice(0, 5),
          Ashar: t.Asr.slice(0, 5), Maghrib: t.Maghrib.slice(0, 5), Isya: t.Isha.slice(0, 5)
        };
        try { localStorage.setItem(kunci, JSON.stringify(w)); } catch (e) {}
        pasangJadwal(w);
      })
      .catch(function () {
        document.getElementById("barisSholat").innerHTML =
          '<div class="menuju" style="grid-column:1/-1">Jadwal sholat belum dapat dimuat.</div>';
      });
  }
  tik();
  setInterval(tik, 1000);
  muatSholat();

  // ===== Bagian-bagian baru, ditaruh sebelum Kontak =====
  var kontak = document.getElementById("kontak");
  var menu = document.getElementById("menu");
  var linkKontak = menu ? menu.querySelector('a[href="#kontak"]') : null;

  function tambahBagian(id, judul, ket, isiHTML, teksMenu) {
    var sec = document.createElement("section");
    sec.className = "bagian";
    sec.id = id;
    sec.innerHTML = "<h2>" + judul + '</h2><p class="ket">' + ket + "</p>" + isiHTML;
    kontak.parentNode.insertBefore(sec, kontak);
    if (menu && linkKontak) {
      var a = document.createElement("a");
      a.href = "#" + id;
      a.textContent = teksMenu;
      a.addEventListener("click", function () { menu.classList.remove("buka"); });
      menu.insertBefore(a, linkKontak);
    }
    return sec;
  }

  // ----- Kalender kegiatan -----
  if (KALENDER.length) {
    var hariIni = hariIniISO();
    var urut = KALENDER.slice().sort(function (a, b) { return a.tanggal < b.tanggal ? -1 : 1; });
    var akan = urut.filter(function (k) { return (k.akhir || k.tanggal) >= hariIni; });
    var lewat = urut.filter(function (k) { return (k.akhir || k.tanggal) < hariIni; }).reverse();

    var tglPendek = function (iso) {
      var p = iso.split("-");
      return parseInt(p[2], 10) + " " + BLN[parseInt(p[1], 10) - 1] + " " + p[0];
    };
    var barisKal = function (k, kelas) {
      var p = k.tanggal.split("-");
      var rentang = (k.akhir && k.akhir !== k.tanggal) ? "s.d. " + tglPendek(k.akhir) : "";
      var kecil = [rentang, k.ket].filter(function (x) { return x; }).join(" | ");
      return '<div class="kal-item ' + kelas + '"><div class="kal-tgl"><b>' + parseInt(p[2], 10) +
        "</b><span>" + BLN[parseInt(p[1], 10) - 1] + " " + p[0] + '</span></div><div class="kal-isi"><strong>' +
        esc(k.judul) + "</strong>" + (kecil ? "<small>" + esc(kecil) + "</small>" : "") + "</div></div>";
    };

    var htmlKal = '<div class="kal-wadah"><div id="kalAkan">' +
      (akan.length ? akan.slice(0, 8).map(function (k) { return barisKal(k, ""); }).join("")
                   : '<div class="kal-kosong">Belum ada kegiatan terdekat.</div>') +
      "</div>" +
      (lewat.length ? '<div id="kalLewat" style="display:none">' + lewat.map(function (k) { return barisKal(k, "lewat"); }).join("") +
                      '</div><button class="kal-tombol" id="kalTombol">Lihat kegiatan yang sudah lewat</button>' : "") +
      "</div>";
    var secKal = tambahBagian("kalender", "Kalender Kegiatan", "Jadwal kegiatan sekolah yang akan datang.", htmlKal, "Kalender");
    var tombolKal = document.getElementById("kalTombol");
    if (tombolKal) {
      tombolKal.addEventListener("click", function () {
        var kotak = document.getElementById("kalLewat");
        var tampil = kotak.style.display === "none";
        kotak.style.display = tampil ? "block" : "none";
        tombolKal.textContent = tampil ? "Sembunyikan kegiatan yang sudah lewat" : "Lihat kegiatan yang sudah lewat";
      });
    }
  }

  // ----- Prestasi siswa -----
  if (PRESTASI.length) {
    var htmlPres = '<div class="prestasi">' + PRESTASI.map(function (p) {
      var meta = [p.jenjang, p.tingkat, p.tahun].filter(function (x) { return x; }).join(" | ");
      return '<div class="pcard"><div class="juara">&#127942; ' + esc(p.juara) + "</div><h3>" + esc(p.lomba) +
        '</h3><div class="nama">' + esc(p.nama) + "</div>" + (meta ? '<div class="meta">' + esc(meta) + "</div>" : "") + "</div>";
    }).join("") + "</div>";
    tambahBagian("prestasi", "Prestasi Siswa", "Kebanggaan kami atas capaian peserta didik.", htmlPres, "Prestasi");
  }

  // ----- Galeri foto kegiatan -----
  if (GALERI.length) {
    var htmlGal = '<div class="galeri">' + GALERI.map(function (g, i) {
      return '<figure data-i="' + i + '"><img loading="lazy" src="' + esc(g.foto) + '" alt="' + esc(g.ket || "Foto kegiatan") +
        '" onerror="this.parentNode.style.display=\'none\'">' + (g.ket ? "<figcaption>" + esc(g.ket) + "</figcaption>" : "") + "</figure>";
    }).join("") + "</div>";
    var secGal = tambahBagian("galeri", "Galeri Kegiatan", "Dokumentasi kegiatan di sekolah kami.", htmlGal, "Galeri");

    var lb = document.createElement("div");
    lb.id = "lightbox";
    lb.innerHTML = '<button aria-label="Tutup">&times;</button><img alt=""><p></p>';
    document.body.appendChild(lb);
    var tutup = function () { lb.style.display = "none"; };
    lb.addEventListener("click", tutup);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { tutup(); } });
    secGal.addEventListener("click", function (e) {
      var f = e.target.closest("figure");
      if (!f) { return; }
      var g = GALERI[parseInt(f.getAttribute("data-i"), 10)];
      lb.querySelector("img").src = g.foto;
      lb.querySelector("p").textContent = g.ket || "";
      lb.style.display = "flex";
    });
  }

  // ----- FAQ -----
  if (FAQ.length) {
    var htmlFaq = '<div class="faq-daftar">' + FAQ.map(function (f) {
      return "<details><summary>" + esc(f.t) + "</summary><p>" + esc(f.j) + "</p></details>";
    }).join("") + "</div>";
    tambahBagian("faq", "Pertanyaan yang Sering Diajukan", "Jawaban singkat untuk pertanyaan orang tua calon murid.", htmlFaq, "FAQ");
  }
})();

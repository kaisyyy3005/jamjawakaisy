function updateClock(){

  const now = new Date();

  // Jam
  let jam = String(now.getHours()).padStart(2,'0');
  let menit = String(now.getMinutes()).padStart(2,'0');
  let detik = String(now.getSeconds()).padStart(2,'0');
  document.getElementById("time").innerHTML = jam + ":" + menit + ":" + detik;

  // Hari & Tanggal
  const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const bulan = ["Januari","Februari","Maret","April","Mei","Juni",
                 "Juli","Agustus","September","Oktober","November","Desember"];
  let namaHari = hari[now.getDay()];
  let tanggal = now.getDate();
  let namaBulan = bulan[now.getMonth()];
  let tahun = now.getFullYear();

  // Weton Jawa (harus sebelum dipakai)
  const pasaran = ["Legi","Pahing","Pon","Wage","Kliwon"];
  let base = new Date("2000-01-01");
  let selisih = Math.floor((now - base) / 86400000);
  let weton = pasaran[selisih % 5];

  // Gabungkan hari + weton + tanggal
  document.getElementById("date").innerHTML =
    namaHari + " " + weton + ", " + tanggal + " " + namaBulan + " " + tahun;

}
setInterval(updateClock,1000);
updateClock();
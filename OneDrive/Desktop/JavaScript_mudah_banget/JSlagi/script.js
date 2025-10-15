const f = document.getElementById("satu");
const a1 = document.getElementById("asuransi1");
const a2 = document.getElementById("asuransi2");
const hasil = document.getElementById("hasil");

a1.style.display = "none";
a2.style.display = "none";

f.addEventListener("submit", (e) => {
  e.preventDefault(); // cegah reload halaman

  const tglLahirUser = document.getElementById("tgl-lahir").value;
  const penghasilanUser = parseInt(document.getElementById("penghasilan").value);

  // Hitung umur
  const today = new Date();
  const birthDate = new Date(tglLahirUser);
  let umur = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    umur--;
  }

  // Reset tampilan
  a1.style.display = "none";
  a2.style.display = "none";

  // Logika kondisi
  if (umur < 20 && penghasilanUser > 7000000) {
    a1.style.display = "block"; // tampilkan 5,10,15 tahun
  } else if (umur < 35 && penghasilanUser > 7000000) {
    a2.style.display = "block"; // tampilkan 5,10 tahun
  }

  // Ambil asuransi yang dipilih
  const asuransi =
    a1.style.display === "block"
      ? a1.value
      : a2.style.display === "block"
      ? a2.value
      : "-";

  // Tampilkan hasil
  hasil.innerHTML = `
    <h3>Hasil Data</h3>
    <p>Umur Anda: <strong>${umur} tahun</strong></p>
    <p>Penghasilan: <strong>Rp ${penghasilanUser.toLocaleString()}</strong></p>
    <p>Durasi Asuransi: <strong>${asuransi}</strong></p>
  `;
});

const form = document.getElementById("form-utama");
const a1 = document.getElementById("asuransi1");
const a2 = document.getElementById("asuransi2");
const containerAsuransi = document.getElementById("pilihan-asuransi");
const btnHasil = document.getElementById("btn-hasil");
const hasil = document.getElementById("hasil");

let umur = 0;
let penghasilanUser = 0;

a1.style.display = "none";
a2.style.display = "none";
containerAsuransi.style.display = "none";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const tglLahirUser = document.getElementById("tgl-lahir").value;
  penghasilanUser = parseInt(document.getElementById("penghasilan").value);

  const today = new Date();
  const birthDate = new Date(tglLahirUser);
  umur = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    umur--;
  }

  a1.style.display = "none";
  a2.style.display = "none";

  if (umur < 20 && penghasilanUser > 7000000) {
    a1.style.display = "block";
    a2.style.display = "none";
    containerAsuransi.style.display = "block";
  } else if (umur < 35 && penghasilanUser > 7000000) {
    a2.style.display = "block";
    a1.style.display = "none";
    containerAsuransi.style.display = "block";
  } else {
    containerAsuransi.style.display = "none";
    hasil.innerHTML = `<p>Tidak ada asuransi yang cocok untuk data Anda.</p>`;
  }
});

btnHasil.addEventListener("click", (e) => {
  e.preventDefault();

  let asuransi;
  if (a1.style.display === "block") {
    asuransi = a1.value;
  } else if (a2.style.display === "block") {
    asuransi = a2.value;
  } else {
    asuransi = "-";
  }

  hasil.innerHTML = `
    <label><b>Hasil Data</b></label>
<li>Umur: <strong>${umur} tahun</strong></li>
<li>Penghasilan: <strong>Rp ${penghasilanUser.toLocaleString()}</strong></li>
<li>Durasi Asuransi: <strong>${asuransi}</strong></li>
  `;
});

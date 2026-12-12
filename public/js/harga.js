// Perhitungan harga di BROWSER, untuk ditampilkan ke pembeli sebelum memesan.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const PAJAK_PERSEN = 0.1; // pajak 10%
const DISKON_MAHASISWA_PERSEN = 0.1; // diskon mahasiswa 10%
const MAKS_DISKON_MAHASISWA = 10000;
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan

// keranjang: [{ id, nama, harga, jumlah }]
function hitungRincianBrowser(keranjang, mahasiswaUmm = false) {
  if (keranjang.length === 0) {
    return { subtotal: 0, diskon: 0, pajak: 0, biaya_layanan: 0, total: 0 };
  }

  const subtotal = keranjang.reduce((jml, item) => jml + item.harga * item.jumlah, 0);
  const diskon = mahasiswaUmm
    ? Math.min(Math.floor(subtotal * DISKON_MAHASISWA_PERSEN), MAKS_DISKON_MAHASISWA)
    : 0;
  const pajak = Math.round((subtotal - diskon) * PAJAK_PERSEN);
  const total = subtotal - diskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

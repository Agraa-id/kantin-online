const test = require("node:test");
const assert = require("node:assert/strict");
const { hitungRincian } = require("../lib/hitung");

test("pesanan non-mahasiswa tetap memakai harga biasa", () => {
  assert.deepEqual(hitungRincian([{ id: 1, jumlah: 1 }]), {
    subtotal: 15000,
    diskon: 0,
    pajak: 1500,
    biaya_layanan: 2000,
    total: 18500,
  });
});

test("diskon mahasiswa mengurangi dasar pajak, bukan biaya layanan", () => {
  assert.deepEqual(hitungRincian([{ id: 1, jumlah: 1 }], true), {
    subtotal: 15000,
    diskon: 1500,
    pajak: 1350,
    biaya_layanan: 2000,
    total: 16850,
  });
});

test("diskon mahasiswa dibatasi maksimal Rp10.000", () => {
  assert.deepEqual(hitungRincian([{ id: 1, jumlah: 10 }], true), {
    subtotal: 150000,
    diskon: 10000,
    pajak: 14000,
    biaya_layanan: 2000,
    total: 156000,
  });
});

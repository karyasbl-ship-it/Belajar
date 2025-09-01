let barang = JSON.parse(localStorage.getItem("barang")) || [];
let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

function simpanData() {
  localStorage.setItem("barang", JSON.stringify(barang));
  localStorage.setItem("transaksi", JSON.stringify(transaksi));
}

function renderBarang() {
  const tabel = document.getElementById("tabelBarang");
  tabel.innerHTML = "<tr><th>Nama</th><th>Stok</th><th>Harga</th></tr>";
  barang.forEach(b => {
    tabel.innerHTML += `<tr><td>${b.nama}</td><td>${b.stok}</td><td>${b.harga}</td></tr>`;
  });
}

function renderTransaksi() {
  const list = document.getElementById("riwayatTransaksi");
  list.innerHTML = "";
  transaksi.forEach(t => {
    list.innerHTML += `<li>${t.jumlah} x ${t.nama} = Rp ${t.total}</li>`;
  });
}

function tambahBarang() {
  const nama = document.getElementById("namaBarang").value;
  const stok = parseInt(document.getElementById("stokBarang").value);
  const harga = parseInt(document.getElementById("hargaBarang").value);

  barang.push({ nama, stok, harga });
  simpanData();
  renderBarang();
}

function beliBarang() {
  const nama = document.getElementById("barangBeli").value;
  const jumlah = parseInt(document.getElementById("jumlahBeli").value);
  const item = barang.find(b => b.nama === nama);

  if (!item || item.stok < jumlah) {
    alert("Stok tidak cukup atau barang tidak ditemukan");
    return;
  }

  item.stok -= jumlah;
  const total = jumlah * item.harga;
  transaksi.push({ nama, jumlah, total });
  simpanData();
  renderBarang();
  renderTransaksi();
}

renderBarang();
renderTransaksi();

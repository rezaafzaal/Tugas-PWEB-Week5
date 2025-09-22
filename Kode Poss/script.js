// Data dummy kode pos
const dataKodePos = [
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60111", info: "Keputih, Kecamatan Sukolilo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60112", info: "Mulyorejo, Kecamatan Mulyorejo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60113", info: "Dukuh Sutorejo, Kecamatan Mulyorejo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60114", info: "Kalijudan, Kecamatan Mulyorejo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60115", info: "Mulyorejo, Kecamatan Mulyorejo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60116", info: "Manyar Sabrangan, Kecamatan Mulyorejo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60117", info: "Gebang Putih, Kecamatan Sukolilo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60118", info: "Nginden Jangkungan, Kecamatan Sukolilo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60119", info: "Medokan Semampir, Kecamatan Sukolilo, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60121", info: "Komplek Kenjeran, Kecamatan Bulak, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60122", info: "Sukolilo Baru, Kecamatan Bulak, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60123", info: "Kenjeran, Kecamatan Bulak, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60124", info: "Bulak, Kecamatan Bulak, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60125", info: "Kedung Cowek, Kecamatan Bulak, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60126", info: "Tambak Wedi, Kecamatan Kenjeran, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60127", info: "Bulak Banteng, Kecamatan Kenjeran, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60128", info: "Sidotopo Wetan, Kecamatan Kenjeran, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60129", info: "Tanah Kali Kedinding, Kecamatan Kenjeran, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60131", info: "Pacar Keling, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60132", info: "Pacar Kembang, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60133", info: "Ploso, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60134", info: "Gading, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60135", info: "Rangkah, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60136", info: "Tambaksari, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60137", info: "Kapas Madya, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60138", info: "Dukuh Setro, Kecamatan Tambaksari, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60141", info: "Kapasan, Kecamatan Simokerto, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60142", info: "Tambakrejo, Kecamatan Simokerto, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60143", info: "Simokerto, Kecamatan Simokerto, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60144", info: "Simolawang, Kecamatan Simokerto, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60145", info: "Sidodadi, Kecamatan Simokerto, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60151", info: "Ampel, Kecamatan Semampir, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60152", info: "Sidotopo, Kecamatan Semampir, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60153", info: "Pegirian, Kecamatan Semampir, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60154", info: "Wonokusumo, Kecamatan Semampir, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60155", info: "Ujung, Kecamatan Semampir, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60161", info: "Bongkaran, Kecamatan Pabean Cantikan, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60162", info: "Nyamplungan, Kecamatan Pabean Cantikan, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60163", info: "Krembangan Utara, Kecamatan Pabean Cantikan, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60164", info: "Perak Timur, Kecamatan Pabean Cantikan, Surabaya" },
  { provinsi: "Jawa Timur", kota: "Surabaya", kode: "60165", info: "Perak Utara / Perak, Kecamatan Pabean Cantikan, Surabaya" },
];

function cariKodePos() {
  const provinsi = document.getElementById("provinsi").value;
  const kota = document.getElementById("kota").value;
  const kode = document.getElementById("kodepos").value.trim();
  const hasilDiv = document.getElementById("hasil");

  hasilDiv.innerHTML = "";

  if (!/^\d{5}$/.test(kode)) {
    hasilDiv.innerHTML = `<div class="not-found">Kode pos harus berupa 5 digit angka!</div>`;
    return;
  }

  // Cari data
  const hasil = dataKodePos.filter(item =>
    item.provinsi === provinsi &&
    item.kota === kota &&
    item.kode === kode
  );

  if (hasil.length > 0) {
    const item = hasil[0];
    hasilDiv.innerHTML = `
      <div class="result">
        <b>Kode Pos: ${item.kode}</b><br>
        Provinsi: ${item.provinsi}<br>
        Kota/Kabupaten: ${item.kota}<br>
        Info: ${item.info}
      </div>
    `;
  } else {
    hasilDiv.innerHTML = `<div class="not-found">Data tidak ditemukan!</div>`;
  }
}

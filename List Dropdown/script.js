// Data merk berdasarkan jenis produk
const dataMerk = {
  "Desktop": ["Dell", "HP", "Lenovo"],
  "Laptop": ["Asus", "Acer", "MacBook", "MSI"],
  "Smartphone": ["Samsung", "iPhone", "Xiaomi", "Oppo"]
};

function updateMerk() {
  const produkSelect = document.getElementById("produk");
  const merkSelect = document.getElementById("merk");
  const produk = produkSelect.value;

  // reset isi merk
  merkSelect.innerHTML = "<option value=''>Pilih Merk</option>";

  if (produk && dataMerk[produk]) {
    dataMerk[produk].forEach(merk => {
      let option = document.createElement("option");
      option.value = merk;
      option.text = merk;
      merkSelect.appendChild(option);
    });
  }
}

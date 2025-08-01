document.getElementById('absenForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  if (!nama) return;

  const tanggal = new Date().toLocaleDateString('id-ID');
  const jam = new Date().toLocaleTimeString('id-ID');

  const absen = { nama, tanggal, jam };

  // Simpan ke localStorage
  const daftarAbsen = JSON.parse(localStorage.getItem('absensiGuru')) || [];
  daftarAbsen.push(absen);
  localStorage.setItem('absensiGuru', JSON.stringify(daftarAbsen));

  document.getElementById('nama').value = '';
  tampilkanData();
});

function tampilkanData() {
  const tbody = document.querySelector('#absenTable tbody');
  tbody.innerHTML = '';

  const daftarAbsen = JSON.parse(localStorage.getItem('absensiGuru')) || [];
  daftarAbsen.forEach((data, index) => {
    const row = `<tr>
      <td>${index + 1}</td>
      <td>${data.nama}</td>
      <td>${data.tanggal}</td>
      <td>${data.jam}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

tampilkanData();

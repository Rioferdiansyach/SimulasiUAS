
      function hitung() {
        let nama = document.getElementById("nama").value;
        let produk = document.getElementById("produk").value;
        let harga = Number(document.getElementById("harga").value);
        let jumlah = Number(document.getElementById("jumlah").value);

        if (nama == "" || produk == "" || harga == "" || jumlah == "") {
          alert("Semua data harus diisi!");
          return;
        }

        let totalBelanja = harga * jumlah;
        let bonus = 0;

        if (totalBelanja >= 400000) {
          bonus = 50000;
        }

        let totalBayar = totalBelanja - bonus;

        document.getElementById("hasil").innerHTML =
          "<h3>Hasil Perhitungan</h3>" +
          "<p>Nama Pelanggan : " +
          nama +
          "</p>" +
          "<p>Nama Produk : " +
          produk +
          "</p>" +
          "<p>Total Belanja : Rp " +
          totalBelanja +
          "</p>" +
          "<p>Potongan : Rp " +
          bonus +
          "</p>" +
          "<p>Total Bayar : Rp " +
          totalBayar +
          "</p>";
      }

      function resetData() {
        document.getElementById("nama").value = "";
        document.getElementById("produk").value = "";
        document.getElementById("harga").value = "";
        document.getElementById("jumlah").value = "";
        document.getElementById("hasil").innerHTML = "";
      }
  
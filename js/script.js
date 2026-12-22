let nama, email, pesan;

document.getElementById("kirim").onclick = function() {
    nama = document.getElementById("nama").value;
    email = document.getElementById("email").value;
    pesan = document.getElementById("pesan").value;
    

    document.getElementById("outNama").textContent = nama;
    document.getElementById("outEmail").textContent = email;
    document.getElementById("outPesan").textContent = pesan;
}
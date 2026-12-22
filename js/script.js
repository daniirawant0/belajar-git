const form = document.getElementById("formPesan");
const hasil = document.getElementById("hasil");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    document.getElementById("outNama").textContent = nama || "(kosong)";
    document.getElementById("outEmail").textContent = email || "(kosong)";
    document.getElementById("outPesan").textContent = pesan || "(kosong)";

    hasil.hidden = false;
});

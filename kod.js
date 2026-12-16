const kitaplar = ["JS 101", "Python Başlangıç", "React Rehberi", "Node.js", "HTML & CSS"];


const kitapListEl = document.getElementById("kitapList");
kitaplar.forEach((kitap) => {
  const li = document.createElement("li");
  li.textContent = kitap;
  kitapListEl.appendChild(li);
});

const jsKitaplar = kitaplar.filter((kitap) => kitap.startsWith("JS"));
document.getElementById("jsKitaplar").textContent = 
  "JS ile başlayanlar: " + jsKitaplar.join(", ");


const buyukHarfKitaplar = kitaplar.map((kitap) => kitap.toUpperCase());
document.getElementById("buyukHarf").textContent = 
  "Büyük harf: " + buyukHarfKitaplar.join(", ");

let sayac = 0;
for (let i = 0; i < kitaplar.length; i++) {
  sayac++;
}
document.getElementById("kitapSayisi").textContent = 
  "Toplam kitap sayısı: " + sayac;

const uzunKitapListesi = [];
for (let i = 0; i < kitaplar.length; i++) {
  if (kitaplar[i].length < 4) {
    continue;
  }
  uzunKitapListesi.push(kitaplar[i]);
}
document.getElementById("uzunKitaplar").textContent = 
  "4 karakter ve üzeri kitaplar: " + uzunKitapListesi.join(", ");

const pythonKitabi = kitaplar.find((kitap) => kitap.includes("Python"));
document.getElementById("pythonKitap").textContent = 
  "Python kitabı: " + (pythonKitabi || "Bulunamadı");
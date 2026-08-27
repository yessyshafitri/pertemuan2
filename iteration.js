let nilai = [80, 65, 90, 55, 70, 45, 85, 60];

let total = 0;
let lulus = 0;
let tidakLulus = 0;
let tertinggi = nilai[0];
let terendah = nilai[0];

for (let i = 0; i < nilai.length; i++) {

    console.log("Nilai:", nilai[i]);

    total += nilai[i];

    if (nilai[i] >= 65) {
        lulus++;
    } else {
        tidakLulus++;
    }

    if (nilai[i] > tertinggi) {
        tertinggi = nilai[i];
    }

    if (nilai[i] < terendah) {
        terendah = nilai[i];
    }
}

let rataRata = total / nilai.length;

console.log("Total:", total);
console.log("Rata-rata:", rataRata);
console.log("Nilai tertinggi:", tertinggi);
console.log("Nilai terendah:", terendah);
console.log("Jumlah lulus:", lulus);
console.log("Jumlah tidak lulus:", tidakLulus);